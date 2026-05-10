# Astro Corporate Template

Clean, fast corporate website built with **Astro + Tailwind CSS + Sanity CMS**.

## Project structure

```
src/
├── components/
│   ├── Nav.astro          # Sticky nav with mobile menu
│   └── Footer.astro       # Footer with links
├── layouts/
│   ├── BaseLayout.astro   # HTML shell + SEO meta tags
│   └── PageLayout.astro   # Nav + Footer wrapper
├── pages/
│   ├── index.astro        # Homepage
│   ├── about.astro        # About page
│   ├── services.astro     # Services page
│   ├── contact.astro      # Contact form
│   ├── blog/
│   │   ├── index.astro    # Blog list with category filter
│   │   └── [slug].astro   # Blog post detail
│   └── api/
│       └── contact.ts     # Email API (Resend)
├── styles/
│   └── global.css
sanity/
└── schema.ts              # Sanity CMS schema
```

---

## Setup local

```bash
# 1. Install dependencies
npm install

# 2. Copy env file
cp .env.example .env

# 3. Fill in your .env values (Sanity + Resend keys)

# 4. Run dev server
npm run dev
# → http://localhost:4321
```

---

## Setup Sanity CMS

1. Tạo account tại https://sanity.io (free)
2. Tạo project mới → lấy **Project ID**
3. Copy `sanity/schema.ts` vào Sanity Studio của chú
4. Thêm vào `.env`:

```
SANITY_PROJECT_ID=abc123xyz
SANITY_DATASET=production
```

---

## Setup Resend (email form)

1. Tạo account tại https://resend.com (free tier: 100 emails/day)
2. Verify domain của chú
3. Tạo API key → thêm vào `.env`:

```
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_EMAIL=hello@yourcompany.com
```

---

## Deploy lên Vercel (recommended)

### Cách 1 — GitHub (tự động deploy mỗi khi push)

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

Sau đó:
1. Vào https://vercel.com → **Add New Project**
2. Import repo từ GitHub
3. Vercel tự detect Astro → nhấn **Deploy**
4. Vào **Settings → Environment Variables** → thêm các key trong `.env`

✅ Live URL trong ~2 phút. Mỗi lần `git push` là tự deploy lại.

### Cách 2 — Vercel CLI (nhanh hơn)

```bash
npm i -g vercel
vercel
# Làm theo prompt → chọn project name, confirm settings
vercel --prod  # deploy production
```

---

## Deploy lên Netlify

```bash
npm run build
# Drag & drop thư mục dist/ vào https://app.netlify.com/drop
```

Hoặc connect GitHub tương tự Vercel.

---

## Customization checklist

- [ ] Đổi "CompanyName" → tên thật trong `Nav.astro`, `Footer.astro`, `BaseLayout.astro`
- [ ] Đổi domain trong `astro.config.mjs` → `site: "https://yourdomain.com"`
- [ ] Cập nhật màu brand trong `tailwind.config.mjs`
- [ ] Thêm logo thật vào `public/`
- [ ] Điền contact info trong `contact.astro` và `Footer.astro`
- [ ] Kết nối Sanity → tạo posts đầu tiên
- [ ] Kết nối Resend → test form

---

## Stack

| Tool | Dùng để |
|------|---------|
| [Astro](https://astro.build) | Web framework |
| [Tailwind CSS](https://tailwindcss.com) | Styling |
| [Sanity](https://sanity.io) | CMS (blog/news) |
| [Resend](https://resend.com) | Email (contact form) |
| [Vercel](https://vercel.com) | Hosting & deploy |
# astro-corporate
