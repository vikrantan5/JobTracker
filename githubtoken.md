# GitHub Personal Access Token Setup Guide

To enable GitHub profile analysis, you'll need to create a GitHub Personal Access Token. Follow these steps:

## Steps to Create GitHub Token:

1. **Go to GitHub Settings**
   - Visit: https://github.com/settings/tokens
   - Or navigate: GitHub Profile → Settings → Developer settings → Personal access tokens → Tokens (classic)

2. **Generate New Token**
   - Click "Generate new token" → "Generate new token (classic)"

3. **Configure Token**
   - **Note**: Enter a description like " "
   - **Expiration**: Choose your preferred expiration (30 days, 60 days, or No expiration)
   - **Select scopes**: 
     - ✅ `public_repo` (to read public repositories)
     - ✅ `read:user` (to read user profile information)
   
   Note: You only need read-only access, no write permissions required.

4. **Generate and Copy Token**
   - Click "Generate token" at the bottom
   - **IMPORTANT**: Copy the token immediately - you won't be able to see it again!
   - The token will look like: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

5. **Add Token to Backend**
   - Open your backend `.env` file: `/app/backend/.env`
   - Add this line: `GITHUB_TOKEN=your_token_here`
   - Replace `your_token_here` with the actual token you copied
   - Restart the backend: `sudo supervisorctl restart backend`

## Why Do I Need This?

GitHub's public API has rate limits:
- **Without token**: 60 requests per hour
- **With token**: 5,000 requests per hour

For best results and to avoid rate limiting, we recommend adding a token. However, the app will work without it for basic testing.

## Security Note

- Never share your token publicly
- Never commit tokens to version control
- The token only grants read access to public repositories
- You can revoke the token anytime from GitHub settings
