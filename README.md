# StarterApp Frontend

Modern, beautiful landing page for StarterApp built with Next.js 14, Ant Design, and TypeScript.

## 🚀 Features

- ✅ **Next.js 14** with App Router
- ✅ **Multilingual** (English & Vietnamese) using next-intl
- ✅ **Ant Design** UI components
- ✅ **Font Awesome** icons
- ✅ **SCSS Modules** for styling
- ✅ **SEO Optimized** with metadata, OpenGraph, and sitemap
- ✅ **Responsive Design** - mobile-first approach
- ✅ **TypeScript** for type safety
- ✅ **Download Flow** with email subscription

## 📦 Installation

```bash
npm install
```

## 🔧 Configuration

1. Copy environment variables:
```bash
cp .env.local.example .env.local
```

2. Update `.env.local` with your settings:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE=http://localhost:4000
NEXT_PUBLIC_GITHUB_URL=https://github.com/your-username/your-repo
NEXT_PUBLIC_WINDOWS_ARCH=x64
NEXT_PUBLIC_WINDOWS_SIGNED=true
NEXT_PUBLIC_WINDOWS_VERSION=1.0.0
```

## 🎨 Assets Setup

Replace placeholder files with actual assets:

### Images
- `/public/images/logo.png` - App logo (200x200px)
- `/public/images/hero/01.png` - Hero slider image 1
- `/public/images/hero/02.png` - Hero slider image 2
- `/public/images/hero/03.png` - Hero slider image 3
- `/public/images/about/avatar.jpg` - Profile avatar
- `/public/images/donate/qr.png` - Donation QR code

### Files
- `/public/files/cv.pdf` - CV for download

## 🎯 Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

The app will automatically redirect to `/en` (English) by default.

## 🌍 Localization

- **English**: `http://localhost:3000/en`
- **Vietnamese**: `http://localhost:3000/vi`

To add or modify translations, edit:
- `messages/en.json`
- `messages/vi.json`

## 📄 Pages

### Landing Page (`/[locale]`)
Sections:
1. **Hero** - Main banner with image slider and CTAs
2. **Problem/Solution** - Why choose StarterApp
3. **Features** - 6 key features with icons
4. **Pricing** - 3 pricing tiers (Free, Premium, Pro)
5. **How It Works** - 4-step process
6. **Download** - Download buttons with notes
7. **FAQ** - Frequently asked questions
8. **Final CTA** - Call to action before footer

### About Me Page (`/[locale]/about-me`)
- Personal information
- Contact details
- Social links
- CV download
- Donation section

## 🔄 Download Flow

1. User clicks "Download for Windows"
2. Modal opens with email input form
3. User submits email
4. Frontend calls backend API: `POST /v1/subscriptions/download`
5. Backend sends:
   - Thank you email to user
   - Notification email to admin
6. Backend returns download URL
7. Frontend auto-downloads .exe file
8. Success message shown

## 🏗️ Project Structure

```
src/
├── app/
│   └── [locale]/
│       ├── layout.tsx          # Root layout with providers
│       ├── page.tsx            # Landing page
│       └── about-me/
│           └── page.tsx        # About Me page
├── components/
│   ├── layout/                 # Layout components
│   │   ├── SiteHeader.tsx
│   │   └── SiteFooter.tsx
│   ├── landing/                # Landing page sections
│   │   ├── Hero.tsx
│   │   ├── IntroProblemSolution.tsx
│   │   ├── Features.tsx
│   │   ├── Pricing.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Download.tsx
│   │   ├── Faq.tsx
│   │   └── FinalCta.tsx
│   ├── download/               # Download modal components
│   │   ├── DownloadModal.tsx
│   │   ├── WindowsEmailForm.tsx
│   │   ├── MacosComingSoon.tsx
│   │   └── PrettyLoading.tsx
│   └── about/                  # About page components
│       └── AboutMeContent.tsx
├── styles/
│   ├── globals.scss            # Global styles
│   └── variables.scss          # SCSS variables
├── messages/                   # i18n translations
│   ├── en.json
│   └── vi.json
├── i18n.ts                     # i18n configuration
└── middleware.ts               # Next.js middleware for locale routing
```

## 🎨 Styling

- **Global styles**: `src/styles/globals.scss`
- **Variables**: `src/styles/variables.scss` (colors, spacing, breakpoints)
- **Component styles**: `*.module.scss` files

### Design System
- **Primary Color**: `#667eea` (purple gradient)
- **Secondary Gradient**: Green gradient
- **Accent Gradient**: Pink-yellow gradient
- **Breakpoints**: Mobile (576px), Tablet (768px), Desktop (992px), Wide (1200px)

## 📱 Responsive Design

All components are fully responsive with mobile-first approach:
- Mobile: < 576px
- Tablet: 576px - 768px
- Desktop: 768px - 992px
- Wide: > 992px

## 🔍 SEO

- **Metadata**: Per-page titles and descriptions
- **OpenGraph**: Social media preview cards
- **Sitemap**: Auto-generated with `next-sitemap`
- **Robots.txt**: Generated automatically
- **Localized URLs**: `/en/...` and `/vi/...`

To generate sitemap:
```bash
npm run build
npm run postbuild
```

## 📦 Production Build

```bash
npm run build
npm run start
```

## 🔗 Backend Integration

The frontend connects to the backend API for download subscriptions:

**Endpoint**: `POST /v1/subscriptions/download`

**Request**:
```json
{
  "email": "user@example.com",
  "platform": "windows"
}
```

**Response**:
```json
{
  "ok": true,
  "message": "Thanks! Your download is starting.",
  "downloadUrl": "https://github.com/.../app.exe",
  "sha256": "...",
  "arch": "x64"
}
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **UI Library**: Ant Design 5
- **Icons**: Font Awesome
- **Styling**: SCSS Modules
- **i18n**: next-intl
- **HTTP Client**: Axios
- **SEO**: next-sitemap

## 📝 Notes

- Replace all placeholder images in `/public/images/` with actual images
- Update environment variables in `.env.local`
- Make sure backend is running on `http://localhost:4000`
- Configure Gmail SMTP in backend for email functionality

## 👨‍💻 Developer

**Nguyễn Trọng Quân**
- Email: qquannguyentrong123@gmail.com
- GitHub: [@quanntdev](https://github.com/quanntdev)
- LinkedIn: [trongquan2002](https://www.linkedin.com/in/trongquan2002/)

---

Made with ❤️ by Nguyễn Trọng Quân
