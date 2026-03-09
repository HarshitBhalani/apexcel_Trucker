import UserAddressCard from "@/trucker/components/user-profile/UserAddressCard";
import UserInfoCard from "@/trucker/components/user-profile/UserInfoCard";
import UserMetaCard from "@/trucker/components/user-profile/UserMetaCard";
import UserIdentity from "@/trucker/components/user-profile/UserIdentity";
import UserBank from "@/trucker/components/user-profile/UserBank";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Profile | Dashboard",
  description: "User profil page",
};

export default function ProfilPage() {
  return (
    <div className="[&_h3]:text-base [&_h4]:text-sm [&_p]:text-xs">
      <div className="rounded-2xl border border-orange-200 bg-orange-50/40 p-4 lg:p-5">
        <h3 className="mb-5 text-base font-black text-orange-700">Profile</h3>
        <div className="space-y-5">
          <UserMetaCard />
          <UserInfoCard />
          <UserIdentity />
          <UserBank />
          <UserAddressCard />
        </div>
      </div>
    </div>
  );
}
