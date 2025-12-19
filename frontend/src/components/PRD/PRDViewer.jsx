export default function PRDViewer({ text }) {
  return (
    <div className="p-4 bg-white border rounded overflow-auto" style={{ height: "100%" }}>
      <pre style={{ whiteSpace: "pre-wrap", fontSize: "14px" }}>
        {text}
      </pre>
    </div>
  );
}
