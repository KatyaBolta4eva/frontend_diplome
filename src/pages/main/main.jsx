import { useMemo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useServerRequest } from '../../hooks';
import {loadProductsAsync} from '../../actions'
import { Search, ProductCard } from './components';
import {selectAllProducts} from '../../selectors';
import { debounce, getLastPageFromLink } from './utils';
import { PAGINATION_LIMIT } from '../../constants';
import styled from 'styled-components';

const MainProductsContainer = ({ className }) => {
	const dispatch = useDispatch();
	const requestServer = useServerRequest();
	const products = useSelector(selectAllProducts);
	const [searchPhrase, setSearchPhrase] = useState('');

	useEffect(() => {
	  dispatch(loadProductsAsync(requestServer));
	}, [dispatch, requestServer]);

	const handleSearchChange = (e) => {
	  setSearchPhrase(e.target.value);
	};

	// Фильтрация по названию (на клиенте)
	const filteredProducts = products.filter((product) =>
	  product.name.toLowerCase().includes(searchPhrase.toLowerCase()),
	);

	return (
	  <div className={className}>
		<Search searchPhrase={searchPhrase} onChange={handleSearchChange} />
		<div className="products-grid">
		  {filteredProducts.length > 0 ? (
			filteredProducts.map((product) => (
			  <ProductCard
				key={product.id}
				id={product.id}
				name={product.name}
				imageUrl={product.imageUrl}
				price={product.price}
				weightKg={product.weightKg}
			  />
			))
		  ) : (
			<p className="no-products">Товары не найдены</p>
		  )}
		</div>
	  </div>
	);
  };


  export const MainProducts = styled(MainProductsContainer)`
  padding: 20px 0;

  & .products-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }

  & .no-products {
    text-align: center;
    font-size: 18px;
    color: #7f8c8d;
    margin-top: 40px;
    width: 100%;
  }
`;
