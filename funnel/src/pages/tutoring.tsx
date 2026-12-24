import "../index.css";

import * as React from "react";
import { ArrowDown, ArrowRight, Check, Play } from "lucide-react";

import { ClaudeSetup } from "@/components/claude-setup";
import { LinkedInMark } from "@/components/linkedin-mark";
import { StayRing } from "@/components/stay-ring";
import { ProjectGrid, STORIES_LINKEDIN_COUNT, STORIES_REVIEW_COUNT, Stars } from "@/components/projects";
import { CtaLink, PageColumn, SiteFooter, SiteHeader, mountPage } from "@/components/site";
import { config } from "@/config";
import { attribution, currentState } from "@/lib/funnel";
import { cn } from "@/lib/utils";
import { initPixel, trackPixel, trackPixelCustom } from "@/lib/pixel";

/*
 * The proposal page: what Daniel sends someone after a call, in place of a
 * written proposal. His email covers their own business; this covers the rest:
 * what tutoring is, proof it works, the price, and a Stripe checkout.
 *
 * The Stripe link, price, price-rise date and videos live in config.tutoring.
 */

const plan = config.tutoring;
type CaseStudy = (typeof plan.videos)[number];
const VIDEOS: CaseStudy[] = plan.videos.filter((video) => Boolean(video.youtubeId));

