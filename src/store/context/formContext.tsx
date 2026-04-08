//尝试使用 useContext 来管理表单状态 

import React, { createContext, useState, useContext } from 'react'; 


interface FormContextType { 
         
name?: string;
isValid?: boolean; 
handleSet?:(name:string)=>void;
}    


const FormContext = createContext<FormContextType>(
    {
        name: '',
        isValid: false,
        handleSet: (name:string) => {},
    }
);
export default FormContext;  

