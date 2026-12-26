import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${site.name}`,
  description: `Privacy policy for ${site.name}: what data we collect, how cookies and Google AdSense advertising are used, and how to contact us.`,
  alternates: { canonical: `${site.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 22 September 2026</p>

      <div className="mt-8 space-y-8 leading-relaxed text-slate-600">
        <section>
          <h2 className="text-xl font-bold text-slate-900">1. What this site does</h2>
          <p className="mt-2">
            {site.name} ({site.url}) provides free online tools such as calculators,
            counters and converters. All tools run entirely in your web browser — the
            numbers and text you enter are processed on your own device and are never
            sent to our servers, stored, or shared.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">2. Information we collect</h2>
          <p className="mt-2">
            We do not require accounts and we do not collect personal information
            through the tools themselves. Like most websites, our hosting provider may
            automatically log basic technical data (such as IP address, browser type and
            pages visited) for security and reliability purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">3. Cookies and advertising</h2>
          <p className="mt-2">
            We use Google AdSense to display advertisements, which keeps {site.name}{" "}
            free to use. Google and its partners use cookies to serve ads based on your
            prior visits to this and other websites.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to
              serve ads based on your visit to our site and/or other sites on the
              internet.
            </li>
            <li>
              You may opt out of personalised advertising by visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-700 hover:underline"
              >
                Google Ads Settings
              </a>
              .
            </li>
            <li>
              You can also learn how Google uses data when you use our partners&apos;
              sites or apps at{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-700 hover:underline"
              >
                policies.google.com/technologies/partner-sites
              </a>
              .
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">4. Analytics</h2>
          <p className="mt-2">
            We may use privacy-respecting analytics to understand which tools are
            popular so we can improve them. We do not use analytics to identify
            individual visitors.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">5. Children&apos;s privacy</h2>
          <p className="mt-2">
            Our tools are general-purpose and not directed at children under 13. We do
            not knowingly collect personal information from children.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">6. Changes to this policy</h2>
          <p className="mt-2">
            We may update this policy from time to time. The &quot;last updated&quot;
            date at the top will always reflect the latest version.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">7. Contact us</h2>
          <p className="mt-2">
            If you have questions about this privacy policy, contact us at{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="font-medium text-emerald-700 hover:underline"
            >
              {site.contactEmail}
            </a>{" "}
            or via our{" "}
            <a href="/contact" className="font-medium text-emerald-700 hover:underline">
              contact page
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
