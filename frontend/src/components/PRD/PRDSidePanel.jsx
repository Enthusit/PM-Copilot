import PRDViewer from "./PRDViewer";

export default function PRDSidePanel({ prd }) {
  return (
    <div className="w-25p border-l p-4 bg-light flex flex-col">
      <button
        onClick={() => navigator.clipboard.writeText(prd)}
        className="bg-blue p-3 rounded mb-4"
      >
        Copy PRD
      </button>

      <PRDViewer text={prd} />
    </div>
  );
}
