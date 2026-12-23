// ──────────────────────────────────────────────
// Pricing data. Mirrors antekautomation.com/pricing: change that page and this file together.
// The free setup offer for a 12-month commitment covers the Starter and Standard plans.
// ──────────────────────────────────────────────

export const plans = [
    {
        id: 'starter',
        name: 'Starter',
        price: 97,
        setup: 'from £497',
        description: '120 minutes a month, then 18p a minute',
        badge: null,
        highlighted: false,
        features: [
            '120 call minutes a month',
            'Calls answered 24/7, including weekends and bank holidays',
            'Callers screened and details captured',
            'A summary of every call by text or email',
            'Missed call text back',
        ],
    },
    {
        id: 'standard',
        name: 'Standard',
        price: 198,
        setup: 'from £497',
        description: '240 minutes a month, then 18p a minute',
        badge: 'Popular',
        highlighted: true,
        features: [
            '240 call minutes a month',
            'Everything in Starter',
            'CRM and API integrations',
        ],
    },
    {
        id: 'pro',
        name: 'Pro',
        price: null,
        setup: null,
        description: 'For complex voice agent workflows',
        badge: null,
        highlighted: false,
        features: [
            'Custom minutes',
            'Everything in Standard',
            'Workflow automations',
        ],
    },
];

export const chatbot = {
    name: 'AI Chatbot',
    price: 57,
    setup: 'from £297',
    description: 'A chatbot trained on your business that lives on your website, answers questions and captures leads around the clock.',
    features: [
        '500 conversations a month included',
        'Trained on your services, pricing, availability and tone',
        'Captures lead details in conversation',
        'Books appointments into your calendar',
        'Hands over to you during office hours if needed',
        'On your website within 24 to 48 hours',
    ],
};

export const featureComparison = [
    { feature: 'Minutes included each month', starter: '120', standard: '240', pro: 'Custom' },
    { feature: 'Extra minutes', starter: '18p', standard: '18p', pro: 'Quoted' },
    { feature: '24/7 call answering', starter: true, standard: true, pro: true },
    { feature: 'Call screening', starter: true, standard: true, pro: true },
    { feature: 'Call summaries', starter: true, standard: true, pro: true },
    { feature: 'Missed call text back', starter: true, standard: true, pro: true },
    { feature: 'CRM and API integrations', starter: false, standard: true, pro: true },
    { feature: 'Workflow automations', starter: false, standard: false, pro: true },
    { feature: 'One-off setup, paid monthly', starter: 'From £497', standard: 'From £497', pro: 'Quoted' },
    { feature: 'One-off setup, 12-month commitment', starter: 'Free', standard: 'Free', pro: 'Quoted' },
];

// Opens the Cal.com booking page with the chosen package already in the notes field.
export function bookingUrl({ name, price }) {
    const notes = `Interested in: ${name}${price ? `, £${price}/month` : ''}`;
    return `https://cal.com/antek-automation/30min?notes=${encodeURIComponent(notes)}`;
}
