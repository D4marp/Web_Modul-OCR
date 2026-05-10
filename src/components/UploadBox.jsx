import { useRef, useState } from "react";

export default function UploadBox({ onFile }) {
  const ref = useRef();
  const [drag, setDrag] = useState(false);

  const handle = (file) => {
    if (!file) return;
    onFile(file);
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files[0]); }}
      onClick={() => ref.current.click()}
      className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition
        ${drag ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-400"}`}
    >
      <p className="text-gray-500">Drag &amp; drop gambar atau klik untuk pilih</p>
      <p className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP — maks {import.meta.env.VITE_MAX_FILE_MB}MB</p>
      <input
        ref={ref}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => handle(e.target.files[0])}
      />
    </div>
  );
}
