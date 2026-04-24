<<<<<<< HEAD
# Joyalora — Flask Website

## Setup

```bash
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000

## Project Structure

```
joyalora/
├── app.py                          # Flask routes & service data
├── requirements.txt
├── templates/
│   ├── base.html                   # Shared layout (header, footer)
│   ├── index.html                  # Homepage
│   └── service_detail.html        # Service pages (reusable)
└── static/
    ├── css/style.css               # All styles
    ├── js/main.js                  # Carousel, counters, nav
    └── images/
        ├── Ecowrap_logo.png        ← Add your existing images here
        ├── catalystprogrammers_logo.jpeg
        └── services/               ← Optional: add service thumbnails
            ├── web_development.jpg
            ├── app_development.jpg
            ├── influencer_marketing.jpg
            ├── social_management.jpg
            ├── brand_promotion.jpg
            └── sales.jpg
```

## Service Pages (Auto-generated)

| URL | Page |
|-----|------|
| /services/web-development | Web Development |
| /services/app-development | App Development |
| /services/influencer-marketing | Influencer Marketing |
| /services/youtube-instagram-management | YouTube & Instagram Management |
| /services/brand-promotion | Brand Promotion |
| /services/sales | Sales & Lead Generation |

## Adding Images

1. Copy your existing logo images to `static/images/`
2. Optionally add service thumbnail images to `static/images/services/`
   - If no thumbnail is added, a styled placeholder is shown automatically

## Customizing Services

Edit the `SERVICES` dictionary in `app.py` to update:
- Title, tagline, description
- Features list
- Process steps
- Tech stack / platforms used
- CTA button text
=======
# Joyalora
In this repository i will put my joylora api task
>>>>>>> 256cf87a8e871de8b25992aab2f2a3017d45144b
