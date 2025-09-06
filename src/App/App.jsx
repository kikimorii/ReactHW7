import { AppContext } from '../context/context';
import { useEffect } from 'react';
import { useInitialValues } from './initalContextValues';

const SERVER_URL = "http://localhost:3000/todos";

export const App = () => {
    const initialValues = useInitialValues();
    const { data, functions } = initialValues;

    useEffect(() => {
        functions.setTodos(SERVER_URL);
    }, []);

    useEffect(() => {
        console.log(data);
    }, [data.todos]);

    return (
        <AppContext value={initialValues}>
            
        </AppContext>
    )
};