import { removeFromCart } from './remove-from-cart';
import { setCartItems } from './set-cart-items';

export const removeFromCartAsync = (requestServer, userId, productId) => (dispatch) => {
	dispatch(removeFromCart(productId));

	return requestServer('removeItemFromCart', userId, productId).then((result) => {
		if (result.error) {
			return requestServer('fetchUserCart', userId).then((cartData) => {
				if (cartData.res) {
					dispatch(setCartItems(cartData.res));
				}
				return Promise.reject(result.error);
			});
		}

		dispatch(setCartItems(result.res));
		return result;
	});
};
