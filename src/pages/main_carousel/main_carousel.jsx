import { Carousel } from '../../components/carousel/carousel';
import styled from 'styled-components';

const MainContainerCarousel = ({ className }) => {
	return (
		<div className={className}>
			<Carousel />
		</div>
	);
};

export const MainCarousel = styled(MainContainerCarousel)`
	display: flex;
	flex-direction: column;
	justify-content: space-between;

	& .post-list {
		display: flex;
		flex-wrap: wrap;
		padding: 20px 20px 80px;
	}

	& .no-post-found {
		font-size: 18px;
		margin-top: 40px;
		text-align: center;
	}
`;
