# 🌐 Harshhaa Vardhan Reddy - DevOps Engineer Links Portfolio

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)  ![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)  ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

A modern, beautifully designed web application to showcase social media profiles and professional networks, making it easy for others to connect online.

🔗 **Live Preview:** [links.harshhaareddy.com](https://links.harshhaareddy.com)

![Preview](https://imgur.com/MwgaHXp.png)

---

## ✨ Features

- **Links first** - Personal links up front, everything else in a grouped directory
- **Search and filters** - Find a link by name, description, or address (press `/` to search)
- **Light and dark themes** - Follows the system setting, with a manual toggle
- **Responsive** - Two columns on desktop, one on mobile
- **Accessible** - Keyboard navigation, visible focus, and reduced-motion support
- **Optional click counts** - Stored through `/api/track` when a KV store is configured

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Utility-first styling |
| **Lucide React** | Beautiful icons |
| **next-themes** | Theme management |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/NotHarsworked/links-portfolio.git
   cd links-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/                  # Optional click counts
│   ├── layout.tsx            # Root layout and theme
│   ├── page.tsx              # Home page
│   └── globals.css           # Colors and base styles
├── components/
│   ├── profile.tsx           # Photo, name, personal links
│   ├── link-directory.tsx    # Search, filters, link cards
│   └── page-actions.tsx      # Share and theme buttons
└── data/
    └── links.ts              # All links
```

---

## ⚙️ Customization

### Adding/Editing Links

Edit `src/data/links.ts`. `CONTACTS` and `SOCIALS` appear beside your profile, and `SECTIONS` fills the directory:

```typescript
{
  title: 'Your Link Title',
  url: 'https://your-link.com',
  icon: IconWorld,
  description: 'Optional description'
}
```

### Theming

The site uses CSS variables for theming. Modify `src/app/globals.css` to customize colors:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 3.9%;
  /* ... more variables */
}

.dark {
  --background: 0 0% 3.9%;
  --foreground: 0 0% 98%;
  /* ... more variables */
}
```

---

## 📊 Performance

- ⚡ **Lighthouse Score:** 95+ across all metrics
- 📦 **First Load JS:** ~170KB (gzipped)
- 🎯 **Core Web Vitals:** Optimized for LCP, FID, and CLS

---

## 🙌 Special Thanks

Big thanks to [Emanuel Peire](https://github.com/emapeire) for the inspiration and contributions.

---

## 📄 License

MIT License - feel free to use this project for your own portfolio!

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/NotHarshhaa">Harshhaa</a>
</p>
