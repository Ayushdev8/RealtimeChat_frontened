"use client"
import Image from "next/image";

import { ChevronDown, Hash, Lock, Trash2, UserPlus } from "lucide-react";
import { useState } from "react";
import SidebarCom from "@/app/components/sidebar";
import Link from "next/link";
import { useWorkspace } from "@/context/workspaceContext";
import { toast } from "react-toastify";
import api from "@/service/api";
import ChannelModal from "@/component/channelmodal";
import InvitationsDropdown from "@/component/invitationDropdown";

export default function DashboardCom() {
  

  
  const { workspaces,loadWorkspace ,loading,currentWorkspace,members,channels,
    setCurrentWorkspace,setMembers,onlineUsers,setPendingInvitations,pendingInvitations}  = useWorkspace();

  const [showAddMember, setShowAddMember] = useState(false);
  const [memberEmail, setMemberEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [channelsOpen, setChannelsOpen] = useState(true);
  const [dmsOpen, setDmsOpen] = useState(true);
  

  const handleInvite = async () => {

    if (!memberEmail.trim()) return;

    setSubmitting(true);

    try {

        const res = await api.post(`/workspace/invitation/${currentWorkspace.workspaceId}`, {
            
            email: memberEmail,
        });
        console.log(res.data);

        toast.success("Invitation sent.");

        setShowAddMember(false);
        setMemberEmail("");

        

    } catch (err) {
      console.log(err.response?.data ?? err.message);

        toast.error(
            err.response?.data?.message || "Unable to invite member."
        );

    } finally {

        setSubmitting(false);

    }
  };
  async function handleDeleteMember(memberId) {
      try {
        const res = await api.delete(`/workspace/deleteMember/${memberId}`);
        console.log(res.data);
        toast.success("member has succesfully deleted");
        
        
      } catch (err) {
        console.log(err.response?.data ?? err.message);
        toast.error(err.response?.data ?? err.message);
      }
    }


  
    

  return (
    <div className="flex  items-stretch min-h-screen gap-3">

      {workspaces &&<SidebarCom workspaces={workspaces} currentWorkspace ={currentWorkspace} loading={loading} setCurrentWorkspace={setCurrentWorkspace}/>}
        
            {/* Channels + DMs */}
        <div className="flex-1  px-6 py-2">
          {/* {loading && <span>fetching channels and members.....</span>} */}
          {/* Channels dropdown */}
          <div className="py-2">
            <button
              onClick={() => setChannelsOpen((v) => !v)}
              className="w-full flex items-center justify-between py-2 group"
            >
              <span className="text-[11px] tracking-[0.18em] uppercase font-bold text-black group-hover:text-[#8991A0]">
                Channels
              </span>
              <ChevronDown
                size={14}
                className={`text-[#5C6470] transition-transform ${
                  channelsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {channelsOpen && (
              <ul className="space-y-0.5 pb-2">
                {channels.map((c) => (
                  <li key={c.id}>
                    <Link href={`/dashboard/channel/${c.id}`} className="w-full flex items-center gap-2 rounded-md px-2.5 py-2 text-m text-gray-700 hover:bg-[#181B22] hover:text-[#ECEAE4] transition-colors">
                      {c.type === "PRIVATE" ? (
                        <Lock size={13} className="text-[#5C6470]" />
                      ) : (
                        <Hash size={14} className="text-[#5C6470]" />
                      )}
                      
                      <span className="flex-1 text-left truncate">{c.name}</span>
                      {/* {c.unread > 0 && (
                        <span className="text-[10px] font-bold rounded-full bg-[#D89B4A] text-[#12141A] px-1.5 py-0.5 min-w-[18px] text-center">
                          {c.unread}
                        </span>
                      )} */}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {currentWorkspace && <ChannelModal currentWorkspace ={currentWorkspace}/>}
          </div>
          


              {/* Direct messages dropdown */}
          <div className="py-2 border-t border-[#1E222A]">
            <button
              onClick={() => setDmsOpen((v) => !v)}
              className="w-full flex items-center justify-between py-2 group"
            >
              <span className="text-[11px] tracking-[0.18em] uppercase font-bold text-black group-hover:text-[#8991A0]">
                Direct messages
              </span>
              <ChevronDown
                size={14}
                className={`text-[#5C6470] transition-transform ${
                  dmsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {dmsOpen && (
                <ul className="space-y-1 pb-2">
                  {members.map((member) => {
                    
                    return(
                    
                
                    <li key={member.id}>
                      <div className="group w-full flex items-start gap-3 rounded-md px-2.5 py-2 hover:bg-[#181B22] focus-within:bg-[#181B22] transition-colors">
                        {/* Avatar */}
                        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#20242C] text-xs font-bold text-[#ECEAE4]">
                          {member.name
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}

                            {/* Online / Offline indicator */}
                                  {onlineUsers && <span
                                      className={`absolute -bottom-0.5 -right-0.5
                                          w-2.5 h-2.5
                                          rounded-full
                                          border-2 border-[#181B22]
                                          ${
                                              onlineUsers.has(member.userId)
                                                  ? "bg-green-500"
                                                  : "bg-gray-500"
                                          }`}
                                  />}
                        </span>
                        

                        {/* User Info — clicking this area can still open a profile/detail view */}
                        <button
                          type="button"
                          className="flex-1 min-w-0 text-left"
                        >
                          <p className="truncate text-m font-medium text-gray-600">
                            {member.name}
                          </p>
                          {onlineUsers.has(member.userId) && <span className="text-gray-400 text-sm">online</span>}

                          <div className="mt-1 flex items-center gap-2">
                            <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-medium uppercase text-blue-400">
                              {member.role}
                            </span>

                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${
                                member.status === "ACTIVE"
                                  ? "bg-green-500/15 text-green-400"
                                  : member.status === "INVITED"
                                  ? "bg-yellow-500/15 text-yellow-400"
                                  : member.status === "LEFT"
                                  ? "bg-gray-500/15 text-gray-400"
                                  : "bg-red-500/15 text-red-400"
                              }`}
                            >
                              {member.status}
                            </span>
                          </div>
                        </button>

                        {/* Delete button — always visible on touch devices, fades in on hover for mouse users */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm(`Remove ${member.name} from this channel?`)) {
                              handleDeleteMember(member.id); // wire this to your real delete API call
                            }
                          }}
                          aria-label={`Remove ${member.name}`}
                          className="shrink-0 p-2 -m-1 rounded-md text-[#8991A0] hover:text-[#D9695F] hover:bg-[#D9695F]/10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 transition-opacity"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </li>
                    )
                })}
                </ul>
              )}
          </div>

               <div className="px-6 py-4 w-50 border-t border-[#1E222A]">
          <button
              onClick={() => setShowAddMember(true)}
              className="flex items-center gap-2 rounded-lg px-4 py-2.5 bg-[#D89B4A] text-[#12141A] text-sm font-semibold hover:bg-[#E5AA5C] transition-colors"
          >
              <UserPlus size={16} />
              Add Member
          </button>
        </div>


                    {showAddMember && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

        <div className="w-full max-w-md rounded-2xl bg-[#181B22] border border-[#262B35] p-6">

            <h2 className="text-xl font-bold text-white">
                Invite Member
            </h2>

            <p className="mt-2 text-sm text-[#8991A0]">
                Enter the email address of the member you want to invite.
            </p>

            <input
                type="email"
                placeholder="john@example.com"
                value={memberEmail}
                onChange={(e) => setMemberEmail(e.target.value)}
                className="mt-5 w-full rounded-lg border border-[#3A4048] bg-[#20242C] px-4 py-3 text-white outline-none focus:border-[#D89B4A]"
            />

            <div className="mt-6 flex justify-end gap-3">

                <button
                    onClick={() => {
                        setShowAddMember(false);
                        setMemberEmail("");
                    }}
                    className="rounded-lg border border-[#3A4048] px-4 py-2 text-[#8991A0] hover:bg-[#20242C]"
                >
                    Cancel
                </button>

                <button
                    onClick={handleInvite}
                    disabled={submitting}
                    className="rounded-lg bg-[#D89B4A] px-4 py-2 font-semibold text-[#12141A] hover:bg-[#E5AA5C]"
                >
                    {submitting ? "Inviting..." : "Invite"}
                </button>

            </div>

        </div>

    </div>
)}

        <InvitationsDropdown />
          </div>


          
        


      
    </div>
  );
}