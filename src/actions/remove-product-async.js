import { loadProductsAsync } from './load-products-async';

export const removeProductAsync = (requestServer, id) => (dispatch) =>
	requestServer('removeProduct', id).then((result) => {
		return result;
	});

