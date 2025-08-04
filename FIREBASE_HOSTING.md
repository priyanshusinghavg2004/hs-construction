# Firebase Hosting Setup Guide

This guide will help you deploy your HS Construction website to Firebase Hosting.

## Prerequisites

1. **Firebase CLI** - Install if not already installed:
   ```bash
   npm install -g firebase-tools
   ```

2. **Firebase Project** - You should already have this set up from the database migration.

## Step 1: Login to Firebase

```bash
firebase login
```

This will open your browser to authenticate with your Google account.

## Step 2: Initialize Firebase Hosting

Navigate to your project directory and run:

```bash
cd hs-construction
firebase init hosting
```

### Configuration Options:

1. **Select a project**: Choose your existing Firebase project
2. **What do you want to use as your public directory?**: `out` (for static export)
3. **Configure as a single-page app (rewrite all urls to /index.html)?**: `No`
4. **Set up automatic builds and deploys with GitHub?**: `No` (for now)
5. **File out/404.html already exists. Overwrite?**: `No`
6. **File out/index.html already exists. Overwrite?**: `No`

## Step 3: Configure Next.js for Static Export

Update your `next.config.js` file:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  // Disable server-side features for static export
  experimental: {
    appDir: true
  }
}

module.exports = nextConfig
```

## Step 4: Update Environment Variables

Since Firebase Hosting is static, you'll need to handle environment variables differently. Create a `.env.production` file:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Step 5: Update API Routes for Static Export

Since Firebase Hosting is static, you'll need to use Firebase Functions for API routes. For now, let's create a simple solution:

1. **Install Firebase Functions**:
   ```bash
   firebase init functions
   ```

2. **Choose TypeScript** when prompted.

3. **Update your API calls** to use Firebase Functions URLs instead of Next.js API routes.

## Step 6: Build and Deploy

### Build the Project:
```bash
npm run build
```

This will create a static export in the `out` directory.

### Deploy to Firebase:
```bash
firebase deploy --only hosting
```

## Step 7: Alternative - Use Vercel (Recommended for Next.js)

Since your project uses Next.js with API routes, **Vercel** might be a better option:

### Option A: Deploy to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Follow the prompts**:
   - Link to existing project or create new
   - Set up and deploy

### Option B: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Configure environment variables
5. Deploy

## Step 8: Environment Variables Setup

### For Vercel:
1. Go to your project dashboard
2. Navigate to Settings → Environment Variables
3. Add your Firebase configuration:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

### For Firebase Hosting:
Add them to your `.env.production` file as shown in Step 4.

## Step 9: Custom Domain (Optional)

### For Vercel:
1. Go to your project dashboard
2. Navigate to Settings → Domains
3. Add your custom domain
4. Follow the DNS configuration instructions

### For Firebase:
1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Follow the verification steps

## Step 10: Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Verify admin login works
- [ ] Test content management functionality
- [ ] Check contact form submission
- [ ] Verify Firebase database connections
- [ ] Test responsive design on mobile
- [ ] Check loading speeds
- [ ] Verify SEO meta tags

## Troubleshooting

### Common Issues:

1. **API Routes Not Working**:
   - For Firebase Hosting: Use Firebase Functions
   - For Vercel: API routes work out of the box

2. **Environment Variables Not Loading**:
   - Ensure they're prefixed with `NEXT_PUBLIC_` for client-side access
   - Redeploy after adding new environment variables

3. **Build Errors**:
   - Check for TypeScript errors: `npm run type-check`
   - Fix linting issues: `npm run lint`

4. **Firebase Connection Issues**:
   - Verify Firebase config in environment variables
   - Check Firebase project settings
   - Ensure Firestore rules allow read/write

## Recommended Approach

For your Next.js application with API routes, I recommend using **Vercel** because:

1. **Native Next.js Support**: Vercel is created by the Next.js team
2. **API Routes**: Work out of the box without additional configuration
3. **Automatic Deployments**: Connect to GitHub for automatic deployments
4. **Better Performance**: Optimized for Next.js applications
5. **Free Tier**: Generous free tier for personal projects

## Quick Vercel Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts and you're done!
```

Your site will be live at `https://your-project.vercel.app`

## Next Steps After Deployment

1. **Set up monitoring** with Vercel Analytics or Firebase Analytics
2. **Configure backups** for your Firebase database
3. **Set up error tracking** with Sentry or similar
4. **Optimize images** and assets for better performance
5. **Set up SSL certificates** (automatic with Vercel/Firebase)

---

**Need help?** Check the official documentation:
- [Vercel Documentation](https://vercel.com/docs)
- [Firebase Hosting Documentation](https://firebase.google.com/docs/hosting)
- [Next.js Deployment Documentation](https://nextjs.org/docs/deployment) 