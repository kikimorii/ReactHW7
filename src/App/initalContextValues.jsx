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

    const contextFunctions = {
        setTodos: () => { }, // установка полностью нового todoList'а, например при запросе с сервера
        setNewTodo: () => { }, // добавление нового todoItem'а
        deleteTodo: () => { }, // удаление определённого todoItem'а
        updateTodo: () => { }, // изменение todoItem'а
        setSearchPhrase: () => { }, // установка поисковой фразы
        setIsSorted: () => { }, // изменение параметра сортировки
        setIsChangedTodos: () => { }, // менялся ли лист, установка нового параметра
    };

    return {
        date: initialData ,
        functions: contextFunctions,
    };
}