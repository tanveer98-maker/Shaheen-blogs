# 🦅 ShaheenBlogs — CMS Blog (Eleventy + Decap CMS)

A modern, responsive, Medium/Notion-style blog with a built-in, login-protected
CMS panel — fully static, fast, and ready to deploy on **Netlify** for free.

---

## ✨ Features

- Home page with latest posts
- Blog listing page (`/blog/`)
- Single blog post template (auto-generated for every post)
- Category pages (`/category/tech/`, `/category/business/`, `/category/lifestyle/`, `/category/women/`)
- About & Contact pages (Contact uses Netlify Forms — no backend needed)
- **Admin/CMS panel** at `/admin/` (Decap CMS, the maintained successor of Netlify CMS)
  - Secure login via Netlify Identity
  - Add / edit / delete blog posts
  - Markdown editor with image upload
  - Category dropdown (Tech, Business, Lifestyle, Women)
  - Edit site settings & About page from the CMS too
- Dark mode / light mode toggle (saved in browser)
- Fully responsive, mobile-first design
- SEO-friendly URLs (`/posts/your-post-title/`)

---

## 🗂 Folder Structure

```
shaheenblogs/
├── netlify.toml              # Netlify build & redirect config
├── package.json
├── .eleventy.js               # Eleventy config
├── src/
│   ├── _data/
│   │   └── site.json          # Global site settings (title, categories...)
│   ├── _includes/
│   │   ├── base.njk            # Main HTML layout
│   │   ├── header.njk
│   │   ├── footer.njk
│   │   ├── post.njk            # Single blog post layout
│   │   └── post-card.njk        # Reusable post card
│   ├── admin/
│   │   ├── index.html          # CMS app loader
│   │   └── config.yml          # Decap CMS configuration
│   ├── assets/
│   │   ├── css/style.css
│   │   ├── js/main.js
│   │   └── images/uploads/      # CMS-uploaded images go here
│   ├── posts/                   # Each .md file = one blog post
│   │   ├── 2026-06-01-ai-tools-2026.md
│   │   ├── 2026-06-05-women-leading-startups.md
│   │   ├── 2026-06-08-morning-habits.md
│   │   └── 2026-06-10-small-business-online.md
│   ├── index.njk                # Home page
│   ├── blog.njk                 # Blog listing page
│   ├── category.njk             # Category template (auto-generates 4 pages)
│   ├── about.md
│   ├── contact.njk
│   ├── forms.njk                # Netlify form-detection helper
│   └── 404.njk
```

---

## 🚀 Deployment Guide (Netlify) — Step by Step

### Step 1 — Push to GitHub
1. Create a new repository on GitHub (e.g. `shaheenblogs`).
2. Upload/push this entire project folder to that repo.

### Step 2 — Connect to Netlify
1. Go to [app.netlify.com](https://app.netlify.com) and log in (or sign up — free).
2. Click **"Add new site" → "Import an existing project"**.
3. Choose **GitHub** and select your `shaheenblogs` repo.
4. Netlify will auto-detect settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `_site`
5. Click **Deploy site**. Wait 1–2 minutes for the first build to finish.

### Step 3 — Enable Netlify Identity (for CMS login)
1. In your site dashboard, go to **Site configuration → Identity**.
2. Click **Enable Identity**.
3. Under **Registration**, set it to **Invite only** (recommended) so random people can't sign up.
4. Under **Services → Git Gateway**, click **Enable Git Gateway**.
   - This lets the CMS save changes directly to your GitHub repo on your behalf.

### Step 4 — Invite Yourself as Admin User
1. Still in **Identity**, go to the **Users** tab.
2. Click **Invite users**, enter your email address.
3. Check your email and click the invite link — it will prompt you to set a password.

### Step 5 — Log in to the CMS
1. Visit `https://YOUR-SITE-NAME.netlify.app/admin/`.
2. Log in with the email & password you just set.
3. You're in! You can now:
   - Click **New Blog Posts** to write a new article (Markdown editor, image upload, category dropdown)
   - Click any existing post to **edit or delete** it
   - Edit the **About Page** and **Site Settings** (title, description, categories)

Every time you publish/save in the CMS, it commits the change to your GitHub repo,
which automatically triggers a new Netlify build and republishes your site
(usually within 1–2 minutes).

### Step 6 — Custom Domain (optional)
1. Go to **Domain management** in Netlify and add your custom domain.
2. Update your domain's DNS records as instructed by Netlify.
3. Update `site_url` and `display_url` in `src/admin/config.yml` and `url` in
   `src/_data/site.json` to match your final domain, then redeploy.

---

## 🖥 Local Development (optional)

If you want to preview changes on your computer before pushing:

```bash
npm install
npm start
```

This runs Eleventy in dev/watch mode at `http://localhost:8080`.

> Note: The `/admin/` CMS panel only fully works once deployed on Netlify
> (it needs Netlify Identity + Git Gateway). Locally you'll see the editor UI
> but won't be able to log in/save.

---

## ✍️ How to Add a New Blog Post (via CMS — no coding needed)

1. Go to `/admin/`, log in.
2. Click **Blog Posts → New Blog Posts**.
3. Fill in:
   - **Title** — your post title
   - **Publish Date**
   - **Category** — choose Tech, Business, Lifestyle, or Women
   - **Author**
   - **Short Description** — used for SEO and the post preview text
   - **Cover Image** — upload an image (optional)
   - **Body** — write your content using the Markdown editor (headings, bold,
     lists, images, links all supported)
4. Click **Publish**. The post appears on the homepage, `/blog/`, and its
   category page automatically, with its own SEO-friendly URL like:
   `/posts/2026-07-01-my-new-post/`

---

## 🎨 Customization Tips

- **Site title/description/categories**: edit `src/_data/site.json` or via
  CMS → Site Settings.
- **Colors/fonts**: all design tokens are CSS variables at the top of
  `src/assets/css/style.css` (`:root` and `[data-theme="dark"]`).
- **Logo**: replace the 🦅 emoji in `header.njk` and `footer.njk` with an
  `<img>` tag pointing to your logo file in `src/assets/images/`.
- **Add a new category**: add it to `categories` in `src/_data/site.json`
  (or via CMS Site Settings) AND to the `options` list for the "Category"
  field in `src/admin/config.yml`. A new category page is generated automatically.

---

## 🧰 Tech Stack

- **[Eleventy (11ty)](https://www.11ty.dev/)** — static site generator (fast, simple, no framework lock-in)
- **[Decap CMS](https://decapcms.org/)** — Git-based, login-protected CMS (Netlify CMS successor)
- **Netlify Identity + Git Gateway** — authentication & content commits
- **Netlify Forms** — contact form handling, no backend required
- Plain HTML/CSS/JS + Nunjucks templates — no build complexity, beginner friendly
