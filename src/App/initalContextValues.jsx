import { useState } from "react"

export const useInitialValues = () => {
    const [initialData, setInitialData] = useState({
        todos: [],
        options: {
            isSorted: false,
            searchPhrase: "",
            isChangedTodos: false,
        },
    });

    const setTodos = async (url) => {
        const response = await fetch(url);
        const loadedData = await response.json();
        setInitialData(prev => ({ ...prev, todos: loadedData }));
    };

    const setNewTodo = async (url, data) => {
        const response = fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        const newTodo = await response.json();
        setInitialData(prev => ({ ...prev, todos: [...prev.todos, newTodo] }));
    };

    const deleteTodo = async (url, id) => {
        await fetch(`${url}/${id}`, {
            method: 'DELETE'
        });
        setInitialData(prev => ({ ...prev, todos: prev.todos.filter((todo) => todo.id !== id) }))
    };

    const updateTodo = async (url, id, data) => {
        await fetch(`${url}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        setInitialData(prev => ({ ...prev, todos: prev.todos.map(todo => todo.id === id ? { id, ...data } : todo) }))
    };

    const setSearchPhrase = (value) => {
        setInitialData(prev => ({ ...prev, options: { ...prev.options, searchPhrase: value } }))
    }

    const setIsSorted = (value) => {
        setInitialData(prev => ({ ...prev, options: { ...prev.options, isSorted: value } }));
    };

    const setIsChangedTodos = (value) => {
        setInitialData(prev => ({ ...prev, options: { ...prev.options, isChangedTodos: value } }));
    };

    const contextFunctions = {
        setTodos: setTodos, // установка полностью нового todoList'а, например при запросе с сервера
        setNewTodo: setNewTodo, // добавление нового todoItem'а
        deleteTodo: deleteTodo, // удаление определённого todoItem'а
        updateTodo: updateTodo, // изменение todoItem'а
        setSearchPhrase: setSearchPhrase, // установка поисковой фразы
        setIsSorted: setIsSorted, // изменение параметра сортировки
        setIsChangedTodos: setIsChangedTodos, // менялся ли лист, установка нового параметра
    };

    return {
        data: initialData,
        functions: contextFunctions,
    };
}