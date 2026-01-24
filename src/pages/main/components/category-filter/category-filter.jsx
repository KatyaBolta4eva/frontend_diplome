import { FilterButton } from '../../../../components';
import styled from 'styled-components';

const CategoryFilterContainer = ({
	className,
	selectedCategory,
	selectedDietType,
	onCategoryChange,
	onDietTypeChange,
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
				<div className="filter-buttons">
					{categories.map(({ value, label }) => (
						<FilterButton
							key={value}
							className={selectedCategory === value ? 'active' : ''}
							onClick={() => onCategoryChange(value)}
						>
							{label}
						</FilterButton>
					))}
				</div>
			</div>

			<div className="filter-section">
				<div className="filter-buttons">
					{dietTypes.map(({ value, label }) => (
						<FilterButton
							key={value}
							className={selectedDietType === value ? 'active' : ''}
							onClick={() => onDietTypeChange(value)}
						>
							{label}
						</FilterButton>
					))}
				</div>
			</div>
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

	.filter-buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
`;
