import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import Navbar from "../assets/Navbar"
import { BASE_URL, formatCurrency, formatDate, getToken, monthNames } from "../utils/utils"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';



export default function Wallet() {
    const params = useParams()
    const [wallet, setWallet] = useState({})
    const [year, setYear] = useState("")
    const [month, setMonth] = useState("")
    const [trans, setTrans] = useState([])
    const [incomeSumm, setIncomeSumm] = useState([])
    const [expenseSumm, setExpenseSumm] = useState([])
    const [walletName, setWalletName] = useState("")
    const [name, setName] = useState("")
    const [isEdit, setIsEdit] = useState(false)
    const navigate = useNavigate()
    const [transOpen, setTransOpen] = useState(false)

    const [wallet_id, setWalletId] = useState("")
    const [category_id, setCategoryId] = useState("")
    const [amount, setAmount] = useState("")
    const [note, setNote] = useState("")
    const [date, setDate] = useState("")
    const [categories, setCategories] = useState([])

    const [from_wallet_id, setFromWalletId] = useState("")
    const [from_category_id, setFromCategoryId] = useState("")
    const [to_wallet_id, setToWalletId] = useState("")
    const [to_category_id, setToCategoryId] = useState("")
    const [from_note, setFromNote] = useState("")
    const [to_note, setToNote] = useState("")

    const [transferOpen, setTransferOpen] = useState(false)

    const [isActive, setIsActive] = useState(false)

    const [wallets, setWallets] = useState([])

    const years = []

    for (let i = 2015; i <= 2030; i++) {
        years.push(i)
    }

    ChartJS.register(ArcElement, Tooltip, Legend);

    const incomeData = {
        labels: incomeSumm.map((item) => (item.category.name)),
        datasets: [
            {
                label: '# of Income',
                data: incomeSumm.map((item) => (item.amount)),
                backgroundColor: incomeSumm.map((item) => (item.category.color))
            },
        ],
    };

    const expenseData = {
        labels: expenseSumm.map((item) => (item.category.name)),
        datasets: [
            {
                label: '# of Expense',
                data: expenseSumm.map((item) => (item.amount)),
                backgroundColor: expenseSumm.map((item) => (item.category.color))
            },
        ],
    };

    async function fetchWallets() {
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

    async function fetchExpenseSumm() {
        const res = await fetch(`${BASE_URL}/reports/summary-by-category/expense?wallet_id=${params.id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
        })
        const data = await res.json()

        setExpenseSumm(data.data.summary)
    }
    async function fetchIncomeSumm() {
        const res = await fetch(`${BASE_URL}/reports/summary-by-category/income?wallet_id=${params.id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
        })
        const data = await res.json()

        setIncomeSumm(data.data.summary)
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
    }

    async function fetchWallet() {
        const res = await fetch(`${BASE_URL}/wallets/${params.id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            }
        })
        const data = await res.json()

        setWallet(data.data)
    }

    async function fetchTransaction() {
        const res = await fetch(`${BASE_URL}/transactions?wallet_id=${params.id}&month=${month}&year=${year}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            }
        })
        const data = await res.json()

        setTrans(data.data)
    }

    async function handleEditWalletName(e) {
        if (e.key !== "Enter") return

        if (e.key == "Enter" && walletName == "") handleDeleteWallet()

        const res = await fetch(`${BASE_URL}/wallets/${params.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
            body: JSON.stringify({
                "name": walletName
            })
        })
        const data = await res.json()

        if (res.ok) {
            fetchWallet()
            setIsEdit(false)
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
            fetchTransaction()
        }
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
            fetchTransaction()
        }
    }

    async function handleDeleteWallet() {
        let isConfirmed = confirm("do you want to delete this wallet?")

        if (!isConfirmed) return

        const res = await fetch(`${BASE_URL}/wallets/${params.id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            }
        })
        const data = await res.json()

        if (res.ok) {
            navigate('/')
        }
    }

    async function handleTransfer(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/transactions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
            body: JSON.stringify({
                "wallet_id": from_wallet_id,
                "category_id": from_category_id,
                amount,
                "note": from_note,
                date
            })
        })
        const res2 = await fetch(`${BASE_URL}/transactions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`,
            },
            body: JSON.stringify({
                "wallet_id": to_wallet_id,
                "category_id": to_category_id,
                amount,
                "note": to_note,
                date
            })
        })
        const data2 = await res2.json()
        const data = await res.json()

        if (res.ok && res2.ok) {
            setTransferOpen(false)
            fetchWallet()
            fetchTransaction()
        }
    }

    useEffect(() => {
        document.title = "Wallet"

        fetchWallet()
        fetchIncomeSumm()
        fetchCategories()
        fetchWallets()
        fetchExpenseSumm()
    }, [])

    useEffect(() => {
        fetchTransaction()
    }, [year, month])

    document.addEventListener("keydown", (e) => {
        if (e.altKey && e.key == "n") {
            setTransOpen(true)
        }

        if (e.altKey && e.key == "t") {
            setTransferOpen(true)
        }

        if (e.key == "Escape") {
            if (transOpen) {
                setTransOpen(false)
            } else if (transferOpen) {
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
                            isEdit == true
                                ? <input type="text" onChange={(e) => setWalletName(e.target.value)} value={walletName} onKeyUp={(e) => handleEditWalletName(e)}></input>
                                : <h2 onClick={() => {
                                    setIsEdit(true)
                                    setWalletName(wallet.name)
                                }} className="text-2xl font-semibold">
                                    {wallet.name}
                                </h2>
                        }

                    </div>

                    <div className="w-full max-w-[700px] mx-auto">

                        <div className="pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                            <div>
                                <h2 className="text-lg text-slate-400 font-medium mb-1">Total balance</h2>
                                <div className="font-semibold line-clamp-1 text-4xl">{wallet.currency_code && formatCurrency(wallet?.currency_code, wallet?.balance)}</div>
                            </div>
                            <div className="flex items-center gap-3">
                                <button onClick={() => setTransferOpen(true)} className="btn">Transfer Money</button>
                                <button onClick={() => setTransOpen(true)} className="btn">Add Transaction</button>
                            </div>
                        </div>

                        <div className="w-full py-2">
                            <div className="grid grid-cols-[auto_1fr] items-center mb-5 border-b border-slate-700">
                                <div className="overflow-hidden rounded-tl-lg rounded-tr-lg">
                                    {/* <input onChange={e => setYear(e.target.value)} type="text" placeholder="year" /> */}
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
                                            <button key={i} onClick={()=>{
                                                setMonth(i +1)
                                                setIsActive(true)
                                            }} className={`whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg ${isActive ? "bg-slate-800" : "opacity-50"}`}>
                                                {item}
                                            </button>
                                        ))
                                    }
                                </div>
                                <button onClick={()=>{
                                    setYear("")
                                    setMonth("")
                                }}>Clear Filter</button>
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
                                trans?.map((item, i) => {
                                    const showDate = i == 0 || item.date !== trans[i - 1].date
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
                                                            {wallet.name}
                                                        </div>
                                                    </div>
                                                    <div className="text-slate-400 text-xs lg:text-sm">{item.note}</div>
                                                </div>
                                                {showDate && formatDate(item.date)}
                                            </div>
                                            <div className="amount font-medium">
                                                {
                                                    item.category?.type == "EXPENSE" ?
                                                        "-" + formatCurrency(wallet?.currency_code, item.amount)

                                                        :
                                                        "+" + formatCurrency(wallet?.currency_code, item.amount)


                                                }
                                            </div>
                                        </div>
                                    )

                                })
                            }

                        </div>

                    </div>
                </main>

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
                                                    <option key={i} selected={item.id == wallet.id} value={item.id}>{item.name}</option>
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

                {
                    transferOpen == true
                        ?
                        <div className="modal is-open">
                            <div className="modal-header">
                                <div></div>
                                <h3 className="text-lg">Transfer Money</h3>
                                <button onClick={() => setTransferOpen(false)} className="modal-close">×</button>
                            </div>
                            <div className="modal-body overflow-y-auto max-h-[calc(100vh_-_80px_-_77px)]">
                                <form onSubmit={e => handleTransfer(e)} method="POST" className="flex flex-col gap-6">
                                    <div>
                                        <h3 className="mb-2">FROM</h3>
                                        <div className="rounded-xl overflow-hidden">
                                            <input onChange={e => setAmount(e.target.value)} type="number" id="amount" name="amount" className="form-input form-input-xl" placeholder="Enter amount" />
                                            <select onChange={e => setFromWalletId(e.target.value)} name="from_wallet_id" id="from_wallet_id" className="form-input">
                                                <option value="" disabled hidden>From Wallet</option>
                                                {
                                                    wallets.map((item, i) => (
                                                        <option key={i} value={item.id} selected={item.id == wallet.id}>{item.name}</option>
                                                    ))
                                                }
                                            </select>
                                            <select onChange={e => setFromCategoryId(e.target.value)} name="from_category_id" id="from_category_id" className="form-input form-input-lg">
                                                <option value="" disabled hidden>Select Category</option>
                                                {
                                                    categories.map((item, i) => (
                                                        <option key={i} value={item.id}>{item.icon}-{item.name}</option>
                                                    ))
                                                }
                                            </select>
                                            <textarea onChange={e => setFromNote(e.target.value)} id="from_note" rows="3" name="from_note" className="form-input" placeholder="Enter note"></textarea>
                                        </div>
                                    </div>


                                    <div>
                                        <h3 className="mb-2">TO</h3>
                                        <div className="rounded-xl overflow-hidden">
                                            <select onChange={e => setToWalletId(e.target.value)} name="from_wallet_id" id="from_wallet_id" className="form-input">
                                                <option value="" disabled hidden>From Wallet</option>
                                                {
                                                    wallets.map((item, i) => (
                                                        <option key={i} value={item.id}>{item.name}</option>
                                                    ))
                                                }
                                            </select>
                                            <select onChange={e => setToCategoryId(e.target.value)} name="from_category_id" id="from_category_id" className="form-input form-input-lg">
                                                <option value="" disabled hidden>Select Category</option>
                                                {
                                                    categories.map((item, i) => (
                                                        <option key={i} value={item.id}>{item.icon}-{item.name}</option>
                                                    ))
                                                }
                                            </select>
                                            <textarea onChange={e => setToNote(e.target.value)} id="to_note" rows="3" name="to_note" className="form-input" placeholder="Enter note"></textarea>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-2">DATE</h3>
                                        <div className="rounded-xl overflow-hidden">
                                            <input onChange={e => setDate(e.target.value)} type="date" id="date" name="date" className="form-input" placeholder="Enter date" />
                                        </div>
                                    </div>

                                    <button type="submit" className="btn btn-lg mt-4">
                                        Transfer
                                    </button>
                                </form>
                            </div>
                        </div>
                        : ""
                }

            </div>
        </>
    )
}