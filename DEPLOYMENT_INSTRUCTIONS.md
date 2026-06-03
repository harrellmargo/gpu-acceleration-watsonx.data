# GPU Acceleration Webpage - Deployment Instructions

## For External Users

This package contains a complete React web application for the GPU Acceleration for IBM watsonx.data Presto C++ preview program.

## What's Included

- **Source code**: Full React application with all components and styling
- **Production build**: Pre-built static files in the `dist/` folder ready for deployment
- **Assets**: All images, videos, and media files

## Quick Start Options

### Option 1: Use the Pre-built Files (Easiest)

The `dist/` folder contains production-ready static files that can be deployed immediately:

1. Extract the zip file
2. Navigate to the `dist/` folder
3. Upload the contents to any web hosting service:
   - **Static hosting**: Netlify, Vercel, GitHub Pages, AWS S3, Azure Static Web Apps
   - **Web server**: Apache, Nginx, IIS
   - **CDN**: Cloudflare Pages, AWS CloudFront

Simply upload all files in the `dist/` folder to your hosting provider.

### Option 2: Run Locally for Development

If you want to modify the code or run it locally:

1. Extract the zip file
2. Open a terminal/command prompt in the project folder
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open your browser to `http://localhost:5173`

### Option 3: Build from Source

To create a fresh production build:

1. Extract the zip file
2. Open a terminal/command prompt in the project folder
3. Install dependencies:
   ```bash
   npm install
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. The new build will be in the `dist/` folder

## Deployment Platforms

### Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `dist/` folder
3. Your site is live!

### Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import the project or drag the `dist/` folder
3. Deploy

### GitHub Pages
1. Push the `dist/` folder contents to a GitHub repository
2. Enable GitHub Pages in repository settings
3. Select the branch with your files

## Requirements

- **For pre-built files**: None! Just upload to any web host
- **For development**: Node.js 18+ and npm

## Support

For questions about the technical preview program, visit the links in the application or contact IBM support.

## Technology Stack

- React 19
- Vite 8
- Carbon Icons
- CSS3 with modern features

---

**Note**: The application is fully static and requires no backend server or database.