import type { ProjectItem } from "./types";

export const PROJECTS: ProjectItem[] = [
  {
    title: "vLLM cache connector",
    summary:
      "vLLM runs large language models and keeps a cache of your prompt to save time. If someone else gets hold of that cache, they can work out what you asked.",
    description:
      "I built a connector that protects it, for a group project at Columbia. I also tried batching the layers in PyTorch, and the average time to protect and recover a cache went from 156.6 to 38.3 ms. That is on a laptop GPU, with synthetic 1,024-token caches the size of Llama 3.1 8B’s.",
    links: [
      {
        label: "Our results",
        href: "https://networks-for-ai-coms6998-hw.github.io/project-shadows/",
      },
    ],
    stack: ["Python", "PyTorch", "vLLM"],
    featured: true,
    figure: "cache",
  },
  {
    title: "Nilakan",
    summary:
      "Nilakan is a programming language for people who have never programmed before. I co-designed it with Prof. Aamod Sane and Prajas Naik.",
    description:
      "I am in charge of the interpreter and the editor. I use coding agents (Codex and Claude Code) for a lot of it, and I do read and test what they write and not just mash accept. Somehow the interpreter and the editor still ended up disagreeing over an apostrophe. The interpreter read c.next' as the next value of c.next. The editor thought I had started a string and coloured the next line too. I have since convinced it otherwise.",
    links: [
      {
        label: "Try and break it!",
        href: "https://nilakan.jeetsh4h.workers.dev/editor",
      },
      { label: "Docs", href: "https://nilakan.jeetsh4h.workers.dev/docs/" },
    ],
    stack: ["TypeScript", "Chevrotain", "Monaco", "Playwright"],
    featured: true,
    figure: "apostrophe",
  },
  {
    title: "Ladybird",
    description:
      "Right-click on a link in Ladybird and you will find an option to open it in a new window. I added that! The two versions of the browser (Qt and AppKit) share the same menu action.",
    links: [
      {
        label: "Merged PR #8009",
        href: "https://github.com/LadybirdBrowser/ladybird/pull/8009",
      },
    ],
    stack: ["C++", "Objective-C++", "Qt", "AppKit"],
    featured: true,
    figure: "context-menu",
  },
  {
    title: "Microsoft PowerToys",
    description:
      "Find My Mouse puts a spotlight on your cursor. It was very good at telling me where my mouse had just been. I got the Windows compositor to move the spotlight instead. With a second monitor plugged in, the median lag on my laptop screen went from 59.1 to 10.5 ms.",
    links: [
      {
        label: "Open PR #52951",
        href: "https://github.com/microsoft/PowerToys/pull/52951",
      },
    ],
    stack: ["C++", "Windows"],
    featured: true,
    figure: "spotlight",
  },
  {
    title: "Jyeshthanubandh",
    description:
      "FLAME University and the Pimpri-Chinchwad Police worked together on this app for senior citizens. I worked on signing in with a phone number and getting the Android app out on the Play Store, where it has over 10,000 downloads.",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.Jyeshthanubandh.pcmc_app",
      },
    ],
    stack: ["React Native", "Firebase"],
  },
  {
    title: "INSAT-3D Nowcasting",
    description:
      "For my undergraduate thesis I predicted how much it would rain over the next six hours. This repo has everything from downloading the satellite data from MOSDAC to comparing my ConvLSTM forecasts with optical flow. Six hours in, my error (RMSE) was 30.7% lower than with optical flow.",
    links: [
      { label: "Repository", href: "https://github.com/jeetsh4h/DISS384" },
    ],
    stack: ["Python", "TensorFlow/Keras", "OpenCV", "HDF5"],
  },
  {
    title: "jeetsh4h.dev",
    description:
      "I would very much like to be the first Jeet Shah you find on the internet, so here we are.",
    links: [
      { label: "Repository", href: "https://github.com/jeetsh4h/jeetsh4h-dev" },
    ],
    stack: ["Next.js", "TypeScript", "MDX", "Tailwind CSS", "LaTeX"],
  },
  {
    title: "Project Euler+",
    description:
      "I kept a notebook of the Project Euler problems I solved in Python. For some of them I tried a few different ways and timed each one.",
    links: [
      { label: "Repository", href: "https://github.com/jeetsh4h/ProjectEuler" },
    ],
    stack: ["Python", "Jupyter", "Algorithms"],
  },
  {
    title: "RefreshRateChange",
    description:
      "I wanted my laptop to change its refresh rate every time I plugged it in or unplugged it. This is a little C++ program that does just that, with some help from Windows Task Scheduler.",
    links: [
      {
        label: "Repository",
        href: "https://github.com/jeetsh4h/RefreshRateChange",
      },
    ],
    stack: ["C++", "PowerShell", "Windows Task Scheduler"],
  },
  {
    title: "Paudha Yodha",
    description:
      "You give it a picture of a leaf and it tells you which plant it belongs to, what is wrong with it (if anything) and what you can do about it.",
    links: [
      { label: "Repository", href: "https://github.com/jeetsh4h/paudhayodha" },
    ],
    stack: ["Python", "TensorFlow/Keras", "Streamlit", "Computer Vision"],
  },
];
