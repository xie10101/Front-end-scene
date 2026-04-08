
import React, { useEffect } from 'react'; 
import { useContext } from 'react';
import FormContext  from '../store/context/formContext'; 
 
export default function Context_test() { 

    const formContext = useContext(FormContext);
     useEffect(() => { 
        formContext?.handleSet?.('123');
    }, []);
return ( 

     <>
        <h1>Context_test</h1> 
        <span>{formContext?.name}</span>
     </>
)
}