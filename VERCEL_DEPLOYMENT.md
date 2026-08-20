# Vercel Deployment Guide for XYZ AI School Assistant

This full-stack application is pre-configured and 100% ready to deploy to **Vercel** with both frontend React 19 (Vite) and backend Serverless Express API functions.

---

## 🚀 Option 1: 1-Click Deploy via Vercel Dashboard (Recommended)

1. **Push or Export Code to GitHub**:
   - Push this codebase to your GitHub repository (e.g. `github.com/your-username/xyz-ai-school-erp`).

2. **Import to Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new).
   - Select your GitHub repository and click **Import**.

3. **Configure Project Settings**:
   - **Framework Preset**: `Vite` (Vercel will detect `vite.config.ts` and `vercel.json` automatically).
   - **Root Directory**: `./` (Default).
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. **Add Environment Variables**:
   Under **Environment Variables**, add:
   | Key | Value / Description |
   |---|---|
   | `GEMINI_API_KEY` | *(Optional / Recommended)* Your Google Gemini API Key for AI School Assistant |
   | `JWT_SECRET` | Any secure 32+ character string (e.g. `xyz-ai-competition-super-secret-key-2026`) |
   | `NODE_ENV` | `production` |

5. **Click Deploy**:
   - Vercel will build your React application and provision the `/api/*` serverless backend endpoints.
   - Your live site will be ready at `https://your-project.vercel.app`.

---

## ⚡ Option 2: Deploy Using Vercel CLI

If you have the Vercel CLI installed on your machine:

```bash
# 1. Install Vercel CLI globally (if not already installed)
npm install -g vercel

# 2. Login to your Vercel account
vercel login

# 3. Link and Deploy
vercel

# 4. Deploy to Production
vercel --prod
```

When prompted during CLI deployment:
- **Set up and deploy?**: `y`
- **Which scope?**: Choose your personal/team account
- **Link to existing project?**: `N`
- **What's your project's name?**: `xyz-ai-school-assistant`
- **In which directory is your code located?**: `./`

---

## 🛠️ Included Vercel Configuration Files

- `vercel.json`: Handles routing rewrites for both `/api/(.*)` serverless functions and React SPA HTML5 history routing `/(.*)`.
- `api/index.ts`: Standard Vercel Serverless Function entrypoint exporting the configured Express application.
- `data/school_erp.json`: Initial state with 0 registered emails/accounts, allowing full registration of new schools from scratch.

---

## 👥 Clean State & User Registration
- The database is pre-cleared with **0 registered emails**.
- Simply visit `/register` on your deployed Vercel domain to create your first School & Principal account!
- You can also click **Seed Sample Accounts** on the login page anytime if you wish to run a quick test.
