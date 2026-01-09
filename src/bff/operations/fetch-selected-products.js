import { getSelectedProducts } from '../api';

export const fetchSelectedProducts = async (
	searchPhrase,
	page,
	limit,
	category = 'all',
	dietType = 'all',
) => {
	const { products, links } = await getSelectedProducts(
		searchPhrase,
		page,
		limit,
		category,
		dietType,
	);

	return {
		error: null,
		res: {
			products,
			links,
		},
	};
};
