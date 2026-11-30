import { PageMeta } from '../components/PageMeta';

export function PrivacyPolicy() {
  return (
    <main className="pt-32 pb-24 relative min-h-screen">
      <PageMeta
        title="Privacy Policy | BMR Inc."
        description="Read how BMR Inc. handles information submitted through its website contact form and how external project services are governed by their own policies."
        path="/privacy-policy"
      />
      <div className="absolute inset-0 bg-[#050505] -z-10" />
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-b from-[#0047FF]/10 to-transparent blur-[150px] -z-10 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <span className="text-xs font-semibold tracking-[0.15em] text-[#0047FF] uppercase mb-4 block">Legal / Privacy</span>
        <h1 className="text-4xl md:text-6xl font-medium text-white tracking-tight mb-6">Privacy Policy</h1>
        <p className="text-sm text-[#666666] mb-12">Last updated: November 30, 2026</p>

        <div className="space-y-10 text-[#929292] font-light leading-relaxed">
          <section>
            <h2 className="text-xl text-white font-medium mb-3">1. About this policy</h2>
            <p>This policy explains how BMR Inc. handles information when you visit this website or contact us. It applies to the BMR Inc. website and its enquiry form. Products and services linked from this website may operate separately and may publish their own privacy notices.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">2. Information you provide</h2>
            <p>When you use the contact form, you may provide your name, email address, subject, and message. Please do not include passwords, payment-card details, government identity numbers, or other sensitive information in a general enquiry.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">3. Technical information</h2>
            <p>When the website is delivered, hosting, network, and security providers may process standard technical request information such as IP address, browser and device details, request time, and requested pages. Such processing may be needed to deliver, maintain, and protect the website.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">4. How information is used</h2>
            <p>Information submitted through the contact form is used to receive, review, and respond to your enquiry, and to help prevent abuse of the contact service. Technical information may be used by infrastructure providers to operate and secure the website.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">5. Service providers and external links</h2>
            <p>The website relies on hosting and contact-processing infrastructure to operate. Those providers may process information as necessary to provide their services. Links to UmeTVChat, TeslaFieldAI, EarthWeatherChannel, or third-party websites take you to services that may have separate operators, policies, and data practices. Review their notices before using them.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">6. Retention and security</h2>
            <p>Enquiry information should be retained only for as long as reasonably needed to handle the request, maintain relevant records, address misuse, or meet applicable obligations. Appropriate technical and organizational safeguards are used for the website and its connected services, but no internet transmission or storage method can be guaranteed completely secure.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">7. Your choices and requests</h2>
            <p>You may contact us to ask about personal information you submitted through this website or to request correction or deletion where applicable. We may need to verify the request and may retain information where required for legitimate operational or legal reasons.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">8. Changes and contact</h2>
            <p>This policy may be updated as the website and its services change. For privacy questions, contact <a href="mailto:support.bmrinc@gmail.com" className="text-white hover:text-[#0047FF] transition-colors">support.bmrinc@gmail.com</a>.</p>
          </section>
        </div>
      </div>
    </main>
  );
}