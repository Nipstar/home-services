import { useId, useRef, useState } from 'react';
import Button from './Button';
import { plans } from '../../data/pricing';
import { trackMicroConversion } from '../../utils/tracking';

// The defaults reproduce the £24,000 worked example on /missed-calls-costing-tradesmen-money:
// 5 calls a week at 40% is 2 jobs a week, at £250 a job, over 48 working weeks. Keep the two in step.
const WORKING_WEEKS = 48;
const DEFAULTS = { calls: 5, jobValue: 250, winRate: 40 };

// Missed calls include evenings and weekends, so compare against the cheapest 24/7 plan.
const plan = plans.find(p => p.availability.startsWith('24/7'));

const pounds = n => `£${Math.round(n).toLocaleString('en-GB')}`;
const count = (n, noun) => `${n.toLocaleString('en-GB')} ${noun}${n === 1 ? '' : 's'}`;

function Slider({ label, help, display, ...input }) {
    const id = useId();
    return (
        <div>
            <div className="flex justify-between items-baseline gap-4 mb-2">
                <label htmlFor={id} className="font-semibold text-dark">{label}</label>
                <output htmlFor={id} className="font-display text-2xl text-primary whitespace-nowrap">{display}</output>
            </div>
            <input id={id} type="range" aria-valuetext={display} aria-describedby={`${id}-help`} className="w-full h-9 accent-primary cursor-pointer" {...input} />
            <p id={`${id}-help`} className="text-sm text-text-light">{help}</p>
        </div>
    );
}

export default function MissedCallCalculator() {
    const [values, setValues] = useState(DEFAULTS);
    const tracked = useRef(false);
    const { calls, jobValue, winRate } = values;

    const set = key => e => {
        setValues({ ...values, [key]: Number(e.target.value) });
        if (!tracked.current) {
            tracked.current = true;
            trackMicroConversion('missed_call_calculator_used', { page: window.location.pathname });
        }
    };

    // Whole calls and whole jobs, so the sum shown always adds up. Low inputs can reach 0 jobs.
    const callsYear = calls * WORKING_WEEKS;
    const jobsYear = Math.round(callsYear * winRate / 100);
    const lossYear = jobsYear * jobValue;
    const lossMonth = lossYear / 12;
    const jobsToCover = Math.ceil(plan.price / jobValue);

    return (
        <div id="missed-call-calculator" className="max-w-5xl mx-auto scroll-mt-24">
            <div className="text-center max-w-3xl mx-auto mb-10">
                <h2 className="font-display text-3xl md:text-4xl text-dark mb-4">What are missed calls costing you?</h2>
                <p className="text-lg text-text">Move the sliders to your own numbers.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white border border-border rounded-2xl shadow-card p-6 md:p-8 space-y-8">
                    <Slider label="Calls you miss a week" display={count(calls, 'call')} min="1" max="30" value={calls} onChange={set('calls')}
                        help="On the tools, driving, after hours, or when you're already on a call." />
                    <Slider label="Your average job value" display={pounds(jobValue)} min="50" max="5000" step="50" value={jobValue} onChange={set('jobValue')}
                        help="Use a typical job, not your biggest one." />
                    <Slider label="Missed callers you'd have won" display={`${winRate}%`} min="10" max="70" step="5" value={winRate} onChange={set('winRate')}
                        help="Not every caller books. Keeping this under half keeps it honest." />
                </div>

                <div className="bg-gradient-to-br from-dark via-[#2D1B69] to-primary rounded-2xl p-6 md:p-8 text-white flex flex-col">
                    <div className="grid grid-cols-2 gap-4 mb-6" aria-live="polite">
                        <div>
                            <p className="text-white/80 text-sm mb-1">Lost a year</p>
                            <p className="font-display text-4xl md:text-5xl">{pounds(lossYear)}</p>
                        </div>
                        <div>
                            <p className="text-white/80 text-sm mb-1">Lost a month</p>
                            <p className="font-display text-4xl md:text-5xl">{pounds(lossMonth)}</p>
                        </div>
                    </div>
                    <p className="text-white/80 text-sm leading-relaxed border-t border-white/20 pt-4 mb-6">
                        {count(callsYear, 'missed call')} over {WORKING_WEEKS} working weeks × {winRate}% = {count(jobsYear, 'job')} × {pounds(jobValue)} = {pounds(lossYear)} a year.
                    </p>
                    <p className="leading-relaxed mb-8">
                        An AI voice agent with 24/7 cover is {pounds(plan.price)} a month.{' '}
                        {lossMonth <= plan.price
                            ? "On these numbers you'd be losing less than it costs, so it may not be worth it on recovered work alone."
                            : `At ${pounds(jobValue)} a job, ${count(jobsToCover, 'saved job')} a month ${jobsToCover === 1 ? 'covers' : 'cover'} it.`}
                    </p>
                    <div className="mt-auto">
                        <Button href="/pricing" variant="secondary-light" className="w-full bg-white !text-primary hover:!bg-white/90 !border-transparent">See Plans &amp; Pricing</Button>
                    </div>
                </div>
            </div>

            <p className="text-center text-sm text-text-light mt-6">
                Illustrative only, based on the numbers you enter. It doesn't promise results.
            </p>
        </div>
    );
}
