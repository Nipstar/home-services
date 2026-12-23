import SEOHead from '../components/layout/SEOHead';
import SectionWrapper from '../components/ui/SectionWrapper';
import OverlineTag from '../components/ui/OverlineTag';
import MissedCallsStack from '../components/hero/MissedCallsStack';
import StatCard from '../components/ui/StatCard';
import Button from '../components/ui/Button';
import RichText from '../components/ui/RichText';
import DoneForYou from '../components/ui/DoneForYou';
import MissedCallCalculator from '../components/ui/MissedCallCalculator';
import { article, breadcrumbs, graph } from '../data/schema';

const title = 'What Does a Missed Call Cost a UK Tradesperson? | UK Data';
const description = 'UK missed-call data, caller behaviour and a worked £24,000-a-year example, showing what unanswered calls cost a tradesperson and how to stop the leak.';

const BT_URL = 'https://newsroom.bt.com/ai-from-bt-launched-to-help-uk-firms-adopt-ai-with-confidence-targeting-37-billion-lost-through-missed-calls/';
const FIX_RADIO_URL = 'https://www.fixradio.co.uk/fix-feed/construction-news/post/34-of-tradespeople-lose-work-by-not-answering-phone/';

function Source({ href, children }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark transition-colors">
            {children}
        </a>
    );
}

