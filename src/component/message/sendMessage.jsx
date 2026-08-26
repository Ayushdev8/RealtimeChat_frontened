"use client"

import api from "@/service/api";
import { AtSign, Bold, Italic, LinkIcon, List, Paperclip, Send, Smile } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function MessageComposer({currentChannel,onMessageSent}){
    const [draft, setDraft] = useState("");
    const textareaRef = useRef(null);
    const[sending,setSending] = useState(false);
      
    
    // auto-grow textarea
    useEffect(() => {
          const el = textareaRef.current;
          if (!el) return;
          el.style.height = "0px";
          el.style.height = Math.min(el.scrollHeight, 160) + "px";
    }, [draft]);


    
    
    const handleSend = async () => {
          const content = draft.trim();
          if (!content || !currentChannel || sending) return;

          setDraft("");
          setSending(true);

          try {
            const res = await api.post(`/channel/message/${currentChannel.id}`,
               { "content":content

                });
             
          } catch (err) {
            console.log(err.response?.data ?? err.message);
            setDraft(content); // give the text back so it isn't lost
          } finally {
            setSending(false);
          }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };


    return (
        
      <div className="shrink-0 px-3 sm:px-5 pb-3 sm:pb-4 pt-2">
        <div className="rounded-xl border border-[#262B35] bg-[#181B22] focus-within:border-[#3A4048] transition-colors overflow-hidden">
          <div
            className="flex items-center gap-0.5 px-2 pt-2 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {[Bold, Italic, LinkIcon, List, AtSign].map((Ic, i) => (
              <button
                key={i}
                type="button"
                className="p-1.5 rounded-md text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C] transition-colors shrink-0"
              >
                <Ic size={14} />
              </button>
            ))}
          </div>

          <textarea
            ref={textareaRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder={`Message #`}
            className="w-full resize-none bg-transparent px-3 py-2.5 text-sm text-[#ECEAE4] placeholder-[#5C6470] outline-none max-h-40"
          />

          <div className="flex items-center justify-between px-2 pb-2">
            <div className="flex items-center gap-0.5">
              <button type="button" className="p-1.5 rounded-md text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C] transition-colors" aria-label="Attach file">
                <Paperclip size={16} />
              </button>
              <button type="button" className="p-1.5 rounded-md text-[#8991A0] hover:text-[#ECEAE4] hover:bg-[#20242C] transition-colors" aria-label="Add emoji">
                <Smile size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleSend}
              disabled={!draft.trim()}
              aria-label="Send message"
              className="flex items-center gap-1.5 rounded-lg bg-[#D89B4A] hover:bg-[#E5AA5C] disabled:opacity-40 disabled:cursor-not-allowed text-[#12141A] text-xs font-semibold px-3 py-1.5 transition-colors"
            >
              Send
              <Send size={13} />
            </button>
          </div>
        </div>
      </div>
      
    )
}
export default MessageComposer;