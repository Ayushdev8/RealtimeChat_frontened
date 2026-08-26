"use client";

import { Bell } from "lucide-react";
import { useState } from "react";
import { useWorkspace } from "@/context/workspaceContext";
import { toast } from "react-toastify";
import api from "@/service/api";

export default function InvitationsDropdown() {
    const { pendingInvitations,setPendingInvitations,refreshWorkspaces } = useWorkspace();
    const [open, setOpen] = useState(false);

    const respondToInvitation = async (invitationId, accept) => {
    try {
        const res = await api.put(`/workspace/invitation/${invitationId}/${accept ? "accept" : "reject"}`);
        console.log(res.data);
        
        setPendingInvitations((prev) => prev.filter((inv) => inv.invitationId !== invitationId));
        if (accept) {
            refreshWorkspaces(); // refresh workspace list so the new one shows up

        }
        toast.success("you are joined succesfully ");
    } catch (err) {
        toast.error(err.response?.data?.message || "Failed to respond to invitation");
    }
};

    return (
        <div className="relative">
            <button onClick={() => setOpen((v) => !v)} className="relative p-2">
                <Bell size={18} />
                {pendingInvitations.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                        {pendingInvitations.length}
                    </span>
                )}
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-72 bg-[#181B22] rounded-md shadow-lg p-2 z-50">
                    {pendingInvitations.length === 0 && (
                        <p className="text-sm text-gray-400 p-2">No pending invitations</p>
                    )}

                    {pendingInvitations.map((inv) => (
                        <div key={inv.invitationId} className="p-2 border-b border-[#1E222A] last:border-0">
                            <p className="text-sm text-gray-300">
                                <strong>{inv.invitedByName}</strong> invited you to{" "}
                                <strong>{inv.workspaceName}</strong>
                            </p>
                            <div className="flex gap-2 mt-2">
                                <button
                                    onClick={() => respondToInvitation(inv.invitationId, true)}
                                    className="text-xs bg-green-500/15 text-green-400 px-2 py-1 rounded"
                                >
                                    Accept
                                </button>
                                <button
                                    onClick={() => respondToInvitation(inv.invitationId, false)}
                                    className="text-xs bg-red-500/15 text-red-400 px-2 py-1 rounded"
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}