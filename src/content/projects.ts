// Project card content. Do not add claims beyond what the owner has
// verified. `result` and `image` are optional. `links.paper` is a PDF served from public/, currently
// only on talk-to-robot; it opens in a new tab rather than downloading,
// so a reader can skim it without committing a file to their machine.

export type Project = {
  id: string
  // URL name: /projects/<slug>/. Unlike `id`, it may differ from the anchor id.
  slug: string
  title: string
  // Plain-English one-liner shown directly under the title.
  summary: string
  // One line shown on the collapsed card. `metric` is a substring of it, set in mono.
  outcome: string
  metric?: string
  problem: string
  contribution: string
  stack: string[]
  result?: string
  links: { github?: string; demo?: string; live?: string; paper?: string }
  // `src` is the largest variant and the fallback; `srcSet` lists the cropped
  // WebP widths (480, 640 where the crop is wider, plus the largest the crop supports). width/height are the
  // intrinsic size of `src`. `tone` is the screenshot's own ground: only 'light' ones are dimmed in dark theme.
  image?: {
    src: string
    width: number
    height: number
    alt: string
    srcSet?: string
    // A 4:3 crop of the same capture for phones (below md), where the 16:10 one
    // would shrink its text too far. Only featured projects with a cropped capture have one.
    mobileSrcSet?: string
    tone: 'light' | 'dark'
  }
  // The only chart is the Talk-to-Robot tier chart, drawn from tokens by TierChart instead of an <img>.
  chart?: { alt: string }
  featured: boolean
  context?: string
  // Exact award wording, shown on the project page and in its structured data.
  award?: string
}

