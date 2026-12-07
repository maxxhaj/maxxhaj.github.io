// Everything MaxOS says about Max lives here. Edit this file, not the UI code.
window.MAX = {
  handle: "maxxhaj",
  name: "MaxxHaj",
  legal: "Md Minhaj Uddin",
  where: "Hyderabad, IN",
  school: "CS @ IIT Patna, class of '28",
  next: "SDE intern at Accenture, summer 2027",
  github: "https://github.com/maxxhaj",

  about: [
    "hey, I'm Max.",
    "Md Minhaj Uddin on paper. Second-year CS at IIT Patna, from Hyderabad.",
    "I build the machines I want to work inside: a remote OS my AI agents live in, a cloud box that runs a whole crew of them, and ML that borrows from neuroscience and control theory.",
    "The long game is world models. Agents that perceive, imagine in latent space, plan there, and only then touch the real world.",
    "Off the keyboard it's Blender and shaders, sim racing, Nissan GTs, JJK, pixel art, and football since the 2026 World Cup got me.",
  ],

  now: [
    ["building", "bramble, an all-Rust remote OS"],
    ["reading", "JEPA and latent world models"],
    ["learning", "Three.js, GLSL, Blender"],
    ["next", "Accenture SDE intern, summer 2027"],
  ],

  interests: ["3D art", "shaders", "sim racing", "Nissan GT", "JJK", "pixel art", "football", "Arkham Knight", "Godot"],

  // kind: system | research | product | tooling
  projects: [
    {
      id: "bramble", name: "bramble", kind: "system", year: "2026", status: "private, in progress",
      line: "An all-Rust remote OS for agents and code.",
      body: [
        "brambled runs on my VM and owns every terminal and agent session, so nothing dies when the laptop sleeps.",
        "brambler is the laptop side: a GPU-drawn GPUI client that only renders the state the server streams and forwards keys back.",
        "An Android client and a tiny CLI (ls, new, peek, attach) sit on the same protocol.",
      ],
      stack: ["Rust", "GPUI", "tokio", "Android"],
    },
    {
      id: "herd", name: "herd-vm", kind: "system", year: "2026", status: "private, daily driver",
      line: "My dev machine is a cloud box run by a crew of AI agents.",
      body: [
        "An ARM64 VM described entirely as config-as-code: services, dashboards, agent sessions, safety rails.",
        "Claude Code builds, Antigravity reads and reviews, each in its own git worktree, in parallel.",
        "A token-guarded loopback proxy pushes any local web app through one tunnel, so I review everything from my phone.",
      ],
      stack: ["Linux", "systemd", "tmux", "Bash", "Python"],
    },
    {
      id: "spike", name: "SpikeDistill-RUL", kind: "research", year: "2026", status: "public",
      line: "Teaching a spiking neural network what an attention-BiLSTM knows.",
      body: [
        "Knowledge distillation from an attention-BiLSTM teacher into a recurrent spiking student.",
        "Task: remaining-useful-life prediction for turbofan engines on NASA C-MAPSS.",
        "The point is the trade: how much accuracy you keep when the model runs on sparse, event-driven spikes.",
      ],
      stack: ["PyTorch", "SNNs", "distillation"],
      url: "https://github.com/maxxhaj/SpikeDistill-RUL",
    },
    {
      id: "regen", name: "RegenDyna", kind: "research", year: "2026", status: "public",
      line: "Deep Dyna-Q deciding how an EV splits braking between motor and friction.",
      body: [
        "Regenerative brake blending as a reinforcement-learning problem, trained on Simulink drive-cycle data.",
        "Dyna-Q learns a model of the car and plans inside it, so it needs far fewer real rollouts.",
      ],
      stack: ["Deep RL", "Dyna-Q", "Simulink", "PyTorch"],
      url: "https://github.com/maxxhaj/RegenDyna",
    },
    {
      id: "bi", name: "BusinessIntelligence.ai", kind: "product", year: "2026", status: "public",
      line: "Tells you why a KPI moved, not just that it did.",
      body: [
        "Detects material KPI movement, reconciles it across messy sources, and fingerprints the likely cause.",
        "Competing hypotheses get argued against the real data before anything reaches a human.",
        "Built for the Accenture Innovation Challenge 2026.",
      ],
      stack: ["Python", "LLM agents", "data pipelines"],
      url: "https://github.com/maxxhaj/PostMortem",
    },
    {
      id: "valley", name: "ValleyLink", kind: "research", year: "2026", status: "public",
      line: "Satellite radar change → damaged roads → which villages are cut off.",
      body: [
        "Sentinel-1 radar and Sentinel-2 optical change detection, matched against historical OpenStreetMap roads.",
        "Runs road-access scenarios and writes a grounded English/Nepali report you can question.",
        "Multimodal AI Hackathon 2026, Track B.",
      ],
      stack: ["Python", "remote sensing", "OSM", "multimodal LLMs"],
      url: "https://github.com/maxxhaj/valleylink-hackathon-2026",
    },
    {
      id: "infinito", name: "Infinito 2k26", kind: "product", year: "2026", status: "team",
      line: "Lead and architect for IIT Patna's fest platform.",
      body: [
        "Owns the API, auth, payments, identity and registration paths in a Turborepo monorepo.",
        "Redis + BullMQ jobs, Prisma on Postgres, and a campus-ambassador program built on top.",
      ],
      stack: ["TypeScript", "Next.js", "Prisma", "Redis", "BullMQ"],
    },
    {
      id: "zynk", name: "Zynk", kind: "product", year: "2026", status: "public",
      line: "Classrooms and live meetings in one realtime app.",
      body: [
        "Mediasoup SFU for audio and video, Socket.IO for everything live: chat, polls, presence.",
        "Role-aware teacher and student flows, with classroom chat encrypted at rest.",
      ],
      stack: ["React 19", "Node", "mediasoup", "Socket.IO", "Redis", "MongoDB"],
      url: "https://github.com/maxxhaj/Zynk",
    },
    {
      id: "skill", name: "SkillIssue.ai", kind: "product", year: "2026", status: "public, team",
      line: "A multi-agent mock interviewer that reads the JD before it reads you.",
      body: [
        "LangGraph agents plan, run and grade an adaptive interview from your profile and the job description.",
        "Split state: a light Pydantic state for the graph, Redis for the heavy session history.",
      ],
      stack: ["Python", "LangGraph", "Redis", "Pydantic"],
      url: "https://github.com/Saad-Manda/SkillIssue.ai",
    },
    {
      id: "spryzex", name: "SpryzeX", kind: "tooling", year: "2026", status: "public",
      line: "A whole assembly toolchain for an ISA I extended.",
      body: [
        "Two-pass assembler and emulator in C, plus a terminal IDE in Go to write, step and inspect programs.",
      ],
      stack: ["C", "Go", "Bubble Tea"],
      url: "https://github.com/maxxhaj/SpryzeX",
    },
    {
      id: "vault", name: "vault-scaffold", kind: "tooling", year: "2026", status: "public",
      line: "A Claude Code skill that interviews you, then builds your second brain.",
      body: [
        "Scaffolds an Obsidian vault and a numbered workspace layout, customised from a short interview. Structure only, no data.",
      ],
      stack: ["Claude Code", "Python", "Obsidian"],
      url: "https://github.com/maxxhaj/vault-scaffold",
    },
  ],

  // `top`-style: each skill points at the work that proves it.
  skills: [
    ["rust", "systems", ["bramble"]],
    ["python", "ml / backend", ["SpikeDistill-RUL", "RegenDyna", "BusinessIntelligence.ai", "ValleyLink"]],
    ["typescript", "web", ["Infinito 2k26", "Zynk"]],
    ["c", "low level", ["SpryzeX"]],
    ["go", "tooling", ["SpryzeX"]],
    ["pytorch", "ml", ["SpikeDistill-RUL", "RegenDyna"]],
    ["reinforcement-learning", "ml", ["RegenDyna"]],
    ["llm-agents", "ai", ["BusinessIntelligence.ai", "SkillIssue.ai", "herd-vm"]],
    ["webrtc", "realtime", ["Zynk"]],
    ["redis", "infra", ["Zynk", "SkillIssue.ai", "Infinito 2k26"]],
    ["postgres", "infra", ["Infinito 2k26"]],
    ["linux", "infra", ["herd-vm", "bramble"]],
    ["glsl", "graphics", ["this site"]],
    ["blender", "3d", ["off the clock"]],
  ],
};
