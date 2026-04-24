from flask import Flask, render_template

app = Flask(__name__)

SERVICES = {
    "web-development": {
        "title": "Web Development",
        "icon": "🌐",
        "tagline": "Build. Launch. Dominate.",
        "hero_desc": "We craft high-performance, visually stunning websites that convert visitors into customers. From landing pages to full e-commerce ecosystems.",
        "thumbnail": "/static/images/services/web_development.jpg",
        "color": "#00a8ff",
        "features": [
            {"icon": "⚡", "title": "Lightning Fast", "desc": "Optimized for Core Web Vitals. Sub-2s load times guaranteed through modern build pipelines and CDN delivery."},
            {"icon": "📱", "title": "Mobile-First Design", "desc": "Every pixel perfected for mobile. Responsive layouts that look stunning on every screen size."},
            {"icon": "🛒", "title": "E-Commerce Ready", "desc": "Shopify, WooCommerce, custom solutions. Product pages, checkout flows, and payment integrations built to convert."},
            {"icon": "🔍", "title": "SEO Optimized", "desc": "On-page SEO baked in from day one. Schema markup, sitemap, meta optimization and structured data."},
            {"icon": "🎨", "title": "Custom UI/UX", "desc": "Bespoke design systems that reflect your brand identity. No templates — fully custom-built interfaces."},
            {"icon": "🔒", "title": "Secure & Scalable", "desc": "SSL, HTTPS, GDPR compliance and cloud-hosted infrastructure that grows with your business."},
        ],
        "process": [
            {"step": "01", "title": "Discovery", "desc": "Brand audit, competitor research, user persona mapping."},
            {"step": "02", "title": "Design", "desc": "Wireframes, mockups, interactive prototypes."},
            {"step": "03", "title": "Development", "desc": "Clean code, CMS integration, third-party APIs."},
            {"step": "04", "title": "Launch", "desc": "QA testing, deployment, post-launch support."},
        ],
        "tech_stack": ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Node.js", "Python", "Shopify", "WordPress"],
        "cta": "Start Your Website"
    },
    "app-development": {
        "title": "App Development",
        "icon": "📱",
        "tagline": "Native. Hybrid. Unstoppable.",
        "hero_desc": "From concept to App Store — we build mobile applications that users love. iOS, Android, and cross-platform solutions designed for real-world performance.",
        "thumbnail": "/static/images/services/app_development.jpg",
        "color": "#00ff88",
        "features": [
            {"icon": "🍎", "title": "iOS Development", "desc": "Swift-powered native iOS apps. Smooth animations, intuitive UI, App Store submission handled."},
            {"icon": "🤖", "title": "Android Development", "desc": "Kotlin-first Android apps built to Google's Material Design specs. Play Store ready."},
            {"icon": "⚛️", "title": "Cross-Platform", "desc": "React Native & Flutter. One codebase, two platforms — 60% faster delivery without compromising quality."},
            {"icon": "🔔", "title": "Push Notifications", "desc": "Firebase Cloud Messaging integration for targeted, personalized push notification campaigns."},
            {"icon": "💳", "title": "In-App Payments", "desc": "Razorpay, Stripe, UPI integrations. Secure payment flows with PCI-DSS compliance."},
            {"icon": "📊", "title": "Analytics Built-In", "desc": "Mixpanel, Firebase Analytics — track user journeys and optimise for retention from day one."},
        ],
        "process": [
            {"step": "01", "title": "Scoping", "desc": "Feature mapping, tech stack selection, timeline planning."},
            {"step": "02", "title": "Prototyping", "desc": "Interactive Figma prototypes, user flow validation."},
            {"step": "03", "title": "Build", "desc": "Agile sprints, weekly demos, continuous integration."},
            {"step": "04", "title": "Ship", "desc": "Store submission, crash monitoring, version updates."},
        ],
        "tech_stack": ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Node.js", "PostgreSQL", "AWS"],
        "cta": "Build Your App"
    },
    "influencer-marketing": {
        "title": "Influencer Marketing",
        "icon": "✨",
        "tagline": "Real Creators. Real Results.",
        "hero_desc": "We connect brands with 500+ verified beauty, fashion & lifestyle creators across India to deliver campaigns that drive awareness, trust, and sales.",
        "thumbnail": "/static/images/services/influencer_marketing.jpg",
        "color": "#9945ff",
        "features": [
            {"icon": "🎯", "title": "Precision Targeting", "desc": "AI-powered creator matching based on audience demographics, niche alignment, and engagement quality."},
            {"icon": "📸", "title": "Content Creation", "desc": "UGC videos, GRWM reels, haul videos, product reviews — platform-native content that performs."},
            {"icon": "📊", "title": "Campaign Analytics", "desc": "Real-time dashboards tracking reach, impressions, saves, shares, and conversion metrics."},
            {"icon": "🤝", "title": "End-to-End Management", "desc": "Brief creation, creator outreach, negotiation, content approval, and delivery — all handled for you."},
            {"icon": "🌟", "title": "Micro to Mega", "desc": "From nano influencers (5K followers) to celebrity collaborations — every budget, every scale."},
            {"icon": "🚀", "title": "Product Seeding", "desc": "Curated PR packages sent to creators for authentic unboxing and organic mentions."},
        ],
        "process": [
            {"step": "01", "title": "Strategy", "desc": "Campaign goals, target audience, platform selection."},
            {"step": "02", "title": "Matching", "desc": "Creator shortlisting, audience verification, brand fit scoring."},
            {"step": "03", "title": "Execution", "desc": "Brief delivery, content creation, approval workflow."},
            {"step": "04", "title": "Report", "desc": "Performance report with reach, engagement, ROI breakdown."},
        ],
        "tech_stack": ["Instagram", "YouTube", "Facebook", "Snapchat", "Pinterest", "LinkedIn", "Twitter/X"],
        "cta": "Launch a Campaign"
    },
    "youtube-instagram-management": {
        "title": "YouTube & Instagram Management",
        "icon": "📹",
        "tagline": "Grow. Engage. Convert.",
        "hero_desc": "Full-service social media management for Instagram and YouTube. We handle content strategy, production, posting, community management, and growth hacking.",
        "thumbnail": "/static/images/services/social_management.jpg",
        "color": "#ff3333",
        "features": [
            {"icon": "📅", "title": "Content Calendar", "desc": "Monthly content planning with themes, hooks, captions, and hashtag strategy mapped to platform algorithms."},
            {"icon": "🎬", "title": "Reel & Short Production", "desc": "Scripted, shot, and edited Reels and YouTube Shorts — thumb-stopping content engineered for virality."},
            {"icon": "💬", "title": "Community Management", "desc": "Daily comment responses, DM handling, and audience engagement to build a loyal community."},
            {"icon": "📈", "title": "Growth Strategy", "desc": "Hashtag research, collaboration outreach, algorithm optimization to accelerate organic follower growth."},
            {"icon": "🔗", "title": "Link-in-Bio Optimization", "desc": "Linktree/Beacons setup with UTM tracking to convert followers into website visitors and buyers."},
            {"icon": "📊", "title": "Monthly Reports", "desc": "Detailed analytics reports with follower growth, reach, impressions, engagement rate, and actionable insights."},
        ],
        "process": [
            {"step": "01", "title": "Audit", "desc": "Profile audit, competitor analysis, audience insights."},
            {"step": "02", "title": "Strategy", "desc": "Content pillars, brand voice, posting frequency."},
            {"step": "03", "title": "Create", "desc": "Content production, scheduling, hashtag optimization."},
            {"step": "04", "title": "Optimize", "desc": "A/B testing, trend hijacking, performance tuning."},
        ],
        "tech_stack": ["Instagram", "YouTube", "Meta Suite", "Later", "Canva Pro", "CapCut", "Adobe Premiere"],
        "cta": "Manage My Socials"
    },
    "brand-promotion": {
        "title": "Brand Promotion",
        "icon": "🏆",
        "tagline": "Be Seen. Be Remembered. Be Chosen.",
        "hero_desc": "360° brand promotion strategies that build awareness, recall, and desire. From launch campaigns to sustained visibility plays across digital and physical channels.",
        "thumbnail": "/static/images/services/brand_promotion.jpg",
        "color": "#ffaa00",
        "features": [
            {"icon": "🎯", "title": "Brand Identity", "desc": "Logo refinement, visual identity systems, brand guidelines — a consistent face across every touchpoint."},
            {"icon": "📣", "title": "Launch Campaigns", "desc": "New product or brand launches with multi-channel promotional blitzes across social, creator, and paid media."},
            {"icon": "🎪", "title": "Event & City Promotions", "desc": "On-ground activation, pop-up events, city-level creator campaigns that generate real-world buzz."},
            {"icon": "📰", "title": "PR & Media Coverage", "desc": "Press releases, media pitching, feature placements in lifestyle publications and digital outlets."},
            {"icon": "🎁", "title": "Gifting & Sampling", "desc": "Curated product gifting to creators, journalists, and tastemakers for organic brand seeding."},
            {"icon": "🔥", "title": "Viral Campaign Design", "desc": "Challenge campaigns, hashtag movements, and shareworthy moments engineered for organic amplification."},
        ],
        "process": [
            {"step": "01", "title": "Positioning", "desc": "Brand positioning, USP articulation, competitive mapping."},
            {"step": "02", "title": "Campaign Design", "desc": "Creative concept, messaging hierarchy, channel mix."},
            {"step": "03", "title": "Activation", "desc": "Multi-channel rollout, creator seeding, paid amplification."},
            {"step": "04", "title": "Amplify", "desc": "PR push, earned media, community building."},
        ],
        "tech_stack": ["Instagram", "YouTube", "Meta Ads", "Google Ads", "PR Newswire", "Canva", "Figma"],
        "cta": "Promote My Brand"
    },
    "sales": {
        "title": "Sales & Lead Generation",
        "icon": "💰",
        "tagline": "Leads In. Revenue Up.",
        "hero_desc": "Data-driven sales funnels, lead generation campaigns, and conversion optimization strategies that turn your digital presence into a predictable revenue machine.",
        "thumbnail": "/static/images/services/sales.jpg",
        "color": "#00ffff",
        "features": [
            {"icon": "🎣", "title": "Lead Generation", "desc": "Multi-channel lead capture: paid ads, organic content, influencer CTAs, and email opt-ins driving qualified leads."},
            {"icon": "🔄", "title": "Sales Funnel Design", "desc": "TOFU to BOFU funnel architecture — awareness, consideration, and conversion stages mapped and optimised."},
            {"icon": "📧", "title": "Email & WhatsApp Campaigns", "desc": "Automated drip sequences, WhatsApp broadcast campaigns, and retargeting flows for lead nurturing."},
            {"icon": "💡", "title": "Conversion Rate Optimization", "desc": "Landing page A/B testing, CTA optimization, form design — squeeze more conversions from existing traffic."},
            {"icon": "📊", "title": "Performance Marketing", "desc": "Meta Ads, Google Ads, influencer performance campaigns — every rupee tracked to ROAS."},
            {"icon": "🤖", "title": "CRM Integration", "desc": "HubSpot, Zoho, or custom CRM setup to track every lead from first touch to closed deal."},
        ],
        "process": [
            {"step": "01", "title": "Diagnose", "desc": "Current funnel audit, leakage points, ICP definition."},
            {"step": "02", "title": "Build", "desc": "Funnel architecture, landing pages, ad creatives."},
            {"step": "03", "title": "Launch", "desc": "Campaign go-live, lead tracking, CRM sync."},
            {"step": "04", "title": "Scale", "desc": "Winning ad scaling, funnel optimization, revenue reporting."},
        ],
        "tech_stack": ["Meta Ads", "Google Ads", "HubSpot", "Mailchimp", "WhatsApp Business", "Hotjar", "Zapier"],
        "cta": "Boost My Sales"
    },
}

@app.route("/")
def index():
    services_list = [
        {"slug": slug, "title": data["title"], "icon": data["icon"], "color": data["color"], "tagline": data["tagline"]}
        for slug, data in SERVICES.items()
    ]
    return render_template("index.html", services=services_list)

@app.route("/services/<slug>")
def service_detail(slug):
    service = SERVICES.get(slug)
    if not service:
        return "Service not found", 404
    return render_template("service_detail.html", service=service, slug=slug)

if __name__ == "__main__":
    app.run(debug=True)
