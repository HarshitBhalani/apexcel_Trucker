"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  MessageCircle, Phone, Mail, MapPin, X, Play,
  ChevronLeft, ChevronRight, Info, Ticket,
  MapPin as RouteIcon, Calendar, Hash, Truck,
  Package, Weight, IndianRupee, Clock, User, FileText
} from "lucide-react";

// ─── Trip Data ───────────────────────────────────────────────────────────────
const trips = [
  {
    id: 1,
    date: "02 Mar 2025",
    tripNumber: "TRP-8845",
    route: { from: "Ahmedabad", to: "Mumbai" },
    driver: "Rajesh Kumar",
    truck: "GJ-01-XX-1234",
    goods: "FMCG Goods",
    weight: "12.5 MT",
    freight: "₹45,000",
    status: "Completed",
    statusColor: "bg-emerald-100 text-emerald-700",
    departure: "06:00 AM",
    arrival: "08:30 PM",
    distance: "524 km",
    remarks: "Delivered on time. No damage reported.",
  },
  {
    id: 2,
    date: "14 Mar 2025",
    tripNumber: "TRP-1290",
    route: { from: "Surat", to: "Pune" },
    driver: "Mahesh Patel",
    truck: "GJ-05-AB-5678",
    goods: "Textile & Garments",
    weight: "8.2 MT",
    freight: "₹38,500",
    status: "In Transit",
    statusColor: "bg-blue-100 text-blue-700",
    departure: "09:00 AM",
    arrival: "ETA 11:00 PM",
    distance: "430 km",
    remarks: "Shipment en route. ETA on schedule.",
  },
  {
    id: 3,
    date: "18 Mar 2025",
    tripNumber: "TRP-4432",
    route: { from: "Vadodara", to: "Delhi" },
    driver: "Suresh Singh",
    truck: "GJ-06-CD-9012",
    goods: "Pharma Products",
    weight: "5.0 MT",
    freight: "₹72,000",
    status: "Pending",
    statusColor: "bg-amber-100 text-amber-700",
    departure: "TBD",
    arrival: "TBD",
    distance: "930 km",
    remarks: "Loading in progress. Departure pending.",
  },
  {
    id: 4,
    date: "22 Mar 2025",
    tripNumber: "TRP-7761",
    route: { from: "Rajkot", to: "Hyderabad" },
    driver: "Dinesh Sharma",
    truck: "GJ-03-EF-3456",
    goods: "Auto Parts",
    weight: "15.8 MT",
    freight: "₹61,200",
    status: "Completed",
    statusColor: "bg-emerald-100 text-emerald-700",
    departure: "05:30 AM",
    arrival: "10:15 PM",
    distance: "1140 km",
    remarks: "Delivered successfully. POD received.",
  },
  {
    id: 5,
    date: "27 Mar 2025",
    tripNumber: "TRP-3309",
    route: { from: "Bhavnagar", to: "Chennai" },
    driver: "Amrit Verma",
    truck: "GJ-09-GH-7890",
    goods: "Steel Coils",
    weight: "22.0 MT",
    freight: "₹95,000",
    status: "Hold",
    statusColor: "bg-red-100 text-red-700",
    departure: "Delayed",
    arrival: "Delayed",
    distance: "1380 km",
    remarks: "Trip on hold due to permit issue.",
  },
];

const videos = [
  { id: "dQw4w9WgXcQ", title: "How to use POD" },
  { id: "3JZ_D3ELwOQ", title: "Balance Tracking Guide" },
  { id: "2g811Eo7K8U", title: "Dashboard Overview" },
  { id: "ScMzIvxBSi4", title: "Trip Management Tutorial" },
  { id: "LXb3EKWsInQ", title: "Invoice & Billing Guide" },
  { id: "9bZkp7q19f0", title: "Notifications & Alerts Setup" },
];

