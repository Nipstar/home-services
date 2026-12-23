import SEOHead from '../../components/layout/SEOHead';
import SectionWrapper from '../../components/ui/SectionWrapper';
import OverlineTag from '../../components/ui/OverlineTag';
import Button from '../../components/ui/Button';
import FeatureCard from '../../components/ui/FeatureCard';
import StepCard from '../../components/ui/StepCard';
import FAQAccordion from '../../components/ui/FAQAccordion';
import TrustBar from '../../components/ui/TrustBar';
import RichText from '../../components/ui/RichText';
import DoneForYou from '../../components/ui/DoneForYou';
import MissedCallsStack from '../../components/hero/MissedCallsStack';
import { PhoneIcon, CoinIcon, CalendarIcon, MicrophoneIcon, ClockIcon } from '../../components/svg/FeatureIcons';
import { afterHoursFaqs } from '../../data/faqs';
import { article, breadcrumbs, service } from '../../data/schema';

const description = 'A call answering service for UK tradesmen that covers missed daytime calls, evenings, weekends and emergencies. Job details captured and urgent work flagged.';

const callTypes = [
    {
        heading: 'Emergency callouts',
        iconBgClass: 'bg-[#FEF2F2]',
        icon: PhoneIcon,
        text: "Burst pipes, no heating, lockouts. The agent asks the right questions to work out how urgent it is, which is the whole point of an [answering service for plumbers](/ai-voice-agent-for-plumbers)."
    },
    {
        heading: 'New quote requests',
        iconBgClass: 'bg-[#F0FDFA]',
        icon: CoinIcon,
        text: "Extensions, rewires, bathroom refits. With [professional call answering for builders](/ai-voice-agent-for-builders), that includes asking whether there are drawings or planning permission before it reaches you."
    },
    {
        heading: 'Job bookings',
        iconBgClass: 'bg-[#EFF6FF]',
        icon: CalendarIcon,
        text: "Routine work goes in the diary while emergencies come to you. Annual boiler services are the obvious one for a [call answering service for gas and heating engineers](/ai-voice-agent-for-heating-engineers)."
    },
    {
        heading: 'Existing customer updates',
        iconBgClass: 'bg-[#F0EBFF]',
        icon: MicrophoneIcon,
        text: "Customers ringing to rebook, move a date or ask when you're coming back get a proper answer or a message taken, not an answerphone."
    },
    {
        heading: 'Supplier calls',
        iconBgClass: 'bg-[#FFFBEB]',
        icon: ClockIcon,
        text: "Messages about deliveries are taken and passed on, so you're not climbing down a ladder to hear that the plasterboard is running late."
    }
];

const realityCheck = [
    'Boilers, pipes and locks don\'t wait for office hours',
    'People sort out quotes after work, usually around 6:30pm to 8:30pm',
    'Answering the phone during family time burns you out and strains relationships',
    'Traditional answering services charge per call and just take a basic message',
    'Missing genuine high-value emergencies (like a flood or lockout) costs you premium weekend rates'
];

