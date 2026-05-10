const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function scanImage(file) {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${API_URL}/ocr/scan`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Gagal scan gambar");
  }

  return res.json();
}
