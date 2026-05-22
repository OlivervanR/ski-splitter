import { useState } from "react"
import ExpenseItem from "./components/ExpenseItem"

type Expense = {
  id: string
  title: string
  amount: number
  payer: string
}

function App() {
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState('')
  const [payer, setPayer] = useState("")
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: crypto.randomUUID(),
      title: "Gas",
      amount: 120,
      payer: "Oliver",
    },
    {
      id: crypto.randomUUID(),
      title: "Lift Tickets",
      amount: 80,
      payer: "Emily",
    },
    {
      id: crypto.randomUUID(),
      title: "Rentals",
      amount: 90,
      payer: "Sam",
    }
  ])

  const totalAmount = expenses.reduce((total, expense) => total + expense.amount, 0)

  function addExpense(title: string, amount: number, payer: string) {
    if (!title || !amount || !payer) {
      alert("Please fill in all fields")
      return
    }
    const newExpense = {
      id: crypto.randomUUID(),
      title: title,
      amount: amount,
      payer: payer,
    }

    setExpenses((prevExpenses) => [...prevExpenses, newExpense])
    setTitle("")
    setAmount('')
    setPayer("")
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">
          Ski Splitter
        </h1>

        <div>
          <h2 className="text-2xl font-semibond mb-4">
            Expenses
          </h2>
          
          {expenses.map((expense, index) => (
            <ExpenseItem key={index} {...expense} />
          ))}

          <p className="text-right font-bold text-xl mt-6">
            Total: ${totalAmount}
          </p>
        </div>

        <div className="rounded-xl p-4 shadow mt-6">
          <h2 className="text-2xl font-semibond mb-4">
            Add Expense
          </h2>
          
          <input 
            className="w-full p-3 border-gray-600 border rounded-lg mb-3"
            type="text"
            placeholder="Expense name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input 
            className="w-full p-3 border-gray-600 border rounded-lg mb-3"
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <input
            className="w-full p-3 border-gray-600 border rounded-lg mb-3"
            type="text" 
            placeholder="Payer" 
            value={payer}
            onChange={(e) => setPayer(e.target.value)}
          />

          <button 
            className="w-full bg-black text-white p-3 rounded-lg hover:opacity-90"
            onClick={() => addExpense(title, parseFloat(amount || "0"), payer)}>
            Add Expense
          </button>
        </div>
      </div>
    </div>
  )
}

export default App