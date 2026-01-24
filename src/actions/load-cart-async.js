import { setCartItems } from './set-cart-items';

export const loadCartAsync = (requestServer, userId) => (dispatch) => {
	return requestServer('fetchUserCart', userId).then((cartData) => {
		if (cartData.res) {
			dispatch(setCartItems(cartData.res));
		}
		return cartData;
	});
};
