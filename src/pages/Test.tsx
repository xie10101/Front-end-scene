import { Form } from "react-router-dom"
import Context_test from "../components/Context_test"
import FormContext from "../store/context/formContext"
import {useContext} from 'react' 
import { useState } from "react" 
export default function Test() {
   


   const {name} = useContext(FormContext)
     
   const [namex,setNamex ] = useState(name)

   const handleSet = (name:string) => {
    setNamex(name)
   } 
   return (
   <FormContext.Provider value={{name:'zhangsan',isValid:true,handleSet:handleSet}}> 
   {/* 传递的是键值对形式  */}
     <div>
      <Context_test />
      <span>
        {namex}
      </span>
    </div>
   </FormContext.Provider>

  )
} 