function TutoringPage() {
  const state = React.useMemo(() => currentState(), []);
  const preview = new URLSearchParams(window.location.search).has("preview") || import.meta.env.DEV;
  const risen = Date.now() >= new Date(plan.risesAt).getTime();
  const price = risen ? plan.nextPrice : plan.price;
  const withGst = risen ? plan.nextWithGst : plan.withGst;
  const [leadVideo, ...moreVideos] = VIDEOS;

  React.useEffect(() => {
    initPixel({ email: state.email, firstName: state.name, phone: state.phone });
    trackPixelCustom("TutoringView");
  }, [state]);

  const cta = React.useMemo(() => {
    const saved = state.utm && Object.keys(state.utm).length ? state.utm : attribution().utm;
    const utm = Object.keys(saved).length
      ? saved
      : { utm_source: "the-rollout", utm_medium: "proposal", utm_campaign: "tutoring" };
    const payUrl: string = risen ? plan.nextPayUrl : plan.payUrl;
    return payUrl
      ? { pays: true, href: withParams(payUrl, utm), label: "Start tutoring" }
      : { pays: false, href: withParams("/sprint", utm), label: "Book a free call to get started" };
  }, [risen, state]);

  const onCta = () => {
    trackPixelCustom(cta.pays ? "TutoringCheckout" : "TutoringCall");
    if (cta.pays) trackPixel("InitiateCheckout", { value: Number(price.slice(1)), currency: "AUD" });
  };

  return (
    <>
      <PageColumn className="sm:max-w-[960px]">
        <SiteHeader />

        <section className="mt-9 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:items-center sm:gap-x-10">
          <div>
            <h1 className="text-[2rem] font-bold sm:text-[2.75rem]">A tutor for AI in your business</h1>
            <p className="mt-3 text-muted-foreground sm:text-lg">
              We get on a video call twice a month. You pick a job that eats your week, we share screens,
              and we set Claude up to do it on your own files. You learn how it works as we go.
            </p>
            <CtaLink href="#start" className="mt-5">
              See the plan <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </CtaLink>
          </div>
          {leadVideo ? <VideoCard video={leadVideo} /> : null}
        </section>

        <dl className="mt-10 grid divide-y rounded-md border bg-card sm:grid-cols-2 sm:divide-y-0">
          <div className="flex items-center gap-5 px-5 py-6 sm:col-span-2 sm:gap-8 sm:border-b sm:px-8">
            <StayRing percent={plan.stayRate.percent} />
            <div className="flex flex-col">
              <dt className="order-last mt-2 text-sm text-muted-foreground sm:text-base">
                {plan.stayRate.percent}% of clients stay each month, on average since {plan.stayRate.since}. It&apos;s
                month to month, so they can cancel any time.
              </dt>
              <dd className="font-serif text-2xl leading-tight font-bold sm:text-[2rem]">
                There&apos;s a reason our clients stay
              </dd>
            </div>
          </div>
          <Stat value="5.0 stars" label={`from ${STORIES_REVIEW_COUNT} client reviews, ${STORIES_LINKEDIN_COUNT} of them on LinkedIn`}>
            <span className="flex items-center gap-2">
              <Stars small />
              <LinkedInMark className="h-4 w-4 text-[#0a66c2]" />
            </span>
          </Stat>
          <Stat className="sm:border-l" value="4 hrs to 30 min" label="a week on staff expense claims, for a Sydney bookkeeper">
            <span className="block space-y-1.5" aria-hidden="true">
              <span className="block h-2 rounded-full bg-muted" />
              <span className="block h-2 w-[12.5%] rounded-full bg-primary" />
            </span>
          </Stat>
        </dl>

        <section className="mt-14">
          <SectionHeading>What we set up together</SectionHeading>
          <p className="max-w-[44rem] text-muted-foreground">
            Claude is like an eager intern on day one: smart, but it can&apos;t see your business yet. It
            needs three things.
          </p>
          <ClaudeSetup />
        </section>

        {moreVideos.length ? (
          <section className="mt-14">
            <SectionHeading>More client stories</SectionHeading>
            <div className="grid gap-6 sm:grid-cols-2">
              {moreVideos.map((video) => (
                <VideoCard key={video.youtubeId} video={video} />
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-14">
          <SectionHeading>What it&apos;s done for other businesses</SectionHeading>
          <p className="mb-5 flex items-center gap-2 text-sm">
            <Stars small /> <strong>5.0</strong>
            <span className="text-muted-foreground">from {STORIES_REVIEW_COUNT} client reviews</span>
          </p>
          <ProjectGrid preview={preview} stories glenMedia={<VideoPlayer video={plan.glenVideo} />} />
        </section>

        <section id="start" className="mt-14 scroll-mt-6">
          <SectionHeading>Ready to start?</SectionHeading>
          <div className="grid gap-6 rounded-md border-2 border-primary bg-card px-5 py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-x-10 sm:px-7 sm:py-7">
            <div>
              <p className="font-serif text-xl font-bold">One-on-one tutoring</p>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
                <span className="font-serif text-[2.75rem] leading-none font-bold">{price}</span>
                <span className="text-muted-foreground">+ GST a month</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {withGst} including GST. Month to month, cancel any time.
              </p>
              <CtaLink href={cta.href} onClick={onCta} className="mt-4">
                {cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </CtaLink>
              {risen ? null : (
                <p className="mt-3 text-sm">
                  For new clients, the price goes up to {plan.nextPrice} + GST on {plan.risesLabel}.
                </p>
              )}
            </div>
            <ul className="space-y-2.5">
              {INCLUDED.map((item) => (
                <li key={item.title} className="flex gap-3 text-[0.9375rem]">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    <strong>{item.title}.</strong> <span className="text-muted-foreground">{item.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-14">
          <SectionHeading>Questions</SectionHeading>
          <div className="divide-y rounded-md border bg-card">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group px-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium">
                  {faq.q}
                  <span
                    aria-hidden="true"
                    className="text-xl leading-none text-primary transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-4 text-[0.9375rem] text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-4 text-[0.9375rem] text-muted-foreground">
            Something else? Just reply to my email.
          </p>
        </section>
      </PageColumn>
      <SiteFooter />
    </>
  );
}

const INCLUDED = [
  { title: "Two one-hour video calls a month", body: "Just you and me, working on your own files." },
  { title: "A real job each time", body: "You pick it, and we set Claude up to do it while you watch." },
  { title: "Help between calls", body: "Email me when you get stuck." },
  { title: "Everything we set up is yours", body: "It lives in your own Claude account, so you keep it if you cancel." },
];

const FAQS = [
  {
    q: "What happens after I pay?",
    a: "I'll email you to book your first call. Bring one job you'd love to hand over, and we'll start there.",
  },
  {
    q: "What else do I need?",
    a: "Your own paid Claude plan, which you pay Anthropic for directly. We'll work out which one suits you on the first call.",
  },
  {
    q: "Do I need to be technical?",
    a: "No. If you can share your screen and describe how you do a job today, that's enough.",
  },
  {
    q: "What if I need something bigger built?",
    a: "I make a simple working version first. If you like it, you get a fixed price for each feature, with a deposit to start. It's separate from tutoring, and there's no obligation.",
  },
];

type Playable = { youtubeId: string; src?: string; thumbnail: string; title: string };

/** A video that loads once they press play: from YouTube, or a file on this site. */
function VideoPlayer({ video }: { video: Playable }) {
  const [playing, setPlaying] = React.useState(false);
  return (
    <div className="relative aspect-video overflow-hidden bg-card">
      {!playing ? (
        <button
          type="button"
          aria-label={`Play video: ${video.title}`}
          onClick={() => {
            setPlaying(true);
            trackPixelCustom("TutoringVideoPlay");
          }}
          className="group absolute inset-0 cursor-pointer"
        >
          <img src={video.thumbnail} alt="" width={1280} height={720} className="h-full w-full object-cover" />
          <span className="absolute inset-0 flex items-end justify-center pb-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-105">
              <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
            </span>
          </span>
        </button>
      ) : video.youtubeId ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <video
          src={video.src}
          poster={video.thumbnail}
          aria-label={video.title}
          controls
          autoPlay
          playsInline
          className="absolute inset-0 h-full w-full bg-black"
        />
      )}
    </div>
  );
}

/** A YouTube case study, with its caption. */
function VideoCard({ video }: { video: CaseStudy }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-md border">
        <VideoPlayer video={video} />
      </div>
      <figcaption className="mt-2.5 text-sm">
        <strong>{video.title}</strong>
        <span className="block text-muted-foreground">
          {video.who} &middot; {video.length}
        </span>
      </figcaption>
    </figure>
  );
}

function Stat({
  value,
  label,
  className,
  children,
}: {
  value: string;
  label: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col px-5 py-4", className)}>
      <dt className="order-last text-sm text-muted-foreground">{label}</dt>
      <dd>
        <span className="font-serif text-2xl leading-tight font-bold">{value}</span>
        <span className="mt-2.5 mb-2.5 block">{children}</span>
      </dd>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3.5 text-2xl font-bold sm:text-[1.75rem]">{children}</h2>;
}

/** Add tracking tags to a link without dropping the ones it already has. */
function withParams(href: string, params: Record<string, string>) {
  const url = new URL(href, window.location.origin);
  for (const [key, value] of Object.entries(params)) {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.origin === window.location.origin ? `${url.pathname}${url.search}` : url.toString();
}

mountPage(TutoringPage);
