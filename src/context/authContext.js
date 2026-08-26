"use client";
import api from "@/service/api";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";


const AuthContext = createContext();

export function AuthProvider({children}){
    const[user,setUser] = useState({});
    const router = useRouter();
    const[isAuthenticated,setIsAuthenticated] = useState(false);
    // this function is usefull to check user is already loged in or not 
    const handleAuth = async ()=>{
        const token = localStorage.getItem("access");
            if (!token) {
                console.log("no access token");
                setIsAuthenticated(false);
                    setUser({});
                return;
                }
            try{
                const decoded = jwtDecode(token)
                const expiry_date = decoded.exp
                const current_time = Date.now()/1000
                if(expiry_date < current_time){
                    console.log("token has Expired");
                    toast.error("token has expired");
                    localStorage.removeItem("access");

                    setIsAuthenticated(false);
                    setUser({});
                    return ;
                }
                setIsAuthenticated(true);

                const res = await api.get("/auth/getuser");

                    setUser(res.data);

            }catch(err){
                localStorage.removeItem("access");
                setIsAuthenticated(false);
                toast.error("Server down Please try again later");
                setUser({});

            }
    }

     
    useEffect(()=>{
        handleAuth();

    },[])

    const logout = () => {
        localStorage.removeItem("access");
        setUser(null);
        setIsAuthenticated(false);
        router.push("/");
    };

    // const authValue = {isAuthenticated,setIsAuthenticated,user}

    return(
        <AuthContext.Provider value={{user,setUser,isAuthenticated,setIsAuthenticated,logout}}>
            {children}
        </AuthContext.Provider>
    )
    
    
}
export const useAuth = ()=>{
    return useContext(AuthContext);
}