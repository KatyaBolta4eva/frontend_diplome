export const updateProduct = ({
	id,
	name,
	category,
	imageUrl,
	type,
	subtype,
	price,
	weightKg,
	description,
}) =>
	fetch(`http://localhost:3000/products/${id}`, {
		method: 'PATCH',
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
	}).then((loadedProduct) => loadedProduct.json());
