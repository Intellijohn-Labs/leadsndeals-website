import { Languages, LifeBuoy, ShieldCheck, Users } from "lucide-react";
import TextMask from "@/components/motion/TextMask";
import { site } from "@/config/site";

const values = [
  {
    icon: Users,
    title: "One team, end to end",
    text: "We plan, build, launch and support everything ourselves, from the first call to the day your customers start chatting.",
  },
  {
    icon: ShieldCheck,
    title: "Official platforms",
    text: "WhatsApp Business API, TRAI DLT-compliant SMS and trusted payment gateways, so your messages are delivered and your number stays safe.",
  },
  {
    icon: Languages,
    title: "Built for Indian businesses",
    text: "Replies in English, Malayalam, Hindi and more, UPI payments in the chat, and a GST invoice on every order.",
  },
  {
    icon: LifeBuoy,
    title: "Support from real people",
    text: "Reach us on WhatsApp or phone, Mon–Sat 10 AM–5 PM, with 24×7 support on SMS and the Complete plan.",
  },
];

/** About us: who Leadsndeals is and how we work (only facts we can stand behind; no invented numbers). */
export default function About() {
  return (
    <section id="about" data-section="About us" className="relative border-t border-white/[0.06] bg-ink py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand">About us</p>
          <TextMask
            className="display text-[clamp(36px,4.8vw,62px)]"
            lines={["Every enquiry", "deserves a reply."]}
          />
          <p className="mt-6 text-[14px] text-muted">
            {site.legal.tradeName}
            <br />
            {site.legal.locality}, {site.legal.district}, {site.legal.state}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="space-y-5 text-[17px] leading-relaxed text-fg/85">
            <p>
              We&apos;re a Kerala-based team that builds automation for growing businesses: WhatsApp chatbots, Instagram and
              Facebook replies, website assistants, bulk and transactional SMS, online stores, CRM integrations, websites and
              mobile apps.
            </p>
            <p>
              It started with a simple idea. Customers message at all hours, and most businesses lose them by replying late
              or forgetting to follow up. So we build systems that answer in seconds, follow up on their own and hand your team
              only the conversations that are ready to buy.
            </p>
            <p>
              Our own products power the work: <b className="text-fg">WAAU</b> for WhatsApp automation,{" "}
              <b className="text-fg">DirectSMS</b> for bulk and transactional SMS, and <b className="text-fg">CallCall.in</b>{" "}
              for automated voice calls (coming soon). We work with co-operative banks and public institutions, retailers and
              bakeries, clinics, real estate, education, events and travel businesses.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <v.icon className="h-5 w-5 text-brand" strokeWidth={1.8} />
                <div className="mt-3 text-[16px] font-semibold tracking-tight text-fg">{v.title}</div>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
