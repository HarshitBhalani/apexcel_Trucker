import Image from "next/image";
import {
  Box,
  Truck,
  PackageCheck,
  EllipsisVertical,
  ChevronDown,
  SlidersHorizontal,
  CircleDot,
} from "lucide-react";

const monthlyBars = [
  { month: "Jan", a: 62, b: 84 },
  { month: "Feb", a: 48, b: 58 },
  { month: "Mar", a: 70, b: 64 },
  { month: "Apr", a: 38, b: 22 },
  { month: "May", a: 66, b: 78 },
  { month: "Jun", a: 44, b: 68 },
  { month: "Jul", a: 47, b: 74 },
  { month: "Aug", a: 54, b: 88 },
  { month: "Sep", a: 56, b: 30 },
  { month: "Oct", a: 49, b: 70 },
  { month: "Nov", a: 66, b: 84 },
  { month: "Dec", a: 74, b: 92 },
];

const activities = [
  ["#324112", "Furniture", "HomeLine", "10 Apr 2028 2:15 pm", "Berlin-Milan", "$1,250.00", "Delivered"],
  ["#325678", "Clothing", "StylePro", "21 May 2028 9:00 am", "Paris-Rome", "$340.75", "Delivered"],
  ["#326789", "Books", "EduSource", "02 Jun 2028 11:45 am", "New York-Chicago", "$128.40", "In Transit"],
  ["#327003", "Automotive", "AutoParts Co.", "18 Mar 2028 4:00 pm", "Tokyo-Osaka", "$2,150.89", "Delivered"],
  ["#328556", "Electronics", "TechNova", "25 Jul 2028 10:30 am", "San Francisco-Seattle", "$849.99", "Delivered"],
];

function StatusBadge({ value }: { value: string }) {
  const isTransit = value === "In Transit";
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
        isTransit ? "bg-orange-100 text-orange-700" : "bg-emerald-100 text-emerald-700"
      }`}
    >
      {value}
    </span>
  );
}

export default function TruckerHomePage() {
  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {[
          { title: "Total Orders", value: "12,384", icon: Box },
          { title: "Orders in Transit", value: "728", icon: Truck },
          { title: "Total Orders", value: "12,384", icon: PackageCheck },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title + item.value} className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
                  <Icon size={18} className="text-gray-600" />
                </div>
                <div>
                  <p className="text-2xl font-black text-[#1a5d68]">{item.value}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-gray-500">{item.title}</p>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-700">
                      +20%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm xl:col-span-2">
          <div className="mb-3 flex items-start justify-between">
            <div>
              <h3 className="text-lg font-black text-[#1a5d68]">Delivery Statistics</h3>
              <p className="text-xs font-bold text-gray-500">Total number of deliveries 70.5K</p>
            </div>
            <button className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-bold text-gray-600">
              Monthly <ChevronDown size={14} />
            </button>
          </div>

          <div className="mb-4 flex items-center gap-4 text-xs font-bold text-gray-500">
            <span className="inline-flex items-center gap-1">
              <CircleDot size={12} className="text-blue-300" />
              Shipment
            </span>
            <span className="inline-flex items-center gap-1">
              <CircleDot size={12} className="text-indigo-600" />
              Delivery
            </span>
          </div>

          <div className="grid h-56 grid-cols-12 items-end gap-3">
            {monthlyBars.map((bar) => (
              <div key={bar.month} className="flex flex-col items-center gap-2">
                <div className="flex h-44 items-end gap-1.5">
                  <div className="w-2.5 rounded bg-blue-300" style={{ height: `${bar.a}%` }} />
                  <div className="w-2.5 rounded bg-indigo-600" style={{ height: `${bar.b}%` }} />
                </div>
                <span className="text-[10px] font-bold text-gray-500">{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-start justify-between">
            <div>
              <h3 className="text-lg font-black text-[#1a5d68]">Tracking Delivery</h3>
              <p className="text-xs font-bold text-gray-500">Last viewed delivery history</p>
            </div>
            <EllipsisVertical size={16} className="text-gray-400" />
          </div>

          <div className="mb-3 overflow-hidden rounded-xl border border-gray-200">
            <Image
              src="/trucker-images/product/product-04.jpg"
              alt="Tracking map"
              width={500}
              height={220}
              className="h-32 w-full object-cover grayscale"
            />
          </div>

          <div className="space-y-3 rounded-xl bg-gray-50 p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-500">Tracking ID</p>
                <p className="text-sm font-black text-[#1a5d68]">#28745-72809bjk</p>
              </div>
              <StatusBadge value="In Transit" />
            </div>
            <div className="space-y-2 text-xs font-bold text-gray-600">
              <p>12 Apr 2028 - Picked up</p>
              <p>12 Apr 2028 - In Transit</p>
              <p>13 Apr 2028 - Delivered</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-black text-[#1a5d68]">Total revenue earned</h3>
            <EllipsisVertical size={16} className="text-gray-400" />
          </div>
          <p className="text-4xl font-black text-[#1a5d68]">$23,445,700</p>
          <p className="mt-8 text-sm font-bold text-gray-500">Shipped quantities</p>
          <p className="text-4xl font-black text-[#1a5d68]">9,258</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-black text-[#1a5d68]">Delivery Vehicles</h3>
            <EllipsisVertical size={16} className="text-gray-400" />
          </div>
          <p className="text-xs font-bold text-gray-500">Vehicles operating on the road</p>
          <p className="mt-4 text-4xl font-black text-[#1a5d68]">29</p>
          <p className="text-xs font-bold text-emerald-600">+3.85% than last week</p>
          <p className="mt-4 text-sm font-black text-emerald-600">On-route</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Image
              src="/trucker-images/user/user-01.jpg"
              alt="Courier"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <p className="text-xs font-bold text-gray-500">Courier</p>
              <p className="text-sm font-black text-[#1a5d68]">David wolthen</p>
            </div>
          </div>
          <div className="mt-6 flex gap-2">
            <button className="flex-1 rounded-lg border border-gray-200 py-2 text-xs font-black text-[#1a5d68]">
              Message
            </button>
            <button className="flex-1 rounded-lg border border-gray-200 py-2 text-xs font-black text-[#1a5d68]">
              Call
            </button>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-4">
          <div>
            <h3 className="text-lg font-black text-[#1a5d68]">Delivery Activities</h3>
            <p className="text-xs font-bold text-gray-500">Track your recent shipping activities</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-black text-[#1a5d68]">
            <SlidersHorizontal size={14} />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr className="text-left text-xs font-black text-gray-500">
                {["Order ID", "Category", "Company", "Arrival Time", "Route", "Price", "Status"].map((h) => (
                  <th key={h} className="px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {activities.map((row) => (
                <tr key={row[0]} className="text-sm font-bold text-[#1a5d68]">
                  <td className="px-4 py-3">{row[0]}</td>
                  <td className="px-4 py-3">{row[1]}</td>
                  <td className="px-4 py-3">{row[2]}</td>
                  <td className="px-4 py-3">{row[3]}</td>
                  <td className="px-4 py-3">{row[4]}</td>
                  <td className="px-4 py-3">{row[5]}</td>
                  <td className="px-4 py-3">
                    <StatusBadge value={row[6]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-gray-200 p-4">
          <p className="text-xs font-bold text-gray-500">Showing 1 to 5 of 10</p>
          <div className="flex items-center gap-2">
            <button className="h-8 w-8 rounded-lg border border-gray-200 text-xs font-black text-[#1a5d68]">
              1
            </button>
            <button className="h-8 w-8 rounded-lg border border-gray-200 text-xs font-black text-gray-500">
              2
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
