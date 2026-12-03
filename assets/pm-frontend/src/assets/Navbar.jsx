import { Link, useNavigate } from "react-router-dom"
import { BASE_URL, getToken, removeToken } from "../utils/utils"
import { useEffect, useState } from "react"

export default function Navbar() {
    const navigate = useNavigate()

    async function handleLogout() {
        const res = await fetch(`${BASE_URL}/auth/logout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            }
        })
        const data = await res.json()

        if(res.ok){
            removeToken()
            navigate('/login')
        }

        console.log(data)
    }

    useEffect(()=>{
        if(!getToken()){
            navigate('/login')
        }
    },[])
    return (
        <>
            <header className="h-[80px] px-5 flex items-center justify-between">
                <div className="flex items-center gap-5">
                    <Link to={'/'}>
                        <h1 className="text-xl tracking-wide font-medium">Pintar<span className="font-bold text-green-500">Menabung</span></h1>
                    </Link>
                </div>
                <nav className="flex gap-3">
                    <button onClick={()=>handleLogout()}>Logout</button>
                </nav>
            </header>
        </>
    )
}