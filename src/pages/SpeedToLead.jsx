import SEOHead from '../components/layout/SEOHead';
import SectionWrapper from '../components/ui/SectionWrapper';
import OverlineTag from '../components/ui/OverlineTag';
import Button from '../components/ui/Button';
import FeatureCard from '../components/ui/FeatureCard';
import StepCard from '../components/ui/StepCard';
import FAQAccordion from '../components/ui/FAQAccordion';
import TrustBar from '../components/ui/TrustBar';
import RichText from '../components/ui/RichText';
import DoneForYou from '../components/ui/DoneForYou';
import ConversationMockup from '../components/hero/ConversationMockup';
import { PhoneIcon, CoinIcon, CalendarIcon } from '../components/svg/FeatureIcons';
import { speedToLeadFaqs } from '../data/faqs';
import { bookingUrl } from '../data/pricing';
import { trackMicroConversion } from '../utils/tracking';

const SITE = 'https://www.aivoiceagentsforhomeservices.co.uk';
const PATH = '/speed-to-lead-tradesmen';
const CALL_BACK_DEMO = 'https://www.antekautomation.com/services/ai-voice-assistants#speed-to-lead';
const description = 'Speed to lead for UK trades. An AI voice agent rings new website enquiries back in seconds, asks about the job and books it in while you stay on the tools.';

const exampleCall = [
    { role: 'agent', text: "Hi Mark, it's the AI assistant at Dave's Plumbing. You've just asked us for a call back about a bathroom. Is now a good time?" },
    { role: 'caller', name: 'Mark', text: "Blimey, that was quick. Yes, it's a full refit." },
    { role: 'agent', text: "Great. What's your postcode, and roughly when are you hoping to get it done?" },
    { role: 'caller', name: 'Mark', text: "SO16 3PH. Some time in March, ideally." },
];

const sources = [
    {
        heading: 'Website enquiry forms',
        iconBgClass: 'bg-[#EFF6FF]',
        icon: CalendarIcon,
        text: 'Someone fills in your form at 9pm and ticks to say you can ring them. The agent calls while your website is still open in front of them.'
    },
    {
        heading: 'Missed calls',
        iconBgClass: 'bg-[#FEF2F2]',
        icon: PhoneIcon,
        text: "A caller hangs up before anyone answers. The agent rings them straight back, so you're not starting a game of [phone tag](/phone-tag-losing-customers)."
    },
    {
        heading: 'Paid adverts',
        iconBgClass: 'bg-[#F0FDFA]',
        icon: CoinIcon,
        text: "You've already paid for the click. When the advert turns into an enquiry, the agent calls before they've filled in the next firm's form too."
    }
];

const comparison = [
    ['How fast', 'In seconds', 'When you get a minute'],
    ['When', 'Any day, inside the calling hours you set', 'Between jobs, or in the evening'],
    ['Follow-up', 'Every enquiry, every time', 'When you remember'],
    ['What it asks', 'The same questions you would', 'Depends how the day is going'],
    ['Cost', 'From £97 a month, plus one-off setup from £497', 'Your time']
];

