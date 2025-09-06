const ConfirmButton = ({ handleClick, isDisable }) => {
    return (
        <button onClick={handleClick} type="button" disabled={isDisable}>
            Добавить
        </button>
    )
}

export { ConfirmButton };