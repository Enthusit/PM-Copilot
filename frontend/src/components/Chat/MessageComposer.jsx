import { useState } from "react";
import { useChatStore } from "../../store/chatStore";

export default function MessageComposer({ session_id }) {
  const [text, setText] = useState("");
  const send = useChatStore((s) => s.sendToBackend);

  const handleSend = async () => {
    if (!text.trim()) return;
    await send(session_id, text);
    setText("");
  };

  return (
    <div className="flex p-4 border-t bg-white">
      <input
        className="flex-1 p-3 rounded border"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Describe your idea..."
      />
      <button onClick={handleSend} className="bg-blue p-3 rounded ml-2">
        Send
      </button>
    </div>
  );
}
