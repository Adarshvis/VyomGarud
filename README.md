# VyomGarud - Advanced UAV Systems Landing Page

A modern, responsive landing page for VyomGarud, a military-grade UAV/drone systems company. Built with Next.js 14, Tailwind CSS, and Framer Motion for a cutting-edge, futuristic aesthetic.

## 🚀 Features

- **Modern Design**: Dark theme with military-grade, futuristic aesthetic
- **Responsive**: Mobile-first design that works on all devices
- **Animated**: Smooth animations using Framer Motion
- **Performance**: Built with Next.js 14 and optimized for speed
- **Accessible**: Semantic HTML and ARIA compliance
- **SEO Optimized**: Meta tags and structured data

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Typography**: Inter & Poppins fonts
- **Language**: TypeScript

## 📁 Project Structure

```
VyomGarud/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── Navigation.tsx       # Header navigation with mobile menu
│   ├── Hero.tsx            # Hero section with CTA and stats
│   ├── About.tsx           # About section with mission info
│   ├── Capabilities.tsx    # Product capabilities cards
│   ├── Highlights.tsx      # Key highlights and stats
│   └── Contact.tsx         # Contact form and footer
├── public/
│   └── assets/
│       └── images/         # Placeholder for images
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.js         # Next.js configuration
```

## 🎨 Design System

### Colors
- **Primary**: `#ff7b00` (Orange accent)
- **Background**: `#0a0a0a` (Dark charcoal)
- **Secondary**: `#1a1a1a` (Lighter dark)
- **Text Primary**: `#ffffff` (White)
- **Text Secondary**: `#a1a1aa` (Gray)
- **Border**: `#27272a` (Dark border)

### Typography
- **Display Font**: Poppins (Headings)
- **Body Font**: Inter (Body text)

### Components
- **Buttons**: Primary (orange) and Secondary (outlined)
- **Cards**: Dark background with hover effects
- **Animations**: Fade-in, slide-up, and float effects

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd VyomGarud
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 📱 Sections Overview

### 1. Hero Section
- **VyomGarud** branding with gradient text
- Compelling tagline and description
- Call-to-action buttons
- Animated UAV visual placeholder
- Key statistics (missions, success rate, availability)

### 2. About Section
- Mission statement and company overview
- Key differentiators with icons
- Company statistics
- Professional imagery placeholders

### 3. Capabilities Section
- 4 main capability cards:
  - Advanced Radar Systems
  - Multi-Spectrum Imaging
  - Satellite Communication
  - AI-Powered Analytics
- Technical specifications
- Military-grade certification callout

### 4. Highlights Section
- 3 key value propositions:
  - Mission-Proven Reliability
  - Rapid Deployment Ready
  - Military-Grade Security
- Company statistics grid

### 5. Contact Section
- Contact form for mission requirements
- Company contact information
- Social media links
- Footer with legal links

## 🎯 Customization

### Updating Content
- Edit component files in `/components/` to modify text and structure
- Update company information in `Contact.tsx`
- Modify statistics and numbers throughout components

### Styling Changes
- Update colors in `tailwind.config.js`
- Modify global styles in `app/globals.css`
- Adjust component-specific styles in individual component files

### Adding Images
- Place images in `public/assets/images/`
- Update image references in components
- Optimize images for web (WebP format recommended)

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific variables:
```env
NEXT_PUBLIC_SITE_URL=https://vyomgarud.com
NEXT_PUBLIC_CONTACT_EMAIL=contact@vyomgarud.com
```

### SEO Configuration
Update metadata in `app/layout.tsx`:
- Title and description
- Keywords
- Open Graph tags
- Twitter Card tags

## 📊 Performance

The site is optimized for performance with:
- Next.js 14 App Router for optimal loading
- Tailwind CSS for minimal CSS bundle size
- Framer Motion for smooth animations
- Optimized fonts and images
- Semantic HTML for accessibility

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Drag and drop build folder
- **AWS Amplify**: Connect GitHub repository
- **Docker**: Use included Dockerfile (if added)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary to VyomGarud. All rights reserved.

## 📞 Support

For technical support or questions:
- Email: dev@vyomgarud.com
- Documentation: [Internal Wiki]
- Issues: [GitHub Issues]

---

**Built with ❤️ for VyomGarud's mission-critical operations**
