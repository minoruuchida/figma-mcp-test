# 🚀 GitHub Pages Deployment Guide

Your Placeholder Text Generator is ready for GitHub Pages deployment!

## Step 1: Create GitHub Repository

1. **Go to GitHub.com** and sign in
2. **Click the "+" icon** → "New repository"
3. **Repository name**: `figma-mcp-test`
4. **Make it Public** (required for free GitHub Pages)
5. **Don't initialize** with README, .gitignore, or license
6. **Click "Create repository"**

## Step 2: Push to GitHub

Copy the commands from your new GitHub repository page, or run:

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/minoruuchida/figma-mcp-test.git

# Push your code to GitHub
git push -u origin main
```

## Step 3: Deploy to GitHub Pages

```bash
# Deploy your app to GitHub Pages
npm run deploy
```

This will:
- ✅ Build your React app for production
- ✅ Create a `gh-pages` branch 
- ✅ Deploy your built app to GitHub Pages
- ✅ Make it live at: **https://minoruuchida.github.io/figma-mcp-test**

## Step 4: Enable GitHub Pages (if needed)

If the deploy doesn't automatically enable Pages:

1. Go to your repository on GitHub
2. **Settings** → **Pages**
3. **Source**: Deploy from a branch
4. **Branch**: `gh-pages` → `/ (root)`
5. **Save**

## Step 5: Test Your Live App

Your app will be available at:
**https://minoruuchida.github.io/figma-mcp-test**

## Future Updates

Every time you make changes:

```bash
# Make your changes, then:
git add .
git commit -m "Description of your changes"
git push origin main

# Deploy updates
npm run deploy
```

## ✅ What's Already Configured

- ✅ **package.json** - Homepage URL and deploy scripts added
- ✅ **gh-pages package** - Installed for easy deployment
- ✅ **Git repository** - Initialized and committed
- ✅ **README.md** - Professional documentation
- ✅ **Build optimization** - React app optimized for production

## 🎯 Next Steps for Teams Integration

Once deployed, you can:
1. **Use the GitHub Pages URL** in Microsoft Teams
2. **Create a Teams app manifest** with your live URL
3. **Package and upload** to Teams Admin Center

Your app will have:
- ✅ **HTTPS by default** (required for Teams)
- ✅ **Professional Fluent UI design**
- ✅ **Fast, reliable hosting**
- ✅ **Easy updates** via git deployment

Ready to go live! 🚀
