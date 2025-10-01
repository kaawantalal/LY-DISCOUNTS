# Quick Start Guide - LY Discounts Mobile App

## 🚀 How to Run the App

The Expo migration is complete! Here's how to start your app:

### Option 1: Using Expo CLI (Recommended)

1. Open terminal in `apps/mobile` directory
2. Run one of these commands:

```bash
# Start and open in web browser automatically
npx expo start --web

# Or just start the dev server
npx expo start
# Then press 'w' to open web browser
```

### Option 2: Using pnpm (if npx doesn't work)

```bash
pnpm exec expo start --web
```

### Option 3: Using the Batch File

Double-click: `start-web.bat`

## 🔧 If You Get Errors

### Error: "Body is unusable: Body has already been read"
This is a network issue with Expo CLI. Solutions:

1. **Try offline mode:**
   ```bash
   npx expo start --web --offline
   ```

2. **Clear cache and restart:**
   ```bash
   npx expo start --clear --web
   ```

3. **Use local IP:**
   ```bash
   npx expo start --tunnel
   ```

### Error: "Command expo not found"
Install Expo CLI globally:
```bash
npm install -g expo-cli
# or
pnpm add -g expo-cli
```

## 📱 What to Expect

Once running, you'll see:
- Metro bundler at `http://localhost:8081`
- Web app at `http://localhost:19006`

### App Flow:
1. **Auth Screen** → Login/Signup or skip
2. **Home Tab** → Browse offers
3. **Other Tabs** → Search, Map, Saved, Profile

## 🎯 Features to Test

- ✅ Tab navigation (5 tabs)
- ✅ Offer cards (click to see details)
- ✅ Save/unsave offers (heart icon)
- ✅ Add to cart (cart icon)
- ✅ Category filtering
- ✅ Search functionality
- ✅ RTL support (Arabic)

## 🐛 Known Issues to Fix

1. **Assets needed** - Add images to `assets/` folder:
   - icon.png (1024x1024)
   - splash.png (2048x2048)
   - adaptive-icon.png (1024x1024)
   - favicon.png (48x48)

2. **Some features use mock data** - Connect to backend API

3. **Map needs API key** - Add Google Maps key

## 💡 Development Tips

- **Hot Reload**: Saves automatically show in browser
- **DevTools**: Press `Shift+M` for dev menu
- **Clear Cache**: If issues, run with `--clear` flag

## 📚 File Structure

```
app/                    # Expo Router routes
├── _layout.tsx        # Root layout
├── index.tsx          # Entry/redirect
├── auth.tsx           # Auth modal
├── cart.tsx           # Cart modal
├── offer/[id].tsx     # Offer details
└── (tabs)/            # Tab navigation
    ├── index.tsx      # Home
    ├── search.tsx     # Search
    ├── map.tsx        # Map
    ├── saved.tsx      # Saved
    └── profile.tsx    # Profile
```

## 🆘 Need Help?

1. Check terminal for error messages
2. Review `EXPO_MIGRATION_README.md` for details
3. Expo docs: https://docs.expo.dev/router/

---

**The app is ready! Just start the server and test it!** 🎉

