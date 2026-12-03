import { useEffect, useState } from "react"
import Navbar from "../assets/Navbar"
import { BASE_URL, formatCurrency, formatDate, getName, getToken, jsonHeader } from "../utils/utils"
import { Link, useNavigate } from "react-router-dom"

export default function Overview() {
    const [wallets, setWallets] = useState([])
    const [transactions, setTransactions] = useState([])

    const [walletOpen, setWalletOpen] = useState(false)
    const [transOpen, setTransOpen] = useState(false)

    //wallet form
    const [currencies, setCurrencies] = useState([])
    const [name, setName] = useState("")
    const [currency_code, setCode] = useState("")

    //transaction form
    const [wallet_id, setWalletId] = useState("")
    const [category_id, setCatId] = useState("")
    const [amount, setAmount] = useState("")
    const [note, setNote] = useState("")
    const [date, setDate] = useState("")
    const [categories, setCategories] = useState([])

    //navigate
    const navigate = useNavigate()

    async function fetchWallets() {
        const res = await fetch(`${BASE_URL}/wallets`, {
            method: "GET",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        if (res.ok) {
            setWallets(data.data.wallets)
        }
    }

    async function fetchTransactions() {
        const res = await fetch(`${BASE_URL}/transactions`, {
            method: "GET",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        if (res.ok) {
            setTransactions(data.data)
        }
    }

    async function fetchCategories() {
        const res = await fetch(`${BASE_URL}/categories`, {
            method: "GET",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        if (res.ok) {
            setCategories(data.data.categories)
        }
    }

    async function fetchCurrencies() {
        const res = await fetch(`${BASE_URL}/currencies`, {
            method: "GET",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        if (res.ok) {
            setCurrencies(data.data.currencies)
        }
    }

    async function handleAddWallet(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/wallets`, {
            method: "POST",
            headers: jsonHeader(true),
            body: JSON.stringify({
                name,
                currency_code
            })
        })
        const data = await res.json()

        if (res.ok) {
            fetchWallets()
            setWalletOpen(false)
        }
    }

    async function handleAddTrans(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/transactions`, {
            method: "POST",
            headers: jsonHeader(true),
            body: JSON.stringify({
                category_id,
                wallet_id,
                amount,
                note,
                date
            })
        })
        const data = await res.json()

        if (res.ok) {
            fetchWallets()
            fetchTransactions()
            setTransOpen(false)
        }

        console.log(data)
    }

    async function handleDeleteTrans(id) {
        let confimed = confirm("do you want to delete this?")
        if (!confimed) return

        const res = await fetch(`${BASE_URL}/transactions/${id}`, {
            method: "DELETE",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        fetchTransactions()
        fetchWallets()
    }

    useEffect(() => {
        document.title = "Overview"

        fetchWallets()
        fetchTransactions()
        fetchCurrencies()
        fetchCategories()
    }, [])

    useEffect(()=>{
        if(!getToken()){
            navigate('/login')
        }
    },[])
    
    document.addEventListener("keydown",(e)=>{
        if(e.altKey && e.key == "w"){
            setWalletOpen(true)
        }

        if(e.altKey && e.key == "n"){
            setTransOpen(true)
        }

        if(e.key == "Escape"){
            if(transOpen){
                setTransOpen(false)
            }
            if(walletOpen){
                setWalletOpen(false)
            }
        }
    })
    return (
        <>
            <div className="max-w-[768px] mx-auto">
                <Navbar></Navbar>
                <main className="px-5 py-8 lg:p-10 bg-slate-900 border border-slate-800 rounded-tl-3xl rounded-tr-3xl shadow flex flex-col gap-10 h-[calc(100vh_-_80px)] overflow-y-auto">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                        <div>
                            <h2 className="text-2xl font-semibold">Hi {getName()}👋</h2>
                            <p className="text-sm text-slate-400 mt-0.5">Let’s check where your money’s going and growing.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="btn" onClick={() => setTransOpen(true)}>Add Transaction</button>
                        </div>
                    </div>

                    <div className="-mb-3">
                        <h3 className="text-xl font-medium mb-3">Balance</h3>
                        <div className="flex flex-nowrap overflow-x-auto gap-3 lg:gap-4 pb-3 lg:pb-5">
                            <button onClick={() => setWalletOpen(true)} className="border border-slate-700 p-5 rounded-xl flex items-center justify-center aspect-[5/2] text-4xl font-light hover:bg-slate-800">
                                +
                            </button>
                            {
                                wallets.map((item, i) => (
                                    <Link key={i} to={`/wallets/${item.id}`} className="p-5 border border-slate-700 rounded-xl inline-block pe-12 whitespace-nowrap hover:bg-slate-800">
                                        <div className="font-medium text-slate-400 mb-1.5">{item.name}</div>
                                        <div className="font-semibold amount line-clamp-1 text-2xl lg:text-3xl">{formatCurrency(item.currency_code, item.balance)}</div>
                                    </Link>
                                ))
                            }

                        </div>
                    </div>

                    <div className="w-full max-w-[700px]">
                        <h3 className="text-xl font-medium">Recent Transactions</h3>
                        {
                            transactions.map((item, i) => {
                                const showDate = i == 0 || item.date != transactions[i - 1].date
                                return (
                                    <div key={i} onDoubleClick={() => handleDeleteTrans(item.id)} className="cursor-pointer flex lg:items-center justify-between border-b border-slate-700 py-3 lg:py-4 gap-3 text-lg">
                                        <div className="flex lg:items-center gap-3">
                                            <div className={`aspect-[1/1] h-[40px] flex items-center justify-center ${item.category.type == "EXPENSE" ? "bg-red-200" : "bg-green-200"} rounded-full`}>
                                                {item.category?.icon}
                                            </div>
                                            <div>
                                                <div className="flex flex-col lg:flex-row lg:items-center lg:gap-3">
                                                    <div className="font-medium">
                                                        {item.category.name}
                                                    </div>
                                                    <div className="text-slate-400 text-sm lg:text-[1rem]">
                                                        {item.wallet?.name}
                                                    </div>
                                                </div>
                                                <div className="text-slate-400 text-xs lg:text-sm">{item.note}</div>
                                            </div>
                                        </div>
                                        <div className="amount font-medium">
                                            {
                                                item.category.type == "EXPENSE"
                                                    ? "-" + formatCurrency(item.wallet.currency_code, item.amount)
                                                    : "+" + formatCurrency(item.wallet.currency_code, item.amount)
                                            }
                                            <p>{showDate && formatDate(item.date)}</p>

                                        </div>
                                    </div>
                                )

                            })
                        }
                    </div>
                </main>

                {
                    walletOpen && <div class="modal is-open">
                        <div class="modal-header">
                            <div></div>
                            <h3 class="text-lg">Add Wallet</h3>
                            <button class="modal-close" onClick={() => setWalletOpen(false)}>×</button>
                        </div>
                        <div class="modal-body">
                            <form onSubmit={e => handleAddWallet(e)} class="flex flex-col gap-6">
                                <div class="rounded-xl overflow-hidden">
                                    <select onChange={e => setCode(e.target.value)} name="currency_code" id="currency_code" class="form-input">
                                        <option value="" disabled>Select Currency</option>
                                        {
                                            currencies.map((item, i) => (
                                                <option key={i} value={item.code}>{item.code}</option>
                                            ))
                                        }
                                        <option value="IDR">IDR</option>
                                    </select>
                                    <input onChange={e => setName(e.target.value)} type="text" id="name" name="name" class="form-input" placeholder="Wallet Name" />
                                </div>

                                <button type="submit" class="btn btn-lg w-full mt-4">
                                    Save
                                </button>
                            </form>
                        </div>
                    </div>
                }

                {
                    transOpen && <div class="modal is-open">
                        <div class="modal-header">
                            <div></div>
                            <h3 class="text-lg">Add Transaction</h3>
                            <button class="modal-close" onClick={() => setTransOpen(false)}>×</button>
                        </div>
                        <div class="modal-body">
                            <form onSubmit={e => handleAddTrans(e)} class="flex flex-col gap-6">
                                <div class="rounded-xl overflow-hidden">
                                    <select onChange={e => setWalletId(e.target.value)} name="wallet_id" id="currency_code" class="form-input">
                                        <option value="" disabled>Select Wallet</option>
                                        {
                                            wallets.map((item, i) => (
                                                <option key={i} value={item.id}>{item.name}</option>
                                            ))
                                        }
                                    </select>
                                    <select onChange={e => setCatId(e.target.value)} name="category_id" id="currency_code" class="form-input">
                                        <option value="" disabled>Select Categories</option>
                                        {
                                            categories.map((item, i) => (
                                                <option key={i} value={item.id}>{item.name}</option>
                                            ))
                                        }
                                    </select>
                                    <input onChange={e => setAmount(e.target.value)} type="number" id="name" name="name" class="form-input" placeholder="Amount" />
                                    <input onChange={e => setDate(e.target.value)} type="date" id="name" name="name" class="form-input" placeholder="Date" />
                                    <textarea onChange={e => setNote(e.target.value)} class="form-input" placeholder="Note" />
                                </div>

                                <button type="submit" class="btn btn-lg w-full mt-4">
                                    Save
                                </button>
                            </form>
                        </div>
                    </div>
                }
            </div>
        </>
    )
}