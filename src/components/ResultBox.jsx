export default function ResultBox({ result, loading, error }) {
  if (loading) return <div className="text-center py-8 text-gray-400">Memproses...</div>;
  if (error)   return <div className="text-red-500 p-4 rounded bg-red-50">{error}</div>;
  if (!result) return null;

  return (
    <div className="mt-6 p-4 rounded-xl bg-gray-50 border border-gray-200">
      <div className="flex justify-between text-xs text-gray-400 mb-2">
        <span>Scan ID: #{result.scan_id}</span>
        <span>Akurasi: {(result.confidence * 100).toFixed(1)}%</span>
        <span>{result.processing_time_ms}ms</span>
      </div>
      <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
        {result.text || "(Tidak ada teks terdeteksi)"}
      </pre>
    </div>
  );
}
