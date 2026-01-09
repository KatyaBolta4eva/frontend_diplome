import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useServerRequest } from '../../hooks';
import { loadProductsAsync } from '../../actions';
import { selectAllProducts } from '../../selectors';
import { PrivateContent } from '../../components';
import { ROLE } from '../../constants';
import { Icon } from '../../components';
import { SpecialPanel } from '../product/components/special-panel/special-panel';
import { H2, Button } from '../../components';
import styled from 'styled-components';

const AdminPanelContainer = ({ className }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();
	const [shouldUpdateProductsList, setShouldUpdateProductsList] = useState(false);
	const products = useSelector(selectAllProducts);

	useEffect(() => {
		dispatch(loadProductsAsync(requestServer));
	}, [dispatch, requestServer, shouldUpdateProductsList]);

	const onCreate = () => {
		navigate('/product');
	};

	const onEdit = (id) => {
		navigate(`/product/${id}/edit`);
	};

	return (
		<PrivateContent access={[ROLE.ADMIN]} serverError={null}>
			<div className={className}>
				<div className="header">
					<H2>Админ-панель</H2>
					<Button width="300px" onClick={onCreate}>
						+ Создать новый товар
					</Button>
				</div>

				<div className="products-list">
					{products.length === 0 ? (
						<p>Нет товаров</p>
					) : (
						products.map((product) => (
							<div key={product.id} className="product-item">
								<img
									className="product-image"
									src={product.imageUrl || ''}
									alt={product.name}
								/>
								<div className="product-details">
									<h3>{product.name}</h3>
									<p>{product.category}</p>
									<p className="price">{product.price} ₽</p>
								</div>
								<SpecialPanel
									id={product.id}
									price={product.price}
									shouldUpdateProductsList={shouldUpdateProductsList}
									setShouldUpdateProductsList={
										setShouldUpdateProductsList
									}
									editButton={
										<Icon
											id="fa-pencil"
											margin="0 10px 0px 0"
											color="#2c3e50"
											size="30px"
											onClick={() => onEdit(product.id)}
										/>
									}
								/>
							</div>
						))
					)}
				</div>
			</div>
		</PrivateContent>
	);
};

export const AdminPanel = styled(AdminPanelContainer)`
	padding: 20px;

	& .header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30px;
	}

	& .products-list {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	& .product-item {
		display: flex;
		align-items: center;
		padding: 16px;
		background: white;
		border-radius: 12px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	& .product-image {
		width: 60px;
		height: 60px;
		object-fit: cover;
		border-radius: 8px;
		margin-right: 16px;
	}

	& .product-details {
		flex: 1;
	}

	& .product-details h3 {
		margin: 0 0 8px 0;
		font-size: 18px;
	}

	& .price {
		font-weight: bold;
		color: #27ae60;
		margin: 4px 0;
	}
`;
