import Button from './Button';

export default function MiniPricingCard() {
    return (
        <div className="bg-gradient-to-r from-primary/5 to-primary-light/5 rounded-2xl p-6 md:p-8 border border-primary/10 text-center">
            <p className="font-display text-2xl md:text-3xl text-dark mb-2">Your AI Receptionist</p>
            <p className="text-text mb-6">
                From <strong className="text-dark">£97/month</strong> with 24/7 cover and 120 minutes included, plus one-off setup from <strong className="text-dark">£497</strong>. Setup is free if you commit to 12 months.
            </p>
            <Button href="/pricing" variant="primary">
                See Plans &amp; Pricing &rarr;
            </Button>
            <p className="text-xs text-text-light mt-3">Monthly rolling &middot; 30 days' notice &middot; Live in 24 to 48 hours</p>
        </div>
    );
}
