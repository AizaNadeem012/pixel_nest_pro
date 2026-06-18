# Pixel Nest - Digital Agency Website

A modern, premium digital agency website built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Deployment Issues & Solutions

### Common Vercel Deployment Failures

Based on your deployment failures, here are the most likely causes and solutions:

#### 1. **Missing Dependencies**
- **Issue**: Network connectivity issues during `npm install`
- **Solution**: 
  - Clear npm cache: `npm cache clean --force`
  - Try again with stable internet connection
  - Consider using `yarn` instead of npm

#### 2. **Deprecated Package Warning**
- **Issue**: `@studio-freight/lenis` is deprecated
- **Solution**: ✅ Already fixed by removing the deprecated package

#### 3. **Missing Configuration Files**
- **Issue**: Missing `tailwind.config.ts` and `vercel.json`
- **Solution**: ✅ Already created these files

#### 4. **Environment Variables**
- **Issue**: Missing required environment variables
- **Solution**: Create `.env.local` file with:
  ```
  NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
  ```

### ✅ Files Added/Fixed

1. **`tailwind.config.ts`** - Added proper Tailwind CSS configuration
2. **`vercel.json`** - Added Vercel deployment configuration
3. **`.env.example`** - Added environment variable template
4. **`package.json`** - Removed deprecated `@studio-freight/lenis` package

### 🛠️ Deployment Steps

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Test Locally**:
   ```bash
   npm run dev
   ```

3. **Build Test**:
   ```bash
   npm run build
   ```

4. **Deploy to Vercel**:
   - Connect your GitHub repository to Vercel
   - Vercel will automatically detect and deploy

### 📋 Vercel Configuration

The `vercel.json` file includes:
- Proper build settings for Next.js
- Correct output directory
- Framework detection

### 🎨 Features

- Modern Next.js 15 with App Router
- TypeScript for type safety
- Tailwind CSS v4 for styling
- Framer Motion for animations
- Responsive design
- Dark mode support
- SEO optimized

### 🚨 Troubleshooting

If deployment still fails:

1. **Check Vercel Logs**: Look at the detailed error logs in Vercel dashboard
2. **Verify Node Version**: Ensure Vercel is using Node 18+ 
3. **Check Build Command**: Should be `next build`
4. **Memory Issues**: Large dependencies might cause build failures

### 📞 Support

For persistent deployment issues:
- Check Vercel documentation
- Verify all dependencies are compatible
- Ensure no circular dependencies exist