// ──────────────────────────────────────────────
// Conversion Tracking Utilities
// ──────────────────────────────────────────────

// Fire purchase conversion event (on order-confirmed page)
export function trackConversion(orderTotal, planName) {
    // Google Ads conversion
    // Andy: Replace YOUR_CONVERSION_LABEL with your conversion action label from Google Ads
    if (window.gtag) {
        gtag('event', 'conversion', {
            send_to: 'AW-17947994704/YOUR_CONVERSION_LABEL',
            value: orderTotal,
            currency: 'GBP',
        });

        // GA4 purchase event
        gtag('event', 'purchase', {
            currency: 'GBP',
            value: orderTotal,
            items: [{ item_name: planName, price: orderTotal }],
        });
    }

    // Facebook Pixel
    if (window.fbq) {
        fbq('track', 'Purchase', {
            value: orderTotal,
            currency: 'GBP',
        });
    }
}

// Fire micro-conversion events throughout the funnel
export function trackMicroConversion(eventName, data = {}) {
    if (window.gtag) {
        gtag('event', eventName, data);
    }

    // Facebook custom events
    if (window.fbq) {
        fbq('trackCustom', eventName, data);
    }
}

// Pre-defined micro-conversion helpers
export const trackPlanSelected = (planName, price) =>
    trackMicroConversion('plan_selected', { plan: planName, value: price, currency: 'GBP' });
