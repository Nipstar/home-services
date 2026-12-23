import { useEffect, useRef, useState } from 'react';
import SEOHead from '../components/layout/SEOHead';
import SectionWrapper from '../components/ui/SectionWrapper';
import OverlineTag from '../components/ui/OverlineTag';
import Button from '../components/ui/Button';
import TrustBar from '../components/ui/TrustBar';
import { SITE_URL, breadcrumbs, graph, organization } from '../data/schema';

const WEBHOOK = 'https://auto.juxtarank.com/webhook/antek-network-lead';
const DOMAIN = 'aivoiceagentsforhomeservices.co.uk';
// Public site key for the live domain; Cloudflare's always-pass test key everywhere else (previews, localhost).
const SITE_KEY = '0x4AAAAAAF6ZtK4LBRTVuwVN';
const TEST_KEY = '1x00000000000000000000AA';

const schema = graph(
    breadcrumbs(['Contact', '/contact']),
    { "@type": "ContactPage", "name": "Contact AI Voice Agents for Home Services", "url": `${SITE_URL}/contact`, "mainEntity": organization }
);

export default function Contact() {
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error
    const [token, setToken] = useState('');
    const tsRef = useRef(null);
    const widgetId = useRef(null);

    useEffect(() => {
        if (status === 'success') return undefined;
        const live = window.location.hostname === DOMAIN || window.location.hostname === `www.${DOMAIN}`;
        const render = () => {
            if (!tsRef.current || widgetId.current !== null || !window.turnstile) return;
            widgetId.current = window.turnstile.render(tsRef.current, {
                sitekey: live ? SITE_KEY : TEST_KEY,
                callback: setToken,
                'expired-callback': () => setToken(''),
            });
        };
        if (window.turnstile) {
            render();
        } else {
            window.__tsReady = render;
            if (!document.getElementById('cf-turnstile-api')) {
                const el = document.createElement('script');
                el.id = 'cf-turnstile-api';
                el.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__tsReady';
                el.async = true;
                document.head.appendChild(el);
            }
        }
        return () => {
            if (widgetId.current !== null && window.turnstile) window.turnstile.remove(widgetId.current);
            widgetId.current = null;
            setToken('');
        };
    }, [status]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!token) {
            setStatus('error');
            return;
        }
        setStatus('submitting');

        const form = e.target;
        const params = new URLSearchParams(window.location.search);
        const data = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            phone: form.phone.value.trim(),
            need: form.trade.value,
            message: form.message.value.trim(),
            website: form.website.value, // honeypot
            consent: form.consent.checked ? 'yes' : '',
            site: DOMAIN,
            source: 'aivoiceagentsforhomeservices',
            site_type: 'ai',
            package: 'none',
            page_url: window.location.href,
            utm_source: params.get('utm_source') || '',
            utm_medium: params.get('utm_medium') || '',
            utm_campaign: params.get('utm_campaign') || '',
            cf_turnstile_response: token,
        };

        try {
            const res = await fetch(WEBHOOK, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const json = await res.json();
            if (res.status !== 200 || json.ok !== true) throw new Error('refused');
            if (typeof window.gtag === 'function') window.gtag('event', 'form_submit', { form_source: 'contact_form' });
            setStatus('success');
            form.reset();
        } catch (error) {
            setStatus('error');
            if (window.turnstile && widgetId.current !== null) window.turnstile.reset(widgetId.current);
            setToken('');
        }
    };

    return (
        <>
            <SEOHead
                title="Contact Us | AI Voice Agents for UK Trades"
                description="Get in touch to arrange a custom AI voice agent build for your UK trade business. Start catching every missed call today."
                path="/contact"
                schema={schema}
            />

            {/* Hero */}
            <SectionWrapper bg="soft" className="pt-10 md:pt-16 pb-12 md:pb-24 border-b border-border">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">

                    {/* Left side text */}
                    <div>
                        <OverlineTag>GET IN TOUCH</OverlineTag>
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-dark mb-6 tracking-tight">
                            Let's plug the leak in your business.
                        </h1>
                        <p className="text-text text-lg mb-8 leading-relaxed">
                            Stop losing high-value jobs to missed calls. Enter your details below and we'll be in touch to show you exactly how an AI voice agent sounds handling your typical customer enquiries.
                        </p>

                        <div className="space-y-6">
                            <div>
                                <h3 className="font-bold text-dark text-lg mb-1">Response Time</h3>
                                <p className="text-text">We aim to respond to all enquiries within exactly 1 hour during standard business days.</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-dark text-lg mb-1">Company Details</h3>
                                <p className="text-text">Built and managed by Antek Automation, Hampshire, UK.</p>
                            </div>
                        </div>
                    </div>

                    {/* Right side form */}
                    <div className="bg-white p-8 md:p-10 rounded-3xl border border-border shadow-card relative">
                        {status === 'success' ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="text-green-500 text-4xl">✓</span>
                                </div>
                                <h2 className="text-3xl font-display text-dark mb-4">Request sent.</h2>
                                <p className="text-text mb-8">Thanks for getting in touch. One of our team will review your details and contact you shortly.</p>
                                <Button onClick={() => setStatus('idle')} variant="secondary">Send another message</Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="block text-sm font-semibold text-dark">Full Name *</label>
                                        <input required type="text" id="name" name="name" className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-surface-soft" placeholder="John Smith" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="block text-sm font-semibold text-dark">Phone Number *</label>
                                        <input required type="tel" id="phone" name="phone" className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-surface-soft" placeholder="07700 900123" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="email" className="block text-sm font-semibold text-dark">Email Address *</label>
                                    <input required type="email" id="email" name="email" className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-surface-soft" placeholder="john@example.com" />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="trade" className="block text-sm font-semibold text-dark">Your Trade</label>
                                    <select id="trade" name="trade" className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-surface-soft text-dark">
                                        <option value="">Please select...</option>
                                        <option value="Plumbing">Plumbing</option>
                                        <option value="Electrical">Electrical</option>
                                        <option value="Heating & Gas">Heating & Gas</option>
                                        <option value="Building/Construction">Building / Construction</option>
                                        <option value="Locksmith">Locksmith</option>
                                        <option value="Other">Other Trade</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="block text-sm font-semibold text-dark">How can we help? (Optional)</label>
                                    <textarea id="message" name="message" rows="4" className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-surface-soft resize-none" placeholder="Tell us about your business or specific problems you're having with missed calls..."></textarea>
                                </div>

                                <div className="hidden" aria-hidden="true">
                                    <label htmlFor="website">Website</label>
                                    <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                                </div>

                                {status === 'error' && (
                                    <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100">
                                        That did not send. Check the security box has finished, then try again, or call 0333 038 9960.
                                    </div>
                                )}

                                <div className="flex items-start gap-3">
                                    <input required type="checkbox" id="consent" name="consent" className="mt-1" />
                                    <label htmlFor="consent" className="text-sm text-text">I agree to be contacted about my enquiry. <a href="/privacy-policy" className="underline">Privacy policy</a></label>
                                </div>

                                <div ref={tsRef} />

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full bg-gradient-to-r from-primary to-primary-light text-white font-semibold text-lg rounded-full py-4 shadow-cta hover:shadow-[0_6px_20px_rgba(108,60,225,0.4)] hover:-translate-y-0.5 transition-[box-shadow,transform] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                                >
                                    {status === 'submitting' ? 'Sending...' : 'Request Info'}
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </SectionWrapper>

            <TrustBar />
        </>
    );
}
