import { Client } from "@stomp/stompjs";

let presenceClient = null;
let currentWorkspaceSub = null;
let currentWorkspaceId = null;
let invitationHandler = null;

export const connectPresenceWebSocket = (onPresence) => {
    if (presenceClient?.active) {
        console.log("Presence WebSocket already active");
        return;
    }

    const token = localStorage.getItem("access");
    if (!token) {
        console.log("No access token");
        return;
    }

    presenceClient = new Client({
        brokerURL: "wss://realtimechat-backened.onrender.com/api/v2/ws",
        connectHeaders: { Authorization: `Bearer ${token}` },
        reconnectDelay: 8000,
        heartbeatIncoming: 10000,
        heartbeatOutgoing: 10000,

        onConnect: () => {
            console.log("Presence WebSocket connected");

            // Personal channel — server pushes INITIAL_PRESENCE here after we enter a workspace
            presenceClient.subscribe("/user/queue/presence", (message) => {
                try {
                    const data = JSON.parse(message.body);
                    if (data.type === "INITIAL_PRESENCE") {
                        onPresence({ type: "INITIAL_PRESENCE", onlineUsers: data.onlineUsers });
                    }
                } catch (error) {
                    console.error("Initial presence error:", error);
                }
            });

            // If a workspace was already selected before connect resolved, join it now
            if (currentWorkspaceId) {
                enterWorkspace(currentWorkspaceId);
            }

            
                presenceClient.subscribe("/user/queue/invitations", (message) => {
                    try {
                        const event = JSON.parse(message.body);
                        console.log("Invitation event:", event);
                         // THIS IS THE IMPORTANT LINE
                        invitationHandler?.(event);
                    } catch (error) {
                        console.error("Invitation event error:", error);
                    }
                });
        },

        onStompError: (frame) => {
            console.error("Presence STOMP error:", frame.headers["message"]);
        },
        onWebSocketError: (error) => {
            console.error("Presence WebSocket error:", error);
        },
        onWebSocketClose: () => {
            console.log("Presence WebSocket closed");
        },
    });

    presenceClient.activate();

    // Store the onPresence callback so enterWorkspace can (re)subscribe with it
    presenceClient._onPresence = onPresence;

    return () => {
        if (presenceClient) {
            presenceClient.deactivate();
            presenceClient = null;
            currentWorkspaceSub = null;
            currentWorkspaceId = null;
        }
    };
};

/** Call this whenever the active workspace changes (including the first time it's known). */
export const enterWorkspace = (workspaceId) => {
    if (!presenceClient?.active) {
        // Not connected yet — remember it, onConnect will call this once ready
        currentWorkspaceId = workspaceId;
        return;
    }

    if (currentWorkspaceId === workspaceId) return; // no-op, already here

    // Unsubscribe from the previous workspace's topic
    if (currentWorkspaceSub) {
        currentWorkspaceSub.unsubscribe();
        currentWorkspaceSub = null;
    }

    currentWorkspaceId = workspaceId;

    // Subscribe to the new workspace's live presence topic
    currentWorkspaceSub = presenceClient.subscribe(
        `/topic/presence/${workspaceId}`,
        (message) => {
            try {
                const presence = JSON.parse(message.body);
                console.log("Presence event:", presence);
                presenceClient._onPresence?.(presence);
            } catch (error) {
                console.error("Presence event error:", error);
            }
        }
    );

    // Tell the server we're now active in this workspace
    presenceClient.publish({
        destination: "/app/presence/workspace/enter",
        body: JSON.stringify({ workspaceId }),
    });
};
// New exported setter, same pattern as _onPresence
export const setInvitationHandler = (handler) => {
    invitationHandler = handler;
};