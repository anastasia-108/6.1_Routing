import { updateTodo } from '../api';

export const toggleComplete = ({ id, title, completed }) => {
		return updateTodo({ id, title, completed });
	};
