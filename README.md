# Stephen McKeever academic site

Static site for GitHub Pages. No build step.

## Publish
1. Create a public repository named `<username>.github.io` (or any name for a project site).
2. Upload everything in this folder, including `.nojekyll`.
3. In repository Settings, open Pages, choose Deploy from a branch, select `main` and `/ (root)`, then save.
4. Site goes live within a few minutes at `https://<username>.github.io`.

## Update Scholar metrics
Edit `assets/site.js`. Set `citations`, `hIndex` and `i10Index` from the "All" column on your Scholar profile. Metrics show on the home page once all three hold numbers.

## Privacy
Home address and phone number from your CV are deliberately left out. Email is the personal address from your CV; change it in `index.html` (Contact section) if you prefer another.
