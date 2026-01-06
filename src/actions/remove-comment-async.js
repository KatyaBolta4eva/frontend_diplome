import { setProductData } from './set-product-data';

export const removeCommentAsync = (requestServer, postId, id) => (dispatch) => {
	requestServer('removePostComment', postId, id).then((productData) => {
		dispatch(setProductData(productData.res));
	});
};
