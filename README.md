# Vercel Blacklist Panel (Next.js)

Bu proje Vercel'de ücretsiz deploy edebileceğin basit bir "Blacklist Panel"dir.
- Kullanıcılar numara sorgular (check)
- Yetkili kullanıcılar ekler/siler (add/remove)
- Liste görüntüler (list)

## 1) Ortam değişkenleri (Vercel > Project Settings > Environment Variables)
- `N8N_WEBHOOK_URL` : n8n production webhook URL (ör: https://xxx.app.n8n.cloud/webhook/blacklist/api)
- `N8N_BEARER_TOKEN` : (opsiyonel) n8n tarafında kontrol edeceğin bearer token
- `PANEL_USER` : panel giriş kullanıcı adı (basic auth)
- `PANEL_PASS` : panel giriş şifresi (basic auth)

## 2) Lokal çalıştırma
```bash
npm i
npm run dev
```
Sonra: http://localhost:3000

## 3) Vercel deploy
- GitHub repo'ya pushla
- Vercel -> Add New -> Project -> repo'yu seç -> Deploy
- Env vars eklemeyi unutma