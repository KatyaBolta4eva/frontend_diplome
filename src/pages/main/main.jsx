import { useMemo, useEffect, useState } from 'react';
import { useServerRequest } from '../../hooks';
import { Pagination, ProductCard, Search, CategoryFilter, Carousel } from './components';
import { debounce, getLastPageFromLink } from './utils';
import { PAGINATION_LIMIT } from '../../constants';
import styled from 'styled-components';

const MainContainer = ({ className }) => {
	const [products, setProducts] = useState([]);
	const [page, setPage] = useState(1);
	const [lastPage, setLastPage] = useState(1);
	const [searchPhrase, setSearchPhrase] = useState('');
	const [shouldSearch, setShouldSearch] = useState(false);

	const [selectedCategory, setSelectedCategory] = useState('all'); //todo
	const [selectedDietType, setSelectedDietType] = useState('all'); //todo

	const requestServer = useServerRequest();

	useEffect(() => {
		requestServer(
			'fetchSelectedProducts',
			searchPhrase,
			page,
			PAGINATION_LIMIT,
			selectedCategory,
			selectedDietType,
		).then(({ res: { products, links } }) => {
			setProducts(products);
			setLastPage(getLastPageFromLink(links));
		});
	}, [requestServer, page, shouldSearch, selectedCategory, selectedDietType]);

	const startDelayedSearch = useMemo(() => debounce(setShouldSearch, 2000), []);

	const onSearch = ({ target }) => {
		setSearchPhrase(target.value);
		startDelayedSearch(!shouldSearch);
	};

	const handleCategoryChange = (category) => {
		//todo
		setSelectedCategory(category);
		setPage(1); // Сбрасываем на первую страницу при смене категории
	};

	const handleDietTypeChange = (dietType) => {
		//todo
		setSelectedDietType(dietType);
		setPage(1); // Сбрасываем на первую страницу при смене типа диеты
	};

	const resetFilters = () => {
		//todo
		setSelectedCategory('all');
		setSelectedDietType('all');
		setSearchPhrase('');
		setPage(1);
	};

	return (
		<div className={className}>
			<div className="hero-section">
				<div className="search-overlay">
					<Search searchPhrase={searchPhrase} onChange={onSearch} />
				</div>
				<Carousel />
			</div>
			<div>
				<CategoryFilter
					selectedCategory={selectedCategory}
					selectedDietType={selectedDietType}
					onCategoryChange={handleCategoryChange}
					onDietTypeChange={handleDietTypeChange}
					onReset={resetFilters}
				/>

				{products.length > 0 ? (
					<div className="products-list">
						{products.map(
							({
								id,
								name,
								imageUrl,
								price,
								weightKg,
								category,
								dietType,
							}) => (
								<ProductCard
									key={id}
									id={id}
									name={name}
									imageUrl={imageUrl}
									price={price}
									weightKg={weightKg}
									category={category}
									dietType={dietType}
								/>
							),
						)}
					</div>
				) : (
					<div className="no-products-found">Статьи не найдены</div>
				)}
			</div>
			{lastPage > 1 && products.length > 0 && (
				<Pagination page={page} lastPage={lastPage} setPage={setPage} />
			)}
		</div>
	);
};

export const Main = styled(MainContainer)`
	display: flex;
	flex-direction: column;
	justify-content: space-between;

	& .hero-section {
		position: relative;
		width: 100%;
		height: 400px;
		overflow: hidden;
	}

	& .search-overlay {
		position: absolute;
		top: 5%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 10;
		width: 100%;
		max-width: 600px;
		padding: 0 20px;
		text-align: center;
	}

	& .products-list {
		display: flex;
		flex-wrap: wrap;
		padding: 20px 20px 80px;
		justify-content: center;
	}

	& .no-products-found {
		font-size: 18px;
		margin-top: 40px;
		text-align: center;
	}
`;
