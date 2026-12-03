import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { BASE_URL, getToken, setToken } from "../utils/utils"

export default function Register() {
    const [email, setEmail] = useState("")
    const [full_name, setFullnm] = useState("")
    const [password, setPass] = useState("")
    const [errors, setErrors] = useState([])
    const [errMsg, setErrMsg] = useState("")
    const navigate = useNavigate()

    async function handleRegister(e) {
        e.preventDefault()

        setErrors([])
        setErrMsg("")
        const res = await fetch(`${BASE_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
            body: JSON.stringify({
                email,
                password,
                full_name
            })
        })
        const data = await res.json()

        if (!res.ok) {
            setErrMsg(data.message)
        }

        if (res.status == 422) {
            setErrors(data.errors)
        }

        if (res.ok) {
            setToken(data.data.token)
            navigate('/')
        }

        console.log(data)
    }
            console.log(getToken())


    useEffect(() => {
        document.title = "Register"

        if (getToken()) {
            navigate('/')
        }
    }, [])
    return (
        <>
            <div class="max-w-[768px] mx-auto">
                  <header class="h-[80px] px-5 flex items-center justify-between">
                    <div class="flex items-center gap-5">
                        <Link to={'/'}>
                            <h1 class="text-xl tracking-wide font-medium">Pintar<span class="font-bold text-green-500">Menabung</span></h1>
                        </Link>
                    </div>
                    <nav class="flex gap-3">
                        <Link to={'/login'}>Login</Link>
                        <Link to={'/register'}>Register</Link>
                    </nav>
                </header>

                <main class="px-5 py-8 lg:p-10 bg-slate-900 border border-slate-800 rounded-tl-3xl rounded-tr-3xl shadow flex flex-col gap-10 h-[calc(100vh_-_80px)] overflow-y-auto">
                    <form onSubmit={e => handleRegister(e)} method="POST" class="max-w-[500px] mx-auto w-full flex flex-col gap-5">
                        <h2 class="text-2xl font-semibold text-center">Register</h2>
                        {
                            errMsg ?
                                <p className="alert alert-danger">{errMsg}</p>
                                : ""
                        }

                        <div class="rounded-xl overflow-hidden">
                            <input id="name" onChange={e => setFullnm(e.target.value)} type="text" placeholder="Name" class="form-input" name="name" />
                            <p className="text-danger">{errors['full_name'] && errors['full_name']}</p>
                            <input onChange={e => setEmail(e.target.value)} id="email" type="email" placeholder="Email" class="form-input" name="email" />
                            <p className="text-danger">{errors['email'] && errors['email']}</p>
                            <input id="password" onChange={e => setPass(e.target.value)} type="password" placeholder="Password" class="form-input" name="password" />
                            <p className="text-danger">{errors['password'] && errors['password']}</p>
                        </div>

                        <div>
                            <button type="submit" class="btn btn-lg w-full">
                                Register
                            </button>
                        </div>
                    </form>

                    <div class="text-center text-gray-300 mt-5">
                        Already registered? <Link to={'/login'} class="text-blue-400 hover:underline">Login</Link>
                    </div>
                </main>
            </div>

        </>
    )
}