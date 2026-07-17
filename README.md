# 📸 Image Gallery with Pagination

A responsive image gallery built with **React**, **Axios**, and **Tailwind CSS**. It fetches images from the **Picsum Photos API** and displays them in a clean, modern card layout with smooth pagination.

---

## ✨ Features

- 📡 Fetches image data from the Picsum Photos API
- 📄 Pagination with **Previous** and **Next** navigation
- 📱 Fully responsive card grid layout
- 🎨 Smooth hover animations
- ⚡ Lazy loading for better performance
- 🔗 Opens image in a new tab

---

## 🛠️ Tech Stack

- React
- Axios
- Tailwind CSS
- Lucide React
- Picsum Photos API

---

## 📂 Project Structure

```text
src/
├── components/
│   └── Card.jsx
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🌐 API Used

### Get Image List

```text
https://picsum.photos/v2/list?page=1&limit=18
```

### Get Image by ID

```text
https://picsum.photos/id/{id}/500/500
```

---

## ⚙️ How It Works

- Fetches a list of images from the Picsum Photos API.
- Displays 18 images per page.
- Clicking **Previous** and **Next** updates the page number.
- The gallery automatically fetches and displays images for the selected page.

---

## 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/Divyansh-Attrii/gallery-app.git
```

### Navigate to the project folder

```bash
cd gallery-app
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

---

## 📦 Build for Production

```bash
npm run build
```

---

## 👨‍💻 Connect With Me

- **LinkedIn:** https://www.linkedin.com/in/divyansh-chaudhary-4jul/
- **GitHub:** https://github.com/Divyansh-Attrii

---

## ❤️ Author

Made with ❤️ by **Divyansh Chaudhary**