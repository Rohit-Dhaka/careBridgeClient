import {useContext, createContext, useState, useEffect } from "react";
import api from "../utils/api.js";


const AuthContext = createContext(null)


export const AuthContextProvider = ({children}) =>{
    const [accessToken, setAccessToken] = useState("");
   
   
     useEffect(() =>{
         const refreshToken = async () =>{
        try{
            const res = await api.post('auth/refresh-token' ,{},{withCredentials:true})            
            setAccessToken(res.data.accessToken)

        }
        catch(error){
            console.log(error)
        }
    }
    refreshToken();
    },[])

    console.log("accessToken",accessToken)
    const register = async (data)=>{
        try{
            const response = await api.post('auth/register' , data)
            return response;
        }
        catch(error){
            console.log(error)
        }
    }
    const emailVerify = async (data)=>{
        try{
            const response = await api.post('auth/verify' , data)
            return response;
        }
        catch(error){
            console.log(error)
        }
    }
       const userLogin = async (data)=>{
        try{
            const response = await api.post('auth/login' , data ,{withCredentials:true})
            setAccessToken(response.data.accessToken)
            return response;
        }
        catch(error){
            console.log(error)
        }
    }
     const passwordForgot = async (data)=>{
        try{
            const response = await api.post('auth/forgot-password' , data)                        
            return response;
        }
        catch(error){
            console.log(error)
            throw error;
        }
    }
        const OtpPasswordVerify = async (data)=>{
        try{
            const response = await api.post('auth/verify-forgot-password-otp' , data)                        
            return response;
        }
        catch(error){
            console.log(error)
            throw error;
        }
    }

          const passwordReset = async (data)=>{
        try{
            const response = await api.post('auth/reset-password' , data)                        
            return response;
        }
        catch(error){
            console.log(error)
            throw error;
        }
    }


    return(
    <AuthContext.Provider value={{register , emailVerify , userLogin , passwordForgot , OtpPasswordVerify , passwordReset} }>
        {children}
    </AuthContext.Provider>
   )
}

export const  useAuth = () => useContext(AuthContext)





