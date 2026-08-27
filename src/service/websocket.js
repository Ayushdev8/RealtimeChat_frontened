import { Client } from "@stomp/stompjs";

let client = null;

export const connectWebSocket = (channelId, onMessage) => {

     const token = localStorage.getItem("access");
     // Prevent duplicate connections
    if (client?.active) {
        console.log("WebSocket already active");
        return;
    }

    client = new Client({
        brokerURL: "wss://realtimechat-backened.onrender.com/api/v2/ws",

        connectHeaders: {
        Authorization:`Bearer ${token}`
    },

        reconnectDelay: 0,

        onConnect: () => {

            console.log("WebSocket connected");

            client.subscribe(
                `/topic/channel/${channelId}`,
                (message) => {

                    const newMessage = JSON.parse(message.body);

                    onMessage(newMessage);
                }
            );
        },

        onStompError: (frame) => {
            console.log("STOMP error:", frame);
            console.error("STOMP MESSAGE:", frame.headers["message"]);
         console.error("STOMP DETAILS:", frame.headers["details"]);
          console.error("STOMP BODY:", frame.body);

        },
         onWebSocketError: (error) => {
            console.log("WebSocket error:", error);
        },

        onWebSocketClose: () => {
            console.log("WebSocket closed");
        }
        
    });

    client.activate();

};

export const disconnectWebSocket = () => {

    if (client) {

        client.deactivate();

        client = null;

        console.log("WebSocket disconnected");
    }
};