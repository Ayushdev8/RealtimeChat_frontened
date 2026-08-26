"use client"
import { useAuth } from "@/context/authContext"
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const ProtectedRouteCom = ({children})=>{
    const { isAuthenticated }  = useAuth();
    const [loading,setLoading] = useState(true);
    const router = useRouter();

    useEffect(()=>{
        if(!isAuthenticated){
            
            router.push("/login");
            
        }
        setLoading(false);

    },[isAuthenticated,router])

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                Loading...
            </div>
        );
    }
    return children
}
export default ProtectedRouteCom 