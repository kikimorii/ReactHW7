import { AppContext } from '../context';
import { useEffect } from 'react';
import { useInitialValues } from '../hooks/useInitialValues';
import { TodoList } from '../components/todoList';
import { NewTodoItem } from '../components/newTodoItem';
import { SERVER_URL } from '../utils';

export const App = () => {
    const initialValues = useInitialValues();
    const { data, functions } = initialValues;

    useEffect(() => {
        functions.setTodos(SERVER_URL);
    }, []);

    return (
        <AppContext value={initialValues}>
            <NewTodoItem />
            <TodoList />
        </AppContext>
    )
};