import { useEffect, useState } from "react"
import Navbar from "../assets/Navbar"
import { BASE_URL, formatCurrency, formatDate, getToken } from "../utils/utils"
import { Link } from "react-router-dom"

export default function Overview() {
    const [wallets, setWallets] = useState([])
    const [transactions, setTransactions] = useState([])
    const [formOpen, setFormOpen] = useState(false)
    const [transOpen, setTransOpen] = useState(false)

    const [name, setName] = useState("")
    const [currency_code, setCode] = useState("")
    const [currency, setCurrency] = useState([])

    const [wallet_id, setWalletId] = useState("")
    const [category_id, setCategoryId] = useState("")
    const [amount, setAmount] = useState("")
    const [note, setNote] = useState("")
    const [date, setDate] = useState("")
    const [categories, setCategories] = useState([])

    async function fetchWallet() {
        const res = await fetch(`${BASE_URL}/wallets`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            }
        })
        const data = await res.json()

        setWallets(data.data.wallets)


    }

    async function fetchTransactions() {
        const res = await fetch(`${BASE_URL}/transactions`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            }
        })
        const data = await res.json()

        setTransactions(data.data)


    }

    async function handleAddWallet(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/wallets`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
            body: JSON.stringify({
                name,
                currency_code,
            })
        })
        const data = await res.json()

        if (res.ok) {
            setFormOpen(false)
            fetchWallet()
        }


    }

    async function fetchCategories() {
        const res = await fetch(`${BASE_URL}/categories`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
        })
        const data = await res.json()

        setCategories(data.data.categories)

        console.log(data)
    }
    async function fetchCurrency() {
        const res = await fetch(`${BASE_URL}/currencies`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
        })
        const data = await res.json()

        setCurrency(data.data.currencies)


    }

    async function handleDeleteTrans(id) {
        let isConfirmed = confirm("do you want to delete this?")

        if (!isConfirmed) return

        const res = await fetch(`${BASE_URL}/transactions/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            }
        })
        const data = await res.json()

        if (res.ok) {
            fetchTransactions()
        }


    }

    async function handleAddTrans(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/transactions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
            body: JSON.stringify({
                wallet_id,
                category_id,
                amount,
                note,
                date
            })
        })
        const data = await res.json()

        if (res.ok) {
            setTransOpen(false)
            fetchWallet()
            fetchTransactions()
        }


    }

    useEffect(() => {
        document.title = "Overview"

        fetchWallet()
        fetchTransactions()
        fetchCurrency()
        fetchCategories()
    }, [])

    document.addEventListener("keydown", (e) => {
        if (e.altKey && e.key == "w") {
            setFormOpen(true)
        }

        if (e.altKey && e.key == "n") {
            setTransOpen(true)
        }

        if(e.key == "Escape"){
            if(formOpen){
                setFormOpen(false)
            } else if (transOpen){
                setTransOpen(false)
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
                            <h2 className="text-2xl font-semibold">Hi Budi👋</h2>
                            <p className="text-sm text-slate-400 mt-0.5">Let’s check where your money’s going and growing.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={() => setTransOpen(true)} className="btn">Add Transaction</button>
                        </div>
                    </div>

                    <div className="-mb-3">
                        <h3 className="text-xl font-medium mb-3">Balance</h3>
                        <div className="flex flex-nowrap overflow-x-auto gap-3 lg:gap-4 pb-3 lg:pb-5">
                            <button onClick={() => setFormOpen(true)} className="border border-slate-700 p-5 rounded-xl flex items-center justify-center aspect-[5/2] text-4xl font-light hover:bg-slate-800">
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
                                let showDate = i === 0 || item.date !== transactions[i - 1].date

                                return (
                                    <div key={i} onDoubleClick={() => handleDeleteTrans(item.id)} className="cursor-pointer flex lg:items-center justify-between border-b border-slate-700 py-3 lg:py-4 gap-3 text-lg">
                                        <div className="flex lg:items-center gap-3">
                                            <div className={`aspect-[1/1] h-[40px] flex items-center justify-center rounded-full ${item.category?.type == "EXPENSE" ? "bg-red-200" : "bg-green-200"}`}>
                                                {item.category?.icon}
                                            </div>
                                            <div>
                                                <div className="flex flex-col lg:flex-row lg:items-center lg:gap-3">
                                                    <div className="font-medium">
                                                        {item.category?.name}
                                                    </div>
                                                    <div className="text-slate-400 text-sm lg:text-[1rem]">
                                                        {item.wallet?.name}
                                                    </div>
                                                </div>
                                                <div className="text-slate-400 text-xs lg:text-sm">{item.note}</div>
                                            </div>
                                            {
                                                showDate && (
                                                    formatDate(item.date)
                                                )
                                            }
                                        </div>
                                        <div className="amount font-medium gap">
                                            {
                                                item.category?.type == "EXPENSE" ?
                                                    "-" + formatCurrency(item.wallet?.currency_code, item.amount)

                                                    :
                                                    "+" + formatCurrency(item.wallet?.currency_code, item.amount)


                                            }
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </main>

                {
                    formOpen == true ?
                        <div className="modal is-open">
                            <div className="modal-header">
                                <div></div>
                                <h3 className="text-lg">Add Wallet</h3>
                                <button onClick={() => setFormOpen(false)} className="modal-close">×</button>
                            </div>
                            <div className="modal-body">
                                <form onSubmit={e => handleAddWallet(e)} method="POST" className="flex flex-col gap-6">
                                    <div className="rounded-xl overflow-hidden">
                                        <select onChange={e => setCode(e.target.value)} name="currency_code" id="currency_code" className="form-input">
                                            <option value="" disabled>Select Currency</option>
                                            {
                                                currency?.map((item, i) => (
                                                    <option key={i} value={`${item.code}`}>{item.code}</option>
                                                ))
                                            }
                                        </select>
                                        <input onChange={e => setName(e.target.value)} type="text" id="name" name="name" className="form-input" placeholder="Wallet Name" />
                                    </div>

                                    <button type="submit" className="btn btn-lg w-full mt-4">
                                        Save
                                    </button>
                                </form>
                            </div>
                        </div>
                        : ""
                }

                {
                    transOpen == true ?
                        <div className="modal is-open">
                            <div className="modal-header">
                                <div></div>
                                <h3 className="text-lg">Add Transactions</h3>
                                <button onClick={() => setTransOpen(false)} className="modal-close">×</button>
                            </div>
                            <div className="modal-body">
                                <form onSubmit={e => handleAddTrans(e)} action="" method="POST" className="flex flex-col gap-6">
                                    <div className="rounded-xl overflow-hidden">
                                        <select onChange={e => setWalletId(e.target.value)} name="wallets" id="currency_code" className="form-input">
                                            <option value="" disabled>Select Wallet</option>
                                            {
                                                wallets.map((item, i) => (
                                                    <option key={i} value={item.id}>{item.name}</option>
                                                ))
                                            }
                                        </select>
                                        <select onChange={e => setCategoryId(e.target.value)} name="wallets" id="currency_code" className="form-input">
                                            <option value="" disabled>Select Category</option>
                                            {
                                                categories.map((item, i) => (
                                                    <option key={i} value={item.id}>{item.name}</option>
                                                ))
                                            }
                                        </select>
                                        <input type="number" onChange={e => setAmount(e.target.value)} className="form-input" placeholder="Amount" />
                                        <input type="date" onChange={e => setDate(e.target.value)} className="form-input" placeholder="Date" />
                                        <textarea placeholder="note" onChange={e => setNote(e.target.value)}></textarea>
                                    </div>

                                    <button type="submit" className="btn btn-lg w-full mt-4">
                                        Save
                                    </button>
                                </form>
                            </div>
                        </div> : ""
                }

            </div>

        </>
    )
}