import { ACTION_TYPE } from './action-type';

export const loadProductsAsync = (requestServer) => (dispatch) =>
  requestServer('fetchProducts').then(({ error, res }) => {
    if (error) {
      return { error };
    }
    dispatch({ type: ACTION_TYPE.SET_ALL_PRODUCTS, payload: res });
    return { error: null };
  });
