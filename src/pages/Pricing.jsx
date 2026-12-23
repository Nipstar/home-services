import SEOHead from '../components/layout/SEOHead';
import SectionWrapper from '../components/ui/SectionWrapper';
import FAQAccordion from '../components/ui/FAQAccordion';
import OverlineTag from '../components/ui/OverlineTag';
import { CallsBookedLink } from '../components/ui/DoneForYou';
import PlanCards from '../components/pricing/PlanCards';
import FeatureComparison from '../components/pricing/FeatureComparison';
import ChatbotCard from '../components/pricing/ChatbotCard';
import { pricingFaqs } from '../data/faqs';
import { plans } from '../data/pricing';

export default function Pricing() {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.aivoiceagentsforhomeservices.co.uk/" },
                    { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://www.aivoiceagentsforhomeservices.co.uk/pricing" }
                ]
            },
            {
                "@type": "Product",
                "name": "AI Voice Agent for Tradespeople",
                "description": "24/7 AI phone answering for UK tradespeople",
                "brand": { "@type": "Brand", "name": "AI Voice Agents for Home Services" },
                "offers": plans.filter(plan => plan.price).map(plan => ({
                    "@type": "Offer",
                    "name": plan.name,
                    "price": plan.price.toString(),
                    "priceCurrency": "GBP",
                    "priceValidUntil": "2027-12-31",
                    "availability": "https://schema.org/InStock"
                }))
            },
            {
                "@type": "FAQPage",
                "mainEntity": pricingFaqs.map(faq => ({
                    "@type": "Question",
                    "name": faq.q,
                    "acceptedAnswer": { "@type": "Answer", "text": faq.a }
                }))
            }
        ]
    };

    return (
        <>
            <SEOHead
                title="AI Voice Agent Plans for Tradespeople | From £97/mo | No Contracts"
                description="Choose your AI phone answering plan. Answers every call, books jobs, texts you the details. Built for UK plumbers, electricians, builders. Live in 24 to 48 hours."
                schema={schema}
                path="/pricing"
            />

            {/* Header */}
            <SectionWrapper bg="soft" className="pt-10 md:pt-16 pb-12">
                <div className="text-center max-w-3xl mx-auto">
                    <OverlineTag>NO HIDDEN FEES</OverlineTag>
                    <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-dark mb-6 leading-tight">
                        Simple Pricing. No Contracts. No Surprises.
                    </h1>
                    <p className="text-lg md:text-xl text-text leading-relaxed">
                        We're tradespeople at heart — we hate hidden fees as much as you do. Here's the monthly price, the minutes you get and what setup starts at.
                    </p>
                </div>
            </SectionWrapper>

            {/* Main pricing content */}
            <SectionWrapper bg="soft">
                <div className="max-w-6xl mx-auto space-y-12">
                    <div>
                        <h2 className="font-display text-2xl md:text-3xl text-dark mb-10">AI Voice Agent Plans</h2>
                        <PlanCards />

                        <p className="text-center text-text mt-8">
                            Prefer it done for you? <CallsBookedLink /> answers missed calls, books jobs and chases reviews for £395 a month, with no setup fee.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 text-center">
                        <div>
                            <h3 className="font-semibold text-dark text-lg mb-2">What's a minute?</h3>
                            <p className="text-text text-sm max-w-xl mx-auto">
                                A minute of actual conversation. 15-second spam calls barely dent your allowance. 120 minutes is roughly 60-95 typical calls per month.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-dark text-lg mb-2">What does setup cover?</h3>
                            <p className="text-text text-sm max-w-xl mx-auto">
                                We train the agent on your website, set how it answers for your services and screening questions, and get your number forwarded. It takes 24 to 48 hours. Commit to 12 months on Starter or Standard and it's free.
                            </p>
                        </div>
                    </div>

                    <FeatureComparison />

                    <div>
                        <h2 className="font-display text-2xl md:text-3xl text-dark mb-6">Add a Chatbot to Your Website</h2>
                        <ChatbotCard />
                    </div>
                </div>
            </SectionWrapper>

            {/* ROI Comparison Box */}
            <SectionWrapper bg="white">
                <div className="bg-gradient-to-br from-[#1A1A2E] to-[#2D2D3D] rounded-3xl p-8 md:p-12 text-white border border-white/10 shadow-2xl max-w-5xl mx-auto relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10 font-display text-9xl">£</div>
                    <h2 className="font-display text-3xl md:text-4xl mb-8 relative z-10">Do the maths.</h2>

                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 relative z-10">
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <span className="text-white/80">AI Voice Agent</span>
                            <span className="font-bold text-success text-xl">£97 - £198 /mo</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <span className="text-white/80">Traditional answering service</span>
                            <span className="font-bold text-white">~£150 - £300 /mo</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <span className="text-white/80">Part-time receptionist</span>
                            <span className="font-bold text-white">~£800 - £1,200 /mo</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <span className="text-white/80">Full-time receptionist</span>
                            <span className="font-bold text-coral">£2,000+ /mo</span>
                        </div>
                        <div className="col-span-full mt-4 flex justify-between items-center p-6 bg-coral/10 rounded-xl border border-coral/20">
                            <span className="text-coral font-bold text-lg">Missing ONE single job</span>
                            <span className="font-bold text-coral text-2xl">£150 - £5,000+</span>
                        </div>
                    </div>
                    <p className="text-white/80 text-sm mt-6 relative z-10">AI voice agent setup is a one-off fee from £497 on top of the monthly price, or free with a 12-month commitment.</p>
                </div>
            </SectionWrapper>

            {/* FAQ */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-3xl mx-auto px-5 md:px-8">
                    <h2 className="font-display text-3xl md:text-4xl text-dark text-center mb-4">Pricing FAQs</h2>
                    <p className="text-text text-center mb-12 max-w-lg mx-auto">Everything you need to know before you decide.</p>
                    <div className="bg-surface-soft rounded-2xl shadow-card border border-border p-8 md:p-10">
                        {pricingFaqs.map((faq, i) => (
                            <FAQAccordion key={i} question={faq.q} answer={faq.a} />
                        ))}
                    </div>
                </div>
            </section>

        </>
    );
}
