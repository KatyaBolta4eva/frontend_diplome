import styled from 'styled-components';

const CategoryFilterContainer = ({
	className,
	selectedCategory,
	selectedDietType,
	onCategoryChange,
	onDietTypeChange,
	onReset,
}) => {
	const categories = [
		{ value: 'all', label: 'Все товары' },
		{ value: 'cat', label: 'Для кошек' },
		{ value: 'dog', label: 'Для собак' },
	];

	const dietTypes = [
		{ value: 'all', label: 'Все рационы' },
		{ value: 'regular', label: 'Полноценный рацион' },
		{ value: 'vet', label: 'Ветдиета' },
	];

	return (
		<div className={className}>
			<div className="filter-section">
				{/* <h3>Категория:</h3> */}
				<div className="filter-buttons">
					{categories.map(({ value, label }) => (
						<button
							key={value}
							className={`filter-btn ${selectedCategory === value ? 'active' : ''}`}
							onClick={() => onCategoryChange(value)}
						>
							{label}
						</button>
					))}
				</div>
			</div>

			<div className="filter-section">
				{/* <h3>Тип рациона:</h3> */}
				<div className="filter-buttons">
					{dietTypes.map(({ value, label }) => (
						<button
							key={value}
							className={`filter-btn ${selectedDietType === value ? 'active' : ''}`}
							onClick={() => onDietTypeChange(value)}
						>
							{label}
						</button>
					))}
				</div>
			</div>

			{/* <button className="reset-btn" onClick={onReset}>
				Сбросить фильтры
			</button> */}
		</div>
	);
};

export const CategoryFilter = styled(CategoryFilterContainer)`
	display: flex;
	flex-direction: column;
	gap: 15px;
	margin: 20px 0;
	padding: 20px;

	.filter-section {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.filter-section h3 {
		margin: 0;
		font-size: 16px;
		color: #333;
	}

	.filter-buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.filter-btn {
		padding: 8px 16px;
		border: 2px solid #ddd;
		border-radius: 20px;
		background-color: white;
		cursor: pointer;
		transition: all 0.3s ease;
		font-size: 14px;

		&:hover {
			border-color: pink;
		}

		&.active {
			background-color: pink;
			color: white;
			border-color: pink;
		}
	}

	.reset-btn {
		align-self: flex-start;
		padding: 8px 16px;
		background-color: #ff6b6b;
		color: white;
		border: none;
		border-radius: 20px;
		cursor: pointer;
		transition: background-color 0.3s ease;

		&:hover {
			background-color: #ff5252;
		}
	}
`;
