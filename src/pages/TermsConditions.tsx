import { PageMeta } from '../components/PageMeta';

export function TermsConditions() {
  return (
    <main className="pt-32 pb-24 relative min-h-screen">
      <PageMeta
        title="Terms & Conditions | BMR Inc."
        description="Terms for using the BMR Inc. website, project information, external project links, and website contact services."
        path="/terms-conditions"
      />
      <div className="absolute inset-0 bg-[#050505] -z-10" />
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-b from-[#0047FF]/10 to-transparent blur-[150px] -z-10 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <span className="text-xs font-semibold tracking-[0.15em] text-[#0047FF] uppercase mb-4 block">Legal / Website use</span>
        <h1 className="text-4xl md:text-6xl font-medium text-white tracking-tight mb-6">Terms & Conditions</h1>
        <p className="text-sm text-[#666666] mb-12">Last updated: November 30, 2026</p>

        <div className="space-y-10 text-[#929292] font-light leading-relaxed">
          <section>
            <h2 className="text-xl text-white font-medium mb-3">1. Agreement and scope</h2>
            <p>By accessing the BMR Inc. website, you agree to these terms. They apply to this website and its company, portfolio, and project information. Separate products linked from this website may have additional terms that apply when you use them.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">2. Project information and availability</h2>
            <p>Project descriptions are provided to explain current work and capabilities. Features, providers, availability, and interfaces may change during development. A description on this website is not a guarantee of uninterrupted availability, compatibility, or future delivery.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">3. Acceptable use</h2>
            <p>You agree not to misuse the website, interfere with its operation or security, attempt unauthorized access, submit unlawful or abusive material through the contact form, or use automated methods in a way that disrupts the service.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">4. Intellectual property</h2>
            <p>Unless a page says otherwise, website text, branding, design elements, and original materials are owned by or used with permission by BMR Inc. Third-party names, logos, libraries, and services remain the property of their respective owners. You may not reproduce or commercially exploit BMR materials without permission, except where applicable law allows.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">5. Third-party websites and products</h2>
            <p>This website links to separately hosted projects and external services. BMR Inc. does not control every third-party service, its availability, content, or policies. Your use of those services is subject to their own terms and notices.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">6. Important product limitations</h2>
            <p>AI-generated responses may be incomplete or inaccurate and should be reviewed before being relied upon. Weather maps and forecasts are informational visualizations and are not emergency alerts or a substitute for official meteorological warnings. Communication products may connect you with other users; use their safety tools and avoid sharing sensitive personal information.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">7. Disclaimer and changes</h2>
            <p>The website is provided on an available basis. To the extent permitted by applicable law, BMR Inc. disclaims warranties not expressly stated here. We may update, suspend, or remove website content or features as projects evolve. Nothing in these terms excludes rights that cannot lawfully be excluded.</p>
          </section>
          <section>
            <h2 className="text-xl text-white font-medium mb-3">8. Contact</h2>
            <p>Questions about these terms may be sent to <a href="mailto:support.bmrinc@gmail.com" className="text-white hover:text-[#0047FF] transition-colors">support.bmrinc@gmail.com</a>.</p>
          </section>
        </div>
      </div>
    </main>
  );
}