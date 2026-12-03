import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { BASE_URL, getToken, jsonHeader, setName, setToken } from "../utils/utils"

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPass] = useState("")
    const [errMsg, setErrMsg] = useState("")
    const [errors, setErrors] = useState("")
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()

        setErrMsg("")
        setErrors([])

        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: "POST",
            headers: jsonHeader(false),
            body: JSON.stringify({
                email,
                password
            })
        })
        const data = await res.json()

        if (res.ok) {
            setName(data.data.name)
            setToken(data.data.token)
            navigate('/')
        }

        if (!res.ok) {
            setErrMsg(data.message)
        }

        if (res.status == 422) {
            setErrors(data.errors)
        }
    }

    useEffect(() => {
        document.title = "Login"

        if (getToken()) {
            navigate('/')
        }
    }, [])
    return (
        <>
            <div className="max-w-[768px] mx-auto">
                <header className="h-[80px] px-5 flex items-center justify-between">
                    <div className="flex items-center gap-5">

                        <h1 className="text-xl tracking-wide font-medium">Pintar<span className="font-bold text-green-500">Menabung</span></h1>

                    </div>
                    <nav className="flex gap-3">
                        <Link to={'/login'}>Login</Link>
                        <Link to={'/register'}>Register</Link>
                    </nav>
                </header>

                <main className="px-5 py-8 lg:p-10 bg-slate-900 border border-slate-800 rounded-tl-3xl rounded-tr-3xl shadow flex flex-col gap-10 h-[calc(100vh_-_80px)] overflow-y-auto">
                    <form onSubmit={e => handleLogin(e)} className="max-w-[500px] mx-auto w-full flex flex-col gap-5">
                        <h2 className="text-2xl font-semibold text-center">Login</h2>
                        {errMsg ? <p className="alert alert-danger">{errMsg}</p> : ""}

                        <div className="rounded-xl overflow-hidden">
                            <input onChange={e => setEmail(e.target.value)} id="email" type="email" placeholder="Email" className="form-input" name="email" />
                            {errors['email'] ? <p className=" text-danger">{errors['email']}</p> : ""}
                            <input onChange={e => setPass(e.target.value)} id="password" type="password" placeholder="Password" className="form-input" name="password" />
                            {errors['password'] ? <p>{errors['password']}</p> : ""}
                        </div>


                        <div>
                            <button type="submit" className="btn btn-lg w-full">
                                Login
                            </button>
                        </div>
                    </form>

                    <div className="text-center text-gray-300 mt-5">
                        Don't have an account? <Link to={'/register'} className="text-blue-400 hover:underline">Register</Link>
                    </div>
                </main>
            </div>
        </>
    )
}