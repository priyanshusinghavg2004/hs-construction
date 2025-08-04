# Firebase Setup Instructions for HS Construction

## 🔥 Create New Firebase Project

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Click "Create a project"**
3. **Project Name**: `hs-construction-website`
4. **Enable Google Analytics**: No (optional)
5. **Click "Create project"**

## 📱 Add Web App

1. **Click "Add app"** (</> icon)
2. **App nickname**: `hs-construction-web`
3. **Click "Register app"**
4. **Copy the config object**

## 🔧 Update Environment Variables

Replace the config values in `.env` file:

```env
# Firebase Config
NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-project.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="123456789"
NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"

# Keep old config for backup
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
```

## 🔐 Enable Authentication

1. **Go to Authentication** in Firebase Console
2. **Click "Get started"**
3. **Enable Email/Password** provider
4. **Add admin user**:
   - Email: `admin@hsconstruction.com`
   - Password: `admin123`

## 📊 Setup Firestore Database

1. **Go to Firestore Database**
2. **Click "Create database"**
3. **Start in test mode** (for development)
4. **Choose location**: `asia-south1` (Mumbai)

## 🚀 Next Steps

After setup, run:
```bash
npm run dev
```

The app will automatically migrate to Firebase! 