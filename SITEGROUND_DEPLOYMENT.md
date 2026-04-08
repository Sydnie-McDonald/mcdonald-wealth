# McDonald Wealth Management - SiteGround Deployment Guide

## Prerequisites
- SiteGround hosting account with sydniemcdonald.com domain
- SSH/SFTP access to your SiteGround account
- Node.js installed on SiteGround (check with your hosting provider)

## Step 1: Build the Project Locally

Before uploading to SiteGround, build the production files:

```bash
cd /path/to/mcdonald-wealth
pnpm install
pnpm build
```

This creates a `dist/` folder with all production files.

## Step 2: Upload to SiteGround

### Option A: Using File Manager (Easiest)
1. Log into your SiteGround cPanel
2. Go to **File Manager**
3. Navigate to `public_html/` folder
4. Upload the contents of the `dist/` folder here
5. Make sure `index.html` is in the root of `public_html/`

### Option B: Using SFTP (Recommended for larger projects)
1. Use an SFTP client (FileZilla, Cyberduck, etc.)
2. Connect using credentials from SiteGround cPanel
3. Navigate to `public_html/`
4. Upload the entire `dist/` folder contents

## Step 3: Configure SiteGround for React/Single Page App

Since this is a React single-page app, you need to configure routing:

1. In `public_html/`, create a `.htaccess` file with:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

This ensures all routes redirect to `index.html` for client-side routing to work.

## Step 4: Connect Your Domain

1. In SiteGround cPanel, go to **Domains**
2. Make sure `sydniemcdonald.com` is pointing to the `public_html/` folder
3. Wait for DNS propagation (usually 24-48 hours)

## Step 5: Set Up SSL Certificate

1. In SiteGround cPanel, go to **Security → SSL Manager**
2. Install a free Let's Encrypt SSL certificate for your domain
3. Force HTTPS in cPanel settings

## Step 6: Test Your Site

Visit `https://sydniemcdonald.com` and verify:
- ✅ All pages load correctly
- ✅ Navigation works (no 404 errors)
- ✅ Contact form appears
- ✅ Images load
- ✅ Buttons work

## Troubleshooting

### "Cannot GET /" error
- Make sure `.htaccess` file is in `public_html/`
- Check that `index.html` is in the root

### Images not loading
- Verify all image URLs in the code are absolute CDN URLs (starting with `https://`)
- Local image paths won't work on SiteGround

### Form not working
- The contact form currently displays a message but doesn't submit anywhere
- To connect to GoHighLevel, you'll need to upgrade to a backend setup
- Contact support for help with backend integration

## Next Steps: GoHighLevel Integration

To connect your contact form to GoHighLevel CRM:

1. You'll need a backend server (Node.js/Express)
2. Add an API endpoint that receives form data and sends it to GHL
3. This requires upgrading your Manus project or using a third-party service like Zapier

Contact Manus support if you'd like help setting up the backend integration.

## File Structure on SiteGround

```
public_html/
├── index.html
├── .htaccess
├── assets/
│   ├── index-*.js
│   └── index-*.css
└── ... (other static files)
```

## Support

If you encounter issues:
1. Check SiteGround's error logs (cPanel → Error Log)
2. Clear browser cache (Ctrl+Shift+Delete)
3. Contact SiteGround support for hosting-specific issues
