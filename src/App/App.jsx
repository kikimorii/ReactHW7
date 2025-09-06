import { AppContext } from '../context/context';
import { useState } from 'react';
import { useInitialValues } from './initalContextValues';

export const App = () => {
    const initialValues = useInitialValues();
    console.log(initialValues);

    return (
        <AppContext>

        </AppContext>
    )
};