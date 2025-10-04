import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './main-page.module.css';
import { MainControlPanel } from '../../components';
import { readTodos } from '../../api';
import { todoAdd, toggleComplete, todoSave } from '../../handlers';

export const MainPage = () => {
	const [todos, setTodos] = useState([]);
	const [newTitle, setNewTitle] = useState('Новая задача');
	const [todoNumberToCreate, setTodoNumberToCreate] = useState(null);
	const [isSortingEnable, setIsSortingEnable] = useState(false);
	const [searchPhrase, setSearchPhrase] = useState('');

	const onTodoAdd = () => {
		todoAdd().then((newTodo) => {
			setTodos((prev) => [...prev, newTodo]);
			setTodoNumberToCreate(newTodo.id);
			setNewTitle('Новая задача');
		});
	};

	const onToggleComplete = (id, title, newCompleted) => {
		toggleComplete({ id, title, completed: newCompleted }).then((updatedTodo) => {
			if (updatedTodo) {
				setTodos((prev) =>
					prev.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo)),
				);
			}
		});
	};

	const onTodoSave = (id, title, completed) => {
		todoSave({ id, title, completed }).then((updatedTodo) => {
			setTodos((prev) => {
				if (updatedTodo) {
					return prev.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo));
				} else {
					return prev.filter((todo) => todo.id !== id);
				}
			});
			setTodoNumberToCreate(null);
			setNewTitle('Новая задача')
		});
	};

	const filteredTodosOnSearchPhrase = todos.filter((todo) =>
		todo.title?.toLowerCase().includes(searchPhrase.toLowerCase()),
	);

	const displayedTodos = isSortingEnable
		? [...filteredTodosOnSearchPhrase].sort((a, b) =>
				a.title.toUpperCase().localeCompare(b.title.toUpperCase()),
			)
		: filteredTodosOnSearchPhrase;

	useEffect(() => {
		readTodos().then((loadedTodos) => setTodos(loadedTodos));
	}, []);

	return (
		<>
			<MainControlPanel
				onTodoAdd={onTodoAdd}
				searchPhrase={searchPhrase}
				setSearchPhrase={setSearchPhrase}
				isSortingEnable={isSortingEnable}
				setIsSortingEnable={setIsSortingEnable}
			/>
			<div>
				{displayedTodos.map(({ id, title, completed }) => (
					<div className={styles.todo} key={id}>
						<input
							className={styles.checkbox}
							type="checkbox"
							checked={completed}
							onChange={({ target }) =>
								onToggleComplete(id, title, target.checked)
							}
						/>
						{todoNumberToCreate === id ? (
							<>
								<input
									type="text"
									placeholder="Введите текст новой задачи"
									value={newTitle}
									onChange={({ target }) => {
										setNewTitle(target.value);
									}}
								/>
								<button
									onClick={() => {
										onTodoSave(id, newTitle, completed);
									}}
								>
									Сохранить
								</button>
							</>
						) : (
							<Link to={`/todo/${id}`} className={styles.title}>
								{title}
							</Link>
						)}
					</div>
				))}
			</div>
		</>
	);
};
