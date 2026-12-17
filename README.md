# TechBuddy Labs Landing Page

Responsive dark/light landing page built with HTML5, CSS3 and vanilla JavaScript. No framework, no build step, no database.

## Contact form setup (2 minutes)
The form sends each message to your email through [Web3Forms](https://web3forms.com) (free).
1. Go to https://web3forms.com, enter your email, and get your **Access Key** by email.
2. In `index.html`, find `<form id="form" ... data-access-key="YOUR_ACCESS_KEY_HERE">` and replace the value with your key.
3. Open the site, send a test message, and check your inbox (and spam folder).

Until a key is set, the form shows an error instead of a fake success message.

## Run locally
Open `index.html` in a browser, or in VS Code right-click it and choose **Open with Live Server**. The form works locally too.

## Deploy (GitHub + Vercel)
1. Push these files to a public GitHub repo, with `index.html` at the repo root.
2. In Vercel: Add New > Project > import the repo > Framework preset **Other** > Deploy. No build command, no environment variables.

## Files
- `index.html` markup
- `style.css` design tokens, layout, responsive rules
- `script.js` theme toggle, mobile menu, scroll spy, reveal animations, form validation and submission
