# ------------
# Multi-tenant
# ------------
# Debe Flow Group get their own server and sqlite db
# within this server they can have multiple tenants, dotterbolag inom Debe Flow Group
class Tenant(StrEnum):
	DEBE_SV = "debe_SV"  # Sverige
	DEBE_NO = "debe_NO"  # Norway
	DEBE_DE = "debe_DE"  # Tyskland


class Customer(BaseModel):
	# an organization, a customer of a tenant, e.g. a customer of Debe Sverige
	tenant: Tenant
	customer_nr
	name


# ------------
# Multi-ERP
# ------------
class ERP(StrEnum):
	PYRAMID = "pyramid"
	SAP = "sap"


class TenantERP
	# one tenant can only have a single ERP
	# so when mapping Article from source, e.g. Pyramid/SAP, we know which table
	# to look for
	tenant: Tenant
	erp: ERP


# -------
# Pyramid
# -------

class PyramidSaldo:
	tenant: Tenant  # multi-tenant
	Lagerkod  # only in Debe
	Artikelkod
	Varugrupp
	Benämning
	Benämning2
	Levartkod
	Huvudleverantör
	Saldo


class PyramidArticle:
	tenant: Tenant  # multi-tenant
	Artikelkod
	Varugrupp
	Benämning
	Benämning2
	Levartkod
	Huvudleverantör
	# guess
	price
	price_currency


# Kundrabatt per artikel
class ArticleCustomerPrice:
	tenant: Tenant  # multi-tenant
	article_nr
	customer_nr
	rabatt
	stafflad_rabatt


# WRITE TO PYRAMID, through sFTP
class PyramidPurchaseOrder:
	tenant: Tenant  # multi-tenant
	huvudrad
	rows: PurchaseOrderRows{
		row_nr
		article_nr
		purchase_quantity
		Lagerkod

	}
	customer_nr
	order_type


class PyramidOffert:
	tenant: Tenant  # multi-tenant
	# same as PyramidPurchaseOrder, order_type=OFFERT?


class PyramidCustomer:
	tenant: Tenant  # multi-tenant
	customer_nr
	name
	address


class PyramidInvoice:
	tenant: Tenant  # multi-tenant
	customer_nr
	purhcase_order: PyramidPurchaseOrder
	price


# ---
# PIM
# ---


class Category:
	tenant: Tenant  # multi-tenant
	# double linked list
	# = Sortimentsstruktur
	name
	parent: Category
	children: list[Category]


class Part(BaseModel):
	# let's start with that a part can only be in a single tenant
	# allow copy of parts between tenants, but then a new copy will be created
	# at the new tenant's table
	tenant: Tenant  # multi-tenant
    article_nr: PartArticleNr  # foreign key to PyramidArticle
    name: str
    description: str | None = None
    category: Category
    price: Decimal | None = None
    price_currency: Currency | None = None
    part_image_key: S3Key | None = None
    thumbnail_key: S3Key | None = None
    properties: dict[str, str | int | float]
    status: PartStatus = PartStatus.PUBLISHED


class PartTranslation:
	lang
	tenant
	article_nr
	name
	description


class PartMap(BaseModel):
	tenant: Tenant  # multi-tenant
    id: UUID
    # object = the object that the part is mapped to (Pump or PumpToReplaceMap)
    object_type: PartMapObjectType
    object_id: str
    part_article_nr: PartArticleNr
    map_type: PartMapType  # ACCESSORY, SPAREPART
    comment: str | None = None
    deleted: bool = False
    created_at: datetime.datetime
    created_by: str
    updated_at: datetime.datetime | None = None
    updated_by: str | None = None

# --------
# User, relation to Tenant, Customer
# -------

class User:
	# both Debe admin user, and external user
	customers: list[Customer]  # if it's an external user, which Customer portals does it have access to
	customer_permissions: list[Permission]
	tenants: list [Tenant]  # if it's an internal debe user, which tenants does it have access to
	tenant_permissions: list[Permission]
	# user fields
    id: USERID
    display_name: str = ""
    authentication_method: AuthenticationMethod | None = None
    oauth2_provider: OAuth2Provider | None = None
    external_user_id: str | None = None
    email: str | None = None
    name: str | None = None
    external_userdata_raw: str | None = None
    permissions: set[Permission] = Field(default_factory=set)


class Permission(StrEnum):
    PUMPSOFT_SEARCH = "pumpsoft.search"
    ADMIN_PUMPS = "admin.pumps"
    ADMIN_USERS = "admin.users"
    ADMIN_USAGE_STATISTICS = "admin.usage_statistics"
