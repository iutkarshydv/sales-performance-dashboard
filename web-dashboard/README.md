# Sales Performance Dashboard - Web Version

Modern, interactive sales dashboard built with Next.js and deployed on Vercel.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the web-dashboard folder:
```bash
cd web-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Copy the CSV data file:
```bash
copy ..\data\sales_data_sample.csv public\sales_data_sample.csv
```

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `out` folder.

## 🌐 Deploy to Vercel

### Option 1: Deploy with Vercel CLI (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

Follow the prompts. Your dashboard will be live in minutes!

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Select `web-dashboard` as the root directory
6. Click "Deploy"

Done! Vercel will auto-deploy on every push.

## 📊 Features

- **Interactive Charts**: Real-time data visualization with Recharts
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Fast Loading**: Optimized with Next.js 14
- **Type-Safe**: Built with TypeScript
- **Modern UI**: Styled with Tailwind CSS

## 🎨 Tech Stack

- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Data Parsing**: Papa Parse
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📁 Project Structure

```
web-dashboard/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # Reusable UI components
│   ├── lib/              # Utility functions
│   └── types/            # TypeScript type definitions
├── public/               # Static assets (CSV data)
├── package.json          # Dependencies
└── next.config.js        # Next.js configuration
```

## 🔧 Development

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📈 Dashboard Pages

1. **Overview** (`/`) - Executive summary with KPIs
2. **Analysis** (`/analysis`) - Detailed sales analysis
3. **Geographic** (`/geographic`) - Geographic breakdown
4. **Products** (`/products`) - Product performance

## 🌐 Live Demo

After deployment, your dashboard will be available at:
```
https://your-project-name.vercel.app
```

## 📝 Notes

- The CSV data file must be in the `public` folder for the app to access it
- All data processing happens client-side in the browser
- Charts are interactive - hover for details, click legends to filter

## 🆘 Troubleshooting

**CSV not loading?**
- Make sure `sales_data_sample.csv` is in the `public` folder
- Check browser console for errors

**Build fails?**
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version (requires 18+)

**Styling issues?**
- Run `npm run build` to regenerate CSS
- Clear browser cache

## 📞 Support

For issues or questions, check the main project README or open an issue on GitHub.

---

**Built with ❤️ using Next.js and Vercel**