// ─── Detail Row Helper ────────────────────────────────────────────────────────
const DetailRow = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-start gap-3 py-2.5 border-b border-gray-100 dark:border-gray-700/50 last:border-0">
    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1A5D68]/10 text-[#1A5D68]">
      <Icon size={13} />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-gray-800 dark:text-gray-100 break-words">{value}</p>
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
export default function HelpSupportPage() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [supportType, setSupportType] = useState("POD");
  const [isHovered, setIsHovered] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<typeof trips[0] | null>(null);
  const [ticketTrip, setTicketTrip] = useState<typeof trips[0] | null>(null);
  const autoSlideRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Infinite loop: prepend last N + append first N clones
  const clonedVideos = [
    ...videos.slice(-visibleCount),
    ...videos,
    ...videos.slice(0, visibleCount),
  ];
  const offset = visibleCount;

  const [trackIndex, setTrackIndex] = useState(offset);
  const [transitioning, setTransitioning] = useState(true);

  const slideNext = useCallback(() => {
    setTransitioning(true);
    setTrackIndex((prev) => prev + 1);
  }, []);

  const slidePrev = () => {
    setTransitioning(true);
    setTrackIndex((prev) => prev - 1);
  };

  const handleTransitionEnd = () => {
    const total = videos.length;
    if (trackIndex >= offset + total) {
      setTransitioning(false);
      setTrackIndex(offset);
    } else if (trackIndex < offset) {
      setTransitioning(false);
      setTrackIndex(offset + total - 1);
    }
  };

  useEffect(() => {
    if (!transitioning) {
      requestAnimationFrame(() => requestAnimationFrame(() => setTransitioning(true)));
    }
  }, [transitioning]);

  useEffect(() => {
    if (isHovered) { if (autoSlideRef.current) clearInterval(autoSlideRef.current); return; }
    autoSlideRef.current = setInterval(slideNext, 3000);
    return () => { if (autoSlideRef.current) clearInterval(autoSlideRef.current); };
  }, [isHovered, slideNext]);

  const totalCards = clonedVideos.length;
  const cardWidthPercent = 100 / visibleCount;
  const dotCount = videos.length;
  const activeDot = ((trackIndex - offset) % dotCount + dotCount) % dotCount;

  const actionBtn = "w-full flex items-center justify-center gap-2 rounded-md bg-[#1A5D68] px-4 py-2 text-sm font-bold text-white hover:bg-[#13454d] transition-colors mt-4";
  const inputStyle = "w-full rounded-md border border-gray-300 bg-gray-50 p-2 text-sm font-bold text-gray-900 placeholder:text-gray-500 focus:border-[#1A5D68] focus:ring-1 focus:ring-[#1A5D68] focus:outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-white";
  const getTabStyle = (type: string) => `flex-1 py-2 text-xs font-black rounded-md transition-all border ${supportType === type ? "bg-[#1A5D68] text-white border-[#1A5D68] shadow-sm" : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400"}`;

  return (
    <div className="p-4 sm:p-6 space-y-8 bg-gray-50/50 min-h-screen dark:bg-gray-950" style={{ fontFamily: "'DM Sans', 'Nunito', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;0,9..40,900&family=DM+Mono:wght@400;500&display=swap');
        body, * { font-family: 'DM Sans', sans-serif; }
        .mono { font-family: 'DM Mono', monospace !important; }
        .popup-scroll::-webkit-scrollbar { width: 4px; }
        .popup-scroll::-webkit-scrollbar-thumb { background: #1A5D68; border-radius: 99px; }
        .popup-scroll::-webkit-scrollbar-track { background: transparent; }
      `}</style>

      {/* ── Page Heading ── */}
      <div className="flex items-start gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A5D68] shadow-md shadow-[#1A5D68]/20">
              <MessageCircle size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">
                Help &amp; Support
              </h1>
              <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mt-0.5 tracking-wide">
                Get assistance, track trips and raise support tickets
              </p>
            </div>
          </div>
        </div>
        <div className="ml-auto hidden sm:flex items-center gap-2 rounded-full border border-[#1A5D68]/20 bg-[#1A5D68]/5 px-3.5 py-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-bold text-[#1A5D68] dark:text-[#4facb9] tracking-wide">Support Online</span>
        </div>
      </div>

      {/* ── Top 2 Columns ── */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#1A5D68]/20 bg-white p-6 shadow-sm dark:bg-[#111827] dark:border-[#1A5D68]/40">
          <div className="mb-6 flex items-center gap-2">
            <MessageCircle className="text-[#1A5D68]" size={20} />
            <h4 className="text-sm font-black text-[#1A5D68] dark:text-[#4facb9] tracking-widest">CHAT SUPPORT</h4>
          </div>
          <form className="space-y-5" action="/chat">
            <div>
              <label className="mb-2 block text-[10px] font-bold uppercase text-gray-500 tracking-widest">Support Type</label>
              <div className="flex gap-2">
                {["POD", "Balance", "Hold"].map((type) => (
                  <button key={type} type="button" onClick={() => setSupportType(type)} className={getTabStyle(type)}>{type}</button>
                ))}
              </div>
              <input type="hidden" name="type" value={supportType} />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase text-gray-500 tracking-widest">Subject</label>
              <input name="subject" type="text" placeholder="Enter subject..." className={inputStyle} required />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase text-gray-500 tracking-widest">Trip Number</label>
              <select name="trip_id" className={inputStyle}>
                <option value="TRP-8845">TRP-8845</option>
                <option value="TRP-1290">TRP-1290</option>
                <option value="TRP-4432">TRP-4432</option>
              </select>
            </div>
            <button type="submit" className={actionBtn}>Start Chat</button>
          </form>
        </div>

        {/* Contact Info — redesigned */}
        <div className="rounded-2xl border border-[#1A5D68]/20 bg-white shadow-sm overflow-hidden dark:bg-[#111827] dark:border-[#1A5D68]/40 flex flex-col">
          {/* Card Header Banner */}
          <div className="bg-gradient-to-br from-[#1A5D68] to-[#0f3d45] px-5 py-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-widest text-white/50 uppercase mb-0.5">Reach Us At</p>
              <h4 className="text-base font-black text-white tracking-tight">Contact Information</h4>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
              <Phone size={20} className="text-white" />
            </div>
          </div>

          {/* Contact Items */}
          <div className="flex flex-col divide-y divide-gray-100 dark:divide-gray-700/40 flex-1">
            {/* Phone */}
            <a href="tel:+919974744047" className="flex items-center gap-4 px-5 py-4 hover:bg-[#1A5D68]/[0.04] dark:hover:bg-[#1A5D68]/10 transition-colors group">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1A5D68]/10 text-[#1A5D68] group-hover:bg-[#1A5D68] group-hover:text-white transition-all">
                <Phone size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Mobile</p>
                <p className="text-sm font-black text-gray-800 dark:text-gray-100">+91 99747 44047</p>
              </div>
              <span className="text-[10px] font-bold text-[#1A5D68] dark:text-[#4facb9] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Call Now →</span>
            </a>

            {/* Email */}
            <a href="mailto:trucker@apexcelmove.com" className="flex items-center gap-4 px-5 py-4 hover:bg-[#1A5D68]/[0.04] dark:hover:bg-[#1A5D68]/10 transition-colors group">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1A5D68]/10 text-[#1A5D68] group-hover:bg-[#1A5D68] group-hover:text-white transition-all">
                <Mail size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Email</p>
                <p className="text-sm font-black text-gray-800 dark:text-gray-100 truncate">trucker@apexcelmove.com</p>
              </div>
              <span className="text-[10px] font-bold text-[#1A5D68] dark:text-[#4facb9] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Send →</span>
            </a>

            {/* Address */}
            <div className="flex items-start gap-4 px-5 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1A5D68]/10 text-[#1A5D68]">
                <MapPin size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Office Address</p>
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed">
                  4th Floor, Bijal Business Centre,<br />
                  C-425, Opp. Shyam Icon, Aslali,<br />
                  Ahmedabad — 382427
                </p>
              </div>
            </div>
          </div>

          {/* Business Hours Footer */}
          <div className="border-t border-gray-100 dark:border-gray-700/40 px-5 py-3 bg-gray-50/60 dark:bg-gray-800/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock size={13} className="text-[#1A5D68]" />
              <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 tracking-wide">MON – SAT &nbsp;·&nbsp; 9:00 AM – 7:00 PM</span>
            </div>
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open Now
            </span>
          </div>
        </div>
      </div>

      {/* ── Video Tutorials ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-black text-[#1A5D68] dark:text-[#4facb9] uppercase tracking-widest">Video Tutorials</h4>
          <div className="flex gap-2">
            <button onClick={slidePrev} className="rounded-full border border-[#1A5D68]/30 bg-white p-1.5 text-[#1A5D68] hover:bg-[#1A5D68] hover:text-white transition-all dark:bg-gray-800 dark:border-gray-600"><ChevronLeft size={18} /></button>
            <button onClick={slideNext} className="rounded-full border border-[#1A5D68]/30 bg-white p-1.5 text-[#1A5D68] hover:bg-[#1A5D68] hover:text-white transition-all dark:bg-gray-800 dark:border-gray-600"><ChevronRight size={18} /></button>
          </div>
        </div>

        <div className="overflow-hidden w-full" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
          <div
            onTransitionEnd={handleTransitionEnd}
            style={{
              display: "flex",
              width: `${(totalCards / visibleCount) * 100}%`,
              transform: `translateX(-${(trackIndex / totalCards) * 100}%)`,
              transition: transitioning ? "transform 0.5s cubic-bezier(0.4,0,0.2,1)" : "none",
            }}
          >
            {clonedVideos.map((video, i) => (
              <div
                key={`${video.id}-${i}`}
                style={{ width: `${cardWidthPercent / (totalCards / visibleCount)}%` }}
                className="flex-shrink-0 px-2"
              >
                <div
                  onClick={() => setSelectedVideo(video.id)}
                  className="relative cursor-pointer overflow-hidden rounded-xl bg-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 group"
                >
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-[180px] object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="rounded-full bg-white/20 p-4 backdrop-blur-md">
                      <Play fill="white" className="text-white" size={28} />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 p-3">
                    <p className="text-xs font-bold text-white">{video.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-1.5 pt-1">
          {Array.from({ length: dotCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setTransitioning(true); setTrackIndex(offset + i); }}
              className={`rounded-full transition-all duration-300 ${activeDot === i ? "bg-[#1A5D68] w-5 h-2" : "bg-gray-300 dark:bg-gray-600 w-2 h-2"}`}
            />
          ))}
        </div>
      </div>

      {/* ── Trip Details Table ── */}
      <div className="space-y-4">
        <h4 className="text-sm font-black text-[#1A5D68] dark:text-[#4facb9] uppercase tracking-widest">Trip Details</h4>

        <div className="rounded-2xl border border-[#1A5D68]/20 bg-white shadow-sm overflow-hidden dark:bg-[#111827] dark:border-[#1A5D68]/40">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1A5D68]/5 dark:bg-[#1A5D68]/10 border-b border-[#1A5D68]/10">
                  <th className="px-4 py-3.5 mono text-[10px] font-black uppercase tracking-widest text-[#1A5D68] w-10">#</th>
                  <th className="px-4 py-3.5 mono text-[10px] font-black uppercase tracking-widest text-[#1A5D68]">Date</th>
                  <th className="px-4 py-3.5 mono text-[10px] font-black uppercase tracking-widest text-[#1A5D68]">Trip Number</th>
                  <th className="px-4 py-3.5 mono text-[10px] font-black uppercase tracking-widest text-[#1A5D68]">Status</th>
                  <th className="px-4 py-3.5 mono text-[10px] font-black uppercase tracking-widest text-[#1A5D68] text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {trips.map((trip, idx) => (
                  <tr
                    key={trip.id}
                    className="border-b border-gray-100 dark:border-gray-700/40 hover:bg-[#1A5D68]/[0.03] dark:hover:bg-[#1A5D68]/10 transition-colors"
                  >
                    <td className="px-4 py-4">
                      <span className="mono text-xs font-bold text-gray-400">{String(idx + 1).padStart(2, "0")}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Calendar size={13} className="text-[#1A5D68] shrink-0" />
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">{trip.date}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="mono text-sm font-black text-[#1A5D68]">{trip.tripNumber}</p>
                      <p className="text-[10px] font-semibold text-gray-400 mt-0.5 flex items-center gap-1">
                        <RouteIcon size={9} className="shrink-0" />
                        {trip.route.from}
                        <span className="text-gray-300 dark:text-gray-600 mx-0.5">→</span>
                        {trip.route.to}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wide ${trip.statusColor}`}>
                        {trip.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setSelectedTrip(trip)}
                          title="View Details"
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A5D68]/10 text-[#1A5D68] hover:bg-[#1A5D68] hover:text-white transition-all duration-200 hover:scale-110 hover:shadow-md"
                        >
                          <Info size={14} />
                        </button>
                        <button
                          onClick={() => setTicketTrip(trip)}
                          title="Raise Ticket"
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-500 hover:bg-amber-500 hover:text-white transition-all duration-200 hover:scale-110 hover:shadow-md"
                        >
                          <Ticket size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Trip Detail Popup ── */}
      {selectedTrip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setSelectedTrip(null)}>
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#111827]" onClick={(e) => e.stopPropagation()}>
            <div className="bg-[#1A5D68] px-5 py-4 flex items-center justify-between">
              <div>
                <p className="mono text-[10px] font-bold text-white/60 tracking-widest uppercase">Trip Details</p>
                <p className="mono text-lg font-black text-white">{selectedTrip.tripNumber}</p>
              </div>
              <button onClick={() => setSelectedTrip(null)} className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="bg-[#1A5D68]/5 dark:bg-[#1A5D68]/15 px-5 py-3 flex items-center gap-2 border-b border-[#1A5D68]/10">
              <span className="text-sm font-black text-[#1A5D68] flex items-center gap-1.5"><RouteIcon size={13} />{selectedTrip.route.from}</span>
              <div className="flex-1 flex items-center gap-1">
                <div className="flex-1 border-t-2 border-dashed border-[#1A5D68]/30" />
                <Truck size={14} className="text-[#1A5D68]/40 shrink-0" />
                <div className="flex-1 border-t-2 border-dashed border-[#1A5D68]/30" />
              </div>
              <span className="text-sm font-black text-[#1A5D68] flex items-center gap-1.5">{selectedTrip.route.to}<RouteIcon size={13} /></span>
            </div>

            <div className="px-5 pt-3 pb-1">
              <span className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${selectedTrip.statusColor}`}>
                {selectedTrip.status}
              </span>
            </div>

            <div className="px-5 pb-4 max-h-72 overflow-y-auto popup-scroll">
              <DetailRow icon={Calendar}    label="Date"       value={selectedTrip.date} />
              <DetailRow icon={User}        label="Driver"     value={selectedTrip.driver} />
              <DetailRow icon={Truck}       label="Truck No."  value={selectedTrip.truck} />
              <DetailRow icon={Package}     label="Goods"      value={selectedTrip.goods} />
              <DetailRow icon={Weight}      label="Weight"     value={selectedTrip.weight} />
              <DetailRow icon={IndianRupee} label="Freight"    value={selectedTrip.freight} />
              <DetailRow icon={Clock}       label="Departure"  value={selectedTrip.departure} />
              <DetailRow icon={Clock}       label="Arrival"    value={selectedTrip.arrival} />
              <DetailRow icon={RouteIcon}   label="Distance"   value={selectedTrip.distance} />
              <DetailRow icon={FileText}    label="Remarks"    value={selectedTrip.remarks} />
            </div>

            <div className="px-5 pb-5">
              <button onClick={() => setSelectedTrip(null)} className="w-full rounded-xl bg-[#1A5D68] py-2.5 text-sm font-black text-white hover:bg-[#13454d] transition-colors tracking-wide">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Raise Ticket Popup ── */}
      {ticketTrip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setTicketTrip(null)}>
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#111827]" onClick={(e) => e.stopPropagation()}>
            <div className="bg-amber-500 px-5 py-4 flex items-center justify-between">
              <div>
                <p className="mono text-[10px] font-bold text-white/70 tracking-widest uppercase">Raise Ticket</p>
                <p className="mono text-lg font-black text-white">{ticketTrip.tripNumber}</p>
              </div>
              <button onClick={() => setTicketTrip(null)} className="rounded-full bg-white/20 p-2 text-white hover:bg-white/30 transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 px-5 py-2.5 flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 border-b border-amber-100 dark:border-amber-800/30">
              <RouteIcon size={11} />
              <span>{ticketTrip.route.from} → {ticketTrip.route.to}</span>
              <span className="ml-auto mono text-[10px] font-semibold text-amber-500">{ticketTrip.date}</span>
            </div>

            <div className="px-5 py-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-[10px] font-black uppercase tracking-widest text-gray-500">Issue Type</label>
                <select className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-2.5 text-sm font-semibold text-gray-800 dark:text-white focus:border-amber-400 focus:ring-1 focus:ring-amber-400 focus:outline-none">
                  <option>POD Missing</option>
                  <option>Payment Discrepancy</option>
                  <option>Delay Issue</option>
                  <option>Damage Report</option>
                  <option>Wrong Route</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[10px] font-black uppercase tracking-widest text-gray-500">Priority</label>
                <div className="flex gap-2">
                  {[
                    { label: "Low",    checked: false, active: "peer-checked:bg-emerald-500 peer-checked:border-emerald-500" },
                    { label: "Medium", checked: true,  active: "peer-checked:bg-amber-500 peer-checked:border-amber-500" },
                    { label: "High",   checked: false, active: "peer-checked:bg-red-500 peer-checked:border-red-500" },
                  ].map(({ label, checked, active }) => (
                    <label key={label} className="flex-1 cursor-pointer">
                      <input type="radio" name="priority" value={label} className="peer sr-only" defaultChecked={checked} />
                      <div className={`text-center py-2 rounded-lg border-2 text-xs font-black border-gray-200 dark:border-gray-700 text-gray-400 transition-all ${active} peer-checked:text-white`}>
                        {label}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[10px] font-black uppercase tracking-widest text-gray-500">Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe your issue in detail..."
                  className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-2.5 text-sm font-medium text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="px-5 pb-5 flex gap-2">
              <button onClick={() => setTicketTrip(null)} className="flex-1 rounded-xl border border-gray-200 dark:border-gray-700 py-2.5 text-sm font-black text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                Cancel
              </button>
              <button
                onClick={() => { alert(`Ticket raised for ${ticketTrip.tripNumber}`); setTicketTrip(null); }}
                className="flex-1 rounded-xl bg-amber-500 py-2.5 text-sm font-black text-white hover:bg-amber-600 transition-colors flex items-center justify-center gap-2"
              >
                <Ticket size={14} /> Submit Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── YouTube Video Modal ── */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl">
            <button onClick={() => setSelectedVideo(null)} className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors">
              <X size={24} />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}