'use client'
import api from "@/service/api";
import { Hash, LogOut, Mail, Trash2, UserPlus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";


function ChatModals({activePanel,setActivePanel,currentChannel,onlineUsers}){
    const [inviteEmail, setInviteEmail] = useState("");
    const [submitting,setSubmitting] = useState(false);
    const [role, setRole] = useState("MEMBER");
    const [members,setMembers] = useState([]);

    const loadChannelMember = async(channelId)=>{
       try{
        const res = await api.get(`/channel/getMember/${channelId}`)

        console.log(res.data);
        setMembers(res.data);
       }catch(err){
        console.log(err.response?.data ?? err.message);

       }
    }
    useEffect(()=>{
      if (!currentChannel?.id) return;
      loadChannelMember(currentChannel.id);

    },[currentChannel])

    const handleAddMember = async()=>{
      setSubmitting(true);
       if (!currentChannel?.id) {
            console.log("No current channel");

            setSubmitting(false);
            return;
        }
      
        try{
         
            const res = await api.post(`/channel/member/create/${currentChannel.id}`,{
            "email":inviteEmail,
            "role":role
             })
            console.log(res.data);
            toast.success("member added succesfully");
            
            
            
            loadChannelMember(currentChannel.id);
            setSubmitting(false);
            setActivePanel("members");

        }catch(err){
            console.log(err.response?.data ?? err.messsage);
            toast.error(`${err.response?.data ?? err.messsage}`);
            setSubmitting(false);
            setActivePanel(null);

        }finally{
          setSubmitting(false);

        }


    }
    return(
        <div>
                     {/* ---------------- Overlay panels: Members / Add members / Settings ---------------- */}
      {activePanel && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50"
          onClick={() => setActivePanel(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:w-[26rem] sm:rounded-2xl rounded-t-2xl border border-[#262B35] bg-[#181B22] max-h-[85vh] flex flex-col"
          >
            {/* ---- Members list ---- */}
            {activePanel === "members" && (
              <>
                <PanelHeader title={`Members · ${members.length}`} onClose={() => setActivePanel(null)} />
                <div className="overflow-y-auto px-2 py-2">
                  {[...members]
                      .sort((a, b) => {
                        if (a.role === "ADMIN" && b.role !== "ADMIN") return -1;
                        if (a.role !== "ADMIN" && b.role === "ADMIN") return 1;
                        return 0;
                      })
                      .map((dm) => (
                        <li key={dm.memberId}>
                          <button className="w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-[#8991A0] hover:bg-[#181B22] hover:text-[#ECEAE4] transition-colors">
                            
                            <span className="relative w-6 h-6 rounded-full bg-[#20242C] flex items-center justify-center text-[10px] font-bold text-[#ECEAE4]">
                              {dm.username
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}

                                {/* Online / Offline indicator */}
                                  <span
                                      className={`absolute -bottom-0.5 -right-0.5
                                          w-2.5 h-2.5
                                          rounded-full
                                          border-2 border-[#181B22]
                                          ${
                                              onlineUsers.has(dm.userId)
                                                  ? "bg-green-500"
                                                  : "bg-gray-500"
                                          }`}
                                  />
                            </span>

                            <span className="truncate">
                              {dm.username}
                            </span>

                            {dm.role === "ADMIN" ? (
                              <span className="text-[10px] font-semibold uppercase tracking-wide text-purple-300 bg-purple-500/15 rounded-full px-2 py-0.5 shrink-0">
                                Admin
                              </span>
                            ) : (
                              <span className="text-[10px] font-semibold uppercase tracking-wide text-blue-300 bg-blue-500/15 rounded-full px-2 py-0.5 shrink-0">
                                Member
                              </span>
                            )}

                          </button>
                        </li>
                      ))}
                </div>
                <div className="p-3 border-t border-[#262B35]">
                  <button
                    onClick={() => setActivePanel("add")}
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#D89B4A] hover:bg-[#E5AA5C] text-[#12141A] text-sm font-semibold py-2.5 transition-colors"
                  >
                    <UserPlus size={15} />
                    Add members
                  </button>
                </div>
              </>
            )}

            {/* ---- Add members ---- */}
            {activePanel === "add" && (
              <>
                <PanelHeader title="Add members" onClose={() => setActivePanel(null)} />
                <div className="px-4 py-4 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-[#8991A0] mb-1.5">
                      Invite by email
                    </label>
                    <div className="flex items-center gap-2 rounded-lg border border-[#262B35] bg-[#20242C] px-3 py-2.5 focus-within:border-[#D89B4A] transition-colors">
                      <Mail size={15} className="text-[#5C6470] shrink-0" />
                      <input
                        type="email"
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        placeholder="teammate@example.com"
                        className="w-full bg-transparent text-sm text-[#ECEAE4] placeholder-[#5C6470] outline-none"
                      />
                    </div>
                  </div>

                            {/* Channel Role */} 
                            <div> 
                              <label className="block text-sm font-medium text-[#ECEAE4] mb-3"> Channel role </label> 
                              <div className="space-y-2">
                                 {/* Member */} 
                                <label className={`flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition-colors ${ role === "MEMBER" ? "border-[#D89B4A] bg-[#D89B4A]/10" : "border-[#303642] bg-[#20242C] hover:bg-[#262B35]" }`} >
                                 <input type="radio"
                                  name="channelRole"
                                  value="MEMBER" 
                                 checked={role === "MEMBER"} 
                                 onChange={(e) => setRole(e.target.value)} className="h-4 w-4 accent-[#D89B4A]" />
                                  <div>
                                     <p className="text-sm font-medium text-[#ECEAE4]"> Member </p>
                                      <p className="text-xs text-[#8991A0] mt-0.5"> Can participate in the channel </p> 
                                </div> 
                                      </label> 


                                {/* Admin */} 
                                      <label className={`flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition-colors ${ role === "ADMIN" ? "border-[#D89B4A] bg-[#D89B4A]/10" : "border-[#303642] bg-[#20242C] hover:bg-[#262B35]" }`} >
                                       <input type="radio"
                                        name="channelRole" 
                                        value="ADMIN" 
                                        checked={role === "ADMIN"} 
                                        onChange={(e) => setRole(e.target.value)} className="h-4 w-4 accent-[#D89B4A]" />
                                        <div> 
                                          <p className="text-sm font-medium text-[#ECEAE4]"> Admin </p> 
                                          <p className="text-xs text-[#8991A0] mt-0.5"> Can manage channel members and settings </p>
                                           </div> 
                                           </label> 
                                           </div> 
                                           </div>
                  <p className="text-xs text-[#5C6470]">
                    {/* They'll get an email invite to join #{channelName}. You can add more than one email separated by commas. */}
                  </p>
                  <button
                    onClick={()=>{
                      handleAddMember();
                      
                    }}
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#D89B4A] hover:bg-[#E5AA5C] disabled:opacity-40 disabled:cursor-not-allowed text-[#12141A] text-sm font-semibold py-2.5 transition-colors"
                  >
                    {submitting ? <span>inviting....</span>: <span>Send invite</span>}
                  </button>
                </div>
              </>
            )}

            {/* ---- Channel settings ---- */}
            {activePanel === "settings" && (
              <>
                <PanelHeader title="Channel settings" onClose={() => setActivePanel(null)} />
                <div className="px-4 py-4 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-[#8991A0] mb-1.5">
                      Channel name
                    </label>
                    <div className="flex items-center gap-2 rounded-lg border border-[#262B35] bg-[#20242C] px-3 py-2.5 focus-within:border-[#D89B4A] transition-colors">
                      <Hash size={15} className="text-[#5C6470] shrink-0" />
                      <input
                        defaultValue={channelName}
                        className="w-full bg-transparent text-sm text-[#ECEAE4] outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-[#8991A0] mb-1.5">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      placeholder="What's this channel about?"
                      className="w-full resize-none rounded-lg border border-[#262B35] bg-[#20242C] px-3 py-2.5 text-sm text-[#ECEAE4] placeholder-[#5C6470] outline-none focus:border-[#D89B4A] transition-colors"
                    />
                  </div>

                  <div className="pt-2 border-t border-[#262B35] space-y-1">
                    <button className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-sm text-[#8991A0] hover:bg-[#20242C] hover:text-[#ECEAE4] transition-colors">
                      <LogOut size={15} />
                      Leave channel
                    </button>
                    <button className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-sm text-[#D9695F] hover:bg-[#D9695F]/10 transition-colors">
                      <Trash2 size={15} />
                      Delete channel
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    



        </div>
    )
}

function PanelHeader({ title, onClose }) {
  return (
    <div className="flex items-center justify-between px-4 h-14 shrink-0 border-b border-[#262B35]">
      <h2 className="text-sm font-semibold">{title}</h2>
      <button
        onClick={onClose}
        aria-label="Close"
        className="p-1.5 rounded-md text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C] transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  );
}
export default ChatModals;