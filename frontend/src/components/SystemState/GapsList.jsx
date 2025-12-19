export default function GapsList({ gaps }) {
  return (
    <div className="mt-4">
      <h3 className="text-sm" style={{ marginBottom: "8px" }}>
        Identified Gaps
      </h3>

      {gaps.map((g, i) => (
        <div key={i} className="text-sm" style={{ color: "red" }}>
          • {g}
        </div>
      ))}
    </div>
  );
}
