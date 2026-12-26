import type { ExperienceItem } from "./types";

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Elevate Fitness",
    role: "Software Engineer (Part-time)",
    period: "Dec 2025 - Aug 2026",
    description: [
      "It was me and one other engineer working on Movynn, a fitness booking app made with React Native. Between the App Store and the Play Store we got to 500+ downloads (most of them on the App Store) and about 100 people using it every month.",
      "A valid payment signature does not mean you have the money. I made sure Razorpay (it handled our payments) had actually captured the right amount before we confirmed a booking.",
    ],
    textLinks: [
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/movynn/id6767674156",
      },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=elevate.fitness.movynn",
      },
    ],
    featured: true,
    figure: "movynn",
  },
  {
    company: "Voltek AI",
    role: "Software Engineer (Part-time)",
    period: "Oct 2024 - Aug 2026",
    description: [
      "I was in charge of the frontend (Next.js) for Nanoloy’s battery research dashboard.",
      "Looking up a material took anywhere between 3 and 20 seconds (painful). I moved the process data into three indexed PostgreSQL tables and got it down to under 500 ms.",
    ],
    textLinks: [{ label: "Nanoloy", href: "https://www.nanoloy.com/" }],
    featured: true,
  },
  {
    company: "Columbia Software Solutions",
    role: "Software Engineer (Student organisation)",
    period: "Oct 2026 - Present",
    description: [
      "I am working on a site for Santa’s Knights. You will be able to find a free martial arts class in New York City on it and sign up for one.",
      "I have a test where 30 people go after the last 3 spots in a class at the same time. 3 get in, 27 go on the waitlist.",
    ],
    textLinks: [
      {
        label: "test",
        href: "https://github.com/columbiasoftwaresolutions/santas-knights-events/commit/719ea12e6b70dab760df3cd60b2416982a0ce058",
      },
    ],
    featured: true,
    figure: "registration",
  },
  {
    company: "Columbia University",
    role: "Incoming Teaching Assistant, Discrete Mathematics",
    period: "Spring 2027",
    description: [],
  },
  {
    company: "Columbia University",
    role: "Teaching Assistant, AI in Context",
    period: "Fall 2026",
    description: [
      "I held office hours, graded coursework and led discussions for a class of about 180 students.",
    ],
    featured: true,
    compact: true,
  },
  {
    company: "Centre for Interdisciplinary AI, FLAME University",
    role: "Research Assistant",
    period: "Jan 2024 - May 2025",
    description: [
      "I set up the GPU server we shared at FLAME and made sure everyone could run their own experiments on it.",
      "I also worked on getting the satellite data into our models and training them for Weather4Cast in 2024 and 2025.",
    ],
  },
  {
    company: "Space Applications Centre, ISRO",
    role: "Research Intern, Scientific Research and Training Division",
    period: "May 2023 - Aug 2023",
    description: [
      "I trained ConvLSTMs to predict rain from INSAT-3D satellite images, on a cluster with no internet access.",
    ],
    featured: true,
    compact: true,
  },
  {
    company: "National Federation of the Blind Maharashtra",
    role: "Project Solutions Intern",
    period: "May 2024 - Sep 2024",
    description: [
      "I built a Raspberry Pi prototype that identified objects and gave students directions. We got to try it out at the Jagriti School for Blind Girls.",
      "I compared more than 10 object detection models to see how accurate they were and how much memory they needed on the Pi.",
    ],
  },
  {
    company: "FLAME Q Centre",
    role: "Peer Tutor",
    period: "Sep 2022 - Apr 2025",
    description: [
      "I tutored about seven students a year, one on one, in programming, mathematics and quantitative economics.",
    ],
  },
  {
    company: "Sportskeeda",
    role: "Golf Content Writer",
    period: "Aug 2023 - Oct 2023",
    description: ["For a couple of months I wrote about golf."],
  },
  {
    company: "FLAME Mathematical Modelling Centre",
    role: "Student Researcher",
    period: "Oct 2022 - Apr 2023",
    description: [
      "I generated more examples of the less common classes in our datasets using genetic algorithms and variational autoencoders.",
    ],
  },
  {
    company: "Analyse India",
    role: "Technical Intern",
    period: "May 2022 - Aug 2022",
    description: [
      "I wrote Python scripts to collect and clean up data from Google Finance and Yahoo Finance for companies listed on the NSE.",
      "I also backtested trading strategies and set up alerts for candlestick patterns in MetaStock.",
    ],
  },
  {
    company: "SNEHA",
    role: "IT/IM Intern",
    period: "Apr 2022 - Jun 2022",
    description: [
      "I went through the networks at three of SNEHA’s offices in Mumbai and drew up a diagram of how everything was connected.",
    ],
  },
];