export const projects: Project[] = [
  {
    id: 'coverage-keeper',
    slug: 'coverage-keeper',
    title: 'Coverage Keeper',
    summary: 'Photograph a Medicaid letter and see what it asks for, when it is due, and who to call.',
    // Sources: the coverage-keeper README evaluation table (prompt v7, test
    // split, mean of 3 runs): deadline correct 11 + 7 + 2 + 4 = 24 of 24.
    outcome: 'Got the deadline right on 24 of 24 test letters and won the AI in Healthcare track',
    metric: '24 of 24',
    problem:
      'Most people who lost Medicaid when renewals restarted after the pandemic lost it over paperwork, not eligibility: KFF counted 69% of disenrollments as procedural. A missed letter can end coverage.',
    // Roles from the repo's merged pull requests, by author.
    contribution:
      'Built in a team of three for the Solix AI Hackathon 2026, then extended. I built the interface, the rules for Washington, Oregon, California, Nevada and Arizona, English and Spanish support, the eval scoring and the security audit fixes. Woosik Kim built the letter reader backend and multi-page reading; Waleed Alghaithi built the rate limiter and the doctor-note draft.',
    stack: ['Next.js', 'TypeScript', 'Claude API', 'zod', 'Vitest', 'Playwright', 'Vercel'],
    result:
      'The deadline was right on all 24 test letters in each of three runs, including 2 written in Spanish and 4 Nevada letters the prompt work had never seen, with zero guardrail hits.',
    links: {
      github: 'https://github.com/AdityaJadhav17/coverage-keeper',
      live: 'https://coverage-keeper.vercel.app',
    },
    // The result screen in the laptop layout (the repo's docs/assets/screenshots/portfolio-result-desktop.png,
    // 1440 x 900 at 2x, mocked letter), cropped to the summary, due date and checklist.
    image: {
      src: '/coverage-keeper-1100.webp',
      srcSet:
        '/coverage-keeper-480.webp 480w, /coverage-keeper-640.webp 640w, /coverage-keeper-960.webp 960w, /coverage-keeper-1100.webp 1100w',
      mobileSrcSet:
        '/coverage-keeper-m-480.webp 480w, /coverage-keeper-m-640.webp 640w, /coverage-keeper-m-780.webp 780w, /coverage-keeper-m-1080.webp 1080w',
      width: 1100,
      height: 688,
      alt: "Coverage Keeper's result screen: a plain summary of the letter, the due date Feb 15, 2027 with 57 days left beside the highlighted line it was read from, and a checklist of papers to send",
      tone: 'light',
    },
    featured: true,
    context: 'Team of 3: with Woosik Kim and Waleed Alghaithi',
    award: 'Winner, AI in Healthcare track, Solix AI Hackathon 2026',
  },
  {
    id: 'watchtower',
    slug: 'watchtower',
    title: 'WatchTower',
    summary: 'A lightweight tool that shows web teams the errors, slowdowns and user activity on their live site.',
    outcome: 'Led 11 engineers to a deployed SDK, ingest API and live dashboard',
    metric: '11 engineers',
    problem:
      'Web teams need lightweight production visibility for JS errors, latency, and user activity without a heavyweight vendor agent.',
    contribution:
      'I led UCSD CSE 110 Team 09 as team lead and Scrum Master, and was the technical lead for CI/CD and architecture. My own code is the CI pipeline with Jest and Playwright, the Clerk sign-in, and the check that scopes every dashboard read to its signed-in user. My teammates built most of the SDK, the dashboards and the Postgres storage.',
    stack: ['JavaScript', 'Node.js', 'Supabase', 'Clerk', 'Jest', 'Playwright', 'Render'],
    result:
      'A deployed browser SDK, ingest API and live dashboard. In a security review after the course I found three access-control holes in my own code and closed them, each with a regression test.',
    image: {
      src: '/watchtower-light-1100.webp',
      srcSet:
        '/watchtower-light-480.webp 480w, /watchtower-light-640.webp 640w, /watchtower-light-680.webp 680w, /watchtower-light-960.webp 960w, /watchtower-light-1100.webp 1100w',
      mobileSrcSet:
        '/watchtower-light-m-480.webp 480w, /watchtower-light-m-640.webp 640w, /watchtower-light-m-780.webp 780w',
      width: 1100,
      height: 688,
      alt: "WatchTower's Production health page, with a percentage score for each of availability, errors, latency, signal and feedback",
      tone: 'light',
    },
    links: {
      github: 'https://github.com/cse110-sp26-group09/Watchtower-Course-Project',
      live: 'https://cse110-sp26-group09.github.io/Watchtower-Course-Project/',
    },
    featured: true,
    // Owner, 2026-10-06: he led 11 engineers. "11-person team" contradicted that, so the team size is not stated.
    // 2026-11-11: the owner re-confirmed this wording after the README's 11-member role table was raised.
    context: 'UC San Diego course project (CSE 110)',
  },
  {
    id: 'travel-agntcy',
    slug: 'travel-agntcy',
    title: 'TravelAGNTCY',
    summary: 'A travel planner where separate AI agents for flights, hotels and activities work together on one plan.',
    outcome: "Won Cisco's AGNTCY track at SANDHacks 2026, with responses ~40% faster",
    metric: '~40%',
    problem:
      'Travel planning spans flights, hotels, and activities, but stitching those sources into a coherent plan is slow and fragmented.',
    contribution:
      "A hackathon team project built on CoffeeAGNTCY, the AGNTCY project's sample multi-agent app, with a LangGraph supervisor, FastAPI services and a React/TypeScript UI. At the event I restructured the messages between the supervisor and the flight, hotel and activity agents. Jingi built a first set of trip planner agents and renamed the interface for travel, and Waleed worked on the model configuration. From September to November 2026 I added the CI pipeline, conversation memory, budgets and chat lifecycle recovery.",
    stack: ['Python', 'FastAPI', 'LangGraph', 'React', 'TypeScript', 'Docker', 'NATS', 'SerpAPI'],
    result:
      "Won Cisco's AGNTCY track at SANDHacks 2026. We timed requests at the event before and after I restructured the agent messages, and responses came back about 40% faster.",
    links: {
      github: 'https://github.com/AdityaJadhav17/Travel-Agntcy',
      demo: 'https://youtu.be/T0EkJ9J_IQU',
    },
    image: {
      src: '/travel-agntcy-light-1100.webp',
      srcSet:
        '/travel-agntcy-light-480.webp 480w, /travel-agntcy-light-640.webp 640w, /travel-agntcy-light-680.webp 680w, /travel-agntcy-light-960.webp 960w, /travel-agntcy-light-1100.webp 1100w',
      mobileSrcSet:
        '/travel-agntcy-light-m-480.webp 480w, /travel-agntcy-light-m-640.webp 640w, /travel-agntcy-light-m-860.webp 860w, /travel-agntcy-light-m-1080.webp 1080w',
      width: 1100,
      height: 688,
      alt: 'TravelAGNTCY agent graph: a Travel Agent supervisor linked to a NATS transport, which links to a Flight Agent, a Hotel Agent and an Activity Agent',
      tone: 'light',
    },
    featured: true,
    context: 'SANDHacks 2026',
    award: "Won Cisco's AGNTCY track at SANDHacks 2026",
  },
  {
    id: 'talk-to-robot',
    slug: 'talk-to-robot',
    title: 'Talk-to-Robot',
    summary: "Tested where a language model goes wrong when it turns spoken robot commands into target positions, separately from the robot's own controller.",
    outcome: 'End-to-end success falls from 98% to 50% while policy success holds at 93 to 100%',
    metric: '98% to 50%',
    problem:
      'Natural-language robot commands fail when spatial grounding is mixed with control, making it hard to see where LLM understanding breaks.',
    contribution:
      // Roles from YangLin14/Talk-to-Robot commit authors (no pull requests; the paper has no contribution statement).
      // The paper sections are Aditya's account, 2026-11-12; git cannot show them.
      "Five-person team study (CSE 190). We built a decoupled LLM grounder and SAC+HER controller in MuJoCo FetchPush-v4, benchmarked a regex baseline against zero-shot, few-shot and chain-of-thought prompting across five instruction tiers, and retrained the controller to test which grounding failures were recoverable. My part was one of the three sets of functional-intent annotations, the final README, the installable package layout, and the paper's sections on the environment and controller and on the five instruction tiers.",
    stack: ['Python', 'Gemini', 'MuJoCo', 'Gymnasium', 'Stable-Baselines3 (SAC + HER)'],
    // Figures are Table 1 of the CSE 190 paper, the baseline evaluation,
    // few-shot variant. Note T3: the paper scores that tier at an 8cm
    // tolerance rather than the 5cm used for T0-T2, because "next to" has no
    // single correct distance, and it says plainly that under 5cm "every
    // single T3 case fails". The near-zero T3 figure that appears in the
    // post-retraining table is that stricter-threshold artefact, which the
    // paper itself calls misleading. Do not quote it as the headline result.
    result:
      'End-to-end success falls from 98% on literal coordinates to 50% on functional intent, while policy success held between 93 and 100%, which places the failures in grounding rather than control. Each tier fails differently rather than degrading smoothly: relative offsets land goals off the table, where a plain regex beat the LLM 85% to 77%; reference objects are off by a consistent 6 cm bias that controller retraining narrowed but did not close; and functional intent is not a coordinate problem at all, since annotators disagreed with each other about as much as the model did.',
    chart: {
      alt: 'Bar chart of end-to-end success by instruction tier: 98.3% on literal coordinates, 93.3% on named regions, 76.7% on relative offsets, 73.3% on reference objects, and 50% on functional intent',
    },
    links: {
      github: 'https://github.com/YangLin14/Talk-to-Robot',
      paper: '/llm-spatial-grounding-paper.pdf',
    },
    featured: true,
    context: 'UC San Diego team project (CSE 190)',
  },
  {
    id: 'theracheck',
    slug: 'theracheck',
    title: 'TheraCheck',
    summary: "Re-orders an insurer's therapist directory so the offices most likely to answer and take new patients come first.",
    // Counts from the live /api/listings for Cigna in each of the six cities, read 2026-12-01: 50 each.
    outcome: 'Ranks 300 Cigna therapist listings across six California cities, with the evidence for each',
    metric: '300',
    problem:
      'Insurer directories list therapists who moved, retired, left the plan or stopped taking new patients, so people looking for care call down the list and reach dead numbers. A 2023 study of California regulator data found about 1 in 3 mental health listings wrong in 2018.',
    // Roles from waleedA13/TheraCheck merged pull requests, by author. Owner, 2026-12-01: the
    // commit history is the source of truth, plus UI planning with Tracy (the issue briefs in #41 and #53).
    contribution:
      "Built in a team of three at SanD Hacks Fall 2026. I built the API routes, the Gemini verifier that reads each listing's evidence, both ElevenLabs voice agents, the Twilio call path with its safety checks, and the CI pipeline, and planned the UI with Tracy Ma. Waleed Alghaithi built the Bright Data collectors and the licence matching; Tracy built the search, results and listing pages.",
    stack: ['Next.js', 'TypeScript', 'Neon Postgres', 'Gemini API', 'Bright Data', 'ElevenLabs', 'Twilio', 'Playwright'],
    result:
      'Live with 300 Cigna listings, 50 in each of six cities, each with a one-line reason and links to its sources. Most still read Unclear because many therapists publish nothing about insurance or openings, and the calls in the demo go to teammates, not offices.',
    links: {
      github: 'https://github.com/waleedA13/TheraCheck',
      live: 'https://theracheck.vercel.app',
    },
    // Capture of the live home page, 1440 x 900 at 2x, taken 2026-12-01. Therapist names and
    // office numbers are blurred in the capture: the poster shows the product, not the people.
    image: {
      src: '/theracheck-1100.webp',
      srcSet:
        '/theracheck-480.webp 480w, /theracheck-640.webp 640w, /theracheck-960.webp 960w, /theracheck-1100.webp 1100w',
      width: 1100,
      height: 688,
      alt: "TheraCheck's home page: the headline Find a therapist who will actually pick up, a search for Cigna in Fresno, the line 14 of 50 Cigna listings in Fresno look reachable, and three listings marked Likely available with names blurred",
      tone: 'light',
    },
    featured: false,
    context: 'Team of 3: with Waleed Alghaithi and Tracy Ma',
  },
  {
    id: 'bayt-qareeb',
    slug: 'bayt-qareeb',
    title: 'Bayt Qareeb',
    summary: 'A map-first housing and roommate finder for Muslim college students, open only to verified .edu students.',
    outcome: 'Won a $200 prize at the MTC x Replit x Manara West Buildathon',
    metric: '$200',
    problem:
      'Students moving to a new campus find housing through scattered group chats, and Muslim students also need details generic listing sites leave out, such as brothers-only or sisters-only houses and a halal kitchen.',
    // Roles from the repo's merged pull requests and commits (see waleedA13/Bayt-Qareeb#30):
    // Aditya #20, #24, #27 and the AI search; Waleed the initial MVP, map UI and CI.
    // Abas's landing design reached the team outside git, so that part is Aditya's account.
    // Never publish the README's judge sign-in.
    contribution:
      'Team project. I moved the app to Supabase Postgres and built the Clerk sign-in that admits only .edu students, the post-a-room flow and the AI search, then reworked the landing page. Waleed Alghaithi built the first version of the app, the map UI and the CI pipeline, and Abas Mohamed designed the first landing page.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Clerk', 'Mapbox', 'Prisma', 'GitHub Actions'],
    result:
      'Live with 80 seed listings around seven California campuses, each checked in CI to sit within 5 miles of a campus.',
    links: {
      github: 'https://github.com/waleedA13/Bayt-Qareeb',
      live: 'https://manara-west.vercel.app',
      demo: 'https://youtu.be/dgyNZPzzhyE',
    },
    // Signed-out capture of the live landing page, 1440 x 900 at 2x, taken 2026-11-10.
    image: {
      src: '/bayt-qareeb-1100.webp',
      srcSet:
        '/bayt-qareeb-480.webp 480w, /bayt-qareeb-640.webp 640w, /bayt-qareeb-960.webp 960w, /bayt-qareeb-1100.webp 1100w',
      width: 1100,
      height: 688,
      alt: "Bayt Qareeb's landing page: the headline A new city should still feel like home over a map of Southern California, a search for a sisters' room near UCI with a halal kitchen, a $1,150 private room in Irvine, and a strip naming UCLA, USC, UCR, UCSD, UCI, UC Davis and Stanford",
      tone: 'light',
    },
    featured: false,
    context: 'Team of 3: with Waleed Alghaithi and Abas Mohamed',
    award: 'Won a $200 prize at the MTC x Replit x Manara West Buildathon',
  },
  {
    id: 'stockroom',
    slug: 'stockroom',
    title: 'Stockroom',
    summary: 'A shared inventory and purchasing app that records who approved what, and when.',
    outcome: '178 integration tests and 11 end-to-end cases gate a seven-job CI pipeline',
    metric: '178',
    problem:
      'Shared inventory and purchase approvals usually live in a spreadsheet, where nobody can reconstruct who approved what, or when.',
    contribution:
      "Built in C# on ASP.NET Core Razor Pages with Entity Framework Core over SQLite. Member and manager roles run through ASP.NET Core Identity, with every permission check resolved against the database rather than trusted from the session, and logout terminating all sessions for an account. Each stock movement carries an audit record with actor, UTC timestamp, quantity change and reason.",
    stack: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQLite', 'xUnit', 'Playwright', 'GitHub Actions'],
    result:
      '178 xUnit integration cases covering business rules, authorization, transactions and race conditions, plus 11 Chromium end-to-end cases, gated by a seven-job pipeline running on Ubuntu and Windows with CodeQL scanning.',
    links: {
      github: 'https://github.com/AdityaJadhav17/Stockroom',
    },
    image: {
      src: '/stockroom-920.webp',
      srcSet: '/stockroom-480.webp 480w, /stockroom-640.webp 640w, /stockroom-680.webp 680w, /stockroom-920.webp 920w',
      width: 920,
      height: 575,
      alt: "Stockroom's History page: a read-only log of purchase request events, each with its time, action, request, item, quantity and stock change",
      tone: 'light',
    },
    featured: false,
  },
  {
    id: 'personal-tracker',
    slug: 'margin',
    title: 'Margin',
    summary: 'One app for deadlines, courses, notes and goals that runs in the browser on my own devices, with no account and no cloud.',
    outcome: 'In daily use since September 2026, with no runtime dependencies beyond React',
    problem:
      'Tracking deadlines, courses, notes and goals usually means either four separate apps or one that wants an account and a server.',
    contribution:
      'A local-first tracker in React 18 and TypeScript on Vite, spanning nine views with all state in localStorage and no requests to any other origin; the only calls it makes are to sync with the laptop that serves it. Deliberately takes no runtime dependencies beyond React and React DOM, so view switching, state management, date handling and charts are hand-written rather than pulled from four libraries.',
    stack: ['React', 'TypeScript', 'Vite', 'Vitest', 'React Testing Library', 'Playwright'],
    result:
      'In daily use since September 2026. Repeating deadlines create successors only on completion, notes can be encrypted, deleting a deadline, step, note or routine line can be undone, and deadlines export to .ics. Covered by Vitest and React Testing Library unit tests and Playwright end-to-end cases that gate deployment.',
    links: {
      github: 'https://github.com/AdityaJadhav17/Margin',
    },
    image: {
      src: '/personal-tracker-840.webp',
      srcSet: '/personal-tracker-480.webp 480w, /personal-tracker-640.webp 640w, /personal-tracker-840.webp 840w',
      width: 840,
      height: 420,
      alt: "Margin's Home view: today's date, one overdue item first, then the coming days with course tags",
      tone: 'light',
    },
    featured: false,
  },
  {
    id: 'sim2real',
    slug: 'synthetic-to-real',
    title: 'Synthetic-to-Real Object Detection',
    summary: 'An object detector trained only on synthetic images, built to work on real photos.',
    outcome: 'Private leaderboard mAP@50 0.9175, public 0.9074',
    metric: '0.9175',
    problem:
      'Models trained only on synthetic images often fail on real photos; this Kaggle challenge measured that sim-to-real gap directly.',
    contribution:
      "Fine-tuned a COCO-pretrained YOLOv8s on the competition's synthetic images, building on the organizers' training, prediction and submission scripts.",
    stack: ['Python', 'PyTorch', 'YOLOv8'],
    // Scores are the competition's leaderboard, read 2026-11-12 without
    // signing in: private 0.91750, public 0.90738. The README's table swaps
    // the two labels. The competition scores mAP@50 and ranks on the private board.
    // No source in the repository records the old "22%" figure, and it has no
    // Albumentations or domain-adaptation code, so those were removed.
    result:
      'mAP@50 of 0.9175 on the private leaderboard, which set the final ranking, and 0.9074 on the public leaderboard.',
    links: {
      github: 'https://github.com/AdityaJadhav17/Synthetic-to-Real-Object-Detection',
      demo: 'https://www.kaggle.com/competitions/synthetic-2-real-object-detection-challenge',
    },
    image: {
      src: '/sim2real-560.webp',
      srcSet: '/sim2real-480.webp 480w, /sim2real-560.webp 560w',
      width: 560,
      height: 280,
      alt: 'Two photos of a Cheerios box side by side, labelled Real and Synthetic, each with a detection box and a 0.99 confidence score',
      tone: 'light',
    },
    featured: false,
    context: 'Kaggle competition',
  },
]
