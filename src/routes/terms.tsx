import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of use - Parhez" },
      {
        name: "description",
        content:
          "The rules for using Parhez and Parhez Partner: what the apps do and do not promise, how Fortress Mode and partners work, and fair use.",
      },
      { property: "og:title", content: "Terms of use - Parhez" },
      { property: "og:url", content: "https://guardian.pk/terms" },
    ],
    links: [{ rel: "canonical", href: "https://guardian.pk/terms" }],
  }),
  component: TermsPage,
});

const link = "text-ink underline underline-offset-4 transition-colors hover:text-accent";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-9">
      <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink md:text-[26px]">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-ink-muted">{children}</div>
    </section>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2.5 pl-5 marker:text-ink-faint">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

const b = (text: string) => <strong className="font-semibold text-ink">{text}</strong>;

function TermsPage() {
  return (
    <main className="mx-auto max-w-[760px] px-5 py-14 md:px-8 md:py-24">
      <span className="eyebrow">Last updated 23 December 2026</span>
      <h1 className="mt-5 text-[clamp(34px,4.6vw,52px)] leading-[1.08] tracking-[-0.03em]">
        Terms of use
      </h1>
      <p className="mb-10 mt-6 text-[17px] leading-relaxed text-ink-muted">
        These terms cover the Parhez app, the Parhez Partner app and this website. By installing or
        using them you agree to these terms. How we handle your information is explained in our{" "}
        <Link className={link} to="/privacy">
          privacy policy
        </Link>
        .
      </p>

      <Section title="What Parhez is">
        <p>
          Parhez helps you block adult content on your Android phone and stay accountable to
          someone you trust. Parhez Partner is the app for that person. Using Parhez on its own does
          not need an account. Connecting a partner does.
        </p>
      </Section>

      <Section title="What Parhez cannot promise">
        <List
          items={[
            "No blocker catches everything. New sites appear every day, and some content may get through.",
            "Some ordinary sites or apps may be blocked by mistake. You can tell us, and you can manage your own block list in the app.",
            "Parhez depends on Android permissions and on how each phone maker builds Android. A phone update or setting can stop part of it from working.",
            "Parhez is a tool to help you. It is not medical or professional treatment.",
          ]}
        />
      </Section>

      <Section title="Settings you lock on purpose">
        <p>
          Some features are made to be hard to undo, because that is what makes them useful in a
          weak moment. Choose them with care.
        </p>
        <List
          items={[
            <>
              {b("Fortress Mode:")} you pick 3, 7, 14 or 30 days. While it is on, protection
              settings cannot be loosened from the phone, and there is no early unlock in the app.
            </>,
            <>
              {b("Partner approval:")} while a partner is connected, turning protection off or
              loosening it waits for your partner to approve.
            </>,
            <>
              {b("Uninstall protection:")} makes Parhez harder to remove from the phone.
            </>,
          ]}
        />
      </Section>

      <Section title="Partners">
        <List
          items={[
            "You choose your partner, and your partner agrees by pairing with you.",
            "Your partner can see what our privacy policy lists, such as whether protection is on and how many blocks happened. Not the sites you visit or what you search for.",
            "A partner's answer is their own choice. We do not check or reverse it.",
            "Either of you can end the connection in the app. The app explains any waiting time or approval this needs.",
          ]}
        />
      </Section>

      <Section title="Using Parhez fairly">
        <p>Use Parhez only on a phone that is yours, or with the clear agreement of its user.</p>
        <List
          items={[
            "Do not install it on someone else's phone to watch them in secret.",
            "Do not try to break, copy or resell the apps, or to get into other people's accounts.",
            "Do not use our servers in a way that harms them or other users.",
          ]}
        />
        <p>We may close an account that breaks these rules.</p>
      </Section>

      <Section title="Your account">
        <p>
          Keep your sign-in details to yourself. You can delete your account in the app under
          Profile. If a partner is protecting your phone, that connection has to be ended first.
        </p>
      </Section>

      <Section title="Responsibility">
        <p>
          We work hard to keep Parhez reliable, but the apps are provided as they are. As far as the
          law allows, we are not responsible for loss or harm caused by content Parhez did not
          block, by something it blocked by mistake, or by a setting you chose to lock.
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          We may update the apps and these terms. If the terms change in a way that matters, we will
          update this page and its date. For questions, write to{" "}
          <a className={link} href="mailto:support@guardian.pk">
            support@guardian.pk
          </a>
          .
        </p>
      </Section>
    </main>
  );
}
