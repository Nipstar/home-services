import { Link } from 'react-router-dom';
import BlogTemplate from '../../components/layout/BlogTemplate';
import { blogPosts } from '../../data/blog';

export default function CheckatradeVsMyBuilder() {
    const post = blogPosts.find(p => p.id === 'checkatrade-vs-mybuilder');

    return (
        <BlogTemplate post={post}>
            <p>If you're starting out as a tradesman in the UK, or looking to scale up your lead generation, you're inevitably going to look at the big three: Checkatrade, MyBuilder, and Rated People. But which one actually gives you the best return on your hard-earned marketing cash?</p>

            <p>Here's how the three differ and who each one suits. Prices depend on your trade and area and change often, so get a current quote from each before you commit.</p>

            <h2>1. Checkatrade: The Heavyweight</h2>
            <p>Checkatrade is a directory with a monthly membership. You pick your trade, the postcodes you want and how many leads you'd like over the year, and it <a href="https://join.checkatrade.com/" target="_blank" rel="noopener noreferrer">prices your plan on that</a>.</p>
            <ul>
                <li><strong>Pros:</strong> A name most homeowners know. Customers can ring you directly, ask for a quote or book from your profile, and your reviews build up in one place.</li>
                <li><strong>Cons:</strong> You pay every month whether the work comes in or not. In busy areas you're listed next to plenty of other firms, and customers can contact several of you.</li>
                <li><strong>Verdict:</strong> Suits established firms that can carry a monthly cost. Harder going for new starters on a tight budget.</li>
            </ul>

            <h2>2. MyBuilder: Pay as You Go</h2>
            <p>MyBuilder is <a href="https://www.mybuilder.com/tradesperson/register" target="_blank" rel="noopener noreferrer">free to join</a>. Customers post jobs, you say you're interested, and you pay a fee when a customer shortlists you.</p>
            <ul>
                <li><strong>Pros:</strong> No monthly subscription. You choose which jobs to go for. Great for filling gaps in your diary with small, specific jobs.</li>
                <li><strong>Cons:</strong> You're up against other firms on every job, and some customers will go with the cheapest quote. You pay to be shortlisted, not to win the work.</li>
                <li><strong>Verdict:</strong> Good for filling the diary. Track what you spend per job won, not per lead.</li>
            </ul>

            <h2>3. Rated People: The Middle Ground</h2>
            <p>Rated People also works on posted jobs. Homeowners describe the work for free and get quotes back from local trades. Ask what you'd pay per lead and per month before you sign up.</p>
            <ul>
                <li><strong>Pros:</strong> Covers a wide range of trades, and homeowners pay nothing to post, which keeps jobs coming in.</li>
                <li><strong>Cons:</strong> As with any paid lead, some customers won't pick up or won't go ahead. Find out what happens to your money when they don't.</li>
                <li><strong>Verdict:</strong> Worth a trial alongside your other sources, rather than as your only one.</li>
            </ul>

            <h2>The Real Problem with All Three</h2>
            <p>Regardless of which platform you choose, you are playing their game. The reviews and the traffic live on their site, not yours. It's worth building your own Google Business Profile and website, where you own the traffic.</p>
            <p>More importantly, all three reward speed. When several firms get the same job, the one that replies first gets to talk first. If you're up a ladder, that isn't you, and you end up <Link to="/checkatrade-leads-missing-calls">paying for leads you miss</Link>.</p>
            <p>An AI voice agent fills that gap. When a customer rings from a directory, it answers, takes the details and books the job while you carry on working. For online enquiries, look at <Link to="/speed-to-lead-tradesmen">calling new leads back in seconds</Link>.</p>
        </BlogTemplate>
    );
}
