# BalanceMed — GitHub Pages deployment

## Deploy
1. Create a GitHub repository and upload the **contents** of this folder to its root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.

The site is static HTML/CSS/JS. `.nojekyll` disables Jekyll processing. `404.html` provides a client-side fallback redirect; no `.htaccess`, server configuration, or HTTP 301 redirect is used.

## URL behavior
Internal navigation and asset paths are relative, so they work on a custom domain and under a GitHub Pages project path. Canonical tags remain set to `https://lagier-kevin.com/`.

If using the custom domain `lagier-kevin.com`, add that domain in **Settings → Pages → Custom domain** and configure the DNS records GitHub displays. GitHub will manage the `CNAME` file for the domain.

## Notes
- The 404 fallback redirects unknown paths to the site homepage using JavaScript and preserves the query string and hash.
- Existing pages and query parameters such as `/order-product/?med=semaglutide` are retained.
