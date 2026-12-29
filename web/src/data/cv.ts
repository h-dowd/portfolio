// AUTO-GENERATED from web/cv/resume.tex by `npm run cv:data`.
// Do not edit by hand — edit the .tex and regenerate.

export interface SkillRow { label: string; items: string; }
export interface CvEntry { kind: 'entry'; title: string; org: string; dates: string; subtitle?: string; bullets: string[]; }
export interface CvSkills { kind: 'skills'; rows: SkillRow[]; }
export interface CvProse { kind: 'prose'; html: string; }
export type CvBlock = CvEntry | CvSkills | CvProse;
export interface CvSection { heading: string; blocks: CvBlock[]; }

export const sections: CvSection[] = [
  {
    "heading": "Profile",
    "blocks": [
      {
        "kind": "prose",
        "html": "Production Engineer at Crusoe, working on the automation that detects, repairs and returns failed GPU servers to service. Run a two-node k3s cluster on a single Proxmox host at home, from the hardware and virtualisation up through GitOps-managed Kubernetes, and troubleshoot faults across that stack from kernel drivers to workloads."
      }
    ]
  },
  {
    "heading": "Technical Skills",
    "blocks": [
      {
        "kind": "skills",
        "rows": [
          {
            "label": "Linux & Virtualisation",
            "items": "Arch Linux, Proxmox VE, LXC, ZFS, systemd, shell scripting"
          },
          {
            "label": "GPU & Server Hardware",
            "items": "DCGM, Xid errors, NVLink, BMC, Redfish"
          },
          {
            "label": "Networking & Security",
            "items": "TCP/IP, DNS (split-horizon), WireGuard, Cloudflare Tunnel + Access, SSL/TLS, Authelia"
          },
          {
            "label": "Kubernetes & GitOps",
            "items": "k3s, Helm, ArgoCD (app-of-apps), MetalLB, Traefik, Longhorn, Sealed Secrets, cert-manager"
          },
          {
            "label": "CI/CD & Observability",
            "items": "GitHub Actions, GHCR, VictoriaMetrics, PromQL, Grafana, Alertmanager, restic, Backblaze B2"
          },
          {
            "label": "AI for Operations",
            "items": "Agent tooling, diagnosis skills, model evaluation"
          },
          {
            "label": "Languages & Tools",
            "items": "Python, Go, Bash, SQL, Java, C; Git, Ansible"
          }
        ]
      }
    ]
  },
  {
    "heading": "Experience",
    "blocks": [
      {
        "kind": "entry",
        "title": "Production Engineer",
        "org": "Crusoe",
        "dates": "Aug 2026 – Present",
        "bullets": [
          "Contribute tested Go changes to the automation that repairs failed GPU servers, including automatic collection of diagnostic evidence for GPU memory faults.",
          "Built a live alert that finds a GPU slowing down from heat by comparing it with the others in the same server, which a fixed temperature limit misses.",
          "Diagnose faults across GPUs, network cards, storage, power, cooling, firmware and Linux; take on-call shifts and respond to high-severity incidents.",
          "Build AI tooling for on-call and server diagnosis. It drafts and recommends; a person runs any command that changes a system."
        ]
      },
      {
        "kind": "entry",
        "title": "Summer Student — Human Resources",
        "org": "Roscommon County Council",
        "dates": "Jun – Sep 2025",
        "bullets": [
          "Records management, data entry and payroll administration; built PDF-Sorter (Python, OCR fallback) to remove a document-sorting bottleneck. <a href=\"https://github.com/h-dowd/PDF-Sorter\" target=\"_blank\" rel=\"noopener\">github.com/h-dowd/PDF-Sorter</a>"
        ]
      }
    ]
  },
  {
    "heading": "Projects",
    "blocks": [
      {
        "kind": "entry",
        "title": "Homelab — k3s / GitOps Platform",
        "org": "Personal",
        "dates": "2024 – Present",
        "bullets": [
          "Two-node k3s cluster on a single Proxmox host, GitOps via ArgoCD app-of-apps, git as source of truth.",
          "Platform assembled from components: MetalLB, Traefik ingress, Longhorn persistent block storage (replica=1, deliberate single-worker tradeoff over host-level ZFS RAID-1 mirror), Sealed Secrets for encrypted credentials in git.",
          "Workload hardening: dropped capabilities, seccomp RuntimeDefault and no privilege escalation across the app workloads; default-deny ingress NetworkPolicies on the namespaces that tolerate them.",
          "CI/CD end-to-end: GitHub Actions builds, pushes to GHCR, updates SHA-pinned manifest, ArgoCD reconciles; in-cluster runner lints manifests.",
          "Public ingress via Cloudflare Tunnel (no web ports open), split-horizon DNS via Technitium, wildcard TLS via cert-manager and Let’s Encrypt DNS-01; Cloudflare Access on sensitive hosts.",
          "Single sign-on with Authelia: Traefik ForwardAuth on the gated hosts, OIDC provider for five applications, LAN paths ungated as break-glass.",
          "Observability with VictoriaMetrics, Grafana, Alertmanager and <code>absent()</code> guards so a dead scrape self-alerts; encrypted offsite restic backups to Backblaze B2, quarterly verified restores.",
          "Diagnosed intermittent Intel e1000e NIC hangs across ethtool offloads, driver parameters and <code>pcie_aspm=off</code>; decisions recorded as ADRs, incidents as post-mortems. <a href=\"https://henrydowd.dev/homelab/\" target=\"_blank\" rel=\"noopener\">henrydowd.dev/homelab</a>"
        ]
      },
      {
        "kind": "entry",
        "title": "Portfolio Site &amp; Incident Report Parser",
        "org": "Personal",
        "dates": "2026",
        "bullets": [
          "Portfolio: single Go binary, standard library only, embedding an Astro front end; shows live cluster status and is monitored by the stack it reports on. <a href=\"https://github.com/h-dowd/portfolio\" target=\"_blank\" rel=\"noopener\">github.com/h-dowd/portfolio</a>",
          "Parser: Python tool that turns template-based PDF reports into a spreadsheet. Fixed an out-of-memory crash on a 200+ page file, then moved to a PDF engine 3.6–4x faster. <a href=\"https://github.com/h-dowd/file-parser\" target=\"_blank\" rel=\"noopener\">github.com/h-dowd/file-parser</a>"
        ]
      },
      {
        "kind": "entry",
        "title": "Final Year Project — Paraphrase Detection",
        "org": "Maynooth University",
        "dates": "2025 – 2026",
        "bullets": [
          "Built a dual-branch classifier fusing BERT cosine similarity, Zhang–Shasha tree edit distance, Jaccard overlap, and length ratio; evaluated on the MSRP corpus in Python with HuggingFace Transformers, PyTorch, and scikit-learn.",
          "Performed error analysis comparing structural vs. semantic methods, with confusion matrices, score distributions, and parse-tree examples of failure modes. <a href=\"https://github.com/h-dowd/paraphrase_detector\" target=\"_blank\" rel=\"noopener\">github.com/h-dowd/paraphrase_detector</a>"
        ]
      }
    ]
  },
  {
    "heading": "Education & Certifications",
    "blocks": [
      {
        "kind": "entry",
        "title": "BSc Computational Thinking",
        "org": "Maynooth University",
        "dates": "Sep 2022 – May 2026",
        "bullets": [],
        "subtitle": "Pure Mathematics & Computer Science · Year abroad at the University of Ottawa, Sep 2024 – May 2025"
      },
      {
        "kind": "prose",
        "html": "<strong>Relevant modules:</strong> Operating Systems, Communications &amp; Concurrency; Algorithms &amp; Data Structures; Software Verification; Programming Languages &amp; Compilers; Machine Learning &amp; Neural Networks.</p><p>Fortinet NSE 1–3 (2026) · Full driving licence · CTYI alumnus"
      }
    ]
  }
];