export default function MissedCallsStats() {
    const path = '/missed-calls-costing-tradesmen-money';
    const headline = 'What Does a Missed Call Cost a UK Tradesperson?';
    const schema = graph(
        breadcrumbs([headline, path]),
        { ...article({ headline, description, path }), "citation": [BT_URL, FIX_RADIO_URL] }
    );

    return (
        <>
            <SEOHead
                title={title}
                description={description}
                schema={schema}
                path={path}
            />

            <SectionWrapper bg="soft" className="pt-12 md:pt-20 pb-16">
                <div className="max-w-4xl mx-auto text-center">
                    <OverlineTag>THE DATA BEHIND THE PROBLEM</OverlineTag>
                    <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-dark mb-6 leading-tight">
                        What Does a Missed Call Cost a UK Tradesperson?
                    </h1>
                    <p className="text-lg md:text-xl text-text leading-relaxed">
                        A missed call costs you whatever the job was worth. If your average job is £250 and you miss two you would have won each week, that adds up to £24,000 a year.
                    </p>
                </div>

                {/* Answer panel */}
                <div className="max-w-5xl mx-auto mt-12 bg-gradient-to-br from-dark via-[#2D1B69] to-primary rounded-3xl p-8 md:p-12 shadow-xl shadow-primary/20">
                    <div className="grid md:grid-cols-3 gap-8">
                        <StatCard value="34%" label="of tradespeople believe they have lost work because they couldn't answer the phone (Fix Radio, 2022)" />
                        <StatCard value="75%" label="of potential customers will give a business three call attempts before giving up (BT, 2026)" />
                        <StatCard value="£24,000" label="a year in our worked example, not a survey finding" />
                    </div>
                    <p className="text-white/80 text-sm mt-8">
                        Example assumptions: two viable missed jobs a week × £250 average job value × a 48-week working year = £24,000.
                    </p>
                </div>
            </SectionWrapper>

            <SectionWrapper bg="white">
                <div className="max-w-3xl mx-auto text-lg text-text leading-relaxed">
                    <h2 className="font-display text-3xl font-bold text-dark mb-6">The Hard Reality of Not Picking Up</h2>
                    <p className="mb-6">
                        If you run a trades business, you already know missing calls is bad. When <Source href={FIX_RADIO_URL}>Fix Radio surveyed more than 220 tradespeople</Source> in 2022, <strong>60%</strong> said they struggled to answer the phone at work, and <strong>34%</strong> believed they had lost work because of it.
                    </p>
                    <p className="mb-6">
                        It isn't only the trades. <Source href={BT_URL}>BT research from September 2026</Source> found that <strong>67%</strong> of small and medium-sized UK businesses miss at least one call on an average day that they believe costs them business. BT puts the total at about <strong>£3.7 billion</strong> a year.
                    </p>
                    <p>
                        That £3.7 billion covers UK firms of every kind with fewer than 250 staff, not just trades. It's based on what business owners estimated they had lost, and BT describes it as indicative.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto text-lg text-text leading-relaxed mt-16">
                    <h2 className="font-display text-3xl font-bold text-dark mb-6">Customer Expectations in 2026</h2>
                    <p className="mb-6">
                        Phone calls are still the number one way people prefer to contact a business, according to the same BT research, which included 2,000 UK adults.
                    </p>
                    <div className="p-8 bg-surface-soft border-l-4 border-primary rounded-r-2xl">
                        <h3 className="text-2xl font-bold text-dark mb-4">Three tries, then you've lost them</h3>
                        <p>
                            <strong>75%</strong> of potential customers will give a business three call attempts before giving up. And <strong>58%</strong> said they would go as far as telling friends and family to avoid a business that failed to pick up.
                        </p>
                    </div>
                    <p className="mt-6">
                        That's people ringing businesses in general. Someone with water coming through the ceiling may not be as patient.
                    </p>
                </div>

                <div className="justify-center mt-16 hidden md:flex">
                    <MissedCallsStack />
                </div>
            </SectionWrapper>

            <SectionWrapper bg="soft">
                <div className="max-w-3xl mx-auto text-lg text-text leading-relaxed">
                    <h2 className="font-display text-3xl font-bold text-dark mb-6">The £24,000 Annual Leak</h2>
                    <p className="mb-6">
                        This is a worked example, not research. Here's the sum, and you can put your own numbers in below:
                    </p>
                    <ul className="bg-white border border-border rounded-2xl p-8 space-y-3 mb-6">
                        <li>2 viable missed jobs a week × £250 average job value = <strong>£500 a week</strong></li>
                        <li>£500 a week × 48 working weeks = <strong>£24,000 a year</strong></li>
                    </ul>
                    <p>
                        It only counts calls that would have turned into paid work, not every call you miss. If you lose one job a week instead of two, it's £12,000. If your average job is worth more than £250, it climbs quickly.
                    </p>
                </div>

                <div className="mt-16">
                    <MissedCallCalculator />
                </div>
            </SectionWrapper>

            <SectionWrapper bg="white">
                <div className="max-w-3xl mx-auto text-lg text-text leading-relaxed">
                    <h2 className="font-display text-3xl font-bold text-dark mb-6">The Solution</h2>
                    <p className="mb-6">
                        You can't answer your phone safely while working. Voicemail relies on the customer bothering to leave a message. And human call centres are often prohibitively expensive (£1-2 per call).
                    </p>
                    <p className="mb-6">
                        An AI voice agent answers instantly, captures the exact details of the job and lets you focus on the work that pays. It covers you while you're on the tools, and it works as <RichText text="[after-hours call answering for tradesmen](/after-hours-calls-tradesmen)" /> too.
                    </p>
                    <p>
                        Plans start from £97 a month with 24/7 cover and no contract, plus a one-off setup fee from £497. <RichText text="[See plans and pricing](/pricing)" />.
                    </p>
                </div>

                <DoneForYou className="mt-12 bg-surface-soft" />

                <div className="max-w-4xl mx-auto mt-16 p-8 bg-dark rounded-3xl relative overflow-hidden text-center shadow-xl shadow-primary/20">
                    <h3 className="text-3xl font-display text-white mb-6">Stop contributing to these statistics.</h3>
                    <Button href="/pricing" variant="primary">See Plans &amp; Pricing</Button>
                </div>

                <div className="max-w-3xl mx-auto mt-16 pt-8 border-t border-border text-sm text-text leading-relaxed">
                    <h2 className="text-lg font-bold text-dark mb-4">Sources</h2>
                    <ul className="space-y-3">
                        <li>
                            <Source href={FIX_RADIO_URL}>Fix Radio, "Over a third of tradespeople lose work by not answering phone"</Source>, 3 October 2022. Survey of over 220 tradespeople.
                        </li>
                        <li>
                            <Source href={BT_URL}>BT Business, missed calls research</Source>, 1 October 2026. Censuswide surveyed 1,500 decision makers at UK businesses with fewer than 250 employees and 2,000 UK adults in September 2026. BT sells its own AI receptionist.
                        </li>
                    </ul>
                </div>
            </SectionWrapper>
        </>
    );
}
