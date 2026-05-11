# OCR SaaS — Web

## Cara Menjalankan

1. Salin env:
   ```bash
   cp .env.example .env
   # Sesuaikan VITE_API_URL dengan URL backend
   ```

2. Jalankan dengan Docker:
   ```bash
   # Penting: VITE_* dibaca saat build, bukan saat docker run
   docker build \
   --build-arg VITE_API_URL=http://backend_modul-ocr.paas.hcm-lab.id/ \
     --build-arg VITE_MAX_FILE_MB=10 \
     -t ocr-web .

   docker run -p 3000:80 ocr-web
   ```

3. Atau dev mode:
   ```bash
   npm install
   npm run dev
   ```

## Produksi

- Gunakan file `.env.production` untuk nilai public (akan terbaca saat `npm run build`).
- Jika frontend diakses lewat HTTPS, set `VITE_API_URL` ke endpoint backend HTTPS.
- Contoh:
   ```bash
   VITE_API_URL=http://backend_modul-ocr.paas.hcm-lab.id/
   VITE_MAX_FILE_MB=10
   ```
