# IronWorks Pro - Shopify OS 2.0 Theme

A clean, performant Shopify theme optimized for blue-collar tools and small-business supplies.

## Features
- **Conversion Optimized**: Sticky Add to Cart, Inventory Status, Delivery ETA.
- **Mobile First**: Fast-loading, touch-friendly UI.
- **India-Ready**: COD badges, WhatsApp help link, UPI icons.
- **OS 2.0 Ready**: Sections on every page, app block support.

## Installation
1. Download the theme files.
2. Zip the contents of the root directory.
3. Go to Shopify Admin > Online Store > Themes.
4. Click "Add Theme" > "Upload zip file".

## Metafields Setup (Namespace: `product.custom`)
To enable advanced features, create the following metafields in Shopify Admin:
- `tech_specs` (Rich Text): Detailed specifications table.
- `safety_notes` (Multi-line Text): Safety warnings and warranty info.
- `warranty_pdf` (File): Link to technical PDF.
- `delivery_lead_time_days` (Integer): Days to deliver (used for ETA calculation).

## Customization
- **Colors**: Set your brand colors in Theme Settings > Colors.
- **Free Shipping**: Configure the threshold in Theme Settings > Cart.
- **WhatsApp**: Add your support number in Theme Settings > Cart.

## Performance Checklist
- [ ] Compress all images before upload.
- [ ] Use WebP format where possible.
- [ ] Keep the number of apps to a minimum.
- [ ] Test on mobile devices using Chrome DevTools.

## Troubleshooting
- **Cart Drawer not opening**: Ensure `theme.js` is loading correctly and there are no JS errors in the console.
- **ETA not showing**: Check if the `delivery_lead_time_days` metafield is populated for the product.
