import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useServerRequest } from '../../hooks';
import { loadProductsAsync } from '../../actions';
import { selectAllProducts } from '../../selectors';
import {
	H2,
	H3,
	P,
	Button,
	Icon,
	SpecialPanel,
	PrivateContent,
	Loader,
} from '../../components';
import { ROLE } from '../../constants';
import styled from 'styled-components';

const AdminPanelContainer = ({ className }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();
	const [shouldUpdateProductsList, setShouldUpdateProductsList] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	const products = useSelector(selectAllProducts);

	useEffect(() => {
		setIsLoading(true);
		dispatch(loadProductsAsync(requestServer)).finally(() => {
			setIsLoading(false);
		});
	}, [dispatch, requestServer, shouldUpdateProductsList]);

	const onCreate = () => {
		navigate('/product');
	};

	const onEdit = (id) => {
		navigate(`/product/${id}/edit`);
	};

	if (isLoading) {
		return (
			<PrivateContent access={[ROLE.ADMIN]} serverError={null}>
				<div className={className}>
					<Loader />
				</div>
			</PrivateContent>
		);
	}

	return (
		<PrivateContent access={[ROLE.ADMIN]} serverError={null}>
			<div className={className}>
				<div className="header">
					<H2 color="#5D4037">Админ-панель</H2>
					<Button width="300px" onClick={onCreate}>
						+ Создать новый товар
					</Button>
				</div>

				<div className="products-list">
					{products.length === 0 ? (
						<P>Нет товаров</P>
					) : (
						products.map((product) => (
							<div key={product.id} className="product-item">
								<img
									className="product-image"
									src={product.imageUrl || ''}
									alt={product.name}
								/>
								<div className="product-details">
									<H3>{product.name}</H3>
									<P>{product.category}</P>
									<P fontWeight="bold" color="#5D4037">
										{product.price} ₽
									</P>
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

	& i {
		&:hover {
			color: #795548;
		}
	}
`;
