"use client";
import { Bell, ChevronDown, Circle, Home, Link, Menu, MessageSquare, MoreHorizontal, Pencil, Plus, Search } from "lucide-react";
import { useState } from "react";
import SidebarCom from "../components/sidebar";
import { useAuth } from "@/context/authContext";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { useWorkspace } from "@/context/workspaceContext";

function NavbarCom(){
  const { user, logout } = useAuth();
  const { pendingInvitations } = useWorkspace();
  const router = useRouter();
const pathname = usePathname();
    const NAV_LINKS = [
  {
    id: "home",
    label: "Home",
    icon: Home,
    path: "/dashboard",
  },
  {
    id: "dms",
    label: "DMs",
    icon: MessageSquare,
    path: "/dashboard/dms",
  },
  {
    id: "activity",
    label: "Activity",
    icon: Bell,
    path: "/dashboard/activity",
  },
  {
    id: "search",
    label: "Search",
    icon: Search,
    path: "/dashboard/search",
  },
  {
    id: "more",
    label: "More",
    icon: MoreHorizontal,
    path: "/dashboard/more",
  },
];


const [profileMenuOpen, setProfileMenuOpen] = useState(false);


    

    return(
        <div className="flex flex-row justify-around border-b border-[#262B35] bg-[#12141A]">
            <header className="h-14 shrink-0 flex items-center gap-2 px-4">
                {NAV_LINKS.map((link) => {
                  const Icon = link.icon;

                  const isActive =
                    pathname === link.path ||
                    pathname.startsWith(link.path + "/");

                  return (
                    <button
                      key={link.id}
                      onClick={() => router.push(link.path)}
                      className={`relative flex items-center gap-1.5 px-3.5 h-14 text-sm font-medium transition-colors ${
                        isActive
                          ? "text-[#ECEAE4]"
                          : "text-[#8991A0] hover:text-[#ECEAE4]"
                      }`}
                    >
                      <Icon size={16} />

                      {/* Notification count */}
                    {link.id === "activity" &&
                        pendingInvitations.length > 0 && (
                            <span
                                className="
                                    absolute
                                    top-2
                                    -right-1
                                    flex
                                    h-4
                                    min-w-4
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-red-500
                                    px-1
                                    text-[9px]
                                    font-bold
                                    text-white
                                "
                            >
                                {pendingInvitations.length}
                            </span>
                        )}

                      <span className="hidden sm:inline">
                        {link.label}
                      </span>

                      {isActive && (
                        <span className="absolute left-3 right-3 -bottom-px h-[2px] bg-[#D89B4A] rounded-full" />
                      )}
                    </button>
                  );
                })}
              </header>

        {/* Profile button */}
          <div >
            <button
                    onClick={() => setProfileMenuOpen((v) => !v)}
                    className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5
                              hover:bg-[#1C2028] transition-colors"
                  >
                    {/* Avatar */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D89B4A] to-[#8A6533]
                                    flex items-center justify-center text-xs font-bold text-[#12141A]">
                      {user?.username?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    {/* Name */}
                    <span className="hidden md:block text-sm font-medium text-gray-200">
                      {user?.username || "User"}
                    </span>

                    {/* Arrow */}
                    <ChevronDown
                      size={15}
                      className={`text-gray-500 group-hover:text-gray-300
                                  transition-all duration-200 ${
                                    profileMenuOpen ? "rotate-180" : ""
                                  }`}
                    />
                  </button>

            {profileMenuOpen && (
    <div className="absolute right-0 z-50 mt-2 w-48 rounded-lg border border-[#262B35] bg-[#181B22] shadow-xl shadow-black/40 overflow-hidden">
        
        <button
            
            className="w-full text-left px-4 py-3 text-sm text-[#8991A0] hover:bg-[#20242C] hover:text-[#ECEAE4] transition-colors"
        >
            👤 Profile
        </button>

        <button
           
            className="w-full text-left px-4 py-3 text-sm text-[#8991A0] hover:bg-[#20242C] hover:text-[#ECEAE4] transition-colors"
        >
            ⚙️ Preferences
        </button>

        <div className="border-t border-[#262B35]" />
          
        <button
          onClick={logout}
          className="
            w-full text-left px-4 py-3 text-sm text-red-400
            rounded-md
            hover:bg-red-500/10
            active:bg-red-500/20
            active:text-red-300
            active:scale-[0.97]
            transition-all duration-150 ease-out
            cursor-pointer
          "
        >
          Sign out
      </button>

    </div>
)}
          </div>

            
             

        </div>
    )
}
export default NavbarCom;