import { memo } from 'react';

export default memo(function ReviewCard({ author, source, quote }) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-card relative border border-border">
            {/* Decorative Quote Mark */}
            <span className="absolute top-4 left-6 font-display text-primary/15 text-7xl leading-none select-none">
                &ldquo;
            </span>

            <div className="relative z-10 flex flex-col h-full">
                <div className="flex gap-1 mb-6 mt-4" role="img" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-warning" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                </div>

                <p className="text-text leading-relaxed italic mb-8 flex-grow">"{quote}"</p>

                <div className="mt-auto flex flex-wrap gap-y-2 items-center justify-between border-t border-border pt-6">
                    <div className="font-semibold text-dark">{author}</div>
                    <div className="text-xs font-medium bg-surface-soft text-text-light px-3 py-1.5 rounded-full">
                        via {source}
                    </div>
                </div>
            </div>
        </div>
    );
});
