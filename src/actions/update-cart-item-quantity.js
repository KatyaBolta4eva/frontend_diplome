import { ACTION_TYPE } from './action-type';

export const updateCartItemQuantity = (productId, quantity) => ({
	type: ACTION_TYPE.UPDATE_CART_ITEM_QUANTITY,
	payload: { productId, quantity },
});
