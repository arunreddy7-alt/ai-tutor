# Google Authentication Setup Guide

## Firebase Console Setup

To enable Google sign-in for your StudyPeach app, follow these steps:

### 1. Enable Google Authentication in Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `tutoring-ad572`
3. Navigate to **Authentication** > **Sign-in method**
4. Click on **Google** in the providers list
5. Toggle the **Enable** switch to ON
6. You'll see two fields:
   - **Web SDK configuration** - This should auto-populate
   - **Web client ID** - This will be generated automatically
7. Click **Save**

### 2. Configure Authorized Domains

1. In the same **Authentication** > **Sign-in method** page
2. Scroll down to **Authorized domains**
3. Make sure these domains are added:
   - `localhost` (for development)
   - `tutoring-ad572.firebaseapp.com` (your Firebase hosting domain)
   - Add your production domain when you deploy

### 3. Google Cloud Console (Optional but Recommended)

For production use, you may want to customize the OAuth consent screen:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select the same project that's linked to your Firebase project
3. Navigate to **APIs & Services** > **OAuth consent screen**
4. Configure your app information:
   - App name: "StudyPeach"
   - User support email: Your email
   - App logo: Upload your logo
   - App domain: Your website domain
   - Developer contact information: Your email

## Testing the Implementation

### What's Been Added

1. **Firebase Configuration**: Added Google Auth Provider to `lib/firebase.js`
2. **Sign In Page**: Added Google sign-in button to `/signin`
3. **Sign Up Page**: Added Google sign-up button to `/signup`
4. **Authentication Functions**: Added `signInWithGoogle()` function

### Features

- **One-click authentication**: Users can sign in/up with their Google account
- **Automatic account creation**: First-time Google users automatically get an account
- **Seamless integration**: Works with existing email/password authentication
- **Consistent UI**: Google buttons match your app's design

### Testing Steps

1. Make sure your Firebase project has Google authentication enabled
2. Visit `http://localhost:3000/signin` or `http://localhost:3000/signup`
3. Click the "Continue with Google" button
4. Select a Google account in the popup
5. You should be automatically signed in and redirected to the home page

## Troubleshooting

### Common Issues

1. **"This app isn't verified" warning**:
   - This is normal for development
   - Click "Advanced" > "Go to StudyPeach (unsafe)" to continue
   - For production, complete the OAuth consent screen verification

2. **Popup blocked**:
   - Make sure your browser allows popups for localhost
   - Try disabling popup blockers temporarily

3. **"Invalid domain" error**:
   - Check that `localhost` is in your Firebase authorized domains
   - Make sure you're accessing the app via `http://localhost:3000`

4. **Authentication state not updating**:
   - The app should automatically detect Google sign-ins
   - Check browser console for any errors

## Security Notes

- Google authentication is secure and handles password management
- Users authenticated via Google don't need to set a password in your app
- Firebase automatically manages the authentication tokens
- The implementation includes proper error handling and loading states

## Next Steps

After testing locally:
1. Deploy your app to production
2. Add your production domain to Firebase authorized domains
3. Complete OAuth consent screen verification for production use
4. Consider adding additional OAuth providers (Facebook, GitHub, etc.)
