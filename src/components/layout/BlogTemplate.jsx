import { Link } from 'react-router-dom';
import SEOHead from './SEOHead';
import SectionWrapper from '../ui/SectionWrapper';
import { article, breadcrumbs, founderRef, graph } from '../../data/schema';

// Posts are plain h2, p, ul and a tags, styled here.
const ARTICLE_STYLES = [
    'text-lg text-text leading-relaxed',
    '[&_p]:mb-6',
    '[&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-dark [&_h2]:leading-tight [&_h2]:mt-12 [&_h2]:mb-4',
    '[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-3',
    '[&_strong]:text-dark',
    '[&_a]:text-primary [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-primary-dark'
].join(' ');

const formatDate = (date) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function BlogTemplate({ post, children }) {
    const path = `/blog/${post.slug}`;
    const schema = graph(
        breadcrumbs(['Blog', '/blog'], [post.title, path]),
        article({ type: 'BlogPosting', headline: post.title, description: post.excerpt, path, published: post.date, modified: post.updated, author: founderRef })
    );

    return (
        <>
            <SEOHead
                title={post.seoTitle}
                description={post.excerpt}
                path={path}
                ogType="article"
                schema={schema}
            />

            <article>
                {/* Article Header */}
                <SectionWrapper bg="soft" className="pt-24 lg:pt-32 pb-16 text-center border-b border-border">
                    <div className="max-w-4xl mx-auto">
                        <Link to="/blog" className="inline-flex items-center gap-2 text-primary hover:text-dark transition-colors font-semibold mb-8">
                            &larr; Back to all articles
                        </Link>

                        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-6">
                            <span className="text-sm font-bold px-3 py-1 bg-white border border-border text-dark rounded-full tracking-wide uppercase">
                                {post.category}
                            </span>
                            <span className="text-sm text-text-light">{post.readTime}</span>
                            <span className="text-sm text-text-light">&bull;</span>
                            <span className="text-sm text-text-light">
                                Updated {formatDate(post.updated)}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-dark mb-8 leading-tight">
                            {post.title}
                        </h1>
                        <p className="text-text">
                            By <Link to="/about" className="text-primary font-semibold hover:text-primary-dark transition-colors">{post.author}</Link>, founder of Antek Automation
                        </p>
                    </div>
                </SectionWrapper>

                {/* Article Content */}
                <SectionWrapper bg="white">
                    <div className={`max-w-3xl mx-auto ${ARTICLE_STYLES}`}>
                        {children}
                    </div>

                    {/* Author */}
                    <div className="max-w-3xl mx-auto mt-16 flex flex-col sm:flex-row items-start gap-6 border border-border rounded-2xl p-8">
                        <img src="/andy-norman.webp" alt="Andy Norman" width="80" height="80" loading="lazy" className="w-20 h-20 rounded-full object-cover shrink-0" />
                        <div>
                            <p className="font-bold text-dark mb-2">Written by Andy Norman</p>
                            <p className="text-text leading-relaxed">
                                Andy founded Antek Automation after 30+ years in technology, and builds AI voice agents for UK trades. Antek is a Certified Retell Gold Partner. <Link to="/about" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark transition-colors">More about Andy</Link>
                            </p>
                        </div>
                    </div>

                    {/* CTA Box inside article */}
                    <div className="max-w-3xl mx-auto mt-8 bg-surface-accent border border-primary/20 p-8 rounded-2xl text-center">
                        <h2 className="text-2xl font-display text-dark mb-4">You did the hard work to get the phone ringing. Let AI answer it.</h2>
                        <p className="text-text mb-6">Stop missing the leads you just learned how to generate. Plans from £97 a month plus setup.</p>
                        <Link to="/pricing" className="inline-block bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-dark transition-colors">
                            See Plans & Get Started
                        </Link>
                    </div>
                </SectionWrapper>
            </article>
        </>
    );
}
