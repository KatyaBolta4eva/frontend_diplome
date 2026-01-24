import { ACTION_TYPE } from '../actions';

const initialCartState = {
    items: [],
};

export const cartReducer = (state = initialCartState, action) => {
    switch (action.type) {
        case ACTION_TYPE.ADD_TO_CART:
            const existingItemIndex = state.items.findIndex(
                item => item.id === action.payload.id
            );

            if (existingItemIndex >= 0) {
                const updatedItems = [...state.items];
                updatedItems[existingItemIndex] = {
                    ...updatedItems[existingItemIndex],
                    quantity: updatedItems[existingItemIndex].quantity + 1,
                };
                return {
                    ...state,
                    items: updatedItems,
                };
            } else {
                return {
                    ...state,
                    items: [...state.items, {
                        ...action.payload,
                        quantity: 1
                    }],
                };
            }

        case ACTION_TYPE.REMOVE_FROM_CART:
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload),
            };

        case ACTION_TYPE.SET_CART_ITEMS:
            return {
                ...state,
                items: action.payload,
            };

        case ACTION_TYPE.CLEAR_CART:
            return {
                ...state,
                items: [],
            };

        case ACTION_TYPE.UPDATE_CART_ITEM_QUANTITY:
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.productId
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                ),
            };

        default:
            return state;
    }
};
