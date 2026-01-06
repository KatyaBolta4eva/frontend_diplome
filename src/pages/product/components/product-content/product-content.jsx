import { useNavigate } from 'react-router-dom';
import { H2, Icon } from '../../../../components';
import { SpecialPanel } from '../special-panel/special-panel';
import styled from 'styled-components';

const ProductContentContainer = ({
	className,
	product: {
		id,
		name,
		category,
		imageUrl,
		feedType,
		dietType,
		price,
		weightKg,
		description,
	},
}) => {
	const navigate = useNavigate();

	return (
		<div className={className}>
			<img src={imageUrl || null} alt={name} />

			<div className="product-info">
				<div className="header-container">
					<H2> {name}</H2>
					{/* <SpecialPanel
						id={id}
						price={price}
						editButton={
							<Icon
								id="fa-pencil"
								margin="0 10px 0px 0"
								color = "#2c3e50"
								size="30px"
								onClick={() => navigate(`/product/${id}/edit`)}
							/>
						}
					/> */}
				</div>
				<div className="product-text">{description}</div>

				<div className="product-badge"> Вес: {weightKg} кг</div>
				<div className="product-price product-badge">{price} ₽</div>
				<div className="product-badge">{dietType}</div>
			</div>
		</div>
	);
};

export const ProductContent = styled(ProductContentContainer)`
	& img {
		float: left;
		margin: 40px 20px 10px 0;
		max-width: 300px;
		max-height: 300px;
		object-fit: cover;
	}

	& .product-info {
		overflow: hidden;
	}

	& .header-container {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	& .product-text {
		font-size: 18px;
		white-space: pre-line;
		line-height: 1.6;
		margin: 20px 0;
	}

	& .product-badge {
		display: inline-flex;
		align-items: center;
		background: #eee;
		color: #2c3e50;
		padding: 8px 15px;
		border-radius: 20px;
		font-size: 16px;
		font-weight: bold;
		border: 1px solid #a9a9a9;
	}

	& .product-price {
		margin: 0 20px;
	}
`;
