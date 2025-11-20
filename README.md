
CMF Exclusive - Ready for Vercel (Square full integration)

What to do:
1) Replace /public/logo.png if you want a different logo. Current uploaded logo used from your upload.
2) Zip and upload to Vercel (New Project -> Import -> Upload). Build command: `npm run build`
3) IMPORTANT: Add these Environment Variables in Vercel (Production):
   - NEXT_PUBLIC_SQUARE_APP_ID
   - NEXT_PUBLIC_SQUARE_LOCATION_ID
   - NEXT_SQUARE_ACCESS_TOKEN
   - NEXT_PUBLIC_INSTAGRAM_ACCESS_TOKEN (optional - for live IG feed)
4) After adding vars, redeploy. Use /api/square-test to verify.

Notes:
- Product images and data are fetched from Square Catalog API automatically.
- Reviews are read from Square Customers' `note` field. When a customer leaves a note in Square, it appears as a review on the site.
- If no NEXT_SQUARE_ACCESS_TOKEN is set the app returns demo products.

