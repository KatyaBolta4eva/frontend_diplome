import { transformProduct } from '../transformers';

export const getSelectedProducts = (
	searchPhrase,
	page,
	limit,
	category = 'all',
	dietType = 'all',
) => {
	let url = `http://localhost:3000/products?_page=${page}&_limit=${limit}`;

	if (searchPhrase) {
		url += `&name_like=${searchPhrase}`;
	}

	if (category !== 'all') {
		url += `&category=${category}`;
	}

	if (dietType !== 'all') {
		url += `&diet_type=${dietType}`;
	}
	return fetch(url)
		.then((loadedProducts) =>
			Promise.all([loadedProducts.json(), loadedProducts.headers.get('Link')]),
		)
		.then(([loadedProducts, links]) => ({
			products: loadedProducts && loadedProducts.map(transformProduct),
			links,
		}));
};
