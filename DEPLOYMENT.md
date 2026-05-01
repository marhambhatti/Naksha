# NakshaAI - Deployment & SEO Guide

## 🚀 Deployment Guide

### Step 1: Prepare for Deployment

1. **Update Environment Variables**
   - Replace placeholder URLs in `.env.local` with production URLs
   - Set up all required API keys:
     ```
     NEXTAUTH_SECRET=<generate-secure-key>
     NEXTAUTH_URL=https://yourdomain.com
     NEXT_PUBLIC_APP_URL=https://yourdomain.com
     ```

2. **Generate NextAuth Secret**

   ```bash
   openssl rand -base64 32
   ```

3. **Test Production Build Locally**
   ```bash
   npm run build
   npm run start
   ```

### Step 2: Deploy to Vercel (Recommended)

1. **Connect GitHub Repository**
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository

2. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add all variables from `.env.production`:
     ```
     NEXTAUTH_SECRET=<your-secret>
     NEXTAUTH_URL=https://yourdomain.com
     NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
     NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-key>
     SUPABASE_SERVICE_ROLE_KEY=<your-key>
     HUGGINGFACE_API_KEY=<your-key>
     ```

3. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your project
   - Your site will be live at `https://<project>.vercel.app`

### Step 3: Configure Custom Domain

1. **Add Domain**
   - Go to Project Settings → Domains
   - Click "Add Domain"
   - Enter your domain (e.g., nakshaai.com)

2. **Update DNS Records**
   - Go to your domain registrar
   - Add CNAME record pointing to Vercel
   - Follow Vercel's DNS configuration guide

### Step 4: Enable HTTPS & Security

1. **SSL Certificate**
   - Vercel automatically provides free SSL from Let's Encrypt
   - Certificate auto-renews

2. **Security Headers** (Already Configured)
   - `X-Frame-Options: DENY`
   - `X-Content-Type-Options: nosniff`
   - `X-XSS-Protection: 1; mode=block`
   - Referrer-Policy headers

---

## 🔍 SEO Optimization

### Already Implemented ✅

1. **On-Page SEO**
   - ✅ Optimized meta titles and descriptions
   - ✅ Open Graph tags for social sharing
   - ✅ Twitter Card support
   - ✅ Canonical URLs
   - ✅ Proper heading hierarchy

2. **Technical SEO**
   - ✅ XML Sitemap: `/sitemap.xml`
   - ✅ Robots.txt: `/robots.txt`
   - ✅ Structured Data (JSON-LD)
   - ✅ Mobile-responsive design
   - ✅ Fast Core Web Vitals (optimized in previous update)

3. **Performance SEO**
   - ✅ Image optimization (WebP, AVIF)
   - ✅ Code splitting & lazy loading
   - ✅ Gzip compression
   - ✅ Caching headers

### Next SEO Steps (TODO)

1. **Google Search Console**

   ```bash
   # After deploying:
   # 1. Go to https://search.google.com/search-console
   # 2. Add property with your domain
   # 3. Verify ownership via DNS record or HTML file
   # 4. Submit sitemap: https://yourdomain.com/sitemap.xml
   ```

2. **Bing Webmaster Tools**

   ```bash
   # 1. Go to https://www.bing.com/webmasters
   # 2. Add site
   # 3. Verify via meta tag (update in layout.tsx)
   ```

3. **Submit to Google Business Profile**
   - Go to https://www.google.com/business
   - Create/claim your business
   - Add service area, business hours, etc.

4. **Build Backlinks**
   - Tech blogs
   - Architecture/design communities
   - Pakistani/Indian design forums
   - Product Hunt launch

5. **Content Marketing**
   - Create blog posts for:
     - "How to Plan a South Asian Home"
     - "Floor Plan Design Tips"
     - "3D Rendering Benefits"
   - Optimize with target keywords

### SEO Keywords to Target

**Primary:**

- Floor plan generator
- 3D home render
- South Asian home design
- Pakistani house design
- Indian house design

**Long-tail:**

- AI floor plan generator
- Free floor plan software
- 3D house render online
- Pakistani home design ideas
- Traditional haveli design

---

## 📊 Post-Launch Checklist

- [ ] Deploy to Vercel
- [ ] Set up custom domain
- [ ] Verify SSL certificate working
- [ ] Submit to Google Search Console
- [ ] Submit to Bing Webmaster Tools
- [ ] Update `NEXTAUTH_SECRET` (change from dev value)
- [ ] Set up analytics tracking (Vercel Analytics)
- [ ] Test all API endpoints
- [ ] Verify email functionality
- [ ] Monitor error rates
- [ ] Set up uptime monitoring
- [ ] Create sitemap and robots.txt (✅ Done)

---

## 🔧 Environment Variables for Production

Create `.env.production` in your project root:

```env
# NextAuth
NEXTAUTH_SECRET=<generate-new-secure-key>
NEXTAUTH_URL=https://yourdomain.com

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>

# Image Generation
HUGGINGFACE_API_KEY=<your-api-key>

# App URL
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Optional: Google Analytics
NEXT_PUBLIC_GA_ID=<your-ga-id>
```

---

## 🚀 Quick Deploy Commands

```bash
# Local build test
npm run build
npm run start

# Deploy to Vercel (if using Vercel CLI)
vercel deploy --prod

# Check build size
npm run analyze
```

---

## 📈 Performance Metrics to Monitor

After deployment, check:

1. **Google PageSpeed Insights**
   - Target: 90+ score
   - Check at: https://pagespeed.web.dev

2. **Lighthouse Score**
   - Performance: 90+
   - Accessibility: 90+
   - Best Practices: 90+
   - SEO: 90+

3. **Core Web Vitals**
   - LCP (Largest Contentful Paint): < 2.5s
   - FID (First Input Delay): < 100ms
   - CLS (Cumulative Layout Shift): < 0.1

4. **Vercel Analytics**
   - Monitor in Vercel Dashboard
   - Track Real User Metrics (RUM)

---

## 🔐 Security Checklist

- [ ] HTTPS enabled (auto with Vercel)
- [ ] Security headers configured ✅
- [ ] Rate limiting enabled ✅
- [ ] Input validation on all forms ✅
- [ ] API authentication working
- [ ] Database backups configured
- [ ] Sensitive data not in git history
- [ ] Environment variables not exposed

---

## 📞 Support & Monitoring

- **Uptime Monitoring**: Use Uptime Robot or similar
- **Error Tracking**: Set up Sentry integration
- **Analytics**: Vercel Analytics + Google Analytics
- **Logs**: Check Vercel deployment logs
- **Support Email**: support@nakshaai.com

---

## 🎯 Success Metrics

After 1 month of launch:

- [ ] 1,000+ visits/month
- [ ] 50+ floor plans generated
- [ ] 85+ Lighthouse score
- [ ] <2s page load time
- [ ] 95%+ uptime

---

**Questions?** Check the troubleshooting section or deployment logs in Vercel dashboard.
