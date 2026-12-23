import SEOHead from '../components/layout/SEOHead';
import SectionWrapper from '../components/ui/SectionWrapper';
import OverlineTag from '../components/ui/OverlineTag';
import StepCard from '../components/ui/StepCard';
import ReviewCard from '../components/ui/ReviewCard';
import FAQAccordion from '../components/ui/FAQAccordion';
import Button from '../components/ui/Button';
import RichText from '../components/ui/RichText';
import { reviews } from '../data/reviews';
import { brands } from '../data/brands';
import { SITE_URL, breadcrumbs, founder, graph, organization } from '../data/schema';

const PATH = '/about';
const LINK = 'text-primary font-semibold underline underline-offset-2 hover:text-primary-dark transition-colors';

const faqs = [
    { q: 'Who runs AI Voice Agents for Home Services?', a: 'Antek Automation, led by founder Andy Norman, who has 30+ years in technology. You deal with Andy directly, not an account manager or an offshore call centre.' },
    { q: 'Where are you based?', a: 'Andover, Hampshire. We work with trades businesses across the whole UK.' },
    { q: 'Are you a certified partner?', a: 'Yes. Antek Automation is a Certified Retell Gold Partner and a member of the Federation of Small Businesses (FSB). Retell AI is the voice platform our agents run on.' },
    { q: 'How do I get started?', a: 'Book a free 30-minute call. We look at the calls you get and where they go unanswered, and tell you honestly if an AI voice agent is a good fit.' },
];

const schema = graph(
    breadcrumbs(['About', PATH]),
    {
        "@type": "AboutPage",
        "name": "About AI Voice Agents for Home Services",
        "url": `${SITE_URL}${PATH}`,
        "inLanguage": "en-GB",
        "isPartOf": { "@id": `${SITE_URL}/#website` },
        "about": { "@id": `${SITE_URL}/#organization` },
        "mainEntity": founder
    },
    organization,
    {
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": { "@type": "Answer", "text": faq.a }
        }))
    }
);

const details = [
    ['Founder', 'Andy Norman'],
    ['Company', 'Antek Automation'],
    ['Based in', 'Andover, Hampshire'],
    ['Phone', <a key="tel" href="tel:03330389960" className={LINK}>0333 038 9960</a>],
    ['Email', <a key="mail" href="mailto:info@antekautomation.com" className={LINK}>info@antekautomation.com</a>],
    ['Partnership', <a key="retell" href="https://www.retellai.com/partner/antek-automation" target="_blank" rel="noopener noreferrer" className={LINK}>Certified Retell Gold Partner</a>],
    ['Membership', 'Federation of Small Businesses (FSB)'],
    ['ICO registration', 'ZC133436'],
];

