"use client"

import { useState, useMemo } from "react"

type Move = {
  id: number
  trip: string
  source: string
  destination: string
  truck: string
  driver: string
  date: string
  advance: number
  balance: number
  eta: string
  status: "assigned" | "active" | "transit" | "completed"
}

const mockMoves: Move[] = [
  {
    id: 1,
    trip: "TRP1023",
    source: "Ahmedabad",
    destination: "Mumbai",
    truck: "Open Truck",
    driver: "Ramesh Patel",
    date: "2026-03-10",
    advance: 5000,
    balance: 7000,
    eta: "12h",
    status: "assigned",
  },
  {
    id: 2,
    trip: "TRP1024",
    source: "Surat",
    destination: "Delhi",
    truck: "Container",
    driver: "Mahesh Kumar",
    date: "2026-03-09",
    advance: 8000,
    balance: 12000,
    eta: "20h",
    status: "active",
  },
  {
    id: 3,
    trip: "TRP1025",
    source: "Pune",
    destination: "Jaipur",
    truck: "Trailer",
    driver: "Suresh Singh",
    date: "2026-03-08",
    advance: 6000,
    balance: 9000,
    eta: "16h",
    status: "transit",
  },
]

export default function DriverMovesPage() {
  const [search, setSearch] = useState("")
  const [tab, setTab] = useState("assigned")

  const filteredMoves = useMemo(() => {
    return mockMoves.filter((move) => {
      const matchesTab = move.status === tab
      const matchesSearch =
        move.trip.toLowerCase().includes(search.toLowerCase()) ||
        move.source.toLowerCase().includes(search.toLowerCase()) ||
        move.destination.toLowerCase().includes(search.toLowerCase())

      return matchesTab && matchesSearch
    })
  }, [search, tab])

  const tabs = ["assigned", "active", "transit", "completed"]

  return (
    <div className="p-6 h-full flex flex-col gap-4">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Driver Moves</h1>

        <input
          type="text"
          placeholder="Search Trip / Location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-2 w-64"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-3">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded capitalize ${
              tab === t
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="border rounded flex-1 overflow-auto">

        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Sr</th>
              <th>Trip</th>
              <th>Source</th>
              <th>Destination</th>
              <th>Truck</th>
              <th>Date</th>
              <th>Advance</th>
              <th>Balance</th>
              <th>ETA</th>
              <th>Track</th>
              <th>POD</th>
              <th>Payment</th>
              <th>Info</th>
            </tr>
          </thead>

          <tbody>
            {filteredMoves.map((move, i) => (
              <tr key={move.id} className="border-t hover:bg-gray-50">

                <td className="p-2">{i + 1}</td>

                <td>{move.trip}</td>

                <td>{move.source}</td>

                <td>{move.destination}</td>

                <td>{move.truck}</td>

                <td>{move.date}</td>

                <td>₹{move.advance}</td>

                <td>₹{move.balance}</td>

                <td>{move.eta}</td>

                {/* Track */}
                <td>
                  <button className="text-blue-600">
                    🚚
                  </button>
                </td>

                {/* POD Upload */}
                <td>
                  {tab === "completed" ? (
                    <button className="text-green-600">
                      Upload
                    </button>
                  ) : (
                    "-"
                  )}
                </td>

                {/* Payment */}
                <td>
                  ₹{move.advance + move.balance}
                </td>

                {/* More Info */}
                <td>
                  <button className="text-gray-600">
                    ℹ️
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {filteredMoves.length === 0 && (
          <div className="text-center p-6 text-gray-500">
            No trips found
          </div>
        )}

      </div>
    </div>
  )
}

