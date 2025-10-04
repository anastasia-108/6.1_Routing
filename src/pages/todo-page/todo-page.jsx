import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import styles from './todo-page.module.css';
import { readTodo } from '../../api';
import { todoSave, todoDelete, onGoBack } from '../../handlers';

export const TodoPage = () => {
	const [todo, setTodo] = useState(null);
	const [title, setTitle] = useState(todo ? todo.title : '');
	const { id } = useParams();
	const navigate = useNavigate();

	const onTodoSave = () => {
		todoSave({ id: todo.id, title, completed: todo.completed }).then(
			(updatedTodo) => {
				if (updatedTodo) {
					setTodo(updatedTodo);
				} else {
					setTodo('');
				}
				navigate('/');
			},
		);
	};

	const onTodoDelete = () => {
		todoDelete(id).then(() => {
			navigate('/');
		});
	};

	useEffect(() => {
		if (id === undefined) return;

		readTodo(id).then((loadedTodo) => {
			if (loadedTodo.title === undefined) {
				navigate('/404');
			}

			setTodo(loadedTodo);
			setTitle(loadedTodo.title);
		});
	}, [id, navigate]);

	return (
		<>
			<button
				onClick={() => {
					onGoBack(navigate);
				}}
			>
				Назад
			</button>
			<button onClick={onTodoSave}>Сохранить</button>
			<button onClick={onTodoDelete}>Удалить</button>
			<div className={styles.todo}>
				<textarea
					className={styles.todoTitle}
					value={title}
					onChange={({ target }) => setTitle(target.value)}
				/>
			</div>
		</>
	);
};
