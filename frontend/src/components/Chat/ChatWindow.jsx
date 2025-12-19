import { useChatStore } from "../../store/chatStore";
import ChatBubbleUser from "./ChatBubbleUser";
import ChatBubbleAssistant from "./ChatBubbleAssistant";

export default function ChatWindow() {
  const messages = useChatStore((s) => s.messages);

  return (
    <div className="p-4 overflow-auto" style={{ height: "100%" }}>
      {messages.map((msg, i) =>
        msg.sender === "user" ? (
          <ChatBubbleUser key={i} text={msg.text} />
        ) : (
          <ChatBubbleAssistant key={i} text={msg.text} />
        )
      )}
    </div>
  );
}
