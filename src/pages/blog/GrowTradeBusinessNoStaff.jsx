import { Link } from 'react-router-dom';
import BlogTemplate from '../../components/layout/BlogTemplate';
import { blogPosts } from '../../data/blog';

export default function GrowTradeBusinessNoStaff() {
    const post = blogPosts.find(p => p.id === 'grow-trade-business-no-staff');

    return (
        <BlogTemplate post={post}>
            <p>For most UK tradesmen, the dream is simple: earn a great living, manage your own diary, and avoid dealing with the headache of managing staff. But there's a ceiling to how much a one-man-band can earn purely by trading time for money.</p>

            <p>Eventually, you run out of hours in the day. So how do you increase revenue when you can't work any harder, and you definitely don't want to hire employees?</p>

            <h2>1. The Premium Pricing Pivot</h2>
            <p>If you are fully booked three weeks in advance, your prices may be too low. Try putting them up a little and see what happens to your bookings. You may lose some people who only wanted the cheapest quote, and keep the ones who value good work.</p>
            <p>Done well, you earn the same from fewer jobs, or more from the same number.</p>

            <h2>2. Ruthless Triage of Leads</h2>
            <p>A major drain on your time is driving across town to quote a job, only to find out they have a budget of £500 for a £3,000 project. You must pre-qualify leads before you ever put the key in the van ignition.</p>
            <ul>
                <li>State minimum callout fees clearly on your website.</li>
                <li>Ask for photos via WhatsApp before agreeing to a site visit.</li>
                <li>Standardise prices for common jobs so you don't have to custom-quote everything.</li>
            </ul>

            <h2>3. Automate Your Admin</h2>
            <p>If you spend your evenings typing out invoices on Word, there's a better way. Use software like Tradify, Xero, or QuickBooks to write quotes on site, turn them into invoices and send late payment reminders.</p>

            <h2>4. The "Virtual" Receptionist (AI)</h2>
            <p>The single biggest bottleneck for a sole trader is the telephone. If you're working, you can't answer it. If you answer it, you aren't working.</p>
            <p>A full-time receptionist is a salary plus National Insurance, pension and holiday pay. A traditional answering service costs less, but often just takes a message. Here's how <Link to="/compare/answering-service-prices">answering service prices</Link> compare.</p>
            <p>An AI voice agent covers the phone without the hire. <Link to="/pricing">Plans start from £97 a month</Link> plus setup, and it answers 24/7, books jobs and sorts emergencies from routine work. You keep the freedom of working for yourself, and callers still get an answer.</p>
        </BlogTemplate>
    );
}
