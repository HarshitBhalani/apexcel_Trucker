"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Badge from "@/trucker/components/ui/badge/Badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/trucker/components/ui/table";

type TruckType = "OPEN" | "CLOSED" | "IMPORT/EXPORT" | "TRAILER";

type Truck = {
  id: number;
  truckName: string;
  truckNumber: string;
  truckType: TruckType;
  feet: string;
  wheels: string;
  axleType: string;
  tonnage: string;
  height: string;
  width: string;
  trailerLBH: string;
  rcNumber: string;
  rcPhotoName: string;
  fastTagNumber: string;
  fastTagPhotoName: string;
  assignedDriver: string;
  address: string;
  lastLocation: string;
  submittedAt: string;
  status: "Pending" | "Inactive";
  isEnabled: boolean;
};

const truckTypeOptions: TruckType[] = [
  "OPEN",
  "CLOSED",
  "IMPORT/EXPORT",
  "TRAILER",
];

const openHeightWidthOptions = ["8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"];
const wheelsOptions = ["10", "12", "14", "16", "18"];
const tonnageBaseOptions = ["4", "6", "7", "8", "9", "10", "15", "16", "20", "24", "25", "40", "45"];
const trailerTonnageOptions = ["90"];
const openFeetOptions = ["17", "19", "20", "22", "24", "27", "32"];
const closedFeetOptions = ["14", "17", "20", "24", "40", "42"];
const importExportFeetOptions = ["20", "40"];
const trailerFeetOptions = ["20", "22", "24", "28", "30", "32", "40"];
const closedAxleOptions = [
  "Single Axle",
  "Multi Axle",
  "Single Axle HC",
  "Multi Axle HC",
  "Triple Axle",
  "Triple Axle HC",
];

const verifiedDrivers = [
  { id: "d1", name: "Ramesh Patel", mobile: "+91 9876543210" },
  { id: "d2", name: "Suresh Yadav", mobile: "+91 9988776655" },
  { id: "d3", name: "Imran Sheikh", mobile: "+91 9090909090" },
  { id: "d4", name: "Aman Singh", mobile: "+91 8787878787" },
  { id: "d5", name: "Vikram Chauhan", mobile: "+91 9123456780" },
  { id: "d6", name: "Ravi Solanki", mobile: "+91 9234567890" },
  { id: "d7", name: "Farhan Khan", mobile: "+91 9345678901" },
  { id: "d8", name: "Deepak Verma", mobile: "+91 9456789012" },
  { id: "d9", name: "Jignesh Parmar", mobile: "+91 9567890123" },
  { id: "d10", name: "Nitin Sharma", mobile: "+91 9678901234" },
];

const initialForm = {
  truckName: "",
  truckNumber: "",
  truckType: "" as TruckType | "",
  feet: "",
  wheels: "",
  axleType: "",
  tonnage: "",
  customTonnage: "",
  height: "",
  customHeight: "",
  width: "",
  customWidth: "",
  customWheels: "",
  customFeet: "",
  trailerLBH: "",
  rcNumber: "",
  rcPhotoName: "",
  fastTagNumber: "",
  fastTagPhotoName: "",
  selectedDriverId: "",
  assignedDriver: "",
  address: "",
};

const fieldClass =
  "h-11 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 text-sm text-black placeholder-gray-400 focus:bg-blue-50 focus:border-blue-400 focus:outline-none";

const manualFieldClass =
  "h-9 w-28 rounded-lg border border-gray-300 bg-gray-50 px-2.5 text-sm text-black placeholder-gray-400 focus:bg-blue-50 focus:border-blue-400 focus:outline-none";

const fileBoxClass =
  "h-11 rounded-lg border border-gray-300 bg-gray-50 px-3 text-sm text-black placeholder-gray-400";
const sectionLabelClass = "mb-2 block text-xs font-medium text-gray-800";

const OptionButton = ({
  value,
  selected,
  onClick,
}: {
  value: string;
  selected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`rounded-lg border px-3 py-1.5 text-xs transition ${
      selected
        ? "border-orange-500 bg-orange-500 text-white"
        : "border-gray-300 bg-gray-100 text-black hover:border-orange-400"
    }`}
  >
    {value}
  </button>
);

const PencilIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 20H8L18.5 9.5C19.3 8.7 19.3 7.4 18.5 6.6L17.4 5.5C16.6 4.7 15.3 4.7 14.5 5.5L4 16V20Z" stroke="currentColor" strokeWidth="1.5" />
    <path d="M13 7L17 11" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 7H20" stroke="currentColor" strokeWidth="1.5" />
    <path d="M9 7V5C9 4.4 9.4 4 10 4H14C14.6 4 15 4.4 15 5V7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M7 7L8 19C8.1 19.6 8.5 20 9 20H15C15.5 20 15.9 19.6 16 19L17 7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 11V17" stroke="currentColor" strokeWidth="1.5" />
    <path d="M14 11V17" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export default function TruckPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFieldEditOpen, setIsFieldEditOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isDriverMenuOpen, setIsDriverMenuOpen] = useState(false);
  const [trucks, setTrucks] = useState<Truck[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState(initialForm);
  const fastTagPhotoInputRef = useRef<HTMLInputElement>(null);
  const rcPhotoInputRef = useRef<HTMLInputElement>(null);
  const editDriverMenuRef = useRef<HTMLDivElement>(null);
  const [fieldEdit, setFieldEdit] = useState<{
    truckId: number | null;
    field: "truckName" | "driver" | "location" | null;
    value: string;
    driverId: string;
  }>({
    truckId: null,
    field: null,
    value: "",
    driverId: "",
  });

  useEffect(() => {
    document.body.style.overflow = isOpen || isFieldEditOpen ? "hidden" : "auto";
  }, [isOpen, isFieldEditOpen]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isDriverMenuOpen) return;
    const onClickOutside = (event: MouseEvent) => {
      if (
        editDriverMenuRef.current &&
        !editDriverMenuRef.current.contains(event.target as Node)
      ) {
        setIsDriverMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [isDriverMenuOpen]);

  const hasOpen = form.truckType === "OPEN";
  const hasImportExport = form.truckType === "IMPORT/EXPORT";
  const hasClosed = form.truckType === "CLOSED";
  const hasTrailer = form.truckType === "TRAILER";

  const feetConfig = useMemo(() => {
    if (hasTrailer) {
      return { options: trailerFeetOptions, manualAllowed: false };
    }
    if (hasImportExport) {
      return { options: importExportFeetOptions, manualAllowed: false };
    }
    if (hasClosed) {
      return { options: closedFeetOptions, manualAllowed: false };
    }
    if (hasOpen) {
      return { options: openFeetOptions, manualAllowed: true };
    }
    return { options: [] as string[], manualAllowed: false };
  }, [hasTrailer, hasOpen, hasImportExport, hasClosed]);

  const tonnageOptions = useMemo(() => {
    if (hasTrailer) return trailerTonnageOptions;
    return tonnageBaseOptions;
  }, [hasTrailer]);

  const setTruckType = (type: TruckType) => {
    setForm((prev) => ({
      ...prev,
      truckType: type,
      feet: "",
      wheels: "",
      axleType: "",
      tonnage: "",
      customTonnage: "",
      height: "",
      customHeight: "",
      width: "",
      customWidth: "",
      customWheels: "",
      customFeet: "",
      trailerLBH: "",
    }));
  };

  const assignDriver = () => {
    const selected = verifiedDrivers.find((d) => d.id === form.selectedDriverId);
    if (!selected) return;
    setForm((prev) => ({ ...prev, assignedDriver: selected.name }));
  };

  const removeTruck = (id: number) => {
    setTrucks((prev) => prev.filter((truck) => truck.id !== id));
  };

  const openFieldEdit = (truck: Truck, field: "truckName" | "driver" | "location") => {
    setIsDriverMenuOpen(false);
    setFieldEdit({
      truckId: truck.id,
      field,
      value:
        field === "truckName"
          ? truck.truckName
          : field === "location"
            ? truck.lastLocation
            : truck.assignedDriver,
      driverId:
        field === "driver"
          ? verifiedDrivers.find((d) => d.name === truck.assignedDriver)?.id || ""
          : "",
    });
    setIsFieldEditOpen(true);
  };

  const saveFieldEdit = () => {
    if (!fieldEdit.truckId || !fieldEdit.field) return;
    setTrucks((prev) =>
      prev.map((truck) => {
        if (truck.id !== fieldEdit.truckId) return truck;
        if (fieldEdit.field === "truckName") {
          return { ...truck, truckName: fieldEdit.value.trim() || truck.truckName };
        }
        if (fieldEdit.field === "location") {
          return { ...truck, lastLocation: fieldEdit.value.trim() || truck.lastLocation };
        }
        if (fieldEdit.field === "driver") {
          const selectedDriver = verifiedDrivers.find((d) => d.id === fieldEdit.driverId);
          return { ...truck, assignedDriver: selectedDriver?.name || truck.assignedDriver };
        }
        return truck;
      }),
    );
    setIsFieldEditOpen(false);
    setIsDriverMenuOpen(false);
    setFieldEdit({ truckId: null, field: null, value: "", driverId: "" });
  };

  const toggleTruckEnabled = (id: number) => {
    setTrucks((prev) =>
      prev.map((truck) =>
        truck.id === id
          ? {
              ...truck,
              isEnabled: !truck.isEnabled,
              status: truck.isEnabled ? "Inactive" : "Pending",
            }
          : truck,
      ),
    );
  };

  const onMapClick = () => {
    window.alert("Fast track API integration pending. Please use manual location for now.");
  };

  const removeFastTagPhoto = () => {
    setForm((prev) => ({ ...prev, fastTagPhotoName: "" }));
    if (fastTagPhotoInputRef.current) {
      fastTagPhotoInputRef.current.value = "";
    }
  };

  const removeRcPhoto = () => {
    setForm((prev) => ({ ...prev, rcPhotoName: "" }));
    if (rcPhotoInputRef.current) {
      rcPhotoInputRef.current.value = "";
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    const truckNumberPattern = /^[A-Z]{2}\d{2}\s?[A-Z]{1,2}\s?\d{4}$/i;
    const isInRange = (value: string, min: number, max: number) => {
      const parsed = Number(value);
      return Number.isFinite(parsed) && parsed >= min && parsed <= max;
    };

    if (!form.truckName.trim()) nextErrors.truckName = "Truck name required";
    if (!form.truckNumber.trim()) nextErrors.truckNumber = "Truck number required";
    else if (!truckNumberPattern.test(form.truckNumber.trim())) {
      nextErrors.truckNumber = "Use format like GJ01 AB 1234";
    }
    if (!form.truckType) nextErrors.truckType = "Select truck type";
    if (!form.feet) nextErrors.feet = "Select feet";
    if (feetConfig.manualAllowed && form.feet === "Manual" && !form.customFeet.trim()) {
      nextErrors.customFeet = "Enter manual feet (14-40)";
    } else if (feetConfig.manualAllowed && form.feet === "Manual" && !isInRange(form.customFeet, 14, 40)) {
      nextErrors.customFeet = "Manual feet must be between 14 and 40";
    }
    if (hasOpen && !form.wheels) nextErrors.wheels = "Select wheels";
    if (hasClosed && !form.axleType) nextErrors.axleType = "Select axle type";
    if (!form.tonnage) nextErrors.tonnage = "Select tonnage";
    if (!hasTrailer && !form.height) nextErrors.height = "Select height";
    if ((hasOpen || hasClosed) && !form.width) nextErrors.width = "Select width";
    if (hasTrailer && !form.trailerLBH.trim()) nextErrors.trailerLBH = "Enter trailer LBH";
    if (form.height === "Manual" && !form.customHeight.trim()) nextErrors.customHeight = "Enter custom height (8-15)";
    else if (form.height === "Manual" && !isInRange(form.customHeight, 8, 15)) {
      nextErrors.customHeight = "Manual height must be between 8 and 15";
    }
    if ((hasOpen || hasClosed) && form.width === "Manual" && !form.customWidth.trim()) nextErrors.customWidth = "Enter custom width (4-50)";
    else if ((hasOpen || hasClosed) && form.width === "Manual" && !isInRange(form.customWidth, 4, 50)) {
      nextErrors.customWidth = "Manual width must be between 4 and 50";
    }
    if (form.wheels === "Manual" && !form.customWheels.trim()) nextErrors.customWheels = "Enter manual wheels (4-40)";
    else if (form.wheels === "Manual" && !isInRange(form.customWheels, 4, 40)) {
      nextErrors.customWheels = "Manual wheels must be between 4 and 40";
    }
    if (form.tonnage === "Manual" && !form.customTonnage.trim()) {
      nextErrors.customTonnage = hasTrailer
        ? "Enter custom tonnage (6-60)"
        : "Enter custom tonnage (4-50)";
    } else if (form.tonnage === "Manual") {
      const min = hasTrailer ? 6 : 4;
      const max = hasTrailer ? 60 : 50;
      if (!isInRange(form.customTonnage, min, max)) {
        nextErrors.customTonnage = `Manual tonnage must be between ${min} and ${max}`;
      }
    }
    if (!form.rcNumber.trim()) nextErrors.rcNumber = "RC number required";
    if (!form.rcPhotoName.trim()) nextErrors.rcPhotoName = "RC photo required";
    if (!form.fastTagNumber.trim()) nextErrors.fastTagNumber = "Fast tag number required";
    if (!form.fastTagPhotoName.trim()) nextErrors.fastTagPhotoName = "Fast tag photo required";
    if (!form.assignedDriver.trim()) nextErrors.assignedDriver = "Assign one verified driver";
    if (!form.address.trim()) nextErrors.address = "Address required";
    else if (form.address.trim().length < 8) nextErrors.address = "Address is too short";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const newTruck: Truck = {
      id: Date.now(),
      truckName: form.truckName.trim(),
      truckNumber: form.truckNumber.trim().toUpperCase(),
      truckType: form.truckType as TruckType,
      feet: form.feet === "Manual" ? form.customFeet : form.feet || "N/A",
      wheels: form.wheels === "Manual" ? form.customWheels : form.wheels,
      axleType: form.axleType || "N/A",
      tonnage: form.tonnage === "Manual" ? form.customTonnage : form.tonnage,
      height: hasTrailer ? "N/A" : form.height === "Manual" ? form.customHeight : form.height,
      width: hasImportExport || hasTrailer ? "N/A" : form.width === "Manual" ? form.customWidth : form.width,
      trailerLBH: hasTrailer ? form.trailerLBH : "N/A",
      rcNumber: form.rcNumber,
      rcPhotoName: form.rcPhotoName,
      fastTagNumber: form.fastTagNumber,
      fastTagPhotoName: form.fastTagPhotoName,
      assignedDriver: form.assignedDriver,
      address: form.address,
      lastLocation: form.address,
      submittedAt: new Date().toLocaleString(),
      status: "Pending",
      isEnabled: true,
    };

    setTrucks((prev) => [...prev, newTruck]);
    setForm(initialForm);
    setErrors({});
    setIsOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Truck Management</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
        >
          + Add Truck
        </button>
      </div>

      {trucks.length > 0 && (
        <div className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <Table className="w-full table-auto">
            <TableHeader className="border-b border-gray-100 bg-gray-50">
              <TableRow>
                <TableCell isHeader className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                  No.
                </TableCell>
                <TableCell isHeader className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Truck No.
                </TableCell>
                <TableCell isHeader className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Driver
                </TableCell>
                <TableCell isHeader className="w-[200px] min-w-[200px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Location
                </TableCell>
                <TableCell isHeader className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Status
                </TableCell>
                <TableCell isHeader className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Delete
                </TableCell>
                <TableCell isHeader className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Enable / Disable
                </TableCell>
              </TableRow>
            </TableHeader><TableBody className="divide-y divide-gray-100">
              {trucks.map((truck, index) => (
                <TableRow key={truck.id} className="transition hover:bg-gray-50">
                  <TableCell className="px-6 py-4 text-center text-gray-700">{index + 1}</TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <span className="font-medium text-gray-900">{truck.truckName}</span>
                        <button
                          type="button"
                          onClick={() => openFieldEdit(truck, "truckName")}
                          className="inline-flex items-center justify-center rounded-md p-1 text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                          aria-label="Edit truck name"
                          title="Edit truck name"
                        >
                          <PencilIcon />
                        </button>
                      </div>
                      <span className="text-xs text-gray-500">{truck.truckNumber}</span>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-700">{truck.assignedDriver}</span>
                      <button
                        type="button"
                        onClick={() => openFieldEdit(truck, "driver")}
                        className="inline-flex items-center justify-center rounded-md p-1 text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                        aria-label="Edit driver"
                        title="Edit driver"
                      >
                        <PencilIcon />
                      </button>
                    </div>
                  </TableCell>
                  <TableCell className="w-[200px] min-w-[200px] px-6 py-4">
                    <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-2 py-1.5">
                      <button
                        type="button"
                        onClick={onMapClick}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-600 transition hover:border-orange-300 hover:text-orange-600"
                        title="Fetch location"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 13.4C13.3255 13.4 14.4 12.3255 14.4 11C14.4 9.67452 13.3255 8.6 12 8.6C10.6745 8.6 9.6 9.67452 9.6 11C9.6 12.3255 10.6745 13.4 12 13.4Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M20 11C20 17 12 22 12 22C12 22 4 17 4 11C4 6.58172 7.58172 3 12 3C16.4183 3 20 6.58172 20 11Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                        </svg>
                      </button>
                      <span className="w-[120px] truncate text-xs text-gray-700">{truck.lastLocation}</span>
                      <button
                        type="button"
                        onClick={() => openFieldEdit(truck, "location")}
                        className="inline-flex items-center justify-center rounded-md bg-white p-1 text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                        aria-label="Edit location"
                        title="Edit location"
                      >
                        <PencilIcon />
                      </button>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <Badge size="sm" color={truck.status === "Inactive" ? "warning" : "primary"}>
                      {truck.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <button
                      type="button"
                      onClick={() => removeTruck(truck.id)}
                      className="inline-flex items-center justify-center rounded-md p-1 text-red-500 transition hover:bg-red-50 hover:text-red-600"
                      aria-label="Delete truck"
                      title="Delete truck"
                    >
                      <TrashIcon />
                    </button>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <button
                      type="button"
                      onClick={() => toggleTruckEnabled(truck.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        truck.isEnabled ? "bg-emerald-100 text-emerald-700" : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {truck.isEnabled ? "Enabled" : "Disabled"}
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {mounted &&
        isOpen &&
        createPortal(
          <>
          <div
            className="fixed inset-0 z-[999] bg-slate-900/50 backdrop-blur-[12px] backdrop-saturate-150 transition-all duration-300"
            onClick={() => setIsOpen(false)}
          />

          <div className="fixed inset-0 z-[1000] flex items-center justify-center px-4">
            <div className="modal-scroll relative max-h-[90vh] w-full max-w-[500px] overflow-y-auto rounded-2xl bg-white p-6 pr-4 shadow-2xl">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
              >
                X
              </button>

              <h2 className="mb-6 text-lg font-semibold text-gray-900">Add Truck</h2>

              <div className="mb-6 grid grid-cols-1 gap-4">
                <div>
                  <label className={sectionLabelClass}>Truck Name :</label>
                  <input
                    placeholder="Enter truck name"
                    value={form.truckName}
                    onChange={(e) => setForm((prev) => ({ ...prev, truckName: e.target.value }))}
                    className={`${fieldClass} ${errors.truckName ? "border-red-500" : "border-gray-300"}`}
                  />
                  {errors.truckName ? <p className="mt-1 text-xs text-red-500">{errors.truckName}</p> : null}
                </div>

                <div>
                  <label className={sectionLabelClass}>Truck No. (Example: GJ01 AB 1234) :</label>
                  <input
                    placeholder="GJ01 AB 1234"
                    value={form.truckNumber}
                    onChange={(e) => setForm((prev) => ({ ...prev, truckNumber: e.target.value }))}
                    className={`${fieldClass} ${errors.truckNumber ? "border-red-500" : "border-gray-300"}`}
                  />
                  {errors.truckNumber ? <p className="mt-1 text-xs text-red-500">{errors.truckNumber}</p> : null}
                </div>
              </div>

              <div className="mb-6">
                <p className="mb-2 text-xs font-medium text-gray-800">Truck Type :</p>
                <div className="flex flex-wrap gap-2">
                  {truckTypeOptions.map((type) => (
                    <OptionButton
                      key={type}
                      value={type}
                      selected={form.truckType === type}
                      onClick={() => setTruckType(type)}
                    />
                  ))}
                </div>
                {errors.truckType ? <p className="mt-1 text-xs text-red-500">{errors.truckType}</p> : null}
              </div>

              {feetConfig.options.length > 0 && (
                <div className="mb-6">
                  <p className="mb-2 text-xs font-medium text-gray-800">Select Fleet WHeels/Tyres :</p>
                  <div className="flex flex-wrap gap-2">
                    {feetConfig.options.map((option) => (
                      <OptionButton
                        key={option}
                        value={`${option} ft`}
                        selected={form.feet === option}
                        onClick={() => setForm((prev) => ({ ...prev, feet: option }))}
                      />
                    ))}
                    {feetConfig.manualAllowed ? (
                      <OptionButton
                        value="Manual"
                        selected={form.feet === "Manual"}
                        onClick={() => setForm((prev) => ({ ...prev, feet: "Manual" }))}
                      />
                    ) : null}
                    {feetConfig.manualAllowed && form.feet === "Manual" ? (
                      <input
                        type="number"
                        min={14}
                        max={40}
                        placeholder="14-40"
                        value={form.customFeet}
                        onChange={(e) => setForm((prev) => ({ ...prev, customFeet: e.target.value }))}
                        className={manualFieldClass}
                      />
                    ) : null}
                  </div>
                  {errors.feet ? <p className="mt-1 text-xs text-red-500">{errors.feet}</p> : null}
                  {errors.customFeet ? <p className="mt-1 text-xs text-red-500">{errors.customFeet}</p> : null}
                </div>
              )}

              {hasOpen && (
                <div className="mb-6">
                  <p className="mb-2 text-xs font-medium text-gray-800">Select Wheels :</p>
                  <div className="flex flex-wrap gap-2">
                    {wheelsOptions.map((option) => (
                      <OptionButton
                        key={option}
                        value={`${option} Wheels`}
                        selected={form.wheels === option}
                        onClick={() => setForm((prev) => ({ ...prev, wheels: option }))}
                      />
                    ))}
                    <OptionButton
                      value="Manual"
                      selected={form.wheels === "Manual"}
                      onClick={() => setForm((prev) => ({ ...prev, wheels: "Manual" }))}
                    />
                    {form.wheels === "Manual" ? (
                      <input
                        type="number"
                        min={4}
                        max={40}
                        placeholder="4-40"
                        value={form.customWheels}
                        onChange={(e) => setForm((prev) => ({ ...prev, customWheels: e.target.value }))}
                        className={manualFieldClass}
                      />
                    ) : null}
                  </div>
                  {errors.wheels ? <p className="mt-1 text-xs text-red-500">{errors.wheels}</p> : null}
                  {errors.customWheels ? <p className="mt-1 text-xs text-red-500">{errors.customWheels}</p> : null}
                </div>
              )}

              {hasClosed && (
                <div className="mb-6">
                  <p className="mb-2 text-xs font-medium text-gray-800">Select 32 feet axle type :</p>
                  <div className="flex flex-wrap gap-2">
                    {closedAxleOptions.map((option) => (
                      <OptionButton
                        key={option}
                        value={option}
                        selected={form.axleType === option}
                        onClick={() => setForm((prev) => ({ ...prev, axleType: option }))}
                      />
                    ))}
                  </div>
                  {errors.axleType ? <p className="mt-1 text-xs text-red-500">{errors.axleType}</p> : null}
                </div>
              )}

              <div className="mb-6">
                <p className="mb-2 text-xs font-medium text-gray-800">Select Tonnage :</p>
                <div className="flex flex-wrap gap-2">
                  {tonnageOptions.map((option) => (
                    <OptionButton
                      key={option}
                      value={`${option} MT`}
                      selected={form.tonnage === option}
                      onClick={() => setForm((prev) => ({ ...prev, tonnage: option }))}
                    />
                  ))}
                  <OptionButton
                    value="Manual"
                    selected={form.tonnage === "Manual"}
                    onClick={() => setForm((prev) => ({ ...prev, tonnage: "Manual" }))}
                  />
                  {form.tonnage === "Manual" ? (
                    <input
                      type="number"
                      min={hasTrailer ? 6 : 4}
                      max={hasTrailer ? 60 : 50}
                      placeholder={hasTrailer ? "6-60" : "4-50"}
                      value={form.customTonnage}
                      onChange={(e) => setForm((prev) => ({ ...prev, customTonnage: e.target.value }))}
                      className={manualFieldClass}
                    />
                  ) : null}
                </div>
                {errors.tonnage ? <p className="mt-1 text-xs text-red-500">{errors.tonnage}</p> : null}
                {errors.customTonnage ? <p className="mt-1 text-xs text-red-500">{errors.customTonnage}</p> : null}
              </div>

              {!hasTrailer && (
                <div className="mb-6">
                  <p className="mb-2 text-xs font-medium text-gray-800">Select Height :</p>
                  <div className="flex flex-wrap gap-2">
                    {openHeightWidthOptions.map((option) => (
                      <OptionButton
                        key={option}
                        value={option}
                        selected={form.height === option}
                        onClick={() => setForm((prev) => ({ ...prev, height: option }))}
                      />
                    ))}
                    <OptionButton
                      value="Manual"
                      selected={form.height === "Manual"}
                      onClick={() => setForm((prev) => ({ ...prev, height: "Manual" }))}
                    />
                    {form.height === "Manual" ? (
                      <input
                        type="number"
                        min={8}
                        max={15}
                        placeholder="8-15"
                        value={form.customHeight}
                        onChange={(e) => setForm((prev) => ({ ...prev, customHeight: e.target.value }))}
                        className={manualFieldClass}
                      />
                    ) : null}
                  </div>
                  {errors.height ? <p className="mt-1 text-xs text-red-500">{errors.height}</p> : null}
                  {errors.customHeight ? <p className="mt-1 text-xs text-red-500">{errors.customHeight}</p> : null}
                </div>
              )}

              {(hasOpen || hasClosed) && (
                <div className="mb-6">
                  <p className="mb-2 text-xs font-medium text-gray-800">Select Width :</p>
                  <div className="flex flex-wrap gap-2">
                    {openHeightWidthOptions.map((option) => (
                      <OptionButton
                        key={option}
                        value={option}
                        selected={form.width === option}
                        onClick={() => setForm((prev) => ({ ...prev, width: option }))}
                      />
                    ))}
                    <OptionButton
                      value="Manual"
                      selected={form.width === "Manual"}
                      onClick={() => setForm((prev) => ({ ...prev, width: "Manual" }))}
                    />
                    {form.width === "Manual" ? (
                      <input
                        type="number"
                        min={4}
                        max={50}
                        placeholder="4-50"
                        value={form.customWidth}
                        onChange={(e) => setForm((prev) => ({ ...prev, customWidth: e.target.value }))}
                        className={manualFieldClass}
                      />
                    ) : null}
                  </div>
                  {errors.width ? <p className="mt-1 text-xs text-red-500">{errors.width}</p> : null}
                  {errors.customWidth ? <p className="mt-1 text-xs text-red-500">{errors.customWidth}</p> : null}
                </div>
              )}

              {hasTrailer && (
                <div className="mb-6">
                  <label className={sectionLabelClass}>Enter Trailer LBH :</label>
                  <input
                    placeholder="Example: L 40 x B 8 x H 9"
                    value={form.trailerLBH}
                    onChange={(e) => setForm((prev) => ({ ...prev, trailerLBH: e.target.value }))}
                    className={`${fieldClass} ${errors.trailerLBH ? "border-red-500" : "border-gray-300"}`}
                  />
                  {errors.trailerLBH ? <p className="mt-1 text-xs text-red-500">{errors.trailerLBH}</p> : null}
                </div>
              )}

              <div className="mb-6 grid grid-cols-1 gap-4">
                <div>
                  <label className={sectionLabelClass}>RC Number :</label>
                  <input
                    placeholder="Enter RC number"
                    value={form.rcNumber}
                    onChange={(e) => setForm((prev) => ({ ...prev, rcNumber: e.target.value }))}
                    className={`${fieldClass} ${errors.rcNumber ? "border-red-500" : "border-gray-300"}`}
                  />
                  {errors.rcNumber ? <p className="mt-1 text-xs text-red-500">{errors.rcNumber}</p> : null}
                </div>

                <div>
                  <label className={sectionLabelClass}>RC Photo Upload :</label>
                  <input
                    ref={rcPhotoInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        rcPhotoName: e.target.files?.[0]?.name || "",
                      }))
                    }
                    className="hidden"
                  />
                  <div
                    className={`${fileBoxClass} flex items-center ${errors.rcPhotoName ? "border-red-500" : "border-gray-300"}`}
                  >
                    {!form.rcPhotoName ? (
                      <button
                        type="button"
                        onClick={() => rcPhotoInputRef.current?.click()}
                        className="font-medium text-orange-600 hover:underline"
                      >
                        Select File
                      </button>
                    ) : (
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate text-gray-700">{form.rcPhotoName}</span>
                        <button
                          type="button"
                          onClick={removeRcPhoto}
                          className="text-red-500 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                  {errors.rcPhotoName ? <p className="mt-1 text-xs text-red-500">{errors.rcPhotoName}</p> : null}
                </div>
              </div>

              <div className="mb-6 grid grid-cols-1 gap-4">
                <div>
                  <label className={sectionLabelClass}>Fast Tag Number :</label>
                  <input
                    placeholder="Enter fast tag number"
                    value={form.fastTagNumber}
                    onChange={(e) => setForm((prev) => ({ ...prev, fastTagNumber: e.target.value }))}
                    className={`${fieldClass} ${errors.fastTagNumber ? "border-red-500" : "border-gray-300"}`}
                  />
                  {errors.fastTagNumber ? <p className="mt-1 text-xs text-red-500">{errors.fastTagNumber}</p> : null}
                </div>

                <div>
                  <label className={sectionLabelClass}>Fast Tag Photo Upload :</label>
                  <input
                    ref={fastTagPhotoInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        fastTagPhotoName: e.target.files?.[0]?.name || "",
                      }))
                    }
                    className="hidden"
                  />
                  <div
                    className={`${fileBoxClass} flex items-center ${errors.fastTagPhotoName ? "border-red-500" : "border-gray-300"}`}
                  >
                    {!form.fastTagPhotoName ? (
                      <button
                        type="button"
                        onClick={() => fastTagPhotoInputRef.current?.click()}
                        className="font-medium text-orange-600 hover:underline"
                      >
                        Select File
                      </button>
                    ) : (
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate text-gray-700">
                          {form.fastTagPhotoName}
                        </span>
                        <button
                          type="button"
                          onClick={removeFastTagPhoto}
                          className="text-red-500 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                  {errors.fastTagPhotoName ? <p className="mt-1 text-xs text-red-500">{errors.fastTagPhotoName}</p> : null}
                </div>
              </div>

              <div className="mb-6">
                <label className={sectionLabelClass}>Assign Driver (Verified List) :</label>
                <div className="flex w-full flex-col gap-2">
                  <div className="relative w-full">
                    <select
                      value={form.selectedDriverId}
                      onChange={(e) => setForm((prev) => ({ ...prev, selectedDriverId: e.target.value }))}
                      className="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-gray-50 px-3 pr-10 text-sm text-black focus:bg-blue-50 focus:border-blue-400"
                    >
                      <option value="">Select verified driver</option>
                      {verifiedDrivers.map((driver) => (
                        <option key={driver.id} value={driver.id}>
                          {driver.name} ({driver.mobile})
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4 6L8 10L12 6"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={assignDriver}
                    className="h-11 w-full rounded-lg bg-orange-500 px-6 py-2 text-sm font-medium text-white hover:bg-orange-600"
                  >
                    Assign
                  </button>
                </div>
                <p className="mt-2 text-sm text-gray-700">
                  Assigned Driver:{" "}
                  <span className="font-medium">{form.assignedDriver || "Not assigned"}</span>
                </p>
                {errors.assignedDriver ? <p className="mt-1 text-xs text-red-500">{errors.assignedDriver}</p> : null}
              </div>

              <div className="mb-6">
                <label className={sectionLabelClass}>Address :</label>
                <textarea
                  rows={3}
                  placeholder="Enter address"
                  value={form.address}
                  onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
                  className={`w-full rounded-lg border bg-gray-50 px-3 py-2.5 text-sm text-black placeholder-gray-400 focus:bg-blue-50 focus:border-blue-400 ${
  errors.address ? "border-red-500" : "border-gray-300"
}`}
                />
                {errors.address ? <p className="mt-1 text-xs text-red-500">{errors.address}</p> : null}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleSubmit}
                  className="rounded-lg bg-orange-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-orange-600"
                >
                  Submit Truck
                </button>
              </div>
            </div>
          </div>
        </>,
          document.body,
        )}

      {mounted &&
        isFieldEditOpen &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[999] bg-slate-900/50 backdrop-blur-[12px] backdrop-saturate-150 transition-all duration-300"
              onClick={() => {
                setIsFieldEditOpen(false);
                setIsDriverMenuOpen(false);
                setFieldEdit({ truckId: null, field: null, value: "", driverId: "" });
              }}
            />
            <div className="fixed inset-0 z-[1000] flex items-center justify-center px-4">
              <div
                className="relative rounded-2xl bg-white p-6 shadow-2xl"
                style={{
                  width:
                    fieldEdit.field === "truckName"
                      ? "min(310px, calc(100vw - 32px))"
                      : fieldEdit.field === "driver"
                        ? "min(348px, calc(100vw - 32px))"
                        : "min(400px, calc(100vw - 32px))",
                }}
              >
                <button
                  onClick={() => {
                    setIsFieldEditOpen(false);
                    setIsDriverMenuOpen(false);
                    setFieldEdit({ truckId: null, field: null, value: "", driverId: "" });
                  }}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-red-100 text-red-500 transition hover:bg-red-200"
                >
                  X
                </button>

                <h2 className="mb-5 text-lg font-semibold text-gray-900">
                  {fieldEdit.field === "truckName"
                    ? "Edit Truck Name"
                    : fieldEdit.field === "driver"
                      ? "Edit Driver"
                      : "Edit Location"}
                </h2>

                {fieldEdit.field === "driver" ? (
                  <div ref={editDriverMenuRef}>
                    <label className="mb-1 block text-xs font-medium text-gray-800">Assigned Driver</label>
                    <button
                      type="button"
                      onClick={() => setIsDriverMenuOpen((prev) => !prev)}
                      className="flex h-11 w-full items-center justify-between rounded-lg border border-gray-300 bg-gray-50 px-3 text-left text-sm text-gray-700 transition hover:border-orange-300"
                    >
                      {fieldEdit.driverId ? (
                        <span className="truncate">
                          {verifiedDrivers.find((driver) => driver.id === fieldEdit.driverId)?.name} (
                          {verifiedDrivers.find((driver) => driver.id === fieldEdit.driverId)?.mobile})
                        </span>
                      ) : (
                        <span className="text-gray-400">Select verified driver</span>
                      )}
                      <svg
                        className={`h-4 w-4 text-gray-500 transition-transform ${isDriverMenuOpen ? "rotate-180" : ""}`}
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4 6L8 10L12 6"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {isDriverMenuOpen ? (
                      <div className="mt-2 max-h-44 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
                        {verifiedDrivers.map((driver) => (
                          <button
                            key={driver.id}
                            type="button"
                            onClick={() => {
                              setFieldEdit((prev) => ({ ...prev, driverId: driver.id }));
                              setIsDriverMenuOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition ${
                              fieldEdit.driverId === driver.id
                                ? "bg-orange-50 text-orange-600"
                                : "text-black-700 hover:bg-gray-50"
                            }`}
                          >
                            <span className="truncate">{driver.name}</span>
                            <span className="ml-3 text-xs text-gray-500">{driver.mobile}</span>
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-800">
                      {fieldEdit.field === "truckName" ? "Truck Name" : "Last Location"}
                    </label>
                    <input
                      value={fieldEdit.value}
                      onChange={(e) =>
                        setFieldEdit((prev) => ({ ...prev, value: e.target.value }))
                      }
                      className="h-11 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 text-sm"
                    />
                  </div>
                )}

                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={saveFieldEdit}
                    className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-medium text-white hover:bg-orange-600"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </>,
          document.body,
        )}
    </div>
  );
}

