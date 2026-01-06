import { loadProductsAsync } from './load-products-async';

export const removeProductAsync = (requestServer, id) => (dispatch) =>
	requestServer('removeProduct', id).then((result) => {
		if (!result.error) {
			dispatch(loadProductsAsync(requestServer));
		}
		return result;
	});

