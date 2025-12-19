export default function ScoreCard({ maturity }) {
  return (
    <div className="p-4 border rounded bg-white shadow-sm">
      <h3 className="text-sm">Maturity Score</h3>
      <div style={{ fontSize: "32px", fontWeight: "bold" }}>
        {maturity}%
      </div>
      <div className="text-xs" style={{ color: "#777" }}>
        Target: 80% for PRD
      </div>
    </div>
  );
}
