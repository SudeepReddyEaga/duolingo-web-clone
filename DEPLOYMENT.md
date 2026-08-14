# 🚀 Complete Deployment Guide: GitHub & Netlify

Follow these step-by-step instructions to push your repository to GitHub and deploy the application to Netlify and Render.

---

## 🛠️ Step 1: Push Your Repository to GitHub

Run the following commands in your PowerShell / Terminal inside the project root directory (`d:\Downloads\scalerass`):

```powershell
# 1. Initialize git (if not already initialized)
git init

# 2. Add all files (respecting .gitignore)
git add .

# 3. Commit the code
git commit -m "Complete Duolingo Clone SDE Fullstack Implementation"

# 4. Rename main branch
git branch -M main

# 5. Link your GitHub repository (replace with your actual GitHub repository URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 6. Push code to GitHub
git push -u origin main
```

---

## 🌐 Step 2: Deploy Backend to Render.com (Free)

Since FastAPI & SQLite require a Python server runtime:

1. Go to [Render.com](https://render.com) and log in with your GitHub account.
2. Click **New +** -> **Web Service**.
3. Select your newly pushed GitHub repository.
4. Fill in the following settings:
   - **Name**: `duolingo-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt && python seed.py`
   - **Start Command**: `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Click **Create Web Service**. Render will deploy your backend in ~2 minutes and give you a live API URL:
   `https://duolingo-backend.onrender.com`

---

## ⚡ Step 3: Deploy Frontend to Netlify

Netlify is pre-configured via the included `netlify.toml` file!

1. Go to [Netlify.com](https://netlify.com) and log in with your GitHub account.
2. Click **Add new site** -> **Import an existing project**.
3. Select **GitHub** and pick your repository.
4. Netlify will automatically detect settings from `netlify.toml`:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
5. Scroll down to **Environment variables** -> **Add a variable**:
   - **Key**: `NEXT_PUBLIC_API_URL`
   - **Value**: `https://duolingo-backend.onrender.com` *(your Render backend URL from Step 2)*
6. Click **Deploy Site**!

Netlify will build your site and publish your live app URL (e.g. `https://duolingo-clone.netlify.app`).

---

## ✅ Changes Applied to Codebase

1. **`frontend/lib/api.ts`**: Configured `NEXT_PUBLIC_API_URL` fallback for seamless backend connection.
2. **`netlify.toml`**: Added pre-configured Netlify build rules and Next.js plugin integration.
3. **`backend/app/main.py`**: Added dynamic CORS regex support for `https://*.netlify.app`.
4. **`.gitignore`**: Excluded `.venv`, `node_modules`, `.next`, cache, and binary files.
