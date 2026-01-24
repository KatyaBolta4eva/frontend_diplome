import { clearCart } from './clear-cart';
import { setCartItems } from './set-cart-items';

export const clearCartAsync = (requestServer, userId) => (dispatch) => {
	dispatch(clearCart());

	return requestServer('clearUserCart', userId).then((result) => {
		if (result.error) {
			return requestServer('fetchUserCart', userId).then((cartData) => {
				if (cartData.res) {
					dispatch(setCartItems(cartData.res));
				}
				return Promise.reject(result.error);
			});
		}

		dispatch(setCartItems(result.res || []));
		return result;
	});
};
