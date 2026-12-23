import { trackMicroConversion } from '../../utils/tracking';

const LINK_CLASS = 'text-primary font-semibold underline underline-offset-2 hover:text-primary-dark transition-colors';

export function CallsBookedLink() {
    return (
        <a
            href="https://callsbooked.co.uk/"
            onClick={() => trackMicroConversion('callsbooked_link_clicked', { page: window.location.pathname })}
            className={LINK_CLASS}
        >
            CallsBooked
        </a>
    );
}

// The one done-for-you callout used across the site. Keep the wording identical on every page.
// Set showDemoLine only where the page already has a "call our demo" call to action.
export default function DoneForYou({ showDemoLine = false, as = 'h2', className = 'bg-surface-soft' }) {
    const Heading = as;

    return (
        <div className={`max-w-3xl mx-auto p-8 border border-border rounded-2xl ${className}`}>
            <Heading className="font-display text-2xl text-dark mb-4">Rather have it done for you?</Heading>
            <p className="text-text leading-relaxed">
                <CallsBookedLink /> is the done-for-you option for UK trades firms. For £395 a month, with no setup fee, missed calls are answered, jobs are booked and reviews are chased, and you do not have to run anything yourself.
            </p>
            {showDemoLine && (
                <p className="text-text leading-relaxed mt-4">
                    Hear it working first: call the demo line on{' '}
                    <a
                        href="tel:+447460042286"
                        onClick={() => trackMicroConversion('demo_call_clicked', { trade: 'callsbooked', page: window.location.pathname })}
                        className={`${LINK_CLASS} whitespace-nowrap`}
                    >
                        +44 7460 042286
                    </a>.
                </p>
            )}
        </div>
    );
}
