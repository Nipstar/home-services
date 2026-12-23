import ProblemTemplate from '../../components/layout/ProblemTemplate';

export default function VoicemailDead() {
    return (
        <ProblemTemplate
            slug="voicemail-killing-your-trade-business"
            title="Why Voicemail Is Killing Your UK Trade Business Leads"
            description="Most callers with an urgent job won't wait for the beep. Learn why voicemail is costing your trade business thousands, and how AI can fix it instantly."
            overline="THE DEATH OF THE BEEP"
            h1="Voicemail is Dead. And It's Killing Your Business."
            introHighlight="When was the last time you happily left a voicemail? Exactly. Your customers hate it just as much as you do."
            paragraphs={[
                "Think about what you do when you ring a business and get 'Please leave a message after the tone'. Plenty of people just hang up, and your customers are no different.",
                "Why? Because we live in an instant world. If a customer is ringing you, they've got a problem they want solved right now. A voicemail tells them 'I am busy and I might ring you back later tonight, or maybe tomorrow, or maybe never.'",
                "So what do they do? They go straight back to Google and dial the next plumber, builder, or sparky on the list. They will keep ringing down the list until a human (or something that sounds like one) actually answers the phone.",
                "The craziest part? You're still paying the marketing costs to get your phone to ring. You paid Checkatrade, or you paid for your van signwriting, or you spent time building your reputation. The phone rang. You did the hard part. And then you lost the lead to the beep."
            ]}
            bulletPoints={[
                "A caller who hangs up leaves you nothing to go on: no name, no job, sometimes no number",
                "The next firm on the list is one tap away, so there's little reason to wait for you",
                "Voicemail creates double the work: you have to listen to it, take notes, and then play phone tag trying to ring them back. Here's how [AI answering compares with voicemail](/compare/ai-vs-voicemail)",
                "Someone with water coming through the ceiling wants a person now, not a callback tonight"
            ]}
        />
    );
}
