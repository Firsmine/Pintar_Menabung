import { useEffect, useState } from "react"
import Navbar from "../assets/Navbar"
import { Link, useNavigate, useParams } from "react-router-dom"
import { BASE_URL, formatCurrency, formatDate, jsonHeader, monthNames } from "../utils/utils"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Wallet() {
    const navigate = useNavigate()
    const params = useParams()
    const [wallet, setWallet] = useState({})
    const [transactions, setTransactions] = useState([])

    //check open
    const [transOpen, setTransOpen] = useState(false)
    const [transferOpen, setTransferOpen] = useState(false)

    //filtering
    const [year, setYear] = useState("")
    const [month, setMonth] = useState("")

    //edit wallet name
    const [editName, setEditName] = useState("")
    const [isEditName, setIsEditName] = useState(false)

    //transaction form
    const [wallets, setWallets] = useState([])
    const [wallet_id, setWalletId] = useState("")
    const [category_id, setCatId] = useState("")
    const [amount, setAmount] = useState("")
    const [note, setNote] = useState("")
    const [date, setDate] = useState("")
    const [categories, setCategories] = useState([])

    //transfer form
    const [wallet_to_id, setWalletTo] = useState("")
    const [wallet_from_id, setWalletFrom] = useState("")
    const [category_from_id, setCatFrom] = useState("")
    const [category_to_id, setCatTo] = useState("")
    const [note_to, setNoteTo] = useState("")
    const [note_from, setNoteFrom] = useState("")

    //summary
    const [incomeSumm, setIncome] = useState([])
    const [expenseSumm, setExpense] = useState([])

    //year data
    let years = []
    for (let i = 2015; i <= 2030; i++) {
        years.push(i)
    }

    const incomeData = {
        labels: incomeSumm.map((item)=>item.category?.name),
        datasets: [
            {
                label: '# of Income',
                data: incomeSumm.map((item)=>item.amount),
                backgroundColor: incomeSumm.map(item=>item.category?.color),
                borderWidth: 1,
            },
        ],
    };

    const expenseData = {
        labels: expenseSumm.map((item)=>item.category?.name),
        datasets: [
            {
                label: '# of Expense',
                data: expenseSumm.map((item)=>item.amount),
                backgroundColor: expenseSumm.map(item=>item.category?.color),
                borderWidth: 1,
            },
        ],
    };

    async function fetchIncomeSumm() {
        const res = await fetch(`${BASE_URL}/reports/summary-by-category/income?wallet_id=${params.id}&month=${month}&year=${year}`, {
            method: "GET",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        setIncome(data.data.summary)

        console.log(data)
    }
    
    async function fetchExpenseSumm() {
        const res = await fetch(`${BASE_URL}/reports/summary-by-category/expense?wallet_id=${params.id}&month=${month}&year=${year}`, {
            method: "GET",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        setExpense(data.data.summary)

        console.log(data)
    }

    async function handleTransfer(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/transactions`, {
            method: "POST",
            headers: jsonHeader(true),
            body: JSON.stringify({
                "wallet_id": wallet_from_id,
                "category_id": category_from_id,
                "note": note_from,
                amount,
                date
            })
        })
        const res2 = await fetch(`${BASE_URL}/transactions`, {
            method: "POST",
            headers: jsonHeader(true),
            body: JSON.stringify({
                "wallet_id": wallet_to_id,
                "category_id": category_to_id,
                "note": note_to,
                amount,
                date
            })
        })
        const data = await res.json()
        const data2 = await res2.json()

        if (res.ok && res2.ok) {
            setTransferOpen(false)
            fetchTransactions()
            fetchWallet()
        }

        console.log(data, data2)
    }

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

    async function fetchWallet() {
        const res = await fetch(`${BASE_URL}/wallets/${params.id}`, {
            method: "GET",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        if (res.ok) {
            setWallet(data.data)
            setEditName(data.name)
        }

        console.log(data)
    }

    async function fetchTransactions() {
        const res = await fetch(`${BASE_URL}/transactions?wallet_id=${params.id}&year=${year}&month=${month}`, {
            method: "GET",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        if (res.ok) {
            setTransactions(data.data)
        }

        console.log(month, year)
    }


    async function handleUpdateWallet(e) {
        if (e.key !== "Enter") return
        if (e.key == "Enter" && editName == "") handleDeleteWallet()
        if (e.key == "Enter" && editName !== "") {
            const res = await fetch(`${BASE_URL}/wallets/${params.id}`, {
                method: "PUT",
                headers: jsonHeader(true),
                body: JSON.stringify({
                    "name": editName
                })
            })
            const data = await res.json()

            if (res.ok) {
                fetchWallet()
            }
        }

    }

    async function handleDeleteWallet() {
        const res = await fetch(`${BASE_URL}/wallets/${params.id}`, {
            method: "DELETE",
            headers: jsonHeader(true),
        })
        const data = await res.json()

        if (res.ok) {
            navigate('/')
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
            fetchWallet()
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
        fetchWallet()
    }

    useEffect(() => {
        fetchTransactions()
        fetchExpenseSumm()
        fetchIncomeSumm()
    }, [year, month])

    useEffect(() => {
        document.title = "Wallet"

        fetchWallet()
        fetchTransactions()
        fetchWallets()
        fetchCategories()
    }, [])

    document.addEventListener("keydown", (e) => {
        if (e.altKey && e.key == "t") {
            setTransferOpen(true)
        }

        if (e.altKey && e.key == "n") {
            setTransOpen(true)
        }

        if (e.key == "Escape") {
            if (transOpen) {
                setTransOpen(false)
            }
            if (transferOpen) {
                setTransferOpen(false)
            }
        }
    })
    return (
        <>
            <div className="max-w-[768px] mx-auto">
                <Navbar></Navbar>
                <main className="px-5 py-8 lg:p-10 bg-slate-900 border border-slate-800 rounded-tl-3xl rounded-tr-3xl shadow flex flex-col gap-10 h-[calc(100vh_-_80px)] overflow-y-auto">
                    <div className="flex items-center gap-3.5">
                        <Link to={'/'} className="btn btn text-lg! aspect-[1/1] inline-flex! bg-transparent! p-3.5! border border-slate-700 items-center justify-center leading-[1]">
                            ←
                        </Link>
                        {
                            isEditName ?
                                <input type="text" onChange={e => setEditName(e.target.value)} value={editName} onKeyUp={handleUpdateWallet} />
                                : <h1 onDoubleClick={() => { setIsEditName(true); setEditName(wallet.name) }} className="font-semibold line-clamp-1">{wallet?.name}</h1>
                        }
                    </div>

                    <div className="w-full max-w-[700px] mx-auto">

                        <div className="pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                            <div>
                                <h2 className="text-lg text-slate-400 font-medium mb-1">Total balance</h2>
                                <div className="font-semibold line-clamp-1 text-4xl">{wallet.currency_code && wallet.balance ? formatCurrency(wallet?.currency_code, wallet?.balance) : ""}</div>
                            </div>
                            <div className="flex items-center gap-3">
                                <button onClick={() => setTransferOpen(true)} className="btn">Transfer Money</button>
                                <button onClick={() => setTransOpen(true)} className="btn">Add Transaction</button>
                            </div>
                        </div>

                        <div className="w-full py-2">
                            <div className="grid grid-cols-[auto_1fr] items-center mb-5 border-b border-slate-700">
                                <div className="overflow-hidden rounded-tl-lg rounded-tr-lg">
                                    <select onChange={e => setYear(e.target.value)} className="form-input">
                                        {
                                            years.map((item, i) => (
                                                <option key={i} value={item}>{item}</option>
                                            ))
                                        }
                                    </select>
                                </div>
                                <div className="flex overflow-x-auto h-full">
                                    {
                                        monthNames.map((item, i) => (
                                            <button key={i} onClick={() => setMonth(i + 1)} className="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50">
                                                {item}
                                            </button>
                                        ))
                                    }


                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-10 py-6">
                                <div className="flex flex-col items-center gap-5">
                                    <h2 className="text-lg">EXPENSE</h2>
                                    <Doughnut data={expenseData} />
                                </div>
                                <div className="flex flex-col items-center gap-5">
                                    <h2 className="text-lg">INCOME</h2>
                                    <Doughnut data={incomeData} />
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-7">
                                <h3 className="text-xl font-medium">Transactions</h3>
                            </div>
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

                    </div>
                </main>

                {
                    transOpen && <div className="modal is-open">
                        <div className="modal-header">
                            <div></div>
                            <h3 className="text-lg">Add Transaction</h3>
                            <button className="modal-close" onClick={() => setTransOpen(false)}>×</button>
                        </div>
                        <div className="modal-body">
                            <form onSubmit={e => handleAddTrans(e)} className="flex flex-col gap-6">
                                <div className="rounded-xl overflow-hidden">
                                    <select onChange={e => setWalletId(e.target.value)} name="wallet_id" id="currency_code" className="form-input">
                                        <option value="" disabled>Select Wallet</option>
                                        {
                                            wallets.map((item, i) => (
                                                <option key={i} selected={wallet.id == item.id} value={item.id}>{item.name}</option>
                                            ))
                                        }
                                    </select>
                                    <select onChange={e => setCatId(e.target.value)} name="category_id" id="currency_code" className="form-input">
                                        <option value="" disabled>Select Categories</option>
                                        {
                                            categories.map((item, i) => (
                                                <option key={i} value={item.id}>{item.name}</option>
                                            ))
                                        }
                                    </select>
                                    <input onChange={e => setAmount(e.target.value)} type="number" id="name" name="name" className="form-input" placeholder="Amount" />
                                    <input onChange={e => setDate(e.target.value)} type="date" id="name" name="name" className="form-input" placeholder="Date" />
                                    <textarea onChange={e => setNote(e.target.value)} className="form-input" placeholder="Note" />
                                </div>

                                <button type="submit" className="btn btn-lg w-full mt-4">
                                    Save
                                </button>
                            </form>
                        </div>
                    </div>
                }

                {
                    transferOpen &&
                    <div class="modal is-open">
                        <div class="modal-header">
                            <div></div>
                            <h3 class="text-lg">Transfer Money</h3>
                            <button class="modal-close" onClick={() => setTransferOpen(false)}>×</button>
                        </div>
                        <div class="modal-body overflow-y-auto max-h-[calc(100vh_-_80px_-_77px)]">
                            <form onSubmit={e => handleTransfer(e)} class="flex flex-col gap-6">

                                <div>
                                    <h3 class="mb-2">FROM</h3>
                                    <div class="rounded-xl overflow-hidden">
                                        <input onChange={e => setAmount(e.target.value)} type="number" id="amount" name="amount" class="form-input form-input-xl" placeholder="Enter amount" />
                                        <select onChange={e => setWalletFrom(e.target.value)} name="wallet_id" id="currency_code" className="form-input">
                                            <option value="" disabled>Select Wallet</option>
                                            {
                                                wallets.map((item, i) => (
                                                    <option key={i} selected={wallet.id == item.id} value={item.id}>{item.name}</option>
                                                ))
                                            }
                                        </select>
                                        <select onChange={e => setCatFrom(e.target.value)} name="category_id" id="currency_code" className="form-input">
                                            <option value="" disabled>Select Categories</option>
                                            {
                                                categories.map((item, i) => (
                                                    <option key={i} value={item.id}>{item.name}</option>
                                                ))
                                            }
                                        </select>
                                        <textarea onChange={e => setNoteFrom(e.target.value)} id="from_note" rows="3" name="from_note" class="form-input" placeholder="Enter note"></textarea>
                                    </div>
                                </div>


                                <div>
                                    <h3 class="mb-2">TO</h3>
                                    <div class="rounded-xl overflow-hidden">
                                        <select onChange={e => setWalletTo(e.target.value)} name="wallet_id" id="currency_code" className="form-input">
                                            <option value="" disabled>Select Wallet</option>
                                            {
                                                wallets.map((item, i) => (
                                                    <option key={i} value={item.id}>{item.name}</option>
                                                ))
                                            }
                                        </select>
                                        <select onChange={e => setCatTo(e.target.value)} name="category_id" id="currency_code" className="form-input">
                                            <option value="" disabled>Select Categories</option>
                                            {
                                                categories.map((item, i) => (
                                                    <option key={i} value={item.id}>{item.name}</option>
                                                ))
                                            }
                                        </select>
                                        <textarea onChange={e => setNoteTo(e.target.value)} id="to_note" rows="3" name="to_note" class="form-input" placeholder="Enter note"></textarea>
                                    </div>
                                </div>

                                <div>
                                    <h3 class="mb-2">DATE</h3>
                                    <div class="rounded-xl overflow-hidden">
                                        <input onChange={e => setDate(e.target.value)} type="date" id="date" name="date" class="form-input" placeholder="Enter date" />
                                    </div>
                                </div>

                                <button type="submit" class="btn btn-lg mt-4">
                                    Transfer
                                </button>
                            </form>
                        </div>
                    </div>

                }
            </div>
        </>
    )
}