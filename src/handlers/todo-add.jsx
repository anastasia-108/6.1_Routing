import { createTodo } from '../api';

export const todoAdd = () => {
	return createTodo({ title: 'Новая задача', completed: false });
};
