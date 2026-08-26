"use-client"

import { useAuth } from "@/context/authContext";
import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";

function ChannelModal({currentWorkspace}){
    const { loadWorkspace } = useAuth();
const [showAddChannel, setShowAddChannel] = useState(false);
const [channelName, setChannelName] = useState("");
const [channelType, setChannelType] = useState("PUBLIC");
const [creating, setCreating] = useState(false);

const handleCreateChannel = async () => {

    if (!channelName.trim()) {
        toast.error("Channel name is required.");
        return;
    }

    setCreating(true);

    try {

        const res = await api.post(`/channel/create/${currentWorkspace.workspaceId}`, {
            channelName: channelName,
            channelType: channelType,
        });
        console.log(res.data);

        toast.success("Channel created successfully.");

        setShowAddChannel(false);
        setChannelName("");
        setChannelType("PUBLIC");

        await loadWorkspace(currentWorkspace.workspaceId);

    } catch (err) {

        toast.error(
            err.response?.data ?? err.message
        );

    } finally {

        setCreating(false);

    }
};
    return(
        <div>
            <button
            onClick={() => setShowAddChannel(true)}
            className="flex items-center gap-2 rounded-lg px-4 py-2.5 bg-[#D89B4A] text-[#12141A] text-sm font-semibold hover:bg-[#E5AA5C] transition-colors"
        >
            <Plus size={16} />
            Add Channel
        </button>

        {showAddChannel && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

                        <div className="w-full max-w-md rounded-2xl border border-[#262B35] bg-[#181B22] p-6">

                            <h2 className="text-xl font-bold text-white">
                                Create Channel
                            </h2>

                            <p className="mt-2 text-sm text-[#8991A0]">
                                Create a new channel for this workspace.
                            </p>

                            {/* Channel Name */}

                            <div className="mt-5">
                                <label className="mb-2 block text-sm text-[#ECEAE4]">
                                    Channel Name
                                </label>

                                <input
                                    type="text"
                                    value={channelName}
                                    onChange={(e) => setChannelName(e.target.value)}
                                    placeholder="general"
                                    className="w-full rounded-lg border border-[#3A4048] bg-[#20242C] px-4 py-3 text-white outline-none focus:border-[#D89B4A]"
                                />
                            </div>

                            {/* Channel Type */}

                            <div className="mt-5">
                                <label className="mb-2 block text-sm text-[#ECEAE4]">
                                    Visibility
                                </label>

                                <select
                                    value={channelType}
                                    onChange={(e) => setChannelType(e.target.value)}
                                    className="w-full rounded-lg border border-[#3A4048] bg-[#20242C] px-4 py-3 text-white outline-none focus:border-[#D89B4A]"
                                >
                                    <option value="PUBLIC">Public</option>
                                    <option value="PRIVATE">Private</option>
                                </select>
                            </div>

                            <div className="mt-6 flex justify-end gap-3">

                                <button
                                    onClick={() => {
                                        setShowAddChannel(false);
                                        setChannelName("");
                                        setChannelType("PUBLIC");
                                    }}
                                    className="rounded-lg border border-[#3A4048] px-4 py-2 text-[#8991A0] hover:bg-[#20242C]"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleCreateChannel}
                                    disabled={creating}
                                    className="rounded-lg bg-[#D89B4A] px-4 py-2 font-semibold text-[#12141A] hover:bg-[#E5AA5C]"
                                >
                                    {creating ? "Creating..." : "Create"}
                                </button>

                            </div>

                        </div>

                    </div>
                    )}

        </div>
    )
}
export default ChannelModal;