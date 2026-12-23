import { PhoneIcon, MicrophoneIcon, CalendarIcon, ClockIcon, ShieldIcon, CoinIcon } from '../components/svg/FeatureIcons';

export const features = [
    {
        heading: 'Answers Every Call, Instantly',
        iconBgClass: 'bg-[#F0EBFF]',
        icon: PhoneIcon,
        description: "Your AI picks up in under a second. No engaged tone. No answerphone. No 'Sorry I missed your call' text three hours later. Every single caller gets answered, first ring."
    },
    {
        heading: 'Sounds Like a Real Person',
        iconBgClass: 'bg-[#ECFDF5]',
        icon: MicrophoneIcon,
        description: "Not a robot. Not 'Press 1 for sales.' A proper, natural-sounding voice with a UK accent that chats to your customers like a friendly receptionist. Most callers genuinely can't tell it's AI."
    },
    {
        heading: 'Books Jobs Straight Into Your Diary',
        iconBgClass: 'bg-[#EFF6FF]',
        icon: CalendarIcon,
        description: "Captures the caller's name, number, job details, postcode, and how urgent it is. Sends you a summary by text or email so you can crack on with the job you're already on."
    },
    {
        heading: 'Works 24/7/365',
        iconBgClass: 'bg-[#FFFBEB]',
        icon: ClockIcon,
        description: "Bank holidays. Weekends. 2am emergency callouts. Your AI never sleeps, never goes on holiday, and never asks for a pay rise. It's there when your customers need you — even when you can't be."
    },
    {
        heading: 'Filters Out the Time-Wasters',
        iconBgClass: 'bg-[#FEF2F2]',
        icon: ShieldIcon,
        description: "Cold callers, spam, tyre-kickers asking for free advice — your AI handles them so you don't have to. Only genuine leads get flagged to you."
    },
    {
        heading: 'Costs Less Than a Round of Drinks',
        iconBgClass: 'bg-[#F0FDFA]',
        icon: CoinIcon,
        description: "From £97 a month, or £157 with 24/7 cover. No contracts, no setup fees, cancel anytime. One extra job a month and it's paid for itself ten times over."
    }
];
