import Button from '../ui/Button';
import { chatbot, bookingUrl } from '../../data/pricing';
import { trackPlanSelected } from '../../utils/tracking';
import { ChatWidgetIcon } from '../svg/LandingIcons';

export default function ChatbotCard() {
    return (
        <div className="bg-white rounded-3xl p-8 border border-border grid md:grid-cols-2 gap-8">
            <div>
                <div className="flex items-center gap-3 mb-3">
                    <ChatWidgetIcon className="w-7 h-7 text-primary shrink-0" />
                    <h3 className="text-2xl font-bold text-dark">{chatbot.name}</h3>
                </div>
                <p className="text-sm text-text leading-relaxed mb-6">{chatbot.description}</p>
                <p>
                    <span className="text-[2.75rem] font-display leading-none text-dark">£{chatbot.price}</span>
                    <span className="text-sm font-medium text-text-light">/month</span>
                </p>
                <p className="text-sm font-medium text-text mt-2 mb-6">+ one-off setup {chatbot.setup}</p>
                <Button
                    href={bookingUrl(chatbot)}
                    variant="secondary"
                    onClick={() => trackPlanSelected(chatbot.name, chatbot.price)}
                    aria-label="Book a call about the AI Chatbot"
                >
                    Book a Call
                </Button>
            </div>
            <ul className="space-y-3.5">
                {chatbot.features.map(feature => (
                    <li key={feature} className="flex gap-3 text-sm leading-relaxed">
                        <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 bg-primary/10 text-primary">✓</span>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
