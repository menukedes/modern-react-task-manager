# 🔥 Firebase Setup Guide for Family Task Manager

This guide will help you set up Firebase Authentication and Firestore for your family task manager application.

## 🎯 What We're Building

- **User Authentication**: Each family member can sign up/login with email and password
- **Real-time Task Sync**: Tasks are synchronized across all family members in real-time
- **Task Ownership**: Each task shows who created it
- **Family Collaboration**: All family members can see, add, and manage tasks together

## 📋 Prerequisites

1. **Google Account** - Required to access Firebase Console
2. **Node.js and npm** - Already installed in your project
3. **Firebase CLI** (optional) - For advanced features

## 🚀 Step 1: Create Firebase Project

1. **Go to [Firebase Console](https://console.firebase.google.com/)**
2. **Click "Create a project"**
3. **Enter project name**: `family-task-manager` (or your preferred name)
4. **Enable Google Analytics** (optional but recommended)
5. **Click "Create project"**

## 🔧 Step 2: Enable Authentication

1. **In Firebase Console**, go to **Authentication** → **Sign-in method**
2. **Click "Email/Password"**
3. **Enable "Email/Password"** provider
4. **Click "Save"**

## 🗄️ Step 3: Set Up Firestore Database

1. **In Firebase Console**, go to **Firestore Database**
2. **Click "Create database"**
3. **Choose "Start in test mode"** (for development)
4. **Select a location** (choose closest to your family)
5. **Click "Done"**

## 🔑 Step 4: Get Firebase Configuration

1. **In Firebase Console**, go to **Project Settings** (gear icon)
2. **Scroll down to "Your apps"**
3. **Click "Add app"** → **Web app**
4. **Register app** with name: `Family Task Manager`
5. **Copy the configuration object**

## 📝 Step 5: Update Firebase Configuration

Replace the placeholder configuration in `src/firebase.ts` with your actual Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};
```

## 🔒 Step 6: Set Up Firestore Security Rules

1. **In Firebase Console**, go to **Firestore Database** → **Rules**
2. **Replace the rules** with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read and write tasks
    match /tasks/{taskId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. **Click "Publish"**

## 👥 Step 7: Add Family Members

### Option A: Manual Invitation
1. **In Firebase Console**, go to **Authentication** → **Users**
2. **Click "Add user"**
3. **Enter email and password** for each family member
4. **Share credentials** with family members

### Option B: Self-Registration
1. **Family members can sign up** directly through the app
2. **First user** can share the app URL with family
3. **Each member** creates their own account

## 🎨 Step 8: Customize for Your Family

### Add Family Member Names
You can enhance the app by adding display names:

1. **Update the Task interface** in `src/services/taskService.ts`:
```typescript
export interface Task {
  id?: string;
  text: string;
  completed: boolean;
  createdBy: string;
  createdByEmail: string;
  createdByName?: string; // Add this field
  createdAt: any;
  updatedAt?: any;
}
```

2. **Update the App component** to include display names

## 🔄 Step 9: Test the Application

1. **Start the development server**:
   ```bash
   npm start
   ```

2. **Test user registration**:
   - Open the app in your browser
   - Click "Sign Up"
   - Create an account with your email

3. **Test task creation**:
   - Add a task
   - Verify it appears in Firestore Database

4. **Test real-time sync**:
   - Open the app in another browser/incognito window
   - Sign in with a different account
   - Add a task and verify it appears in both windows

## 🚀 Step 10: Deploy to Production

### Option A: Firebase Hosting
1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**:
   ```bash
   firebase login
   ```

3. **Initialize Firebase**:
   ```bash
   firebase init hosting
   ```

4. **Build and deploy**:
   ```bash
   npm run build
   firebase deploy
   ```

### Option B: GitHub Pages
1. **Follow the GitHub setup guide** in `GITHUB_SETUP.md`
2. **Enable GitHub Pages** in your repository settings

## 🔧 Advanced Features

### Add Task Categories
```typescript
export interface Task {
  // ... existing fields
  category?: 'chores' | 'shopping' | 'events' | 'other';
}
```

### Add Task Priority
```typescript
export interface Task {
  // ... existing fields
  priority?: 'low' | 'medium' | 'high';
}
```

### Add Task Due Dates
```typescript
export interface Task {
  // ... existing fields
  dueDate?: Date;
}
```

## 🛡️ Security Considerations

1. **Firestore Rules**: Always restrict access to authenticated users
2. **Email Verification**: Consider enabling email verification for added security
3. **Password Strength**: Encourage family members to use strong passwords
4. **Regular Backups**: Export data regularly for backup

## 🎯 Family Management Tips

1. **Create a family group** in the app
2. **Set up task categories** for different areas (kitchen, living room, etc.)
3. **Use task assignments** to distribute work evenly
4. **Regular family meetings** to review and plan tasks

## 🆘 Troubleshooting

### Common Issues

1. **Authentication Errors**:
   - Check Firebase configuration
   - Verify Authentication is enabled
   - Check Firestore rules

2. **Real-time Updates Not Working**:
   - Check Firestore rules
   - Verify internet connection
   - Check browser console for errors

3. **Tasks Not Saving**:
   - Check Firestore database
   - Verify user is authenticated
   - Check browser console for errors

## 📞 Support

If you encounter issues:
1. **Check Firebase Console** for error logs
2. **Review browser console** for JavaScript errors
3. **Verify all setup steps** are completed
4. **Test with a simple task** first

Your family task manager is now ready for collaborative use! 🎉 