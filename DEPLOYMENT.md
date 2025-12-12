# Deploying Stranger Things Alphabet Wall

Since this is a static React application built with Vite, you can deploy it easily to many hosting providers.

## Option 1: Netlify (Recommended)

1. **Build the project locally:**
   ```bash
   npm run build
   ```
   This will create a `dist` folder.

2. **Drag and Drop:**
   - Go to [Netlify Drop](https://app.netlify.com/drop).
   - Drag the `dist` folder into the drop area.
   - Your site will be online instantly!

## Option 2: Vercel

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   Follow the prompts (accept defaults).

## Option 3: GitHub Pages

1. **Update `vite.config.js`:**
   Add your repository name as base:
   ```js
   export default defineConfig({
     base: '/repository-name/',
     plugins: [react()],
   })
   ```

2. **Build and Upload:**
   Run `npm run build` and push the contents of `dist` to a `gh-pages` branch.

## Important Note on "BroadcastChannel"
This app uses the `BroadcastChannel` API to communicate between tabs. This API works perfectly on the same domain (e.g., `your-site.netlify.app`), so users must open the Sender and Receiver on the **same deployment URL**.
