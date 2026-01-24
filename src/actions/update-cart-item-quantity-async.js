import { updateCartItemQuantity } from './update-cart-item-quantity';
import { setCartItems } from './set-cart-items';

export const updateCartItemQuantityAsync =
	(requestServer, userId, productId, quantity) => (dispatch) => {
		dispatch(updateCartItemQuantity(productId, quantity));

		return requestServer('updateItemInCart', userId, productId, quantity).then(
			(result) => {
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
			},
		);
	};
