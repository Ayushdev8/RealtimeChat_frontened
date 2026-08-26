"use client"
import api from "@/service/api";
import { MessageSquare, MoreHorizontal, Smile } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import MessageComposer from "./sendMessage";
import { colorForSender, formatDateLabel, formatTime, getInitials } from "@/lib/messageUtils";
import { connectWebSocket, disconnectWebSocket } from "@/service/websocket";
import { useWorkspace } from "@/context/workspaceContext";
import ErrorAlert from "@/error/error";


function ChannelMessage({currentChannel}){
  const sentinelRef = useRef(null);
    const scrollRef = useRef(null);
    const[loading,setLoading] = useState(false);
    const [messages,setMessages] = useState([]);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const isInitialLoad = useRef(true);
    const[error ,setError] = useState(null);
    
    

    const loadInitials = async (channelId)=>{
      setLoading(true);
      console.log(channelId);
      try{
      const res = await api.get(`/channel/getMessage/${channelId}?page=0&size=10`)
      console.log(res.data);
      setMessages(res.data.content.reverse());
      setLoading(false);
      setPage(0);
      setHasMore(!res.data.last);

      }catch(err){
        console.log(err.response?.data ?? err.message);
        setLoading(false);
        setError(err.response?.data ?? err.message);

      } finally {
        setLoading(false);
      }
    }
   
    useEffect(()=>{
      if(!currentChannel?.id) return;

      // reset initial state
        setMessages([]);
        setPage(0);
        setHasMore(true);

        isInitialLoad.current = true;
      loadInitials(currentChannel.id);

    },[currentChannel?.id])


  const loadOlderMessages = async () => {
  if (loadingMore || !hasMore || !currentChannel) return;
     setLoadingMore(true);

  const nextPage = page + 1;
  try{
  const res = await api.get(`/channel/getMessage/${currentChannel.id}?page=${nextPage}&size=10`)
      console.log(res.data)
  const older = res.data.content.reverse();

  const container = scrollRef.current;
  if(!container) return;
  const previousScrollHeight =
                container.scrollHeight;

  setMessages((prev) => [...older, ...prev]);
  setPage(nextPage);
  setHasMore(!res.data.last);

   // Restore scroll position
            requestAnimationFrame(() => {

                if (!scrollRef.current) return;

                scrollRef.current.scrollTop =
                    scrollRef.current.scrollHeight -
                    previousScrollHeight;

            });


  
  }catch(err){
    console.log(err.response?.data ?? err.message);
    
}finally{
  setLoadingMore(false);
}
};

useEffect(() => {
        // Don't create observer before channel exists
        if (!currentChannel?.id) {
            return;
        }
        if (!hasMore) {
            return;
        }
        const container = scrollRef.current;
        const sentinel = sentinelRef.current;
        if (!container || !sentinel) {
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {

                if (
                    entries[0].isIntersecting &&
                    !loadingMore &&
                    hasMore
                ) {
                    loadOlderMessages();
                }

            },
            {
                root: container,
                threshold: 0
            }
        );

        observer.observe(sentinel);

        return () => {
            observer.disconnect();
        };

    }, [currentChannel?.id, hasMore]);

useEffect(() => {
  if (isInitialLoad.current) {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
    isInitialLoad.current = false;
  }
}, [messages]);

useEffect(() => {

    if (!currentChannel?.id) return;

    connectWebSocket(
        currentChannel.id,
        (newMessage) => {

            setMessages(prev => [
                ...prev,
                newMessage
            ]);

        }
    );

     return () => {

        disconnectWebSocket();

    };

}, [currentChannel?.id]);

 if (!currentChannel?.id) {
        return (
            <div className="flex-1 flex items-center justify-center text-[#8991A0]">
                Loading channel...
            </div>
        );
    }

return(
        <>
            {/* ---------------- Messages ---------------- */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 sm:px-5 py-4">
        <div ref={sentinelRef} className="h-1" />
        {loading && <span>fetching messages..</span>}

        <div className="space-y-0.5">
           {loadingMore && (
                <div className="text-center py-2 text-[#8991A0]">
                    Loading older messages...
                </div>
            )}
            {error && <ErrorAlert message={error}/>}
  {messages.map((m, i) => {
    const prev = messages[i - 1];
    const grouped = prev && prev.senderId === m.senderId;
    const dateChanged = !prev || formatDateLabel(prev.createdAt) !== formatDateLabel(m.createdAt);
    return (

      <div key={m.messageId}>

           {/* only render the divider when the date is different from the previous message  */}
        {dateChanged && (
          <div className="flex items-center gap-3 my-3">
            <span className="h-px flex-1 bg-[#1E222A]" />
            <span className="text-[11px] font-medium text-[#5C6470]">
              {formatDateLabel(m.createdAt)}
            </span>
            <span className="h-px flex-1 bg-[#1E222A]" />
          </div>
        )}
        <div className={`group flex items-start gap-3 rounded-md px-2 -mx-2 py-1 hover:bg-[#181B22] transition-colors ${
          grouped ? "mt-0" : "mt-3"
        }`}>

         
        
        {grouped ? (
          <span className="w-12 shrink-0 text-center">
            <span className=" group-hover:inline  text-[10px] text-[#5C6470] leading-9">
              {formatTime(m.createdAt)}
            </span>
          </span>
        ) : (
          <span
            className={`w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br ${colorForSender(
              m.senderId
            )} flex items-center justify-center text-[11px] font-bold text-[#12141A]`}
          >
            {getInitials(m.senderUsername)}
          </span>
        )}

        <div className="min-w-0 flex-1">
          {!grouped && (
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold">{m.senderUsername}</span>
              <span className="text-[11px] text-[#5C6470]">{formatTime(m.createdAt)}</span>
              {m.editted && <span className="text-[10px] text-[#5C6470]">(edited)</span>}
            </div>
          )}
          <p className="text-sm text-[#DCDAE0] leading-relaxed break-words">{m.content}</p>
        </div>

        <div className="flex items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
          <button className="p-1.5 rounded-md text-[#8991A0] hover:text-[#ECEAE4] focus:text-[#ECEAE4] hover:bg-[#20242C] focus:bg-[#20242C]" aria-label="React">
            <Smile size={14} />
          </button>
          <button className="p-1.5 rounded-md text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C] focus:text-[#ECEAE4] focus:bg-[#20242C]" aria-label="Reply in thread">
            <MessageSquare size={14} />
          </button>
          <button className="p-1.5 rounded-md text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C] focus:text-[#ECEAE4] focus:bg-[#20242C]" aria-label="More actions">
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>
      </div>
    );
  })}
  
</div>
      </div>

          <MessageComposer
              currentChannel={currentChannel}
              onMessageSent={(newMessage) => {
                setMessages((prev) => [...prev, newMessage]);
                requestAnimationFrame(() => {
                  scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
                });
              }}
            />
        </>
    )
}
export default ChannelMessage;