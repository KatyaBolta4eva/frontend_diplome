
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const ProductCardContainer = ({
  className,
  id,
  name,
  imageUrl,
  price,
  weightKg,
}) => {
  return (
    <div className={className}>
      <Link to={`/product/${id}`}>
        <img src={imageUrl || '/placeholder.jpg'} alt={name} />
        <div className="product-card-footer">
          <h4>{name}</h4>
          <div className="product-card-info">
            <div className="price">{price} ₽</div>
            <div className="weight">{weightKg} кг</div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export const ProductCard = styled(ProductCardContainer)`
  display: flex;
  flex-direction: column;
  width: 280px;
  margin: 20px;
  border: 1px solid #ddd;
  border-radius: 12px;
  overflow: hidden;
  background: white;
  transition: box-shadow 0.3s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  & img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }

  & .product-card-footer {
    padding: 12px;
  }

  & h4 {
    margin: 0 0 10px 0;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
  }

  & .product-card-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
    color: #2c3e50;
  }

  & .price {
    color: #27ae60;
  }

  & .weight {
    font-size: 14px;
    color: #7f8c8d;
  }
`;

