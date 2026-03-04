# Petals & Flour | Client Guide

Welcome to your new premium recipe blog! This guide will help you manage your content, upload stunning photos, and moderate your community ratings.

## 1. Adding a New Recipe
To add a new recipe, follow these steps:
1. Open `src/data/recipes.ts`.
2. Copy an existing recipe object and paste it at the end of the `recipes` array.
3. Update the fields:
   - **id**: A unique URL-friendly string (e.g., `strawberry-shortcake`).
   - **title**: The name of your masterpiece.
   - **description**: A short, elegant teaser.
   - **difficulty**: 'Easy', 'Medium', or 'Advanced'.
   - **image**: Place your photo in `public/images/` and update the path (e.g., `/images/my-cake.png`).
   - **ingredients & steps**: Enter as an array of strings.

## 2. Image Guidelines
For that "wow factor", we recommend:
- **Hero Images**: Use wide, high-resolution landscape photos (at least 1920x1080).
- **Aspect Ratio**: The homepage grid uses a 4:3 aspect ratio.
- **Optimization**: Ensure images are saved as `.webp` or compressed `.png` for fast loading.

## 3. Moderating Ratings
The current rating system is interactive on the frontend. To adjust a recipe's base rating:
1. Find the recipe in `src/data/recipes.ts`.
2. Update the `rating` (1–5) and `reviews` (count) fields.

## 4. Advanced Search & Comments
The SEO-optimized search interface and comment sections are pre-styled but currently hidden. To enable them, you can integrate with a backend service like Firebase or a CMS API in the future.

## 5. Printing
Every recipe page includes a "Print Recipe" button. This uses a special print-only CSS layer that removes the header, footer, and sidebar to save ink and provide a clean, kitchen-friendly card.

---
*For technical support or to integrate a full CMS backend, please contact your developer.*
