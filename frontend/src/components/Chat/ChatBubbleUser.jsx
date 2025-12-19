export default function ChatBubbleUser({ text }) {
  return (
    <div className="flex justify-end mb-2">
      <div className="p-3 rounded bg-blue" style={{ maxWidth: "60%" }}>
        {text}
      </div>
    </div>
  );
}
