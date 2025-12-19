export default function PRDToolbar({ text }) {
  const handleCopy = () => navigator.clipboard.writeText(text);

  const handleDownload = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "PRD.txt";
    a.click();
  };

  return (
    <div className="flex gap-2 mb-4">
      <button
        onClick={handleCopy}
        className="px-4 py-2 bg-blue-600 text-white rounded-xl"
      >
        Copy PRD
      </button>

      <button
        onClick={handleDownload}
        className="px-4 py-2 bg-gray-200 rounded-xl"
      >
        Download
      </button>
    </div>
  );
}
