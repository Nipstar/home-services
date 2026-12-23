import Button from '../ui/Button';
import { plans, bookingUrl } from '../../data/pricing';
import { trackPlanSelected } from '../../utils/tracking';
import { SoloTraderIcon, BusyOperationIcon, GrowingTeamIcon } from '../svg/LandingIcons';

const planIcons = {
    starter: SoloTraderIcon,
    standard: BusyOperationIcon,
    pro: GrowingTeamIcon,
};

export default function PlanCards() {
    return (
        <div className="grid lg:grid-cols-3 gap-6">
            {plans.map((plan) => {
                const dark = plan.highlighted;
                const PlanIcon = planIcons[plan.id];

                return (
                    <div
                        key={plan.id}
                        className={`relative rounded-3xl p-8 text-left flex flex-col ${dark ? 'bg-dark text-white border border-primary' : 'bg-white border border-border'}`}
                    >
                        {plan.badge && (
                            <div className="absolute -top-4 inset-x-0 flex justify-center">
                                <span className="bg-gradient-to-r from-primary to-primary-light text-white text-xs font-bold uppercase tracking-widest py-1.5 px-6 rounded-full shadow-cta">
                                    {plan.badge}
                                </span>
                            </div>
                        )}

                        <div className="flex items-center gap-3 mb-3">
                            <PlanIcon className={`w-7 h-7 ${dark ? 'text-white/70' : 'text-primary'}`} />
                            <h3 className={`text-2xl font-bold ${dark ? 'text-white' : 'text-dark'}`}>{plan.name}</h3>
                        </div>
                        <p className={`mb-6 text-sm ${dark ? 'text-white/80' : 'text-text'}`}>{plan.description}</p>

                        <div className="mb-6">
                            <span className={`text-[2.75rem] font-display leading-none ${dark ? 'text-white' : 'text-dark'}`}>
                                {plan.price ? `£${plan.price}` : 'Contact us'}
                            </span>
                            {plan.price && (
                                <span className={`text-sm font-medium ${dark ? 'text-white/80' : 'text-text-light'}`}>/month</span>
                            )}
                            <p className={`text-sm font-medium mt-2 ${dark ? 'text-white/80' : 'text-text'}`}>
                                {plan.setup ? `+ one-off setup ${plan.setup}` : 'Setup and monthly price quoted for you'}
                            </p>
                            {plan.setup && (
                                <p className={`text-sm mt-1 ${dark ? 'text-white/80' : 'text-text'}`}>or free setup if you commit to 12 months</p>
                            )}
                        </div>

                        <Button
                            href={bookingUrl(plan)}
                            onClick={() => trackPlanSelected(plan.name, plan.price)}
                            className="w-full mb-8"
                            aria-label={`Book a call about the ${plan.name} plan`}
                        >
                            Book a Call
                        </Button>

                        <ul className={`space-y-3.5 flex-grow ${dark ? 'text-white/90' : ''}`}>
                            {plan.features.map(feature => (
                                <li key={feature} className="flex gap-3 text-sm leading-relaxed">
                                    <span className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 ${dark ? 'bg-primary-light/20 text-primary-light' : 'bg-primary/10 text-primary'}`}>✓</span>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <p className={`mt-6 text-xs font-medium ${dark ? 'text-white/80' : 'text-text-light'}`}>
                            Monthly rolling · 30 days' notice
                        </p>
                    </div>
                );
            })}
        </div>
    );
}
