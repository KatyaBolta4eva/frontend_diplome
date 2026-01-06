// import { generateDate } from '../utils';

export const addProduct = ({
	imageUrl,
	name,
	category,
	type,
	subtype,
	price,
	weightKg,
	description,
}) =>
	fetch('http://localhost:3000/products', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			image_url: imageUrl,
			weight_kg: weightKg,
			name,
			category,
			type,
			subtype,
			price,
			description,
		}),
	}).then((createdProduct) => createdProduct.json());
