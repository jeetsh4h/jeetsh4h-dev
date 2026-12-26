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
      "A conditional Generative Adversarial network model for the Weather4Cast 2024 Challenge",
    year: "2024",
    citationAuthors:
      "Atharva Deshpande, Kaushik Gopalan, Jeet Shah, and Hrishikesh Simu",
    kind: "preprint",
    summary: "Our team (kaubega) won the core challenge at Weather4Cast 2024.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2412.00451" },
      {
        label: "Weather4Cast 2024 leaderboard",
        href: "https://weather4cast.net/neurips2024/competitions/w4c24-cum1/?leaderboard=",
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
      "Precipitation Nowcasting with OLR data using Optical Flow and Machine Learning",
    year: "2023",
    citationAuthors: "Jeet Shah, Kaushik Gopalan, and Bipasha P. Shukla",
    kind: "presentation",
    summary:
      "I presented my work on INSAT-3D satellite data at the NCVPRIPG 2023 Student Research Symposium at IIT Jodhpur.",
    links: [
      {
        label: "Official symposium program",
        href: "https://events.iitj.ac.in/ncvpripg2023/srs.html",
      },
      {
        label: "Research repository",
        href: "https://github.com/jeetsh4h/Nowcasting-OLR",
      },
    ],
  },
];
