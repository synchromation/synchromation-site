import type { Metadata } from 'next';

const CONTACT_EMAIL = 'hello@synchromation.com';
const LAST_UPDATED = '11 December 2026';
const LINK_CLASS_NAME = 'text-accent hover:text-accent/80 transition-colors duration-200';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Synchromation collects, uses and protects personal information sent through this website.',
  openGraph: {
    title: 'Privacy Policy | Synchromation',
    description:
      'How Synchromation collects, uses and protects personal information sent through this website.',
    url: 'https://synchromation.com/privacy',
  },
  alternates: {
    canonical: '/privacy',
  },
};

type PolicySectionProps = {
  title: string;
  children: React.ReactNode;
};

function PolicySection({ title, children }: PolicySectionProps) {
  return (
    <section>
      <h2 className="text-2xl font-medium text-primary mb-4">{title}</h2>
      <div className="space-y-4 text-foreground leading-relaxed">{children}</div>
    </section>
  );
}

export default function Privacy() {
  return (
    <div className="min-h-screen">
      <section className="py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-light text-primary mb-6">Privacy Policy</h1>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              How we handle the personal information you share with us
            </p>
            <p className="text-sm text-muted mt-4">Last updated: {LAST_UPDATED}</p>
          </div>

          <div className="space-y-12">
            <PolicySection title="Who we are">
              <p>
                Synchromation Limited (&ldquo;Synchromation&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is an
                iOS development consultancy based in London, United Kingdom. We are the controller of
                the personal information described in this policy.
              </p>
              <p>
                You can contact us about anything in this policy at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS_NAME}>
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </PolicySection>

            <PolicySection title="Information we collect">
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="font-medium">When you use the contact form:</strong> your name,
                  email address, company (if you give it), the project type, budget range and
                  timeline you select, and whatever you write in your message.
                </li>
                <li>
                  <strong className="font-medium">When you email us:</strong> your email address and
                  the contents of your message.
                </li>
                <li>
                  <strong className="font-medium">When you visit this site:</strong> our hosting
                  provider processes technical details of each request, such as your IP address,
                  browser type and the page requested, to deliver the site and keep it secure. When
                  you submit the contact form we also use your IP address, briefly and without
                  storing it, to limit repeated submissions.
                </li>
              </ul>
              <p>This site does not use analytics, advertising or tracking cookies.</p>
            </PolicySection>

            <PolicySection title="How we use it">
              <ul className="list-disc pl-6 space-y-2">
                <li>To reply to your enquiry and discuss your project.</li>
                <li>To prepare a proposal or quote if you ask for one.</li>
                <li>To keep a record of our correspondence with you.</li>
                <li>To protect this site and the contact form from abuse.</li>
              </ul>
              <p>We do not sell your information or add you to a mailing list.</p>
            </PolicySection>

            <PolicySection title="Our legal basis">
              <p>Under UK data protection law we rely on:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  your consent, given on the contact form, to us contacting you about your enquiry;
                </li>
                <li>
                  taking steps at your request before entering into a contract, where your enquiry
                  is about working with us;
                </li>
                <li>
                  our legitimate interests in answering messages sent to us, keeping records of our
                  correspondence and keeping this site secure.
                </li>
              </ul>
            </PolicySection>

            <PolicySection title="Who we share it with">
              <p>We use two service providers to run this site and our email:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Vercel, which hosts this website.</li>
                <li>
                  Google, which provides our email (Google Workspace), where enquiries are delivered
                  and stored.
                </li>
              </ul>
              <p>
                They handle your information only to provide those services to us. We do not share
                it with anyone else unless the law requires us to.
              </p>
            </PolicySection>

            <PolicySection title="Transfers outside the UK">
              <p>
                These providers may process information outside the United Kingdom. Where they do,
                it is protected by safeguards recognised under UK data protection law, such as
                adequacy regulations or approved contractual clauses.
              </p>
            </PolicySection>

            <PolicySection title="How long we keep it">
              <p>
                We keep enquiries and the correspondence that follows for up to two years after our
                last contact with you. If we go on to work together, we keep the records we need for
                the contract, and for accounting and legal purposes, for as long as the law
                requires.
              </p>
            </PolicySection>

            <PolicySection title="Your rights">
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>ask for a copy of the information we hold about you;</li>
                <li>ask us to correct information that is wrong or incomplete;</li>
                <li>ask us to delete your information;</li>
                <li>ask us to restrict how we use it, or object to our using it;</li>
                <li>ask for your information in a form you can pass to another organisation;</li>
                <li>withdraw your consent at any time.</li>
              </ul>
              <p>
                To use any of these rights, email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS_NAME}>
                  {CONTACT_EMAIL}
                </a>
                . We will reply within one month.
              </p>
              <p>
                If you are unhappy with how we have handled your information, you can complain to
                the{' '}
                <a
                  href="https://ico.org.uk/make-a-complaint/"
                  className={LINK_CLASS_NAME}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Information Commissioner&apos;s Office
                </a>
                .
              </p>
            </PolicySection>

            <PolicySection title="Changes to this policy">
              <p>
                We may update this policy from time to time. The date at the top of the page shows
                when it was last changed.
              </p>
            </PolicySection>
          </div>
        </div>
      </section>
    </div>
  );
}
