import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Section } from "@/components/layout/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: `Refunds and cancellations for plans, SMS packages and projects from ${site.legal.tradeName}.`,
  alternates: { canonical: "/refund" },
};

const L = site.legal;

export default function RefundPage() {
  return (
    <LegalPage title="Refund & Cancellation Policy" effective="20 November 2026">
      <Section title="1. Who we are">
        <p>
          This policy applies to services provided by {L.tradeName} (&ldquo;Leadsndeals&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;), {site.contact.address}, India. It should be read together with our{" "}
          <Link className="underline" href="/terms">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link className="underline" href="/privacy">
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="2. Monthly plans (WhatsApp chatbot and automation)">
        <ul className="list-disc space-y-2 pl-5">
          <li>Our Starter, Advance and Premium plans are prepaid monthly subscriptions.</li>
          <li>
            You can cancel at any time. Your plan stays active until the end of the current billing period and will not renew
            after that.
          </li>
          <li>We do not refund the current or any past billing period, including for partial use.</li>
          <li>
            If you cancel within 7 days of your first-ever payment and we have not yet set up your WhatsApp Business API
            account, bot flows or templates, you can ask for a full refund of that first payment.
          </li>
        </ul>
      </Section>

      <Section title="3. Direct SMS packages">
        <ul className="list-disc space-y-2 pl-5">
          <li>SMS credits are prepaid and are non-refundable once they have been added to your account.</li>
          <li>Unused credits stay valid for the period stated in your package.</li>
          <li>If an SMS fails because of a fault on our side, we will add matching credits back to your account.</li>
        </ul>
      </Section>

      <Section title="4. Websites, mobile apps, CRM integrations and custom workflows">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Custom work is billed according to your agreed quotation, usually with an advance payment followed by milestone
            payments.
          </li>
          <li>
            <b>Before work starts:</b> if you cancel, the advance is refunded after deducting any costs we have already paid on
            your behalf, such as domains, hosting or licences.
          </li>
          <li>
            <b>After work starts:</b> payments for completed milestones are non-refundable. If you cancel partway through, you
            pay for work done up to the cancellation date, and we hand over the completed work once that is paid.
          </li>
          <li>
            Third-party purchases made for your project, such as domains, hosting, themes, plugins and app store fees, are
            non-refundable.
          </li>
        </ul>
      </Section>

      <Section title="5. Third-party and usage charges">
        <p>These charges are passed through at cost and are non-refundable:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>WhatsApp conversation charges billed according to Meta&apos;s rates</li>
          <li>AI usage charges for chatbots and voice replies</li>
          <li>Telecom, DLT registration and payment gateway fees</li>
        </ul>
      </Section>

      <Section title="6. Setup and onboarding fees">
        <p>
          One-time setup or onboarding fees, including WhatsApp Business API setup and template approval, are non-refundable
          once setup has started.
        </p>
      </Section>

      <Section title="7. How to request a cancellation or refund">
        <p>
          Email{" "}
          <a className="underline" href={`mailto:${site.contact.email}`}>
            {site.contact.email}
          </a>{" "}
          or WhatsApp us at {site.contact.phones[0]} with:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>your name and registered phone number or email</li>
          <li>the plan or service, and your payment reference or invoice number</li>
          <li>the reason for your request</li>
        </ul>
        <p>We will acknowledge your request within 2 working days and give you a decision within 5 working days.</p>
      </Section>

      <Section title="8. Refund timeline">
        <p>
          Approved refunds are credited to the original payment method within 5–7 working days. Your bank or card provider may
          take a few extra days to show the credit. GST is refunded or adjusted according to applicable law.
        </p>
      </Section>

      <Section title="9. Service suspension by us">
        <p>
          If we end a service because of a serious breach of our Terms, non-payment or a platform provider&apos;s decision
          (for example, Meta restricting your WhatsApp number), no refund is due for the current period. If we end a service
          for reasons that are our own fault, we will refund the unused part of your prepaid amount.
        </p>
      </Section>

      <Section title="10. Contact">
        <p>
          {L.tradeName}
          <br />
          {site.contact.address}
          <br />
          Phone / WhatsApp: {site.contact.phones[0]} · Email:{" "}
          <a className="underline" href={`mailto:${site.contact.email}`}>
            {site.contact.email}
          </a>
          <br />
          Mon–Sat, 10 AM – 5 PM IST
        </p>
      </Section>
    </LegalPage>
  );
}
