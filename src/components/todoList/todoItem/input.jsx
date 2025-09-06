const Input = ({ inputValue, setInputValue }) => {
    return (
        <input
            type="text"
            value={inputValue}
            onChange={({ target }) => setInputValue(target.value)}
        />
    )
}

export { Input };