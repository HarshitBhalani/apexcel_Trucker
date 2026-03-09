"use client";

import { useState } from "react";
import {
  Search,
  Truck,
  Upload,
  IndianRupee,
  Info,
  CheckCircle,
} from "lucide-react";

type Move = {
  id: number;
  trip: string;
  source: string;
  destination: string;
  material: string;
  weight: string;
  truckType: string;
  date: string;
  rate: number;
  eta: string;
  status: string;
};

const MOVES_DATA: Move[] = [
  {
    id: 1,
    trip: "LOAD1001",
    source: "Ahmedabad",
    destination: "Mumbai",
    material: "Steel",
    weight: "20 MT",
    truckType: "Open 32ft",
    date: "2026-03-09",
    rate: 15000,
    eta: "8h",
    status: "available",
  },
  {
    id: 2,
    trip: "LOAD1002",
    source: "Surat",
    destination: "Delhi",
    material: "Textile",
    weight: "15 MT",
    truckType: "Container",
    date: "2026-03-08",
    rate: 22000,
    eta: "14h",
    status: "active",
  },
  {
    id: 3,
    trip: "LOAD1003",
    source: "Vadodara",
    destination: "Pune",
    material: "Machinery",
    weight: "18 MT",
    truckType: "Trailer",
    date: "2026-03-07",
    rate: 20000,
    eta: "10h",
    status: "completed",
  },
];

const TABS = [
  "available",
  "requested",
  "active",
  "transit",
  "completed",
  "pod",
  "payments",
];

export default function TruckerMovesPage() {
  const [activeTab, setActiveTab] = useState("available");
  const [search, setSearch] = useState("");
  const [selectedMove, setSelectedMove] = useState<Move | null>(null);

  const filteredMoves = MOVES_DATA.filter(
    (move) =>
      (activeTab === "pod" || activeTab === "payments"
        ? move.status === "completed"
        : move.status === activeTab) &&
      (move.trip.toLowerCase().includes(search.toLowerCase()) ||
        move.material.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 space-y-6 text-gray-600">

      {/* HEADER */}
      <h1 className="text-2xl font-black text-[#1a5d68]">
        Truck Loads
      </h1>

      {/* SEARCH */}
      <div className="relative max-w-md">

        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          size={18}
        />

        <input
          type="text"
          placeholder="Search trip or material..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border rounded-xl text-sm font-bold"
        />

      </div>

      {/* TABS */}
      <div className="flex flex-wrap gap-3">

        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-bold capitalize ${
              activeTab === tab
                ? "bg-[#1a5d68] text-white"
                : "bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}

      </div>

      {/* TABLE */}

      <div className="bg-white border rounded-2xl shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full text-sm">

            <thead className="bg-gray-50 text-xs uppercase font-black">
              <tr>
                <th className="p-4 text-left">Sr</th>
                <th className="p-4 text-left">Trip</th>
                <th className="p-4 text-left">Source</th>
                <th className="p-4 text-left">Destination</th>
                <th className="p-4 text-left">Material</th>
                <th className="p-4 text-left">Weight</th>
                <th className="p-4 text-left">Truck Type</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Rate</th>
                <th className="p-4 text-left">ETA</th>
                <th className="p-4 text-left">Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredMoves.map((move, i) => (

                <tr key={move.id} className="border-t">

                  <td className="p-4 font-bold">{i + 1}</td>

                  <td className="p-4 font-bold text-[#1a5d68]">
                    {move.trip}
                  </td>

                  <td className="p-4 text-green-600 font-bold">
                    {move.source}
                  </td>

                  <td className="p-4 text-red-500 font-bold">
                    {move.destination}
                  </td>

                  <td className="p-4">{move.material}</td>

                  <td className="p-4">{move.weight}</td>

                  <td className="p-4">{move.truckType}</td>

                  <td className="p-4">{move.date}</td>

                  <td className="p-4 font-bold flex items-center gap-1">
                    <IndianRupee size={14} /> {move.rate}
                  </td>

                  <td className="p-4">{move.eta}</td>

                  <td className="p-4 flex gap-2">

                    {/* ACCEPT LOAD */}
                    {activeTab === "available" && (
                      <button className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs">
                        Accept
                      </button>
                    )}

                    {/* TRACK */}
                    {activeTab === "active" && (
                      <Truck
                        size={18}
                        className="text-blue-500 cursor-pointer"
                      />
                    )}

                    {/* POD */}
                    {activeTab === "pod" && (
                      <Upload
                        size={18}
                        className="text-green-600 cursor-pointer"
                      />
                    )}

                    {/* PAYMENT */}
                    {activeTab === "payments" && (
                      <CheckCircle
                        size={18}
                        className="text-green-600"
                      />
                    )}

                    {/* INFO */}
                    <button
                      onClick={() => setSelectedMove(move)}
                    >
                      <Info size={18} />
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* POPUP */}

      {selectedMove && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded-2xl w-96 space-y-4">

            <h2 className="text-lg font-black text-[#1a5d68]">
              Load Details
            </h2>

            <div className="text-sm font-bold space-y-1">

              <p>Trip: {selectedMove.trip}</p>
              <p>Material: {selectedMove.material}</p>
              <p>Weight: {selectedMove.weight}</p>
              <p>Truck Type: {selectedMove.truckType}</p>
              <p>Rate: ₹{selectedMove.rate}</p>
              <p>ETA: {selectedMove.eta}</p>

            </div>

            <button
              onClick={() => setSelectedMove(null)}
              className="w-full py-2 bg-[#1a5d68] text-white rounded-xl"
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

