"use client"

import { useState, useMemo } from "react"

type Transaction = {
  id: number
  trip: string
  date: string
  type: "credit" | "debit"
  amount: number
  status: "completed" | "pending"
}

const transactionsData: Transaction[] = [
  {
    id: 1,
    trip: "TRP1001",
    date: "2026-03-01",
    type: "credit",
    amount: 12000,
    status: "completed",
  },
  {
    id: 2,
    trip: "TRP1002",
    date: "2026-03-02",
    type: "debit",
    amount: 5000,
    status: "completed",
  },
  {
    id: 3,
    trip: "TRP1003",
    date: "2026-03-03",
    type: "credit",
    amount: 9000,
    status: "pending",
  },
]

export default function TruckerWalletPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")

  const filteredTransactions = useMemo(() => {
    return transactionsData.filter((tx) => {
      const matchesSearch = tx.trip
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesFilter =
        filter === "all" || tx.type === filter

      return matchesSearch && matchesFilter
    })
  }, [search, filter])

  const balance = transactionsData.reduce((acc, tx) => {
    return tx.type === "credit"
      ? acc + tx.amount
      : acc - tx.amount
  }, 0)

  const totalEarnings = transactionsData
    .filter((tx) => tx.type === "credit")
    .reduce((acc, tx) => acc + tx.amount, 0)

  const pendingPayments = transactionsData
    .filter((tx) => tx.status === "pending")
    .reduce((acc, tx) => acc + tx.amount, 0)

  return (
    <div className="p-6 flex flex-col gap-6 h-full">

      {/* Header */}
      <h1 className="text-2xl font-bold">Wallet</h1>

      {/* Wallet Cards */}
      <div className="grid grid-cols-3 gap-4">

        <div className="border rounded p-4">
          <p className="text-gray-500 text-sm">
            Wallet Balance
          </p>
          <h2 className="text-2xl font-bold">
            ₹{balance}
          </h2>
        </div>

        <div className="border rounded p-4">
          <p className="text-gray-500 text-sm">
            Total Earnings
          </p>
          <h2 className="text-2xl font-bold">
            ₹{totalEarnings}
          </h2>
        </div>

        <div className="border rounded p-4">
          <p className="text-gray-500 text-sm">
            Pending Payments
          </p>
          <h2 className="text-2xl font-bold">
            ₹{pendingPayments}
          </h2>
        </div>

      </div>

      {/* Withdraw Button */}
      <div>
        <button className="bg-green-600 text-white px-5 py-2 rounded">
          Withdraw Money
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Search by trip number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-64"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="all">All</option>
          <option value="credit">Credit</option>
          <option value="debit">Debit</option>
        </select>

      </div>

      {/* Transactions Table */}
      <div className="border rounded flex-1 overflow-auto">

        <table className="w-full text-sm">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Sr</th>
              <th>Trip</th>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.map((tx, i) => (
              <tr
                key={tx.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-2">{i + 1}</td>

                <td>{tx.trip}</td>

                <td>{tx.date}</td>

                <td
                  className={
                    tx.type === "credit"
                      ? "text-green-600"
                      : "text-red-600"
                  }
                >
                  {tx.type}
                </td>

                <td>₹{tx.amount}</td>

                <td>{tx.status}</td>
              </tr>
            ))}
          </tbody>

        </table>

        {filteredTransactions.length === 0 && (
          <div className="p-6 text-center text-gray-500">
            No transactions found
          </div>
        )}

      </div>

    </div>
  )
}

