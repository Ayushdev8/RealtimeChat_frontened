"use client";
import InvitationsDropdown from "@/component/invitationDropdown";
import { useAuth } from "@/context/authContext";
import { useWorkspace } from "@/context/workspaceContext";
import api from "@/service/api";
import { PlusCircle, Users, LogIn, ChevronRight, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

const OPTIONS = [
  {
    id: "create",
    icon: PlusCircle,
    title: "Create a workspace",
    desc: "Start a brand new workspace and invite your team into it.",
  },
  {
    id: "join",
    icon: Users,
    title: "Join another workspace",
    desc: "Become a member of an existing workspace you've been invited to.",
  },
  {
    id: "signin",
    icon: LogIn,
    title: "Sign in to another workspace",
    desc: "Access a workspace you're already a member of, on this device.",
  },
];

export default function AddWorkspacePage() {
  const { user } = useAuth();

   const [openModal, setOpenModal] = useState(false);
  const [workspaceName, setWorkspaceName] = useState("");
  const [modalType, setModalType] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  
const [workspaceId, setWorkspaceId] = useState("");
    const router = useRouter();
    const[submiting ,setSubmiting] = useState(false);


  const handleCreateWorkspace = async () => {
    setSubmiting(true);
      try{
        
        const res = await api.post("/workspace/create",{
         "name" : workspaceName
      })
        console.log(res.data);
        // setWorkspaces(res.data);
        setSubmiting(false);
       await refreshWorkspaces();
        
        router.push("/dashboard");
        toast.info("Workspace added successfully")
      }catch(err){
        console.log(err.response.data);
        setSubmiting(false);
        toast.error("Server down ");
        

      }
      
    

    
  };
  return (
    
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[#12141A] text-[#ECEAE4] font-sans px-6 py-12 overflow-hidden">
      
      
      
      

      {/* card panel — same surface/border treatment as other pages */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#262B35] bg-[#181B22] px-6 py-8 sm:px-8 sm:py-10">
        
        {/* authenticated user email */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#5B9279]" />
          <span className="text-sm text-[#8991A0]">
            Signed in as <span className="text-[#ECEAE4] font-medium">{user.email}</span>
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-center mb-1">Add a workspace</h1>
        <p className="text-[#8991A0] text-sm text-center mb-8">
          Choose what you'd like to do next.
        </p>

        <div className="space-y-3">
          {OPTIONS.map(({ id, icon: Icon, title, desc }) => (
            <button
              key={id}
               onClick={() => {
                  setModalType(id);
                  setOpenModal(true);
                }}
              className="w-full flex items-center gap-4 rounded-xl border border-[#262B35] bg-[#20242C] hover:bg-[#262B35] hover:border-[#3A4048] transition-colors px-4 py-4 text-left"
            >
              <span className="w-10 h-10 shrink-0 rounded-lg bg-[#D89B4A]/15 text-[#D89B4A] flex items-center justify-center">
                <Icon size={18} />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-semibold">{title}</span>
                <span className="block text-xs text-[#8991A0] mt-0.5">{desc}</span>
              </span>
              <ChevronRight size={16} className="text-[#5C6470] shrink-0" />
            </button>
          ))}
        </div>
      </div>



          {openModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

    <div className="w-full max-w-md rounded-2xl border border-[#30343C] bg-[#181B22] p-7">

      <div className="mb-6 flex items-center justify-between">

        <h2 className="text-xl font-bold">

          {modalType === "create" && "Create Workspace"}

          {modalType === "join" && "Join Workspace"}

          {modalType === "signin" && "Sign In Workspace"}

        </h2>

        <button
          onClick={() => setOpenModal(false)}
          className="rounded-lg p-2 hover:bg-[#262B35]"
        >
          <X size={18} />
        </button>

      </div>

      {/* CREATE */}

      {modalType === "create" && (
        <>
          <label className="mb-2 block text-sm">
            Workspace Name
          </label>

          <input
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
            placeholder="Development Team"
            className="w-full rounded-xl border border-[#30343C] bg-[#20242C] px-4 py-3 outline-none focus:border-amber-400"
          />

          <button type = "submit" onClick={handleCreateWorkspace} disabled={submiting}
            className="mt-6 w-full rounded-xl bg-amber-500 py-3 font-semibold text-black hover:bg-amber-400"
          >
            {submiting ? "creating..." : "create workspace"}
          </button>
        </>
      )}

      {/* JOIN */}

      {modalType === "join" && (
        <>
          <label className="mb-2 block text-sm">
            Invite Code
          </label>

          <input
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value)}
            placeholder="Enter Invite Code"
            className="w-full rounded-xl border border-[#30343C] bg-[#20242C] px-4 py-3 outline-none focus:border-blue-400"
          />

          <button
            className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-500"
          >
            Join Workspace
          </button>
        </>
      )}

      {/* SIGN IN */}

      {modalType === "signin" && (
        <>
          <label className="mb-2 block text-sm">
            Workspace ID
          </label>

          <input
            value={workspaceId}
            onChange={(e) => setWorkspaceId(e.target.value)}
            placeholder="Workspace ID"
            className="w-full rounded-xl border border-[#30343C] bg-[#20242C] px-4 py-3 outline-none focus:border-green-400"
          />

          <button
            className="mt-6 w-full rounded-xl bg-green-600 py-3 font-semibold hover:bg-green-500"
          >
            Sign In
          </button>
        </>
      )}

    </div>

  </div>
)}
    </div>
  );
}