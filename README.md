# Dhruv Lavingiya — Multi-page AWS Cloud Portfolio

## Pages
- `index.html` — Home / introduction
- `about.html` — education, background and goals
- `skills.html` — AWS Cloud, Linux, programming, academic foundations and DevOps roadmap
- `projects.html` — ShopSphere and this serverless portfolio project
- `contact.html` — email, GitHub and LinkedIn

## Assets and shared files
- `assets/profile.webp` — supplied profile photo
- `style.css` — shared responsive styling and visual effects
- `script.js` — mobile navigation, rotating hero label and future visitor-counter integration

## Preview locally
Extract the ZIP and open `index.html` in your browser. All pages link to each other using relative file paths.

## AWS deployment
Upload all five HTML files, `style.css`, `script.js`, and the `assets/` folder to the S3 bucket, preserving this folder structure. Set the S3 website index document to `index.html`. The visitor counter is not yet connected; after deploying Lambda and API Gateway, set `API_URL` in `script.js` and upload the updated file.

## Notes
Verify the name spelling and all personal/project details before publishing. The skill labels describe learning areas, not measured proficiency or certifications. Do not put AWS secret keys in browser-side JavaScript.
