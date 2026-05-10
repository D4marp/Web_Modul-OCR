import { useState } from "react";
import UploadBox from "./components/UploadBox";
import ResultBox from "./components/ResultBox";
import { scanImage } from "./api/ocrApi";

export default function App() {
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFile = async (file) => {
    setError(null);
    setResult(null);
    setPreview(URL.createObjectURL(file));
    setLoading(true);
    try {
      const data = await scanImage(file);
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-16 px-4">
      <h1 className="text-2xl font-semibold text-gray-800 mb-2">OCR Scanner</h1>
      <p className="text-gray-400 mb-8 text-sm">Ekstrak teks dari gambar secara otomatis</p>

      <div className="w-full max-w-xl">
        <UploadBox onFile={handleFile} />
        {preview && (
          <img src={preview} alt="preview" className="mt-4 rounded-lg max-h-48 object-contain w-full" />
        )}
        <ResultBox result={result} loading={loading} error={error} />
      </div>
    </div>
  );
}
