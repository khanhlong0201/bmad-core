# Deploying Bmad Docs

The documentation site is a static React application built with Vite. It has been configured to work seamlessly on **GitHub Pages**, **Vercel**, **Netlify**, or any static file server.

## 🚀 Quick Deployment (GitHub Pages)

Since this project lives in a repo (e.g., `bmad-core`), the easiest way to deploy is to push the `dist` folder to a `gh-pages` branch.

### Prerequisites
-   Ensure you have run `npm install`.
-   **Step 1**: Build the project.
    ```bash
    npm run build
    ```
    This creates a `dist` folder with your optimized site.

### Method A: Manual Upload (Easiest)
1.  Go to your GitHub repository settings.
2.  Navigate to **Pages**.
3.  Choose "Deploy from branch".
4.  (If you want to automate this, skip to Method B).
5.  *Alternatively*, just drag and drop the contents of `dist` into a host like Netlify Drop.

### Method B: Deploy Script (Recommended)
1.  Install the deployer tool:
    ```bash
    npm install gh-pages --save-dev
    ```
2.  Add this script to `package.json`:
    ```json
    "scripts": {
      "deploy": "gh-pages -d dist"
    }
    ```
3.  Run:
    ```bash
    npm run deploy
    ```

## 🛠 Configuration Details

We have already configured the project for you:
-   **Base Path**: Set to `./` in `vite.config.js` so it works in any subfolder.
-   **Routing**: Switched to `HashRouter` (URLs look like `/#/intro`), which solves "404 Not Found" errors on static hosts.

## ✅ Verification
After deploying, open your URL (e.g., `https://username.github.io/bmad-core/`).
-   Verify that reloading the page works.
-   Verify that clicking links updates the URL hash.
