import { updateTodo, deleteTodo } from '../api';

export const todoSave = ({ id, title, completed }) => {
	if (title.trim().length === 0) {
		return deleteTodo(id).then(() => null);
	} else {
		return updateTodo({ id, title, completed });
	}
};
