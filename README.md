# The Obruyli — iOS + Android starter

Premium black-and-gold daily motivation app. Built with Expo React Native + Supabase.

## Included
- Email/password sign-up and login
- Supabase-backed quote feed
- Admin-only quote creation screen
- Daily local notification scheduled for 07:00
- Black/gold premium UI
- Shared iOS and Android codebase

## 1. Requirements
Install Node.js LTS, then install Expo Go on your phone. For store builds, use an Apple Developer account and Google Play Console account.

## 2. Configure Supabase
1. Create a project at https://supabase.com
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Project Settings → API, copy Project URL and anon/public key.
4. Copy `.env.example` to `.env` and fill in the values.
5. In Authentication settings, configure email confirmation as you prefer.

## 3. Make your account an admin
1. Register in the app once.
2. In Supabase → Authentication → Users, copy your user UUID.
3. In SQL Editor run:
   `update public.profiles set is_admin = true where id = 'YOUR-USER-UUID';`
Only the account you promote can add quotes. Do not expose the Supabase service-role key in the app.

## 4. Run on iPhone / Android
```bash
npm install
npx expo start
```
Scan the QR code using Expo Go (Android) or the iPhone Camera / Expo Go as prompted. For native push and store-ready builds, use a development build/EAS Build.

## Notifications note
This starter schedules a **local daily reminder at 07:00** on the device. It requests notification permission. Local reminders do not fetch a new quote from the server while the app is closed; the notification prompts users to open the app. True remote push notifications to all users, controlled from the admin panel, require Expo Push tokens and a secure server-side sender (for example Supabase Edge Function). These require your Expo/Supabase project credentials and deployment.

## 5. Build for stores
Install EAS CLI and configure:
```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform all
```
Then submit the generated builds through App Store Connect and Google Play Console. Store publication requires your developer accounts, app privacy details, icons/screenshots, and review.

## Security
- The client uses only the Supabase anon key.
- Admin permissions are checked server-side by Supabase Row Level Security policies.
- Never put service-role keys in `.env` variables prefixed with `EXPO_PUBLIC_`.
