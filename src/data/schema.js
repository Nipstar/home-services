// Shared schema.org building blocks, so every page describes the same business the same way.
import { plans } from './pricing';

export const SITE_URL = 'https://www.aivoiceagentsforhomeservices.co.uk';

const ORG_ID = `${SITE_URL}/#organization`;
const UK = { "@type": "Country", "name": "United Kingdom" };
const LOGO = { "@type": "ImageObject", "url": `${SITE_URL}/favicon.svg` };

// Short form for author, publisher and provider. The full entry is on the homepage.
export const orgRef = {
    "@type": "Organization",
    "@id": ORG_ID,
    "name": "AI Voice Agents for Home Services",
    "url": `${SITE_URL}/`,
    "logo": LOGO
};

export const organization = {
    ...orgRef,
    "description": "AI phone answering for UK tradespeople. Answers calls 24/7, books jobs, captures leads while you're on the tools.",
    "image": `${SITE_URL}/og-image.png`,
    "telephone": "+443330389960",
    "email": "info@antekautomation.com",
    "address": { "@type": "PostalAddress", "addressRegion": "Hampshire", "addressCountry": "GB" },
    "areaServed": UK,
    "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "telephone": "+443330389960",
        "areaServed": "GB",
        "availableLanguage": "en-GB"
    },
    // Same @id and profiles as antekautomation.com uses for itself.
    "parentOrganization": {
        "@type": "Organization",
        "@id": "https://www.antekautomation.com/#organization",
        "name": "Antek Automation",
        "url": "https://www.antekautomation.com/",
        "sameAs": [
            "https://www.linkedin.com/company/antek-automation",
            "https://www.youtube.com/@AntekAutomation",
            "https://x.com/AntekAutomation",
            "https://www.retellai.com/partner/antek-automation",
            "https://clutch.co/profile/antek-automation"
        ],
        "founder": { "@type": "Person", "@id": "https://www.antekautomation.com/#founder", "name": "Andy Norman" }
    }
};

// Same @id as Andy's entry on antekautomation.com/about.
export const founderRef = {
    "@type": "Person",
    "@id": "https://www.antekautomation.com/#founder",
    "name": "Andy Norman",
    "jobTitle": "Founder",
    "url": `${SITE_URL}/about`,
    "sameAs": ["https://www.linkedin.com/in/andy-norman-ab78443a1"]
};

export const founder = {
    ...founderRef,
    "image": `${SITE_URL}/andy-norman.webp`,
    "description": "Founder of Antek Automation, with 30+ years in technology. Former managed print technician, service manager and solutions specialist, now building AI voice agents for UK trades.",
    "worksFor": { "@id": "https://www.antekautomation.com/#organization" },
    "knowsAbout": ["AI voice agents", "AI phone answering", "Conversational AI", "Workflow automation", "Service management"],
    "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "certification",
        "name": "Certified Retell Gold Partner",
        "recognizedBy": { "@type": "Organization", "name": "Retell AI", "url": "https://www.retellai.com" }
    }
};

export const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    "url": `${SITE_URL}/`,
    "name": "AI Voice Agents for Home Services",
    "inLanguage": "en-GB",
    "publisher": { "@id": ORG_ID }
};

// breadcrumbs(['Pricing', '/pricing']) gives Home > Pricing.
export const breadcrumbs = (...trail) => ({
    "@type": "BreadcrumbList",
    "itemListElement": [['Home', '/'], ...trail].map(([name, path], i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": name,
        "item": `${SITE_URL}${path}`
    }))
});

// Every guide and comparison page first went live on 21 February 2026.
// Change `modified` when a page's content changes, along with its lastmod in public/sitemap.xml.
export const article = ({ type = 'Article', headline, description, path, published = '2026-02-21', modified = '2026-12-23', author = orgRef }) => ({
    "@type": type,
    "headline": headline,
    "description": description,
    "image": `${SITE_URL}/og-image.png`,
    "datePublished": published,
    "dateModified": modified,
    "inLanguage": "en-GB",
    "mainEntityOfPage": `${SITE_URL}${path}`,
    "author": author,
    "publisher": orgRef
});

export const monthlyOffer = (plan) => ({
    "@type": "Offer",
    "name": plan.name,
    "price": String(plan.price),
    "priceCurrency": "GBP",
    "availability": "https://schema.org/InStock",
    "url": `${SITE_URL}/pricing`,
    "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": String(plan.price),
        "priceCurrency": "GBP",
        "unitCode": "MON",
        "unitText": "month"
    }
});

export const service = ({ name, description, path }) => ({
    "@type": "Service",
    "name": name,
    "description": description,
    "serviceType": "AI phone answering",
    "url": `${SITE_URL}${path}`,
    "areaServed": UK,
    "provider": orgRef,
    "offers": monthlyOffer(plans[0])
});

export const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });
