# 🔒 Security Guide - MyMentor

## ⚠️ CRITICAL: Environment Variables

**NEVER commit `.env` files to version control!**

### What Happened

If you've already committed `.env` files to GitHub, they may contain sensitive information like:
- Supabase API keys
- n8n webhook URLs
- JWT secrets
- Database credentials

### Immediate Actions Required

#### 1. Remove .env from Git History

The `.env` file has been removed from tracking with:
```bash
git rm --cached .env
```

However, it still exists in your Git history. To completely remove it:

```bash
# Option 1: Using git filter-repo (recommended)
git filter-repo --path .env --invert-paths

# Option 2: Using BFG Repo-Cleaner
# Download from: https://rtyley.github.io/bfg-repo-cleaner/
java -jar bfg.jar --delete-files .env
git reflog expire --expire=now --all
git gc --prune=now --aggressive

# Force push to remote (WARNING: This rewrites history)
git push origin --force --all
```

#### 2. Rotate All Secrets

**You MUST rotate all secrets that were exposed:**

**Supabase:**
1. Go to Supabase Dashboard → Settings → API
2. Generate new anon key
3. Generate new service role key
4. Update your `.env` file with new keys

**n8n Webhooks:**
1. Regenerate all webhook URLs in n8n
2. Update `.env` with new webhook URLs

**JWT Secret:**
1. Generate a new random secret:
   ```bash
   openssl rand -base64 32
   ```
2. Update `JWT_SECRET` in `.env`

**Database:**
1. If database password was exposed, reset it in Supabase
2. Update `SUPABASE_DB_URL` in `.env`

#### 3. Enable GitHub Secret Scanning

1. Go to your GitHub repository
2. Settings → Security → Code security and analysis
3. Enable "Secret scanning"
4. Enable "Push protection"

### Proper Setup

#### 1. Copy the Example File

```bash
cp .env.example .env
```

#### 2. Fill in Your Credentials

Edit `.env` with your actual values:

```env
# Supabase
VITE_SUPABASE_URL=https://yourproject.supabase.co
VITE_SUPABASE_ANON_KEY=your-actual-anon-key

# n8n Webhooks
VITE_WEBHOOK_AI_MINDSET_URL=https://your-n8n.com/webhook/xxxxx

# Secrets
JWT_SECRET=your-generated-secret
```

#### 3. Verify .gitignore

Ensure `.env` is in `.gitignore`:

```bash
grep "^\.env$" .gitignore
```

#### 4. Check Git Status

Before committing, always verify:

```bash
git status
```

**NEVER see `.env` in the output!**

### Best Practices

#### ✅ DO:
- Use `.env.example` as a template
- Keep `.env` in `.gitignore`
- Use different secrets for dev/staging/production
- Rotate secrets regularly
- Use environment-specific files (`.env.development`, `.env.production`)
- Store production secrets in secure vaults (Vercel, AWS Secrets Manager, etc.)

#### ❌ DON'T:
- Commit `.env` files
- Share secrets via email/Slack
- Use the same secrets across environments
- Hardcode secrets in source code
- Store secrets in comments or documentation

### Environment Variables Checklist

- [ ] `.env` is in `.gitignore`
- [ ] `.env` is not tracked by git (`git ls-files | grep .env` returns nothing)
- [ ] `.env.example` exists with placeholder values
- [ ] All team members have their own `.env` files
- [ ] Production secrets are stored in deployment platform (Vercel/Netlify)
- [ ] Secrets are rotated if ever exposed

### Deployment

#### Vercel
```bash
# Set environment variables in Vercel dashboard
# Or use Vercel CLI:
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
```

#### Netlify
```bash
# Set in Netlify dashboard: Site settings → Environment variables
# Or use Netlify CLI:
netlify env:set VITE_SUPABASE_URL "your-value"
```

### Emergency Response

If secrets are exposed:

1. **Immediately rotate all affected secrets**
2. **Remove from git history** (see above)
3. **Force push to remote**
4. **Notify your team**
5. **Monitor for unauthorized access**
6. **Review access logs** in Supabase/n8n
7. **Consider enabling 2FA** on all services

### Monitoring

Set up alerts for:
- Unusual API usage patterns
- Failed authentication attempts
- Database access from unknown IPs
- Webhook calls from unexpected sources

### Additional Resources

- [GitHub Secret Scanning](https://docs.github.com/en/code-security/secret-scanning/about-secret-scanning)
- [OWASP Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
- [Supabase Security Best Practices](https://supabase.com/docs/guides/platform/going-into-prod)

---

**Remember: Security is not optional. Treat all credentials as if they were your bank account password.**
