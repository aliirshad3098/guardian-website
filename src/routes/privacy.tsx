import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy - Parhez" },
      {
        name: "description",
        content:
          "What Parhez and Parhez Partner keep on your phone, what they send, who receives it, what your partner can see, and how to delete your data.",
      },
      { property: "og:title", content: "Privacy policy - Parhez" },
      { property: "og:url", content: "https://guardian.pk/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://guardian.pk/privacy" }],
  }),
  component: PrivacyPage,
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

function PrivacyPage() {
  return (
    <main className="mx-auto max-w-[760px] px-5 py-14 md:px-8 md:py-24">
      <span className="eyebrow">Last updated 19 December 2026</span>
      <h1 className="mt-5 text-[clamp(34px,4.6vw,52px)] leading-[1.08] tracking-[-0.03em]">
        Privacy policy
      </h1>
      <p className="mb-10 mt-6 text-[17px] leading-relaxed text-ink-muted">
        This policy covers the Parhez app, the Parhez Partner app and this website. Most checks
        happen on your phone. Some features need to send a little information out, and this page
        says what, to whom and why.
      </p>

      <Section title="What stays on your phone">
        <List
          items={[
            "Your browsing and search history. We do not collect either one.",
            "The list of blocked sites. Parhez looks sites up in the copy on your phone first.",
            "The AI model that checks whether a search is for adult content.",
            "Your Parhez password.",
          ]}
        />
      </Section>

      <Section title="Checking sites that are not on our list">
        <p>
          No list can hold every adult site. When protection is on and a site is opened in a
          supported browser, Parhez first checks the list on your phone. If the site is not on it,
          Parhez may ask Cloudflare&apos;s family filter whether the site is known for adult content
          or malware.
        </p>
        <List
          items={[
            <>
              {b("What is sent:")} only the site&apos;s name, such as example.com. Not the page, the
              full address, what you typed or your Parhez account.
            </>,
            <>
              {b("What Cloudflare can also see:")} your internet (IP) address, as with any internet
              request.
            </>,
            <>
              {b("What is left out:")} sites on our list, a set of common trusted services, and
              names used only inside your home network.
            </>,
            <>
              {b("How it is sent:")} over an encrypted connection. The answer is kept on your phone
              for a short time so the same site is not asked about again each time.
            </>,
          ]}
        />
        <p>
          We do not receive or keep these checks. Cloudflare explains how it handles them in its{" "}
          <a
            className={link}
            href="https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/"
            target="_blank"
            rel="noreferrer"
          >
            public DNS resolver privacy notice
          </a>
          .
        </p>
        <p>
          Opening any site also needs a normal address lookup. Parhez uses your network&apos;s own
          lookup service for this, and public ones from Google, Cloudflare or OpenDNS when it does
          not answer.
        </p>
      </Section>

      <Section title="Optional online AI check">
        <p>
          Searches are checked by the AI model on your phone. If you choose to add your own Google
          Gemini key, searches the phone is unsure about, and some addresses opened in your browser,
          are also sent to Google for a second check. If you do not add a key, they are not sent.
          Turning off AI detection in the app stops this. Google&apos;s own{" "}
          <a
            className={link}
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
          >
            privacy policy
          </a>{" "}
          applies to what it receives.
        </p>
      </Section>

      <Section title="If you use an account or a partner">
        <p>Connecting an accountability partner needs an account. We then store on our servers:</p>
        <List
          items={[
            "Your email address and the name you choose to show.",
            "Who you are connected with, and since when.",
            "Whether protection, and each permission it needs, is on or off.",
            "For each block: the time, the general type of content and which part of Parhez blocked it. Not the site and not the search.",
            "Attempts to weaken protection, and requests to change it with the partner's answers.",
            "The names of the apps installed on the protected phone, so the partner can choose app limits.",
            "App limits, schedules, weekly reports and streaks.",
            "Identifiers used to send notifications and to recognise your phone.",
          ]}
        />
        <p>
          Your partner can see this information about the protected phone. Your partner cannot see
          the sites you visit, what you search for or what you type in other apps.
        </p>
      </Section>

      <Section title="Permissions">
        <List
          items={[
            <>
              {b("Local VPN:")} checks the names of sites opened in supported browsers. It runs on
              your phone and does not send your browsing through a server of ours.
            </>,
            <>
              {b("Accessibility:")} reads address bars and search fields to check them, notices
              blocked apps and reels, and guards the settings that turn protection off. What it
              reads is used on the phone, except for the optional online AI check above.
            </>,
            <>
              {b("Usage access:")} tells Parhez which app is open and for how long, for app limits.
            </>,
            <>
              {b("Device admin, display over other apps and battery:")} make Parhez harder to
              remove, show the lock screen and keep it running.
            </>,
          ]}
        />
      </Section>

      <Section title="Services we use">
        <List
          items={[
            <>
              {b("Google Firebase:")} accounts, the partner information above, notifications, app
              settings and crash reports. Crash reports hold technical details about the fault and
              the phone, and we do not add your name or email.
            </>,
            <>{b("Cloudflare:")} runs our server and the family filter.</>,
            <>
              {b("Google:")} supplies the on-phone translation files, and receives the optional AI
              check if you add a key.
            </>,
            <>
              {b("Vercel:")} hosts this website and counts visits to its pages. This is separate
              from the apps and does not include what you do in them.
            </>,
            <>
              {b("GitHub, Supabase and file delivery services:")} supply updated lists and files.
              They see a download request and your IP address, not your activity.
            </>,
          ]}
        />
        <p>
          These companies may handle information outside Pakistan. We do not sell your information,
          show ads or use it for advertising.
        </p>
      </Section>

      <Section title="Keeping and deleting your data">
        <p>
          Partner information is kept while your account exists. You can delete your account in the
          app under Profile. This removes your account, your connections and their history from our
          servers. If a partner is protecting your phone, that connection has to be ended first.
          Information kept only on the phone is removed when you uninstall the app.
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          If what we collect or who receives it changes, we will update this page and its date. For
          questions or to ask about your data, write to{" "}
          <a className={link} href="mailto:support@guardian.pk">
            support@guardian.pk
          </a>
          .
        </p>
      </Section>
    </main>
  );
}
