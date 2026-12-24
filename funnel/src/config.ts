/*
 * Everything you'd want to change without touching page code.
 * Leave a value empty ("") and the part of the page that needs it simply
 * doesn't show, so the funnel works today and fills in as you add things.
 */
export const config = {
  /** Meta pixel "The rollout". The subscribe page fires Subscribe, like beehiiv did. */
  metaPixelId: "2051633398755508",

  /** The iClosed event the booking calendar shows. */
  iclosedUrl: "https://app.iclosed.io/e/Phlo/the-rollout",

  /**
   * The VSL on /sprint. An .mp4 URL (an R2 public bucket works well), plus an
   * optional poster image and .vtt captions. Empty = the page runs without it.
   */
  vsl: {
    // Since 25 Oct /sprint runs the same video as /sprint2, to test it for a
    // week on the subscriber traffic. Empty these three to go back to the
    // Xero clip.
    src: "/assets/vsl/vsl-v4.mp4",
    poster: "/assets/vsl/vsl-v2-poster.jpg",
    captions: "/assets/vsl/vsl-v4.vtt",
  },

  /**
   * /sprint2: the same page with Daniel's video in the hero, linked from the
   * newsletter.
   */
  sprint2Vsl: {
    // v4 is take 2 with only the LinkedIn sidebar blurred and the "It's $300 a
    // month" sentence cut out (48.03-49.37s of v3) for the $500 price. The v2
    // poster still fits; v4 captions are shifted to match.
    src: "/assets/vsl/vsl-v4.mp4",
    poster: "/assets/vsl/vsl-v2-poster.jpg",
    captions: "/assets/vsl/vsl-v4.vtt",
  },

  /** The 90-second "what to expect on the call" video on /booked. */
  expectationsVideo: {
    src: "",
    poster: "",
  },

  /**
   * The Black Friday offer on /black-friday: The Rollout Workshop, three
   * months paid once. For Cyber Monday, move endsAt, endsLabel and endsShort.
   */
  blackFriday: {
    /** The Stripe Payment Link for the offer. Empty = the buttons book a free call instead. */
    payUrl: "https://buy.stripe.com/aFa4gyfJvbbDgGXg6G2wU0c",
    price: "$999 + GST",
    /** Three months at the usual monthly price. */
    was: "$1,500",
    saving: "$501",
    after: "$500 + GST a month",
    /** When the price ends. After this the page says so and stops offering it. */
    endsAt: "2026-11-27T23:59:00+11:00",
    endsLabel: "Friday 27 November, 11:59pm Sydney time",
    endsShort: "Friday 27 November",
    /** When the courses open in the portal. Buyers can sign in and book calls straight away. */
    coursesOpen: "Friday 27 November",
    /**
     * The video at the top of the page. For now it is the /sprint video, which
     * talks about the monthly tutoring ("we talk twice a month", "the first
     * call is free"). Swap in a Black Friday recording when there is one; an
     * empty src hides the video box.
     */
    vsl: {
      src: "/assets/vsl/vsl-v4.mp4",
      poster: "/assets/vsl/vsl-v2-poster.jpg",
      captions: "/assets/vsl/vsl-v4.vtt",
    },
  },

  /**
   * The proposal page on /tutoring, sent to people after a call. The price is
   * the monthly tutoring plan, taken through Stripe.
   */
  tutoring: {
    /** The Stripe Payment Link: $500 a month, GST added at checkout. */
    payUrl: "https://buy.stripe.com/fZu8wO1SF2F7aiz1bM2wU0a",
    price: "$500",
    withGst: "$550",
    /**
     * New clients pay more from this moment. The page then shows the new price
     * and books a call instead of taking $500, until nextPayUrl is filled in.
     */
    risesAt: "2027-02-01T00:00:00+11:00",
    risesLabel: "1 February 2027",
    nextPrice: "$750",
    nextWithGst: "$825",
    nextPayUrl: "",
    /**
     * One line per tutoring client, by the day they joined; `to` is the day
     * they stopped. Checked in Stripe on `checkedOn`. The page counts these and
     * draws them, so add a line when someone joins, add `to` when they leave,
     * and move `checkedOn`. No names here: this repo is public.
     */
    retention: {
      checkedOn: "2026-12-24",
      clients: [
        { from: "2026-09-27", to: "2026-11-15" },
        { from: "2026-10-20" },
        { from: "2026-10-26" },
        { from: "2026-10-26" },
        { from: "2026-10-31" },
        { from: "2026-11-02" },
        { from: "2026-11-10" },
        { from: "2026-11-10" },
        { from: "2026-11-10" },
        { from: "2026-11-15" },
        { from: "2026-11-17" },
        { from: "2026-11-19", to: "2026-12-19" },
        { from: "2026-11-20" },
        { from: "2026-11-24" },
        { from: "2026-11-25" },
        { from: "2026-11-30" },
        { from: "2026-12-01" },
        { from: "2026-12-03" },
        { from: "2026-12-08" },
        { from: "2026-12-14" },
        { from: "2026-12-16" },
        { from: "2026-12-17" },
        { from: "2026-12-17" },
      ] as { from: string; to?: string }[],
    },
    /**
     * Client case studies on YouTube. The first is the video at the top; the
     * rest show under "More client stories". One with no youtubeId stays
     * hidden, so add it here first and fill the id in once it's public.
     */
    videos: [
      {
        youtubeId: "ZOszU8uXrfg",
        thumbnail: "/assets/case-studies/accountant-47-minutes.jpg",
        title: "A three-way budget in 47 minutes, not six hours",
        who: "Chris, partner at a 10-person accounting firm",
        length: "5 min",
      },
    ],
    /**
     * Glen's case study, in place of the picture on his card. It plays the file
     * from this site until youtubeId is filled in, then plays from YouTube.
     */
    glenVideo: {
      youtubeId: "",
      src: "/assets/case-studies/architect-ads.mp4",
      thumbnail: "/assets/case-studies/architect-ads.jpg",
      title: "An architect's first Meta ads, set up with Claude",
    },
  },

  /** Daniel's LinkedIn profile, e.g. https://www.linkedin.com/in/... */
  linkedinUrl: "https://www.linkedin.com/in/daniel--hay/",

  /**
   * A mobile number people can text "confirmed" to after booking, in
   * international format, e.g. +61400000000. Empty hides that step.
   */
  textNumber: "",

  /** A square photo of Daniel (from his beehiiv author profile). Survey and booking page. */
  danielPhoto: "/assets/daniel.webp",

  /**
   * The profile card at the top of the survey. Keep the counts true: LinkedIn
   * showed 2,225 followers on 12 Oct 2026. Empty hides that count.
   */
  profile: {
    name: "Daniel Hay",
    headline: "Founder of The Rollout · Sydney, Australia",
    subscribers: "5,000+",
    linkedinFollowers: "2,200+",
  },
} as const;
