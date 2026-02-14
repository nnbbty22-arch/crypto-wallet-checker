# Deployment Guide for Vercel

This guide will help you deploy the Crypto Wallet Checker to Vercel.

## Prerequisites

- A [Vercel account](https://vercel.com/signup)
- An [Etherscan API key](https://etherscan.io/apis) (free)
- Git repository connected to Vercel

## Step 1: Push Your Code to Git

Make sure your code is pushed to a Git repository (GitHub, GitLab, or Bitbucket).

```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

## Step 2: Import Project to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import your Git repository
4. Vercel will auto-detect Next.js settings

## Step 3: Configure Environment Variables

Before deploying, you MUST add the required environment variable:

1. In the Vercel project settings, go to "Environment Variables"
2. Add the following variable:
   - **Key**: `ETHERSCAN_API_KEY`
   - **Value**: Your Etherscan API key
   - **Environment**: Select all (Production, Preview, Development)

### How to Get Etherscan API Key

1. Go to [https://etherscan.io/apis](https://etherscan.io/apis)
2. Sign up for a free account
3. Create a new API key
4. Copy the key and paste it in Vercel

## Step 4: Deploy

1. Click "Deploy" button in Vercel
2. Wait for the build to complete
3. Your app will be live at `https://your-project.vercel.app`

## Step 5: Verify Deployment

Test your deployment with example addresses:

**Bitcoin:**
```
1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa
```

**Ethereum:**
```
0xde0b295669a9fd93d5f28d9ec85e40f4cb697bae
```

## Troubleshooting

### Build Fails

- Make sure all dependencies are in `package.json`
- Check build logs in Vercel dashboard
- Verify Node.js version compatibility (20.x recommended)

### Ethereum API Not Working

- Verify `ETHERSCAN_API_KEY` is set correctly
- Make sure the environment variable is available in all environments
- Check Etherscan API rate limits

### Bitcoin API Not Working

- Bitcoin uses blockchain.info which doesn't require an API key
- Check if blockchain.info is accessible from Vercel's infrastructure
- Review rate limiting policies

## Custom Domain

To add a custom domain:

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Automatic Deployments

Vercel automatically deploys:
- **Production**: When you push to `main` branch
- **Preview**: When you create a pull request

## Environment Variables Update

To update environment variables after deployment:

1. Go to Project Settings → Environment Variables
2. Edit or add new variables
3. Redeploy the project for changes to take effect

## Support

If you encounter issues:
- Check [Vercel Documentation](https://vercel.com/docs)
- Review [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- Contact support through Vercel dashboard
