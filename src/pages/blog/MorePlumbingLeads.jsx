import { Link } from 'react-router-dom';
import BlogTemplate from '../../components/layout/BlogTemplate';
import { blogPosts } from '../../data/blog';

export default function MorePlumbingLeads() {
    const post = blogPosts.find(p => p.id === 'more-plumbing-leads');

    return (
        <BlogTemplate post={post}>
            <p>If you're a plumber in the UK, you already know the drill. You sign up to a lead generation platform, pay a monthly fee, and then find out the customer has already booked whoever rang them first.</p>

            <p>It's a race to the bottom, and it burns through your marketing budget. Here are three ways to get more plumbing leads without fighting five other firms for the same job.</p>

            <h2>1. Dominate Your Local Maps (Google Business Profile)</h2>
            <p>When someone has a burst pipe, they don't scroll through 10 pages of search results. They Google "plumber near me" and call the first business that pops up in the map pack that has decent reviews. Your Google Business Profile (GBP) is free. Fill it out completely, add photos of your work weekly, and gently badger every happy customer for a 5-star review.</p>

            <h2>2. Stop Sending Traffic to a 'Dead' Website</h2>
            <p>If you're paying for Google Ads to generate leads, where are you sending them? If they land on a website from 2012 that just has a mobile number and a contact form, many of them will leave.</p>
            <p>You need a clean, mobile-optimised landing page that clearly states:</p>
            <ul>
                <li>Your exact service area</li>
                <li>That you offer emergency callouts (if you do)</li>
                <li>Your Gas Safe registration number</li>
            </ul>

            <h2>3. Answer the Phone Immediately</h2>
            <p>This is the most critical step that plumbers get wrong. You can be the best marketer in your county, but if you don't answer the phone when it rings, you get zero leads.</p>
            <p>Plumbing emergencies are time-sensitive. A customer who gets your voicemail can ring the next plumber in seconds, so <Link to="/voicemail-killing-your-trade-business">voicemail loses you work</Link>. If you are under a sink and can't answer, you are losing leads you paid to generate.</p>
            <p>This is where an <Link to="/ai-voice-agent-for-plumbers">AI receptionist for plumbers</Link> helps. It answers straight away, finds out what the problem is, books the job and texts you the details, while you stay focused on the job in hand.</p>
        </BlogTemplate>
    );
}
