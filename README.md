# OCR SaaS — Web

## Cara Menjalankan

1. Salin env:
   ```bash
   cp .env.example .env
   # Sesuaikan VITE_API_URL dengan URL backend
   ```

2. Jalankan dengan Docker:
   ```bash
   docker build -t ocr-web .
   docker run -p 3000:80 --env-file .env ocr-web
   ```

3. Atau dev mode:
   ```bash
   npm install
   npm run dev
   ```
