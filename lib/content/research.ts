import type { ResearchItem } from "./types";

export const RESEARCH: ResearchItem[] = [
  {
    title:
      "Precipitation Nowcasting Using ConvLSTM with INSAT-3D Satellite Data Over the Indian Subcontinent",
    year: "2026",
    citationAuthors: "Jeet Shah, Kaushik Gopalan, and Bipasha Paul Shukla",
    kind: "paper",
    summary:
      "I presented this paper at CVIP 2025 at IIT Ropar. Springer published it online on 22 December 2026 (Part IV, CCIS 2927, pp. 338–350).",
    links: [
      {
        label: "Read the paper",
        href: "https://doi.org/10.1007/978-3-032-48955-5_25",
      },
      {
        label: "Conference programme",
        href: "https://docs.google.com/spreadsheets/d/1Gks_2rXhL25L8i9UvlmlGgsrd5H_BH57RFZFV-cOLKI/edit?gid=345563849#gid=345563849",
      },
      {
        label: "CVIP 2025",
        href: "https://cvip2025.vercel.app/",
      },
    ],
  },
  {
    title:
      "Weather4cast at NeurIPS 2025 – Multi-task Challenges for Weather and Pollution Pattern Prediction on the Road to Hi-Res Foundation Models",
    year: "2026",
    citationAuthors: "Aleksandra Gruca and 19 others, including Jeet Shah",
    kind: "paper",
    summary:
      "The organisers of Weather4Cast wrote this with some of the winning teams. Both of our models are in it (sections 3.1 and 3.4).",
    links: [
      {
        label: "Read the paper",
        href: "https://proceedings.mlr.press/v276/gruca26b.html",
      },
    ],
  },
  {
    title:
      "Computationally-efficient deep learning models for nowcasting of precipitation: A solution for the Weather4cast 2025 challenge",
    year: "2025",
    citationAuthors: "Anushree Bhuskute, Kaushik Gopalan, and Jeet Shah",
    kind: "preprint",
    summary:
      "We came second in the cumulative rainfall task at Weather4Cast 2025. You will find us on the leaderboard as kaubega.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2511.11197" },
      {
        label: "Weather4Cast 2025 result",
        href: "https://weather4cast.net/neurips2025/",
      },
    ],
  },
  {
    title:
      "Precipitation Nowcasting Using ConvLSTM with INSAT-3D Satellite Data over the Indian Subcontinent",
    year: "2025",
    citationAuthors: "Jeet Shah",
    kind: "thesis",
    figure: "forecast",
    summary:
      "My undergraduate thesis at FLAME, supervised by Prof. Kaushik Gopalan. Six hours into the forecast, the error (RMSE) was 30.7% lower with ConvLSTM than with Lucas–Kanade optical flow.",
    links: [
      {
        label: "Thesis repository",
        href: "https://github.com/jeetsh4h/DISS384",
      },
    ],
  },
  {
    title:
      "A conditional Generative Adversarial network model for the Weather4Cast 2024 Challenge",
    year: "2024",
    citationAuthors:
      "Atharva Deshpande, Kaushik Gopalan, Jeet Shah, and Hrishikesh Simu",
    kind: "preprint",
    summary: "Our team (kaubega) won the core challenge at Weather4Cast 2024.",
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2412.00451" }],
  },
  {
    title:
      "Precipitation Nowcasting with OLR data using Optical Flow and Machine Learning",
    year: "2023",
    citationAuthors: "Jeet Shah, Kaushik Gopalan, and Bipasha P. Shukla",
    kind: "presentation",
    summary:
      "I presented my work on INSAT-3D satellite data at the NCVPRIPG 2023 Student Research Symposium at IIT Jodhpur.",
    links: [
      {
        label: "Symposium programme",
        href: "https://web.archive.org/web/20260518190046/https://events.iitj.ac.in/ncvpripg2023/srs.html",
      },
      {
        label: "Research repository",
        href: "https://github.com/jeetsh4h/Nowcasting-OLR",
      },
    ],
  },
];
