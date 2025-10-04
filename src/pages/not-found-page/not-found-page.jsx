import { useNavigate } from 'react-router';
import styles from './not-found-page.module.css';
import { onGoBack } from '../../handlers';

export const NotFound = () => {
	const navigate = useNavigate();

	return (
		<>
			<button
				onClick={() => {
					onGoBack(navigate);
				}}
			>
				Назад
			</button>
			<div className={styles.wrapper}>
				<div className={styles.notFound}>Такая страница не существует</div>
			</div>
		</>
	);
};