export default function SpeedToLead() {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE}/` },
                    { "@type": "ListItem", "position": 2, "name": "Speed to Lead for Tradesmen", "item": `${SITE}${PATH}` }
                ]
            },
            {
                "@type": "Service",
                "name": "Speed to Lead for Tradesmen",
                "description": description,
                "areaServed": { "@type": "Country", "name": "United Kingdom" },
                "provider": { "@type": "Organization", "name": "AI Voice Agents for Home Services" }
            },
            {
                "@type": "FAQPage",
                "mainEntity": speedToLeadFaqs.map(faq => ({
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
                title="Speed to Lead for Tradesmen | Enquiries Called Back in Seconds"
                description={description}
                path={PATH}
                schema={schema}
            />

            <SectionWrapper bg="white" className="pt-24 lg:pt-32 border-b border-border">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div>
                        <OverlineTag>SPEED TO LEAD FOR TRADESMEN</OverlineTag>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-dark mb-6 leading-tight">
                            New Enquiries Called Back in Seconds, Not Tomorrow Morning
                        </h1>
                        <div className="space-y-4 text-lg md:text-xl text-text leading-relaxed mb-8">
                            <p>
                                Speed to lead is how quickly you get back to someone after they enquire. For most trades that means after the job, after the drive home, or the next day.
                            </p>
                            <p>
                                Our AI voice agent rings new enquiries back within seconds, finds out what they need and books them in. You stay on the tools.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button href={bookingUrl({ name: 'Speed to lead' })} variant="primary">Book a Call</Button>
                            <Button
                                href={CALL_BACK_DEMO}
                                variant="secondary"
                                onClick={() => trackMicroConversion('call_back_demo_clicked', { page: PATH })}
                            >
                                Get a Call Back in Seconds
                            </Button>
                        </div>
                        <p className="text-sm text-text-light mt-4">
                            The call back demo is on our main site, Antek Automation. It rings from 8am to 11pm; ask outside those hours and it calls from 9am.
                        </p>
                    </div>
                    <div className="flex justify-center lg:justify-end">
                        <ConversationMockup messages={exampleCall} />
                    </div>
                </div>
            </SectionWrapper>

            <SectionWrapper bg="soft">
                <div className="max-w-3xl mx-auto text-lg text-text leading-relaxed space-y-6">
                    <h2 className="font-display text-3xl md:text-4xl text-dark">Why slow call backs lose work</h2>
                    <p>
                        A homeowner fills in your form at 9pm. You see it at 7am, but you're loading the van. You ring at 11am and they've already booked someone else.
                    </p>
                    <p>
                        That wasn't a missed call, and it wasn't your price. You were just second. The person was ready to talk when they pressed send, and every hour after that gives another firm the chance to get there first.
                    </p>
                    <p>
                        It's a different problem from a phone that rings out while you're working. If that's the bigger leak, start with <RichText text="[what missed calls cost you](/missed-calls-costing-tradesmen-money)" />.
                    </p>
                </div>
            </SectionWrapper>

            <SectionWrapper bg="white">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-dark mb-6">How the call back works</h2>
                    <p className="text-lg text-text">From enquiry to booked job, without you picking up the phone.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    <StepCard number="1" title="The enquiry lands" description="Someone fills in your form and agrees to a call back." />
                    <StepCard number="2" title="The agent rings them" description="Within seconds, inside the calling hours you set. It asks for them by name." />
                    <StepCard number="3" title="It asks your questions" description="What the job is, where it is, how soon they need it, and anything else you'd want to know." />
                    <StepCard number="4" title="You get the result" description="Good jobs go in the diary. Either way, a summary of the call comes to your phone or email." isLast />
                </div>
            </SectionWrapper>

            <SectionWrapper bg="soft">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-dark mb-6">Which enquiries it can ring back</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {sources.map(({ text, ...card }) => (
                        <FeatureCard key={card.heading} {...card} description={<RichText text={text} />} />
                    ))}
                </div>
            </SectionWrapper>

            <SectionWrapper bg="white">
                <div className="max-w-4xl mx-auto">
                    <h2 className="font-display text-3xl md:text-4xl text-dark text-center mb-12">AI call back or doing it yourself</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[560px] border-collapse text-left">
                            <thead>
                                <tr className="border-b-2 border-dark">
                                    <td className="py-4 px-4" />
                                    <th scope="col" className="py-4 px-4 font-display text-xl text-primary">AI voice agent</th>
                                    <th scope="col" className="py-4 px-4 font-display text-xl text-dark/70">You, between jobs</th>
                                </tr>
                            </thead>
                            <tbody className="text-[15px] divide-y divide-border">
                                {comparison.map(([label, agent, you]) => (
                                    <tr key={label}>
                                        <th scope="row" className="py-4 px-4 font-semibold text-dark">{label}</th>
                                        <td className="py-4 px-4 font-medium text-dark">{agent}</td>
                                        <td className="py-4 px-4 text-text">{you}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-text text-center mt-8">
                        <RichText text="Call backs with several steps or systems involved are scoped on a call first. The standard plans are on our [pricing page](/pricing)." />
                    </p>
                </div>
            </SectionWrapper>

            <SectionWrapper bg="soft">
                <div className="max-w-3xl mx-auto">
                    <h2 className="font-display text-3xl md:text-4xl text-dark mb-6">What it won't do</h2>
                    <ul className="space-y-4 text-lg text-text">
                        {[
                            "It isn't a person. If someone asks, it tells them. If they'd rather speak to you, it transfers the call or takes a message.",
                            "It won't bluff. A tricky complaint or a judgement call is written down and flagged for you.",
                            "It doesn't cold call. It rings people who have contacted you and are expecting to hear back."
                        ].map(point => (
                            <li key={point} className="flex gap-3">
                                <span className="text-primary flex-shrink-0">→</span>
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <DoneForYou className="mt-12 bg-white" />
            </SectionWrapper>

            <SectionWrapper bg="white">
                <div className="max-w-3xl mx-auto">
                    <h2 className="font-display text-3xl md:text-4xl text-dark text-center mb-12">Speed to lead questions</h2>
                    <div className="bg-surface-soft rounded-2xl shadow-sm border border-border p-8 md:p-10">
                        {speedToLeadFaqs.map(faq => (
                            <FAQAccordion key={faq.q} question={faq.q} answer={faq.a} />
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            <TrustBar />

            <SectionWrapper bg="gradient" className="text-center">
                <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur border border-white/20 p-10 md:p-16 rounded-3xl">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-white mb-6">
                        Be the First Firm to Ring Back
                    </h2>
                    <p className="text-xl text-white/80 mb-10">
                        Tell us where your enquiries come from and we'll show you how the call back would work for your business.
                    </p>
                    <Button href={bookingUrl({ name: 'Speed to lead' })} variant="secondary-light" className="bg-white !text-primary hover:!bg-white/90 !border-transparent">Book a Call</Button>
                </div>
            </SectionWrapper>
        </>
    );
}
