"use client";
import { Circle, Menu, Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function SidebarCom({workspaces,currentWorkspace,loading,setCurrentWorkspace}){
  const router = useRouter();
 
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
    if (loading){
      return;
    } 

    else if (workspaces.length === 0) {
        router.replace("/dashboard/addWorkspace");
        return; // <-- This is very important
    }

    

}, [loading, workspaces, router]);
    return(
        <div >
            <aside
        className={`${
          sidebarOpen ? "w-64" : "w-[68px]" 
        } shrink-0 min-h-full flex flex-col bg-[#181B22] border-r border-[#262B35] transition-all duration-200 ease-out`}
      >
        {/* Menu toggle */}
        <div className="flex items-center h-14 px-3 border-b border-[#262B35]">
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            // aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            className="p-2 rounded-md text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C] transition-colors"
          >
            <Menu size={18} />
          </button>
          {sidebarOpen && (
            <span className="ml-2 text-[11px] tracking-[0.18em] text-[#5C6470] uppercase font-semibold">
              Menu
            </span>
          )}
        </div>

        {/* Workspace header */}
        <div className="flex items-center justify-between px-4 pt-5 pb-3">
          {sidebarOpen && (
            <>
              <h2 className="text-[11px] tracking-[0.22em] uppercase font-bold text-[#8991A0]">
                Workspace
              </h2>
              <button
                aria-label="Edit workspaces"
                className="p-1.5 rounded-md text-[#8991A0] hover:text-[#D89B4A] hover:bg-[#20242C] transition-colors"
              >
                <Pencil size={14} />
              </button>
            </>
          ) }
        </div>

        {/* Workspace list */}
        <nav className="flex-1 overflow-y-auto px-2 space-y-0.5">
          {workspaces.map((ws, i) => {
            const isActive =  ws.workspaceId ===currentWorkspace.workspaceId ;
            return (
              <button
                key={ws.workspaceId}
                onClick={() => setCurrentWorkspace(ws)}
                className={`group w-full flex items-center gap-3 rounded-lg px-2.5 py-2.5 transition-colors ${
                  isActive
                    ? "bg-[#20242C] text-[#ECEAE4]"
                    : "text-[#8991A0] hover:bg-[#1D2129] hover:text-[#ECEAE4]"
                }`}
              >
                

                 {sidebarOpen && (
          <div className="flex-1 overflow-hidden text-left">
            <p className="truncate text-sm font-semibold text-[#ECEAE4]">
              {ws.workspaceName}
            </p>

            <div className="mt-1 flex items-center gap-2">
              <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-medium uppercase text-blue-400">
                {ws.role}
              </span>

              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase
                  ${
                    ws.Status === "ACTIVE"
                      ? "bg-green-500/15 text-green-400"
                      : ws.Status === "INVITED"
                      ? "bg-yellow-500/15 text-yellow-400"
                      : ws.Status === "LEFT"
                      ? "bg-gray-500/15 text-gray-400"
                      : "bg-red-500/15 text-red-400"
                  }`}
              >
                {ws.Status}
              </span>
            </div>
          </div>
        )}
                
              </button>
            );
          })}
        </nav>

        {/* Create workspace */}
        <div className="p-3 border-t border-[#262B35]">
          <Link href="/dashboard/addWorkspace">
          <button
            className={`w-full flex items-center gap-2 rounded-lg border border-dashed border-[#3A4048] text-[#8991A0] hover:border-[#D89B4A] hover:text-[#D89B4A] transition-colors py-2.5 ${
              sidebarOpen ? "px-3 justify-start": "justify-center" 
            }`}
          >
            <Plus size={16} />
            {sidebarOpen && (
              <span className="text-sm font-medium">Add a workspace</span>
            )}
          </button></Link>
        </div>
      </aside>

        </div>
    )
}
export default SidebarCom;