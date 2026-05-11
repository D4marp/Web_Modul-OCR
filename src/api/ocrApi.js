const API_URL = (import.meta.env.VITE_API_URL || "").trim().replace(/\/$/, "");

function requireApiUrl() {
  if (!API_URL) {
    throw new Error(
      "VITE_API_URL belum diset. Set di .env (dev) atau build-arg saat docker build."
    );
  }
}

export async function scanImage(file) {
  requireApiUrl();

  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${API_URL}/ocr/scan`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    let detail = "Gagal scan gambar";
    try {
      const err = await res.json();
      detail = err.detail || detail;
    } catch {
      // Keep default message when response body is not JSON
    }
    throw new Error(detail);
  }

  return res.json();
}
