"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { BadgeCheck, Pencil } from "lucide-react";

export default function UserMetaCard() {
  const [image, setImage] = useState("/trucker-images/user/owner.jpg");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  const handleEditClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className="
        rounded-2xl border border-orange-200 p-4
        bg-white
        dark:bg-[#111827] dark:border-orange-500/40
      "
    >
      <div className="flex items-center gap-4">
        {/* Profile Image */}
        <div className="relative h-16 w-16">
          <div className="h-16 w-16 rounded-full overflow-hidden border border-orange-400/50">
            <Image
              src={image}
              alt="User"
              width={64}
              height={64}
              className="object-cover"
            />
          </div>

          {/* Edit Icon */}
          <button
            onClick={handleEditClick}
            className="absolute bottom-0 right-0 rounded-full bg-orange-500 p-1 text-white hover:bg-orange-600"
          >
            <Pencil size={12} />
          </button>

          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className="hidden"
          />
        </div>

        {/* User Info */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-black text-orange-600 dark:text-orange-400">
              Harshit Bhalani
            </h3>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-green-100 bg-green-50 px-3 py-1.5 shadow-inner">
              <BadgeCheck size={14} className="text-green-600" />
              <span className="text-xs font-bold text-green-700">
                Verified
              </span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-green-100 bg-green-50 px-3 py-1.5 shadow-inner">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-xs font-bold text-green-700">
                Active
              </span>
            </div>
          </div>
          <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
            APMLXXXX - Website Developer
          </p>
        </div>
      </div>
    </div>
  );
}
