import { addToCart } from './add-to-cart';
import { removeFromCart } from './remove-from-cart';
import { setCartItems } from './set-cart-items';

export const addToCartAsync = (requestServer, userId, productData) => (dispatch) => {
	const uiProduct = {
		id: productData.id,
		name: productData.name,
		price: productData.price,
		imageUrl: productData.imageUrl || productData.image_url,
	};

	dispatch(addToCart(uiProduct));

	return requestServer('addItemToCart', userId, productData).then((result) => {
		if (result.error) {
			dispatch(removeFromCart(productData.id));
			return Promise.reject(result.error);
		}

		dispatch(setCartItems(result.res));
		return result;
	});
};
