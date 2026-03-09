# Deployment Guide - AI Wealth Coach

This guide will help you deploy the AI Wealth Coach application to production using Render (backend) and Vercel (frontend).

---

## Prerequisites

- GitHub repository with the wealth-coach code
- Render account (free tier available)
- Vercel account (free tier available)
- OpenAI API key or Google Gemini API key (optional - fallback responses work without)

---

## Step 1: Deploy Backend to Render

### 1.1 Create Render Web Service

1. Go to [dashboard.render.com](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure the service:

**Service Configuration:**
- **Name**: `wealth-coach-api`
- **Root Directory**: `backend`
- **Runtime**: `Python 3`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `gunicorn app:app`

### 1.2 Environment Variables

Add these environment variables in Render:

```bash
# AI API Key (choose one)
OPENAI_API_KEY=sk-proj-your-openai-key
# OR
GOOGLE_API_KEY=AIzaSy-your-gemini-key

# Production Configuration
FLASK_ENV=production
FLASK_DEBUG=0
PORT=5000

# CORS (add your Vercel URL once deployed)
CORS_ORIGINS=https://your-app-name.vercel.app
```

### 1.3 Deploy

Click **"Create Web Service"**. Render will build and deploy your backend.

**Your backend URL will be**: `https://wealth-coach-api.onrender.com`

---

## Step 2: Deploy Frontend to Vercel

### 2.1 Create Vercel Project

1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Import your GitHub repository
4. Configure the project:

**Project Configuration:**
- **Framework Preset**: `Vite`
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### 2.2 Environment Variables

Add this environment variable in Vercel:

```bash
# Replace with your Render backend URL
VITE_API_URL=https://wealth-coach-api.onrender.com/api
```

### 2.3 Deploy

Click **"Deploy"**. Vercel will build and deploy your frontend.

**Your frontend URL will be**: `https://your-app-name.vercel.app`

---

## Step 3: Update CORS Configuration

Once you have your Vercel URL, go back to Render and update the `CORS_ORIGINS` environment variable:

```bash
CORS_ORIGINS=https://your-app-name.vercel.app
```

Then trigger a new deployment on Render.

---

## Step 4: Test the Deployed Application

1. Visit your Vercel frontend URL
2. Test the onboarding flow
3. Test the chat mentor functionality
4. Test the investment calculator

---

## Troubleshooting

### Common Issues

**1. CORS Errors**
- Ensure `CORS_ORIGINS` in Render includes your Vercel URL
- Wait for Render to restart after environment variable changes

**2. API Connection Issues**
- Verify `VITE_API_URL` in Vercel points to your Render backend
- Check that the Render backend is running (visit `/api/health`)

**3. Build Failures**
- Ensure all dependencies are in `requirements.txt`
- Check that the build and start commands are correct

### Useful URLs

- **Backend Health Check**: `https://your-backend.onrender.com/api/health`
- **Frontend**: `https://your-app.vercel.app`
- **Render Dashboard**: `https://dashboard.render.com`
- **Vercel Dashboard**: `https://vercel.com/dashboard`

---

## Production Considerations

### Security
- Never commit API keys to Git
- Use environment variables for all sensitive data
- The app includes financial disclaimers as required

### Performance
- Render free tier has cold starts (30-60 seconds)
- Vercel has excellent global CDN performance
- Consider upgrading to paid tiers for production use

### Monitoring
- Render provides basic monitoring
- Vercel provides analytics and performance metrics
- Consider adding logging for production debugging

---

## Alternative Deployment Options

### Backend Alternatives
- **Heroku**: Similar to Render
- **Railway**: Modern Python hosting
- **AWS Elastic Beanstalk**: Enterprise option

### Frontend Alternatives
- **Netlify**: Similar to Vercel
- **GitHub Pages**: Static hosting (requires API proxy)
- **AWS S3 + CloudFront**: Enterprise option

---

## Support

If you encounter issues:

1. Check the logs in Render and Vercel dashboards
2. Verify environment variables are set correctly
3. Ensure CORS is configured properly
4. Test API endpoints directly before testing the frontend

The application includes fallback responses, so it will work even without AI API keys configured.
