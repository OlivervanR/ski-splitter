type ExpenseItemProps = {
  title: string
  amount: number
  payer: string
}

function ExpenseItem({ title, amount, payer }: ExpenseItemProps) {
  return (
    <div className="rounded-xl p-4 shadow mb-3 border-gray-700 border">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-lg">
            {title}
          </h3>

          <p className="text-gray-500">
            Paid by {payer}
          </p>
        </div>

        <p className="font-bold text-xl">
          ${amount}
        </p>
      </div>
    </div>
  )
}

export default ExpenseItem