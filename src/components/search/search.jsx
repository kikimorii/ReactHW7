import { useContext, useState } from 'react';
import { AppContext } from '../../context';
import { ConfirmButton, FilterButton, Input, ResetButton } from './';
import { SERVER_URL } from '../../utils';

const Search = () => {
    const { data, functions } = useContext(AppContext);
    const [inputValue, setInputValue] = useState(data.options.searchPhrase);

    return (
        <>
            <Input inputValue={inputValue} setInputValue={setInputValue} />
            <ResetButton handleClick={() => {
                functions.setIsSorted(false);
                functions.setSearchPhrase("");
                functions.getFilteredTodos(SERVER_URL, false, "");
                setInputValue("");
            }} />
            <FilterButton handleClick={() => {
                const newValue = !data.options.isSorted;
                functions.setIsSorted(newValue);
                functions.getFilteredTodos(SERVER_URL, newValue, inputValue);
            }} />
            <ConfirmButton handleClick={() =>
                functions.getFilteredTodos(SERVER_URL, data.options.isSorted, inputValue)
            } />
        </>
    )
};


export { Search };