export default function About() {
    return (
        <>
            <SEOHead
                title="About Andy Norman and Antek Automation | AI Voice Agents"
                description="Meet Andy Norman, founder of Antek Automation. 30+ years in technology, a Certified Retell Gold Partner, and builder of AI voice agents for UK trades."
                path={PATH}
                schema={schema}
            />

            {/* Hero */}
            <SectionWrapper bg="soft" className="pt-10 md:pt-16 pb-16 border-b border-border">
                <div className="max-w-5xl mx-auto flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-16">
                    <div>
                        <OverlineTag>ABOUT US</OverlineTag>
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-dark mb-6 leading-tight">
                            The Person Behind Your AI Voice Agent
                        </h1>
                        <p className="text-lg md:text-xl text-text leading-relaxed">
                            I'm Andy Norman. I've spent 30+ years solving technology problems for businesses, and I started Antek Automation to help small firms stop losing work to missed calls. When you work with us, you work with me.
                        </p>
                    </div>
                    <img
                        src="/andy-norman.webp"
                        alt="Andy Norman, founder of Antek Automation"
                        width="240"
                        height="240"
                        className="w-40 h-40 md:w-60 md:h-60 rounded-2xl object-cover shadow-card shrink-0"
                    />
                </div>
            </SectionWrapper>

            {/* Story */}
            <SectionWrapper bg="white">
                <div className="max-w-3xl mx-auto space-y-6 text-lg text-text leading-relaxed">
                    <h2 className="font-display text-3xl md:text-4xl text-dark">From Fixing Printers to Answering Phones</h2>
                    <p>
                        I started as a technician in managed print, the person businesses rang when something broke. That's where I learned how firms really work, not how they're supposed to work on paper.
                    </p>
                    <p>
                        From there I ran the service team, then designed print systems that saved businesses time and money. The same problems came up everywhere: missed calls, slow replies and the same admin done by hand every week.
                    </p>
                    <p>
                        When AI voice technology got good enough to hold a proper phone conversation, I could finally do something about it. Big companies have had this for years. I wanted it to work for a firm with one phone line and no IT department.
                    </p>
                    <p>
                        <RichText text="AI Voice Agents for Home Services is the part of Antek built for trades. It answers when you can't, takes the job details and books the work. You can see [how AI voice agents work](/how-ai-voice-agents-work) or go straight to [plans and pricing](/pricing)." />
                    </p>
                </div>
            </SectionWrapper>

            {/* How we work */}
            <SectionWrapper bg="soft">
                <h2 className="font-display text-3xl md:text-4xl text-dark text-center mb-12">How We Work</h2>
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <StepCard number="1" title="Listen first" description="What calls do you get, what do people ask, and what happens when you can't pick up? We don't suggest anything until we know." />
                    <StepCard number="2" title="Build it around you" description="Your services, your patch, your booking process and your hours. Not a template with your logo on it." />
                    <StepCard number="3" isLast title="Be honest about limits" description="Some calls need a person. If an AI voice agent isn't right for you, we'll say so." />
                </div>
            </SectionWrapper>

            {/* Credentials */}
            <SectionWrapper bg="white">
                <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">
                    <div className="space-y-6 text-lg text-text leading-relaxed">
                        <h2 className="font-display text-3xl md:text-4xl text-dark">Certified Retell Gold Partner</h2>
                        <p>
                            Our voice agents run on Retell AI, and Antek Automation is a Certified Retell Gold Partner. You can check that on <a href="https://www.retellai.com/partner/antek-automation" target="_blank" rel="noopener noreferrer" className={LINK}>Retell's partner page</a>.
                        </p>
                        <p>
                            We're also members of the Federation of Small Businesses, because we are one. You can find out more about the company at <a href="https://www.antekautomation.com/about" target="_blank" rel="noopener noreferrer" className={LINK}>antekautomation.com</a>, or connect with me on <a href="https://www.linkedin.com/in/andy-norman-ab78443a1" target="_blank" rel="noopener noreferrer" className={LINK}>LinkedIn</a>.
                        </p>
                    </div>
                    <dl className="bg-surface-soft border border-border rounded-2xl p-8 divide-y divide-border">
                        {details.map(([label, value]) => (
                            <div key={label} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:gap-4">
                                <dt className="font-semibold text-dark sm:w-40 shrink-0">{label}</dt>
                                <dd className="text-text">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </SectionWrapper>

            {/* Reviews */}
            <SectionWrapper bg="soft">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="font-display text-3xl md:text-4xl text-dark mb-4">What Clients Say</h2>
                    <p className="text-lg text-text">Google reviews of Antek Automation. They cover all of our work, including websites and automation.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {reviews.slice(0, 2).map(review => <ReviewCard key={review.author} {...review} />)}
                </div>
            </SectionWrapper>

            {/* Other brands */}
            <SectionWrapper bg="white">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="font-display text-3xl md:text-4xl text-dark mb-4">Our Other Brands</h2>
                    <p className="text-lg text-text">Antek Automation also builds and runs these.</p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {brands.map(brand => (
                        <a key={brand.name} href={brand.url} target="_blank" rel="noopener" className="block bg-white border border-border rounded-2xl p-6 hover:-translate-y-1 hover:shadow-card-hover transition-[box-shadow,transform] duration-300">
                            <h3 className="text-xl font-bold text-dark mb-2">{brand.name}</h3>
                            <p className="text-text">{brand.description}</p>
                        </a>
                    ))}
                </div>
            </SectionWrapper>

            {/* FAQ */}
            <SectionWrapper bg="soft">
                <div className="max-w-3xl mx-auto">
                    <h2 className="font-display text-3xl md:text-4xl text-dark text-center mb-10">Common Questions</h2>
                    <div className="bg-white border border-border rounded-2xl px-6 md:px-8">
                        {faqs.map(faq => <FAQAccordion key={faq.q} question={faq.q} answer={faq.a} />)}
                    </div>
                </div>
            </SectionWrapper>

            {/* CTA */}
            <SectionWrapper bg="gradient" className="text-center">
                <h2 className="text-white font-display text-3xl md:text-4xl mb-4">Talk to Andy</h2>
                <p className="text-xl text-white/80 mb-8">A free 30-minute call. No obligation, no jargon.</p>
                <div className="flex justify-center">
                    <Button href="https://cal.com/antek-automation/30min" variant="secondary-light" className="bg-white !text-primary hover:!bg-white/90 !border-transparent">Book a Call</Button>
                </div>
            </SectionWrapper>
        </>
    );
}
