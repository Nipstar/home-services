import { Link } from 'react-router-dom';
import BlogTemplate from '../../components/layout/BlogTemplate';
import { blogPosts } from '../../data/blog';

export default function GoogleBusinessProfile() {
    const post = blogPosts.find(p => p.id === 'google-business-profile');

    return (
        <BlogTemplate post={post}>
            <p>If you run a local trade business in the UK, your Google Business Profile (GBP) can matter as much as your website. It's often the first thing local customers see, and it's what Google shows in the map results near the top of the page.</p>

            <p>Google says local results depend mainly on <a href="https://support.google.com/business/answer/7091?hl=en" target="_blank" rel="noopener noreferrer">relevance, distance and prominence</a>. You can't move your van closer to every customer, but you can work on the other two.</p>

            <h2>1. Title and Accuracy (NAP)</h2>
            <p>Your business name on GBP must match your actual trading name. Do not stuff keywords like "John Smith Plumber Oxford". It's against Google's rules and can get a profile suspended. Make sure your Name, Address, and Phone Number (NAP) are the same across your website, Facebook and Yell.com. Google says complete, accurate details make a business more likely to show up in local results.</p>

            <h2>2. Categories are Crucial</h2>
            <p>Choose your primary category very carefully. If you do 80% boiler repairs, your primary category should be "Heating Engineer" (or similar), not just "Plumber". Add secondary categories for the other services you offer, like "Bathroom Remodeller".</p>

            <h2>3. The Review Engine</h2>
            <p>Good reviews help your business stand out, and Google counts them towards prominence. Getting them is hard because customers forget, so make asking automatic.</p>
            <ul>
                <li>Send a text message link to your review page soon after you finish the job, while it's fresh.</li>
                <li>Explain why it helps: "As a small local business, your review genuinely helps me feed my family."</li>
                <li>Always reply to reviews (even negative ones). Google recommends it, and future customers read the replies.</li>
            </ul>

            <h2>4. Photos Win Trust</h2>
            <p>Don't use stock photos of pristine, American-style kitchens if you're a builder in Leeds. Take genuine, well-lit photos of your work. Upload a mix of:</p>
            <ul>
                <li>Before and after shots</li>
                <li>Your branded van</li>
                <li>You and your team (people buy from people)</li>
            </ul>

            <h2>Don't Waste the Calls It Brings In</h2>
            <p>A good profile makes the phone ring. If nobody answers, the customer goes back to the map and taps the next firm, and all that work helps someone else. It's worth knowing <Link to="/missed-calls-costing-tradesmen-money">what a missed call costs</Link>.</p>
            <p>If you can't get to the phone on site, a <Link to="/after-hours-calls-tradesmen">call answering service for tradesmen</Link> can pick up, take the job details and book the work.</p>
        </BlogTemplate>
    );
}
