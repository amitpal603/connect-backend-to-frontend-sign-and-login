import React, { createContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

export const Account = createContext()
function Context({children}) {
    const [formData,setFormData] = useState()
    const {register,handleSubmit,reset} = useForm()
     const navigate = useNavigate()

    const HandleFormData = (data) => {
        setFormData(data)
        reset()
    }
    const submitForm = async() => {
       try {
         const response = await fetch('http://localhost:3000/user/register',{
            method: 'POST',
            headers :{
                "Content-Type":'application/json'
            },
            body : JSON.stringify(formData)
        })
        console.log(response);
        if(response.ok){
            navigate('/')
        }
       } catch (error) {
        console.log("register",error);
        
       }
        
    }
    useEffect(() => {
        submitForm()
    },[submitForm])
    const Store = {
        HandleFormData,register,handleSubmit,formData
    }
  return <Account.Provider value={Store}>{children}</Account.Provider>
}

export default Context
