import styles from './App.module.css';
import { Routes, Route } from 'react-router-dom';
import { MainPage, TodoPage, NotFound } from '../../pages';

export const App = () => {
	return (
		<div className={styles.app}>
			<Routes>
				<Route path="/" element={<MainPage />}/>
				<Route path="/todo/:id" element={<TodoPage />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
		</div>
	);
};
