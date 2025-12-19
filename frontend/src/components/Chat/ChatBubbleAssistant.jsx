export default function ChatBubbleAssistant({ text }) {
  return (
    <div className="flex justify-start mb-2">
      <div
        className="p-3 rounded bg-white border"
        style={{ maxWidth: "60%" }}
      >
        {text}
      </div>
    </div>
  );
}
