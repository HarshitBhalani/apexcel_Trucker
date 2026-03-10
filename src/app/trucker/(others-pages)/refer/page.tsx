"use client";

import { useState } from "react";
import { Check, Copy, Download, Gift, Link2, Users } from "lucide-react";

type ReferJoinRow = {
  name: string;
  companyName: string;
  joiningDate: string;
  status: string;
};

const summary = {
  referralCode: "TRK-APML-2026",
  inviteUrl: "http://localhost:3000/trucker/signup?ref=TRK-APML-2026",
  totalJoins: 12,
  totalPoints: 480,
};

const rows: ReferJoinRow[] = [
  {
    name: "Rohit Sharma",
    companyName: "ABC Logistics",
    joiningDate: "10 Mar 2026",
    status: "Active",
  },
  {
    name: "Neeraj Patel",
    companyName: "Fastline Cargo",
    joiningDate: "08 Mar 2026",
    status: "Pending",
  },
  {
    name: "Karan Joshi",
    companyName: "Move India",
    joiningDate: "05 Mar 2026",
    status: "Active",
  },
];

export default function Page() {
  const [isCopyDone, setIsCopyDone] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary.inviteUrl);
      setIsCopyDone(true);

      setTimeout(() => {
        setIsCopyDone(false);
      }, 2000);
    } catch {
      alert("Unable to copy link");
    }
  };

  const handleDownload = () => {
    const csvRows = [
      ["Name", "Company", "Joining Date", "Status"],
      ...rows.map((row) => [
        row.name,
        row.companyName,
        row.joiningDate,
        row.status,
      ]),
    ];

    const csv = csvRows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "trucker-refer-earn-report.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-2xl font-black text-[#1a5d68]">Refer & Earn</h1>
          <p className="mt-1 text-sm font-bold text-[#268999]/70">
            Track referral joins, points and your invite performance.
          </p>
        </div>

        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#268999] px-4 py-3 text-sm font-black text-white shadow-sm transition-all hover:bg-[#1f7380]"
        >
          <Download size={16} />
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-teal-50 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0F7F8] text-[#268999]">
            <Users size={22} />
          </div>
          <p className="mb-2 text-xs font-black uppercase tracking-widest text-[#268999]/70">
            Total Joins
          </p>
          <h3 className="text-3xl font-black text-[#1a5d68]">
            {summary.totalJoins}
          </h3>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
            <Gift size={22} />
          </div>
          <p className="mb-2 text-xs font-black uppercase tracking-widest text-orange-500/80">
            Total Points
          </p>
          <h3 className="text-3xl font-black text-[#1a5d68]">
            {summary.totalPoints}
          </h3>
        </div>

        <div className="rounded-3xl border border-teal-50 bg-white p-6 shadow-sm md:col-span-2">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0F7F8] text-[#268999]">
            <Link2 size={22} />
          </div>

          <p className="mb-2 text-xs font-black uppercase tracking-widest text-[#268999]/70">
            Referral Code
          </p>
          <h3 className="mb-4 text-2xl font-black text-[#1a5d68]">
            {summary.referralCode}
          </h3>

          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="flex-1 break-all rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-bold text-zinc-700">
              {summary.inviteUrl}
            </div>

            <button
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#268999] px-4 py-3 text-sm font-black text-[#268999] transition-all hover:bg-[#268999] hover:text-white"
            >
              {isCopyDone ? <Check size={16} /> : <Copy size={16} />}
              {isCopyDone ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-teal-50 bg-white shadow-sm">
        <div className="border-b border-teal-50 px-6 py-5">
          <h2 className="text-xl font-black text-[#1a5d68]">
            Referral Join Report
          </h2>
          <p className="mt-1 text-sm font-bold text-[#268999]/70">
            Users who joined using your referral link.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-[#F0F7F8]/60">
              <tr>
                <th className="px-6 py-4 text-left text-[11px] font-black uppercase tracking-widest text-[#268999]/80">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-[11px] font-black uppercase tracking-widest text-[#268999]/80">
                  Company
                </th>
                <th className="px-6 py-4 text-left text-[11px] font-black uppercase tracking-widest text-[#268999]/80">
                  Joining Date
                </th>
                <th className="px-6 py-4 text-left text-[11px] font-black uppercase tracking-widest text-[#268999]/80">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={`${row.name}-${index}`}
                  className="border-t border-teal-50"
                >
                  <td className="px-6 py-4 text-sm font-bold text-[#1a5d68]">
                    {row.name}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-zinc-600">
                    {row.companyName}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-zinc-600">
                    {row.joiningDate}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-black text-orange-600">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
