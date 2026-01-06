import { ACTION_TYPE } from '../actions/action-type';

const initialProductsState = [];

export const productsReducer = (state = initialProductsState, action) => {
	switch (action.type) {
		case ACTION_TYPE.SET_ALL_PRODUCTS:
			return action.payload || initialProductsState;
		default:
			return state;
	}
};
