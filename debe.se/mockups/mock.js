// Adds the shared portal header to a mockup.
// data-nav on <body> sets the active menu item, data-basket the number in the basket,
// data-user the signed-in user and data-customer the customer's name.
// data-portal="seller" shows the seller portal's menu, without basket and delivery.
document.addEventListener('DOMContentLoaded', () => {
	const seller = document.body.dataset.portal === 'seller';
	const { nav, basket = '4', user = seller ? 'Sara Säljare' : 'Anna Andersson', customer = seller ? 'Debe Säljarportal' : 'Exempel VVS AB' } = document.body.dataset;
	const items = seller ? ['Kunder', 'Produkter', 'Order', 'Offerter'] : ['Produkter', 'Favoriter', 'Order & fakturor', 'Användare'];
	const search = seller ? 'Sök kund, order eller artikel' : 'Sök artikelnummer eller produkt';
	const basketIcon = seller ? '' : `<div class="basket"><i class="fas fa-shopping-basket"></i><span>${basket}</span></div>`;
	const delivery = seller ? '' : '<div class="delivery"><i class="fas fa-truck"></i>&nbsp; Leverans: <b>Frakt</b> &nbsp;<i class="fas fa-chevron-down"></i></div>';
	const links = items.map(item => `<span class="${item === nav ? 'active' : ''}">${item}</span>`).join('');
	document.body.insertAdjacentHTML('afterbegin', `
		<header class="top">
			<img class="logo" src="../img/debe_logo.svg" alt="Debe">
			<div class="search"><i class="fas fa-search"></i>${search}</div>
			<div class="who"><b>${customer}</b>${user}</div>
			${basketIcon}
		</header>
		<div class="nav">${links}${delivery}</div>`);
});
