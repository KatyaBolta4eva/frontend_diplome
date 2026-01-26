import { useMemo, useEffect, useState } from 'react';
import { useServerRequest } from '../../hooks';
import { Pagination, ProductCard, Search, Carousel, FiltersAndSort } from './components';
import { Loader } from '../../components';
import { debounce, getLastPageFromLink } from './utils';
import { PAGINATION_LIMIT } from '../../constants';
import styled from 'styled-components';

const MainContainer = ({ className }) => {
	const [products, setProducts] = useState([]);
	const [page, setPage] = useState(1);
	const [lastPage, setLastPage] = useState(1);
	const [searchPhrase, setSearchPhrase] = useState('');
	const [shouldSearch, setShouldSearch] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	const [selectedCategory, setSelectedCategory] = useState('all');
	const [selectedDietType, setSelectedDietType] = useState('all');
	const [selectedSort, setSelectedSort] = useState('default');

	const requestServer = useServerRequest();

	useEffect(() => {
		setIsLoading(true);
		requestServer(
			'fetchSelectedProducts',
			searchPhrase,
			page,
			PAGINATION_LIMIT,
			selectedCategory,
			selectedDietType,
			selectedSort,
		)
			.then(({ res: { products, links } }) => {
				let sortedProducts = [...products];
				switch (selectedSort) {
					case 'price-low-high':
						sortedProducts.sort(
							(a, b) => parseFloat(a.price) - parseFloat(b.price),
						);
						break;
					case 'price-high-low':
						sortedProducts.sort(
							(a, b) => parseFloat(b.price) - parseFloat(a.price),
						);
						break;
					default:
						break;
				}

				setProducts(products);
				setLastPage(getLastPageFromLink(links));
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, [
		requestServer,
		page,
		shouldSearch,
		selectedCategory,
		selectedDietType,
		selectedSort,
	]);

	const startDelayedSearch = useMemo(() => debounce(setShouldSearch, 2000), []);

	const onSearch = ({ target }) => {
		setSearchPhrase(target.value);
		startDelayedSearch(!shouldSearch);
	};

	const handleCategoryChange = (category) => {
		setSelectedCategory(category);
		setPage(1);
	};

	const handleDietTypeChange = (dietType) => {
		setSelectedDietType(dietType);
		setPage(1);
	};

	const handleSortChange = (sortValue) => {
		setSelectedSort(sortValue);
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
				<FiltersAndSort
					selectedCategory={selectedCategory}
					selectedDietType={selectedDietType}
					onCategoryChange={handleCategoryChange}
					onDietTypeChange={handleDietTypeChange}
					selectedSort={selectedSort}
					onSortChange={handleSortChange}
				/>

				{isLoading ? (
					<div className="loader-container">
						<Loader />
					</div>
				) : products.length > 0 ? (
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
					<div className="no-products-found">Товары не найдены</div>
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
