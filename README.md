# 🚀 Progressive Web App (PWA) with Offline Support

## 📌 Project Overview

This project demonstrates how to convert a React application into a **Progressive Web App (PWA)** with offline capability using **Service Workers and Web App Manifest**.

The application showcases:

* Offline access
* Caching of static assets
* API response caching
* Installable app experience
* Modern responsive UI

---

## 🎯 Features Implemented

### ✅ 1. Web App Manifest

* Added `manifest.json`
* Includes:

  * App name & short name
  * Icons (192x192, 512x512)
  * Theme color
  * Standalone display mode

---

### ✅ 2. Service Worker (Offline Support)

* Registered service worker
* Cached static files (HTML, CSS, JS)
* Enabled offline fallback

---

### ✅ 3. Advanced Runtime Caching

* API caching implemented
* Strategies used:

  * Network First (API)
  * Cache First (Static assets)

---

### ✅ 4. Premium UI Design

* Glassmorphism card layout
* Responsive grid system
* Dark mode toggle 🌙
* Smooth hover animations
* Icons for better UX

---

### ✅ 5. Installable Application

* App can be installed from browser
* Works like a native mobile app 📱

---

## 🛠️ Technologies Used

* React.js
* Service Workers
* Web App Manifest
* CSS (Modern UI Design)
* React Icons

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone <your-repo-link>
cd my-pwa-app
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run development server

```bash
npm start
```

### 4️⃣ Build for production

```bash
npm run build
```

### 5️⃣ Serve the production build

```bash
npx serve -s build
```

---

## 🔍 PWA Verification Steps

### ✅ Service Worker

* DevTools → Application → Service Workers
* Status: **Activated and running**

---

### ✅ Manifest

* DevTools → Application → Manifest
* Check:

  * App name
  * Icons
  * Installable status

---

### ✅ Cache Storage

* DevTools → Application → Cache Storage
* Verify:

  * Static cache
  * API cache

---

### ✅ Offline Testing

1. Open DevTools → Network
2. Select **Offline**
3. Reload page

✔ App loads without internet

---

### ✅ Install App

* Click install icon in browser
* App installs like mobile application

---

## 📸 Result Screenshot

Below is the final output of the application showing:

* Premium UI design
* PWA features
* Install button
* Manifest configuration

![PWA Result](./Screenshot.png)

---

## ⚠️ Common Issues & Fixes

### ❌ Unexpected token '<'

**Cause:** Cached HTML instead of JS
**Fix:**

* Clear cache
* Unregister service worker
* Rebuild project

---

### ❌ Service Worker not working

**Fix:**

* Use production build (`npm run build`)
* Serve using `npx serve -s build`

---

## 🧠 Learning Outcomes

* Understanding of PWA architecture
* Service Worker lifecycle
* Caching strategies
* Offline-first approach
* Installable web applications

---

## 🏆 Conclusion

This project successfully demonstrates a **fully functional Progressive Web App** with:

* Offline support
* API caching
* Installable capability
* Premium modern UI

---

## 👨‍💻 Author

**Kartikey Dubey**

---

## 📄 License

This project is for educational purposes.
