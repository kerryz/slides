# Push the PumpSoft catalog to Shopify

Start with Debe Sweden. A PumpSoft background worker pushes approved PIM articles to the Shopify GraphQL Admin API. Shopify stores the products for the public site, search, and collections. PumpSoft keeps customer-specific pricing, tiered discounts, quotes, and order history in its signed-in B2B portal. [PIM models](models.py) · [Webshop notes](debe_webshop_notes.md) · [Shopify product sync](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/sync-data)

## Map the PIM

A Shopify **product** is a listing. Its **variant** carries the SKU and price. The variant’s **inventory item** tracks stock by location. **Metafields** hold custom data. A **publication** makes a product available on a channel such as the Online Store.

| PIM source | Shopify mapping |
| --- | --- |
| `Tenant`, `Part.article_nr` | One product with its default variant per approved article. Use `(tenant, article_nr)` as the source key and preserve the article number as a string SKU. Use an immutable PIM ID if article numbers can change or be reused. Group SKUs as variants once the PIM defines product families and selectable options. |
| `name`, `description`, `status` | Map to `title` and sanitized `descriptionHtml`. Add explicit Shopify export approval because the sketch defaults to `PUBLISHED`. Create pilot products as `DRAFT`. Publish approved products by setting `ACTIVE` and calling `publishablePublish` with the Online Store publication ID. Use `publishableUnpublish` to withdraw from that channel. [Publication API](https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/publishablePublish) |
| `price`, `price_currency` | Agree the public price source, VAT treatment, and rounding. For the SEK pilot, verify that both the source price and store base currency are SEK. Send price as a decimal string. Route missing prices on sellable items to review. |
| `Category`, `properties` | Use collections for approved categories, Shopify navigation for the tree, and typed metafields for approved properties with agreed units. Keep merchant-managed collection memberships. [Metafield types](https://shopify.dev/docs/apps/build/metafields/list-of-data-types) |
| `part_image_key`, `thumbnail_key`, documents | Upload approved assets via `fileCreate` from a fetchable URL or use `stagedUploadsCreate` for private S3 files. Wait for `READY`, store file IDs by asset version, and attach the product image. Use file-reference metafields for approved PDFs once the PIM stores document records. [Media guide](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) |
| `PartTranslation` | Write primary-language content first. Read the current field digests via `translatableResource`, then send translations for enabled locales with `translationsRegister`. [Translations API](https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/translationsRegister) |
| `PartMap` | Once target products exist, export approved accessory, spare-part, and replacement links to separate `list.product_reference` metafields. Resolve references within the target shop and omit deleted links and internal comments. [Reference types](https://shopify.dev/docs/apps/build/metafields/list-of-data-types) |
| `PyramidSaldo` if Shopify needs stock | Map `(tenant, Lagerkod)` to Shopify locations and agree how `Saldo` becomes sellable stock. If Pyramid owns the quantity, push absolute values with `inventorySetQuantities`, `write_inventory`, an `@idempotent` key, and the expected `changeFromQuantity` per row. [Inventory API](https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/inventorySetQuantities) |

Route each tenant to its configured shop and publication. Scope ID mappings by shop and tenant.

## Connect FastAPI to Shopify

1. **Install a Dev Dashboard app in a test shop.** If the app and store belong to the same Shopify organization, POST `grant_type=client_credentials`, `client_id`, and `client_secret` to `https://{shop}/admin/oauth/access_token`. Cache the access token using `expires_in` and renew it before expiry. [Client credentials grant](https://shopify.dev/docs/apps/build/authentication-authorization/client-credentials-grant)
2. **For a PumpSoft app in a different organization**, use custom distribution and OAuth authorization code grant for the non-embedded FastAPI app. Follow Shopify’s validation rules for the shop domain, state, and HMAC. New custom apps need expiring offline tokens. Request `expiring=1` and serialize refreshes by shop so workers save the rotated token pair atomically. [App distribution](https://shopify.dev/docs/apps/launch/distribution) · [Expiring tokens](https://shopify.dev/docs/apps/build/security/credentials-and-data/use-expiring-offline-access-tokens)
3. **Start with product access.** Use `write_products` and product read access. Add `read_publications` and `write_publications` for automated publication, `write_files` for media, and `read_translations` and `write_translations` for localization. Send the token server-side in `X-Shopify-Access-Token`. Pin `2026-10` and check the returned `X-Shopify-API-Version`. [Scopes](https://shopify.dev/docs/api/usage/access-scopes) · [Versioning](https://shopify.dev/docs/api/usage/versioning)

## First API write

Create a metafield definition once per shop with `metafieldDefinitionCreate`. Use owner type `PRODUCT`, type `id`, namespace `pumpsoft`, and key `part_id`. Shopify uses this custom ID to find the same product on replay. If Debe already has Shopify listings, match them to the PIM, review ambiguous SKUs, and attach the IDs before syncing. [Shopify custom IDs](https://shopify.dev/docs/apps/build/metafields/working-with-custom-ids)

Pass a reusable `httpx.AsyncClient` with a timeout and a trusted `*.myshopify.com` host. This example creates a draft in the test store. Omit `status` from routine updates unless the lifecycle should change.

```python
from typing import cast

import httpx

UPSERT_PART = """
mutation UpsertPart($identifier: ProductSetIdentifiers!, $input: ProductSetInput!) {
  productSet(identifier: $identifier, input: $input) {
    product {
      id
      hasOnlyDefaultVariant
      variants(first: 1) { nodes { id } }
    }
    userErrors { code field message }
  }
}
"""


async def upsert_draft(
    client: httpx.AsyncClient, shop: str, token: str
) -> object:
    variables: dict[str, object] = {
        "identifier": {
            "customId": {
                "namespace": "pumpsoft",
                "key": "part_id",
                "value": "debe_SV:6305130",
            }
        },
        "input": {"title": "Pump replacement part", "status": "DRAFT"},
    }
    response: httpx.Response = await client.post(
        f"https://{shop}/admin/api/2026-10/graphql.json",
        headers={"X-Shopify-Access-Token": token},
        json={"query": UPSERT_PART, "variables": variables},
    )
    response.raise_for_status()
    body: dict[str, object] = response.json()
    if body.get("errors"):
        raise ValueError(f"Shopify GraphQL errors: {body['errors']}")
    data: dict[str, dict[str, object]] = cast(dict[str, dict[str, object]], body["data"])
    result: dict[str, object] = data["productSet"]
    if result["userErrors"]:
        raise ValueError(f"Shopify mutation errors: {result['userErrors']}")
    return result["product"]
```

Check `hasOnlyDefaultVariant`, then pass the returned product and variant IDs to `productVariantsBulkUpdate`. Its `variants` input takes an entry like `{"id": "<variant GID>", "inventoryItem": {"sku": "6305130"}, "price": "1295.00"}`. Save the returned inventory item ID with the product and variant IDs. Existing products with options need an explicit SKU-to-variant mapping. [Product upsert](https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/productSet) · [Variant update](https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/productVariantsBulkUpdate)

**Use care with lists in `productSet`.** Supplying a list of variants, collections, metafields, or files can remove existing entries left out of the list. Use targeted updates such as `metafieldsSet` when PumpSoft owns only some fields. [Product sync semantics](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/sync-data) · [Media associations](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media)

## Run and verify the sync

- Validate the public export with a Pydantic model. Store durable jobs and Shopify IDs by shop, tenant, and source ID. A FastAPI endpoint can enqueue a job and return `202` with its ID. Serialize writes per article, track the latest processed revision, and resume at the failed step. Treat withdrawals explicitly so an incomplete ERP import cannot unpublish the catalog.
- Handle HTTP failures, GraphQL `errors`, and mutation `userErrors` separately. Back off on transient failures and throttling using `extensions.cost.throttleStatus` when present. Reconcile uncertain writes by custom ID before retrying. Start with ordinary mutations. For larger imports, stage JSONL and process per-row results from `bulkOperationRunMutation`. [Rate limits](https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits) · [Bulk imports](https://shopify.dev/docs/apps/build/apis/graphql-admin/bulk-operations/imports)
- Pilot a small Swedish assortment. Adopt one existing listing, rerun an article to check stable IDs, then verify an image, category, translation, and accessory link on Shopify. Withdraw one item and check storefront visibility. Simulate a timeout and an incomplete snapshot.
