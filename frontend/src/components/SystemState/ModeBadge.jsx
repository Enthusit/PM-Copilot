export default function ModeBadge({ mode }) {
  return (
    <div
      className="p-2 rounded"
      style={{
        background: "#dbeafe",
        color: "#1e40af",
        display: "inline-block"
      }}
    >
      {mode}
    </div>
  );
}
