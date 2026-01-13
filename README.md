# 🛍 Product Explorer Dashboard

A production-style frontend application built using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.  
It allows users to browse products, search and filter them, view product details, and mark favorites with persistent storage.

---

## 🚀 Live Demo

(Optional – add Vercel link here)

---

## 🧰 Tech Stack

- **Next.js 14 (App Router)**
- **TypeScript**
- **Tailwind CSS**
- FakeStore API

---

## ✨ Features

### Product Listing

- Fetches products from FakeStore API
- Displays them in a responsive grid
- Shows product image, title, price, and category
- Loading skeletons and error handling included

### Search & Filtering

- Search products by title
- Filter products by category

### Product Details

- Dynamic route: `/products/[id]`
- Displays product image, title, description, price, and category

### Favorites

- Mark/unmark products as favorites
- Favorites are saved in `localStorage`
- Toggle to view only favorite products

### UX Enhancements

- Mobile-first responsive layout
- Skeleton loaders while data is fetching
- Error UI with retry option

---

## 📁 Project Structure
