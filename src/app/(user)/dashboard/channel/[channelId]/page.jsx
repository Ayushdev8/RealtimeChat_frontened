"use client";
import { useEffect, useRef, useState } from "react";
import {
  Hash,
  Search,
  ArrowLeft,
  Smile,
  Paperclip,
  Send,
  Bold,
  Italic,
  Link as LinkIcon,
  List,
  AtSign,
  MoreHorizontal,
  MessageSquare,
  MoreVertical,
  Users,
  UserPlus,
  Settings,
  
} from "lucide-react";
import ChatModals from "@/component/addChannelMemModal";
import { useParams } from "next/navigation";
import { useWorkspace } from "@/context/workspaceContext";
import ChannelMessage from "@/component/message/channelMessage";


const MENU_ITEMS = [
  { id: "members", label: "View members", icon: Users },
  { id: "add", label: "Add members", icon: UserPlus },
  { id: "settings", label: "Channel settings", icon: Settings },
];

export default function ChannelPage() {
  const { channels,onlineUsers } = useWorkspace();
  const params = useParams();
  const currentChannel = channels.find(
    (channel) => String(channel.id) === String(params.channelId)
);
// console.log("channels:", channels);
// console.log("currentChannel:", currentChannel);
  
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState(null); // "members" | "add" | "settings" | null
  const menuRef = useRef(null);
  // close the dropdown menu on outside click
      useEffect(() => {
        const handler = (e) => {
          if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
      }, []);

  const openPanel = (id) => {
    setActivePanel(id);
    setMenuOpen(false);
  };

  return (
    <div className="relative flex flex-col h-screen sm:h-full w-full bg-[#12141A] text-[#ECEAE4] font-sans">
      {/* ---------------- Header ---------------- */}
      <header className="flex items-center justify-between gap-2 h-14 shrink-0 px-3 sm:px-5 border-b border-[#262B35] bg-[#12141A]">
        <div className="flex items-center gap-1 min-w-0">
          <button
            
            aria-label="Back to channels"
            className="sm:hidden p-1.5 -ml-1 rounded-md text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C] transition-colors shrink-0"
          >
            <ArrowLeft size={18} />
          </button>
          <Hash size={16} className="text-[#5C6470] shrink-0 ml-1 sm:ml-0" />
          <h1 className="text-sm font-semibold truncate">general</h1>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            aria-label="Search in channel"
            className="p-2 rounded-md text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C] transition-colors"
          >
            <Search size={16} />
          </button>

          {/* menu button — Members / Add members / Settings live here */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Channel menu"
              aria-expanded={menuOpen}
              className={`p-2 rounded-md transition-colors ${
                menuOpen ? "bg-[#20242C] text-[#ECEAE4]" : "text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C]"
              }`}
            >
              <MoreVertical size={16} />
            </button>

            {menuOpen && (
              <div className="absolute right-0 z-30 mt-2 w-52 rounded-lg border border-[#262B35] bg-[#181B22] shadow-xl shadow-black/40 overflow-hidden">
                {MENU_ITEMS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => openPanel(id)}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-[#8991A0] hover:bg-[#20242C] hover:text-[#ECEAE4] transition-colors text-left"
                  >
                    <Icon size={15} />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

          {currentChannel && <ChannelMessage currentChannel={currentChannel}/>}

     

      

      {currentChannel && (
    <ChatModals
        onlineUsers = {onlineUsers}
        activePanel={activePanel}
        setActivePanel={setActivePanel}
        currentChannel={currentChannel}
    />
      )}
    </div>
  );
}

