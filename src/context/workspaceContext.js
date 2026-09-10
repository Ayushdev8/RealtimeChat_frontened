"use client"
import api from "@/service/api";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "./authContext";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { connectPresenceWebSocket, enterWorkspace, setInvitationHandler } from "@/service/presenceWebsocket";

const WorkspaceContext = createContext();

export function WorkspaceProvider({ children }) {
    // const router = useRouter();
    const [onlineUsers, setOnlineUsers] = useState(new Set());
    const [pendingInvitations, setPendingInvitations] = useState([]);

    const [workspaces, setWorkspaces] = useState([]);
    const { isAuthenticated } = useAuth();

    const [currentWorkspace, setCurrentWorkspace] = useState(null);

    const [channels, setChannels] = useState([]);

    const [members, setMembers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [loadingWorkspaceData, setLoadingWorkspaceData] = useState(false);

    const refreshWorkspaces = async () => {
        

        try {

            const res = await api.get("/workspace/getall");
            console.log(res.data);

            setWorkspaces(res.data);

            if (res.data.length > 0) {

                setCurrentWorkspace(res.data[0]);

            }

        } catch (err) {

            console.log(err.response.data);
            console.error(err.response?.status );
            if (err.response?.status === 401) {

            console.log( "JWT expired/unauthorized");

            toast.error("Session expired. Please login again.");
            
            } else{
                toast.error(err.response?.data?.message || "Something went wrong");

            }
            

        }finally{
            setLoading(false);
        }

    };

    useEffect(() => {
        if(!isAuthenticated) return;

        refreshWorkspaces();

    }, [isAuthenticated]);

    useEffect(() => {

        if (!currentWorkspace) return;

        loadWorkspace(currentWorkspace.workspaceId);

    }, [currentWorkspace]);

    const loadWorkspace = async (workspaceId) => {
        setLoadingWorkspaceData(true); 

        try {

            const res = await api.get(`/workspace/getMembersAndChannels/${workspaceId}`);
                console.log(res.data);
                setMembers(res.data.members);
                setChannels(res.data.channels);

        } catch(err){
            console.log(err.response.data);
            toast.error(err.response.data.message);
        }
        finally {
             setLoadingWorkspaceData(false);
        }

    };

    const handlePresence = useCallback((event) => {

    console.log(
      "WorkspaceContext received presence:",
      event
    );

    if (!event) {
      return;
    }
    // INITIAL ONLINE USERS

    if (event.type === "INITIAL_PRESENCE") {

      console.log(
        "Initial online users:",
        event.onlineUsers
      );

      setOnlineUsers(
        new Set(
          event.onlineUsers || []
        )
      );

      return;
    }
    // USER ONLINE

    if (event.type === "USER_ONLINE") {

      console.log(
        " User became online:",
        event.userId
      );

      setOnlineUsers((previous) => {

        const next = new Set(previous);

        next.add(event.userId);

        return next;
      });

      return;
    }
    // USER OFFLINE

    if (event.type === "USER_OFFLINE") {

      console.log(
        "User became offline:",
        event.userId
      );

      setOnlineUsers((previous) => {

        const next = new Set(previous);

        next.delete(event.userId);

        return next;
      });

      return;
    }

  }, []);

  const handleInvitationEvent = useCallback((event) => {
        if (!event) return;

        if (event.type === "INVITE_RECEIVED") {
            

            setPendingInvitations((prev) => [...prev, event]);
            toast.success(`${event.invitedByName} invited you to ${event.workspaceName}`);
            return;
        }

        if (event.type === "INVITE_ACCEPTED") {
            toast.success(`${event.invitedByName} accepted your invite to ${event.workspaceName}`);
            loadWorkspace(currentWorkspace.workspaceId);
            return;
        }

        if (event.type === "INVITE_REJECTED") {
            toast.error(`${event.invitedByName} declined your invite to ${event.workspaceName}`);
            return;
        }
    }, []);



useEffect(() => {

    if (!isAuthenticated) {
        return;
    }
    setInvitationHandler(handleInvitationEvent);

    const disconnect =
        connectPresenceWebSocket(handlePresence);

        


    return () => {
        if (disconnect) {
            disconnect();
        }
        // setInvitationHandler(null);
    };

}, [isAuthenticated,handlePresence,handleInvitationEvent]);

useEffect(() => {
    if (!currentWorkspace?.workspaceId) return;
    enterWorkspace(currentWorkspace.workspaceId);
}, [currentWorkspace?.workspaceId]);

useEffect(() => {

    if (!isAuthenticated) {
        return;
    }

    const loadInvitations = async () => {

        try {

            const res =
                await api.get(
                    "/workspace/getInvitation"
                );

            console.log(
                "📥 Existing invitations:",
                res.data
            );

            setPendingInvitations((prev) => {

                const map = new Map();

                // Existing invitations from DB
                res.data.forEach((inv) => {
                    map.set(
                        inv.invitationId,
                        inv
                    );
                });

                // Don't lose WebSocket invitations
                prev.forEach((inv) => {
                    map.set(
                        inv.invitationId,
                        inv
                    );
                });

                return Array.from(
                    map.values()
                );
            });

        } catch (err) {

            console.error(
                "Failed to load pending invitations:",
                err
            );

        }

    };

    loadInvitations();

}, [isAuthenticated]);
    const value = {

        workspaces,

        currentWorkspace,

        channels,

        members,

        loading,
        onlineUsers,

        refreshWorkspaces,

        setCurrentWorkspace,
        loadWorkspace,
        setMembers,
        setPendingInvitations,
        pendingInvitations,
        loadingWorkspaceData

    };

    return (

        <WorkspaceContext.Provider value={value}>

            {children}

        </WorkspaceContext.Provider>

    );

}

export const useWorkspace = () => useContext(WorkspaceContext);