export default function AfterHoursCalls() {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            breadcrumbs(['Call Answering Service for Tradesmen', '/after-hours-calls-tradesmen']),
            article({ headline: 'Call Answering Service for Tradesmen', description, path: '/after-hours-calls-tradesmen' }),
            service({ name: 'Call Answering Service for Tradesmen', description, path: '/after-hours-calls-tradesmen' }),
            {
                "@type": "FAQPage",
                "mainEntity": afterHoursFaqs.map(faq => ({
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
                title="Call Answering Service for Tradesmen | 24/7 and After Hours"
                description={description}
                path="/after-hours-calls-tradesmen"
                ogType="article"
                schema={schema}
            />

            {/* Hero: direct answer first */}
            <SectionWrapper bg="white" className="pt-24 lg:pt-32 border-b border-border">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div>
                        <OverlineTag>DAYTIME, EVENINGS AND WEEKENDS</OverlineTag>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-dark mb-6 leading-tight">
                            Call Answering Service for Tradesmen
                        </h1>
                        <div className="space-y-4 text-lg md:text-xl text-text leading-relaxed">
                            <p>
                                An answering service for tradesmen picks up when you can't. Ours is an AI voice agent that answers in your business name during the working day when your hands are full, then carries on through evenings, weekends and the middle of the night.
                            </p>
                            <p>
                                What you get from a call answering service for tradesmen should be simple: calls answered, job details captured and work booked. No voicemail, no phone tag, and no stopping a job to find out what someone wants.
                            </p>
                        </div>
                    </div>
                    <div className="hidden lg:block">
                        <MissedCallsStack />
                    </div>
                </div>
            </SectionWrapper>

            {/* What it handles */}
            <SectionWrapper bg="soft">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-dark mb-6">What a call answering service handles</h2>
                    <p className="text-lg text-text">Not every call is a new job, and not every job is an emergency. The agent is set up around your trade so it can tell the difference.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {callTypes.map(({ text, ...card }) => (
                        <FeatureCard key={card.heading} {...card} description={<RichText text={text} />} />
                    ))}
                </div>
            </SectionWrapper>

            {/* What happens on the call */}
            <SectionWrapper bg="white">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-dark mb-6">What happens when a customer calls</h2>
                    <p className="text-lg text-text">Your phone rings, you can't get to it, and the call diverts to your agent.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    <StepCard number="1" title="The call is answered" description="In under a second, with your business name and a natural UK accent. No engaged tone and no answerphone." />
                    <StepCard number="2" title="The job is captured" description="Name, number, postcode, what's wrong and how soon they need someone." />
                    <StepCard number="3" title="Urgent work is flagged" description="You set the rules on what counts as an emergency. Anything that meets them is sent straight to you." />
                    <StepCard number="4" title="It's passed on or booked" description="The booking goes in your diary, or the details come to you so you can ring back and agree a time." isLast />
                </div>
                <p className="text-lg text-text leading-relaxed max-w-3xl mx-auto mt-12">
                    <RichText text="What counts as urgent depends on the trade. On a [call answering service for electricians](/ai-voice-agent-for-electricians), a caller reporting burning smells or exposed live wires is treated as a high-priority emergency. A fuse board quote isn't, so it waits until you're off the tools." />
                </p>
            </SectionWrapper>

            {/* What you receive */}
            <SectionWrapper bg="soft">
                <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-card border border-border">
                    <h2 className="font-display text-3xl md:text-4xl text-dark mb-6">What you receive after the call</h2>
                    <p className="text-lg text-text leading-relaxed mb-6">
                        The second they hang up, a summary is sent straight to your phone by text or email. It has everything you need to ring back and win the job:
                    </p>
                    <ul className="space-y-4">
                        {[
                            ['Caller details', 'their name, number and postcode'],
                            ['Job details', 'exactly what they need, in plain English'],
                            ['Urgency', "whether it's an emergency or something that can wait"]
                        ].map(([label, text]) => (
                            <li key={label} className="flex gap-3 text-lg text-text">
                                <span className="text-primary flex-shrink-0">→</span>
                                <span><strong className="text-dark">{label}:</strong> {text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </SectionWrapper>

            {/* The after-hours story */}
            <SectionWrapper bg="white">
                <div className="max-w-3xl mx-auto text-lg text-text leading-relaxed">
                    <h2 className="font-display text-3xl md:text-4xl text-dark mb-6">After-hours calls are only part of the problem</h2>
                    <div className="space-y-6">
                        <p>The tools go in the back of the van at 5:30. But the business? That stays switched on.</p>
                        <p>Customers don't only have emergencies between 9 and 5. Boilers break down at 9pm on a Tuesday. Pipes burst at 2am on a Sunday. People get locked out when they've come back from a night out. If that's most of your work, we've covered <RichText text="[weekend emergency calls](/weekend-emergency-calls-tradesmen)" /> separately.</p>
                        <p>And even when it isn't an emergency, when do people sit down to sort their lives out? After work. They're on the sofa, they remember they need a quote for an extension, and they start ringing builders. If you don't answer, they ring the next bloke on Checkatrade.</p>
                        <p>So you answer it. You're trying to eat dinner, put the kids to bed or finally watch something on the telly, and the phone buzzes. You pick up because you know <RichText text="[what missed calls are costing you](/missed-calls-costing-tradesmen-money)" />. You're trapped.</p>
                        <p>Then the same thing happens at 11am the next morning, when you're on a job and can't answer at all. That's why covering evenings on its own isn't enough.</p>
                    </div>
                    <div className="bg-surface-accent/30 p-8 rounded-2xl mt-10 border border-primary/10">
                        <h3 className="text-xl font-bold text-dark mb-4">The Reality Check:</h3>
                        <ul className="space-y-4">
                            {realityCheck.map(point => (
                                <li key={point} className="flex gap-3">
                                    <span className="text-primary flex-shrink-0">→</span>
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </SectionWrapper>

            {/* AI or a person, then the done-for-you option */}
            <SectionWrapper bg="soft">
                <div className="max-w-3xl mx-auto text-lg text-text leading-relaxed">
                    <h2 className="font-display text-3xl md:text-4xl text-dark mb-6">AI voice agent or a person answering?</h2>
                    <div className="space-y-6 mb-10">
                        <p>A person on a switchboard can be brilliant. But most human services look after lots of industries at once, so you tend to get a generic script and a basic message, and cover outside office hours often costs extra.</p>
                        <p>An AI voice agent is trained on your services, your patch and your rules. It answers more than one caller at a time, and it doesn't clock off. The two are also charged very differently, so it's worth comparing <RichText text="[answering service prices](/compare/answering-service-prices)" /> before you pick.</p>
                        <p>Choose the AI voice agent if you want your own always-on agent. Choose CallsBooked if you want the answering, booking and review chasing handled for you.</p>
                    </div>
                </div>
                <DoneForYou as="h3" className="bg-white" />
            </SectionWrapper>

            {/* FAQ */}
            <SectionWrapper bg="white">
                <div className="max-w-3xl mx-auto">
                    <h2 className="font-display text-3xl md:text-4xl text-dark text-center mb-12">Questions tradesmen ask</h2>
                    <div className="bg-surface-soft rounded-2xl shadow-sm border border-border p-8 md:p-10">
                        {afterHoursFaqs.map(faq => (
                            <FAQAccordion key={faq.q} question={faq.q} answer={faq.a} />
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            <TrustBar />

            {/* CTA */}
            <SectionWrapper bg="gradient" className="text-center">
                <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur border border-white/20 p-10 md:p-16 rounded-3xl">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-white mb-6">
                        Ready to Stop Losing Jobs to Missed Calls?
                    </h2>
                    <p className="text-xl text-white/80 mb-10">
                        From £97 a month, plus one-off setup from £497. 24/7 cover on every plan. No contracts, just 30 days' notice.
                    </p>
                    <div className="flex justify-center">
                        <Button href="https://cal.com/antek-automation/30min" variant="secondary-light" className="bg-white !text-primary hover:!bg-white/90 !border-transparent">Book a Demo</Button>
                    </div>
                    <p className="text-white/80 text-sm mt-6">No credit card required for the demo.</p>
                </div>
            </SectionWrapper>
        </>
    );
}
