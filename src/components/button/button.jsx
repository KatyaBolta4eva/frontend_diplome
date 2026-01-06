import styled from 'styled-components';

const ButtonContainer = ({ children, className, width, ...props }) => {
	return (
		<button className={className} {...props}>
			{children}
		</button>
	);
};

export const Button = styled(ButtonContainer)`
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: 16px;
	width: ${({ width = '100%' }) => width};
	height: 35px;
	padding: 0 24px;
	border: 1px solid #A9A9A9;
	background-color: ${({ backgroundсolor = '#eee' }) => backgroundсolor};
	color: ${({ color = '#000000' }) => color};
	border-radius: 20px;



	&: hover {
		cursor: ${({ disabled }) => (disabled ? 'default' : 'pointer')};
	}
`;

