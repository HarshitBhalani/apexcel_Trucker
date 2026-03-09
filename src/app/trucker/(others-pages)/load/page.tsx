"use client";

import { useState } from "react";

export default function TruckLoadPage() {

  const [form, setForm] = useState({
    loadId: "",
    source: "",
    destination: "",
    truckType: "",
    truckNumber: "",
    driverName: "",
    driverPhone: "",
    material: "",
    weight: "",
    date: "",
    time: "",
    advance: "",
    balance: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Truck Load Submitted:", form);
  };

  return (
    <div className="p-6 space-y-6 text-gray-600">

      {/* PAGE TITLE */}

      <h1 className="text-2xl font-bold text-[#1a5d68]">
        Create Truck Load
      </h1>

      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-2xl p-6 space-y-6"
      >

        {/* LOAD INFO */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div>
            <label className="text-sm font-bold">Load ID</label>
            <input
              name="loadId"
              value={form.loadId}
              onChange={handleChange}
              placeholder="LOAD1001"
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Material Type</label>
            <input
              name="material"
              value={form.material}
              onChange={handleChange}
              placeholder="Steel / Textile"
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Weight (MT)</label>
            <input
              name="weight"
              value={form.weight}
              onChange={handleChange}
              placeholder="20"
              className="w-full border p-3 rounded-xl"
            />
          </div>

        </div>

        {/* ROUTE */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="text-sm font-bold text-green-600">
              Source Location
            </label>
            <input
              name="source"
              value={form.source}
              onChange={handleChange}
              placeholder="Ahmedabad"
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-red-500">
              Destination Location
            </label>
            <input
              name="destination"
              value={form.destination}
              onChange={handleChange}
              placeholder="Mumbai"
              className="w-full border p-3 rounded-xl"
            />
          </div>

        </div>

        {/* TRUCK DETAILS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div>
            <label className="text-sm font-bold">Truck Type</label>

            <select
              name="truckType"
              value={form.truckType}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            >
              <option value="">Select Truck</option>
              <option>Open 32 ft</option>
              <option>Container 40 ft</option>
              <option>Trailer</option>
            </select>

          </div>

          <div>
            <label className="text-sm font-bold">Truck Number</label>
            <input
              name="truckNumber"
              value={form.truckNumber}
              onChange={handleChange}
              placeholder="GJ01AB1234"
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Driver Name</label>
            <input
              name="driverName"
              value={form.driverName}
              onChange={handleChange}
              placeholder="Driver name"
              className="w-full border p-3 rounded-xl"
            />
          </div>

        </div>

        {/* DRIVER PHONE */}

        <div className="grid md:grid-cols-3 gap-4">

          <div>
            <label className="text-sm font-bold">Driver Phone</label>
            <input
              name="driverPhone"
              value={form.driverPhone}
              onChange={handleChange}
              placeholder="9876543210"
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Time</label>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>

        </div>

        {/* PAYMENT */}

        <div className="grid md:grid-cols-2 gap-4">

          <div>
            <label className="text-sm font-bold">Advance Amount</label>
            <input
              name="advance"
              value={form.advance}
              onChange={handleChange}
              placeholder="5000"
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Balance Amount</label>
            <input
              name="balance"
              value={form.balance}
              onChange={handleChange}
              placeholder="10000"
              className="w-full border p-3 rounded-xl"
            />
          </div>

        </div>

        {/* NOTES */}

        <div>
          <label className="text-sm font-bold">Notes</label>

          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Additional trip details"
            rows={4}
            className="w-full border p-3 rounded-xl"
          />
        </div>

        {/* BUTTON */}

        <button
          type="submit"
          className="bg-[#1a5d68] text-white px-6 py-3 rounded-xl font-bold"
        >
          Create Load
        </button>

      </form>

    </div>
  );
}

