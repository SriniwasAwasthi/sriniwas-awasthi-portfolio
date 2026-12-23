import type { Project } from '@/types';

/**
 * ─────────────────────────────────────────────
 * CURATED TOP 4 FLAGSHIP PROJECTS (STAR / CAR FRAMEWORK)
 * ─────────────────────────────────────────────
 * Grounded directly in the actual GitHub repositories:
 *  - gemini-flow (Python 3.10+, PyQt6, Groq Whisper V3 Turbo, Gemini 2.5 Flash, Faster-Whisper, Ollama Qwen 3 1.7B, unittest)
 *  - maison-noir-luxury-coffee (React 19, TypeScript 5.9, Vite 7, Tailwind CSS v4, Web Audio API)
 *  - java-dsa-tracker (TypeScript 5.8, React 19, Express, Capacitor, @google/genai, Node test runner)
 *  - solaria-luxury-estates (React 19, Vite 8, JavaScript, Tailwind CSS, Oxlint)
 * ─────────────────────────────────────────────
 */
export const flagshipProjects: Project[] = [
  {
    id: 'gemini-flow',
    name: 'Gemini Flow — Privacy-First AI Voice Dictation Studio for Windows',
    summary:
      'Low-latency Windows 10/11 voice dictation and prompt formatting desktop app combining Groq Whisper Large V3 Turbo and Google Gemini 2.5 Flash cloud routing with offline Faster-Whisper INT8, Moonshine ONNX, and Ollama Qwen 3 1.7B intelligence.',
    problem:
      'Existing voice dictation tools either require recurring subscriptions, suffer from multi-second upload latency on long recordings, inject unpolished transcripts in noisy rooms, or break completely offline.',
    solution:
      'Engineered Gemini Flow in Python 3.10+ with an Obsidian/Alabaster PyQt6 UI and Liquid Glass Floating HUD. Routes audio across Groq Whisper Large V3 Turbo, Google Gemini 2.5 Flash, and local Faster-Whisper / Moonshine ONNX + Ollama Qwen 3 1.7B with an 85 Hz Butterworth fan-rumble filter, Silero VAD, and Win32 caret injection.',
    architecture: [
      'PyQt6 Control Center (Ctrl+K command palette) & Liquid Glass Floating HUD with push-to-talk and continuous modes',
      '16 kHz audio DSP frontend: 85 Hz Butterworth rumble filter, dynamic RMS noise gate, and Silero VAD',
      'Hybrid router: Groq Whisper V3 Turbo & Gemini 2.5 Flash cloud path + offline Faster-Whisper INT8 / Moonshine ONNX / Ollama Qwen 3 1.7B',
      'Win32 API caret injection with Windows DPAPI credential encryption and 100+ automated unittest modules in tests/',
    ],
    metrics: [
      'Cloud Engine: Groq Whisper Large V3 Turbo & Gemini 2.5 Flash streaming path',
      'Verification: 100+ automated unittest modules across tests/ on Windows',
      'Offline Mode: Local Faster-Whisper INT8, Moonshine ONNX & Ollama Qwen 3 1.7B',
    ],
    features: [
      'Universal cursor auto-typing across VS Code, Slack, Word, Outlook, and browsers',
      '8-stage post-processing with Hinglish polish, custom substitution dictionary, and password-field guard',
      'Zero-truncation silence-aligned chunking pipeline for short and long dictations',
      'Windows DPAPI local credential protection with zero bundled API keys',
    ],
    tech: ['Python 3.10+', 'PyQt6', 'Faster-Whisper', 'Gemini 2.5 Flash', 'Ollama Qwen 3', 'Win32 API'],
    learnings:
      'Keeping the PyQt6 HUD responsive during live microphone capture required isolating the sounddevice audio stream into a dedicated QThread worker with a pre-allocated numpy ring buffer, separate from network streaming and Win32 keystroke dispatch.',
    future: [
      'Publish signed Windows installer release artifacts on GitHub Releases',
      'Add optional per-application tone profiles for code editors vs. email clients',
    ],
    github: 'https://github.com/SriniwasAwasthi/gemini-flow',
    coverColor: 'bg-[#39FF14]',
    previewImage: '/projects/gemini-flow.png',
    videoUrl: '/videos/Gemini_Flow_3Agent_Live_Interactive_1080p.mp4',
    captionsUrl: '/videos/captions/gemini-flow.vtt',
    videoDuration: '05:31',
    adr: {
      context:
        'A desktop voice dictation tool must avoid UI freezes while capturing 16 kHz microphone audio, filtering fan/AC noise, transcribing speech, and pasting formatted output at the active Windows caret.',
      languageAndStack:
        'Python 3.10+ for direct bindings to ctranslate2 (Faster-Whisper INT8), onnxruntime (Moonshine / GTCRN), numpy/scipy DSP filters, PyQt6 for the desktop HUD, and pywin32 for Windows API integration.',
      previousImplementation:
        'The initial prototype buffered an entire recording in memory and uploaded a single WAV payload only after hotkey release, causing multi-second waits on longer dictations.',
      improvedSolution:
        'Switched to silence-aligned chunking with overlap deduplication and hybrid routing across Groq Whisper Large V3 Turbo, Google Gemini 2.5 Flash, and local Faster-Whisper / Ollama Qwen 3 1.7B fallbacks.',
      tradeoffs:
        'Chunk stitching adds text-boundary deduplication complexity, but avoids monolithic end-of-recording upload stalls and keeps offline fallback seamless.',
    },
    warStory: {
      title: 'PortAudio Buffer Contention & UI Stutter During Long Dictations',
      symptom:
        'During extended dictation sessions, audio frames occasionally dropped and the floating PyQt6 HUD stuttered when downstream paste/Win32 calls stalled in heavy editor windows.',
      investigation:
        'Inspected thread boundaries between the sounddevice callback, queue consumers, and Win32 SendInput dispatch.',
      rootCause:
        'Sharing synchronous locks between the real-time audio capture callback and slower downstream text injection workers caused the capture thread to block when target windows lagged.',
      permanentFix:
        'Moved audio capture into a dedicated QThread backed by a pre-allocated fixed-size numpy ring buffer so the PortAudio callback only writes samples and never waits on network or Win32 GUI calls.',
    },
    telemetry: {
      coldBoot: 'Python + PyQt6 desktop startup (depends on local Whisper model selection)',
      warmStart: 'Instant hotkey listener response in background daemon mode',
      p50Latency: 'Sub-250ms Groq LPU transcription tier (cloud mode)',
      p95Latency: 'Depends on selected cloud/local model (Groq / Gemini / Faster-Whisper)',
      p99Latency: 'Offline local fallback bounded by CPU/GPU Whisper INT8 inference',
      memoryFootprint: 'Varies by Whisper model tier (tiny.en / base.en / small.en)',
      throughputOrFps: '16,000 Hz mono capture · 85 Hz Butterworth high-pass DSP',
      notes: 'Architecture and module counts verified directly against SriniwasAwasthi/gemini-flow on GitHub.',
    },
    testingHygiene: {
      testCoverage: '100+ automated Python unittest modules in tests/ (run via python -m unittest)',
      testTypes: [
        'Audio & DSP: Downsampling, 85 Hz rumble filter, RMS noise gate, and chunker boundary tests',
        'Failover & Routing: Cloud-to-offline fallback routing and DPAPI credential storage tests',
        'Text Pipeline: Phonetic substitution rules, macro expansion, and token shielding tests',
        'UI & Controls: PyQt6 HUD state transitions, command palette navigation, and settings persistence',
      ],
      ciGates: 'GitHub Actions CI workflow (.github/) + local unittest suite across tests/.',
      defensiveInvariants: [
        'DPAPI encryption for local API keys with zero secrets committed to git',
        'Windows password-field guard preventing accidental dictation into sensitive inputs',
      ],
    },
  },
  {
    id: 'maison-noir',
    name: 'Maison Noir — Specialty Roastery & Web Audio Experience',
    summary:
      'Interactive specialty coffee storefront built with React 19, TypeScript 5.9, Vite 7, and Tailwind CSS v4, featuring a procedural Web Audio vinyl jazz synthesizer, live roaster telemetry UI, cupping flavor radar, and multi-currency cart.',
    problem:
      'Standard storefront templates struggle to convey sensory atmosphere without shipping heavy media downloads or cluttering state across currency switches.',
    solution:
      'Built Maison Noir with React 19, TypeScript 5.9, Vite 7, and Tailwind CSS v4. Paired a singleton Web Audio API vinyl/jazz node graph with a 23-item catalog, sensory cupping radar, multi-currency cart (INR/USD/EUR/GBP), and PDF receipt generation.',
    architecture: [
      'Singleton AudioContext facade synthesizing ambient vinyl crackle and chord progressions via Web Audio API',
      'React 19 + React Router 7 multi-view specialty coffee storefront with Framer Motion transitions',
      'Interactive sensory flavor radar and 23-item menu with multi-currency FX formatting (INR, USD, EUR, GBP)',
      'TypeScript 5.9 strict compilation (tsc -b), ESLint 9 checks, and Vite 7 production bundling',
    ],
    metrics: [
      'Audio Engine: Procedural Web Audio synth (0 KB static MP3 downloads)',
      'Catalog: 23 specialty menu items with sensory radar & multi-currency cart',
      'Type Check: TypeScript 5.9 strict build (tsc -b) + ESLint 9',
    ],
    features: [
      'Procedural Web Audio API gramophone synth with browser autoplay gesture unlock',
      'Roastery telemetry dashboard and origin story sections',
      'Interactive flavor sommelier and tasting tray drawer',
      'PDF order summary export via jsPDF and optional Supabase client wiring',
    ],
    tech: ['React 19', 'TypeScript 5.9', 'Vite 7', 'Tailwind CSS v4', 'Web Audio API', 'Framer Motion'],
    learnings:
      'Managing Web Audio nodes inside React 19 Strict Mode required isolating the AudioContext outside component render lifecycles and cleaning up nodes on unmount so hot reloads never double-layer audio.',
    future: [
      'Deploy live production build to Netlify/Vercel with automated CI test runner (Vitest + GitHub Actions)',
      'Connect tasting tray checkout to live Stripe test-mode webhooks',
    ],
    github: 'https://github.com/SriniwasAwasthi/maison-noir-luxury-coffee',
    coverColor: 'bg-[#7CFF6B]',
    previewImage: '/projects/maison-noir.png',
    videoUrl: '/videos/maison-noir.mp4',
    captionsUrl: '/videos/captions/maison-noir.vtt',
    videoDuration: '02:26',
    adr: {
      context:
        'An atmospheric café showcase benefits from ambient audio, while heavy background MP3 streams slow initial load on mobile connections.',
      languageAndStack:
        'React 19.2, TypeScript 5.9, Vite 7.3, Tailwind CSS v4.2, Framer Motion, and the browser Web Audio API.',
      previousImplementation:
        'Early iteration tested static audio asset playback, which added media payload weight and created audible loop seams.',
      improvedSolution:
        'Added a procedural Web Audio API soundscape generator using noise buffers and filtered chord synthesis alongside the storefront audio controls, starting on user interaction.',
      tradeoffs:
        'Procedural Web Audio requires tuning filter coefficients in code, and automated unit tests have not yet been added to the repo (currently verified via tsc -b, eslint, and vite build).',
    },
    warStory: {
      title: 'Web Audio Layering Under React 19 Strict Mode Remounts',
      symptom:
        'During development route changes and Strict Mode double-mounts, audio nodes stacked on top of each other, increasing volume and causing phase artifacts.',
      investigation:
        'Inspected Web Audio graph connections across component mount/unmount cycles in DevTools.',
      rootCause:
        'Creating oscillators and gain nodes inside useEffect without disconnecting the previous graph when React 19 Strict Mode ran its mount-unmount-remount cycle.',
      permanentFix:
        'Encapsulated the audio graph inside a shared singleton controller with explicit `.disconnect()` cleanup on teardown.',
    },
    telemetry: {
      coldBoot: 'Client-side Vite 7 SPA bundle (local dev / static build)',
      warmStart: 'Instant client-side React Router 7 view transitions',
      p50Latency: '0ms network overhead for procedural Web Audio playback',
      p95Latency: 'Procedural Web Audio DSP graph (zero audio file fetch)',
      p99Latency: 'Client-side cart & FX recalculation in memory',
      memoryFootprint: 'Lightweight client SPA (no server database round-trips)',
      throughputOrFps: 'Procedural Web Audio synth + Framer Motion UI transitions',
      notes: 'Note: Repo currently runs tsc -b, eslint ., and vite build; automated Vitest & CI workflows are planned next.',
    },
    testingHygiene: {
      testCoverage: 'Static TypeScript (tsc -b) + ESLint 9 checks (0 automated unit test files yet)',
      testTypes: [
        'Type Checking: tsc -b strict TypeScript 5.9 verification across catalog & currency types',
        'Linting: ESLint 9 with eslint-plugin-react-hooks & typescript-eslint',
        'Build Check: vite build production bundle verification',
      ],
      ciGates: 'Local npm run build (tsc -b && vite build) and npm run lint — GitHub Actions CI & unit tests pending.',
      defensiveInvariants: [
        'User-gesture AudioContext resume guard preventing browser autoplay DOMExceptions',
        'Strict TypeScript models for menu items and multi-currency formatting',
      ],
    },
  },
  {
    id: 'java-dsa-tracker',
    name: 'Java DSA Journey Tracker — Adaptive Study Planner',
    summary:
      'TypeScript & React 19 spaced-repetition study planner for tracking Java Data Structures & Algorithms interview prep, powered by a SuperMemo SM-2 scheduler, Express API, Google Gemini mentor, and Capacitor Android packaging.',
    problem:
      'Students practicing DSA problems often lose retention of Trees, Graphs, and Dynamic Programming patterns without structured spaced repetition.',
    solution:
      'Built an adaptive study planner in TypeScript 5.8, React 19, and Express implementing the SuperMemo SM-2 scheduling algorithm (verified by Node unit tests), Recharts analytics, Google Gemini (@google/genai) code review hints, and Capacitor Android support.',
    architecture: [
      'SuperMemo SM-2 spaced repetition scheduler (tests/spacedRepetition.test.mjs) computing next review intervals',
      'TypeScript 5.8 + React 19 + Tailwind CSS v4 frontend paired with an Express backend (server.ts)',
      'Google Gemini AI (@google/genai) integration for Big-O complexity hints and study guidance',
      'Cross-platform web and Android project scaffolding via Capacitor 8',
    ],
    metrics: [
      'Stack: TypeScript 5.8 (98%+), React 19, Express, Capacitor 8',
      'Testing: Node.js test suite (tests/spacedRepetition.test.mjs) + tsc --noEmit + GitHub Actions CI',
      'Domain: 20+ core Java DSA topics across Trees, Graphs, DP, and Heaps',
    ],
    features: [
      'SM-2 interval scheduling based on self-rated recall difficulty',
      'AI study mentor via Google Gemini API for complexity explanations',
      'Progress analytics charts powered by Recharts',
      'Android build target configured with Capacitor CLI',
    ],
    tech: ['TypeScript 5.8', 'React 19', 'Express', 'Tailwind CSS v4', 'Google Gemini AI', 'Capacitor'],
    learnings:
      'Implementing SM-2 in TypeScript highlighted how important boundary clamping (ease factor >= 1.3 and grade bounds 0–5) is for keeping review intervals predictable.',
    future: [
      'Expand tests/ beyond spacedRepetition.test.mjs to cover Express API endpoints and UI state',
      'Deploy live hosted web demo alongside Android APK release',
    ],
    github: 'https://github.com/SriniwasAwasthi/java-dsa-tracker',
    coverColor: 'bg-[#50FA7B]',
    previewImage: '/projects/java-dsa-tracker.png',
    videoUrl: '/videos/java-dsa-tracker.mp4',
    captionsUrl: '/videos/captions/java-dsa-tracker.vtt',
    videoDuration: '01:56',
    adr: {
      context:
        'Tracking a Java DSA interview curriculum effectively requires scheduled retrieval intervals rather than a flat static checklist.',
      languageAndStack:
        'TypeScript 5.8, React 19, Vite 6, Express 4 (server.ts), @google/genai, Recharts, and Capacitor 8 for Android packaging.',
      previousImplementation:
        'A plain static topic list could not adapt review cadence when harder Dynamic Programming or Graph problems were forgotten.',
      improvedSolution:
        'Implemented a SuperMemo SM-2 scheduler in TypeScript with unit tests in tests/spacedRepetition.test.mjs, paired with Gemini AI review hints.',
      tradeoffs:
        'Note: This repository is a TypeScript/React web & Capacitor application that organizes a Java DSA study curriculum—not a Java backend codebase.',
    },
    warStory: {
      title: 'Stale State Closures During Rapid Review Logging',
      symptom:
        'Logging multiple problem reviews quickly could read stale state snapshots and drop updated SM-2 intervals.',
      investigation:
        'Reviewed React state dispatch paths when updating problem progress objects.',
      rootCause:
        'Non-functional state updates captured a stale array reference instead of applying pure updates against the latest state.',
      permanentFix:
        'Switched state transitions to functional immutable updates and added unit tests covering SM-2 interval calculation.',
    },
    telemetry: {
      coldBoot: 'Vite 6 + React 19 client bundle + Express server (dist/server.cjs)',
      warmStart: '<1ms local SM-2 interval recalculation in JS/TS',
      p50Latency: 'Bounded by Google Gemini API latency for optional AI hints',
      p95Latency: 'Instant local filtering & Recharts progress updates',
      p99Latency: 'Client-side local persistence',
      memoryFootprint: 'Standard React 19 + Recharts browser footprint',
      throughputOrFps: 'Responsive UI transitions via Tailwind & Recharts',
      notes: 'Repository is 98%+ TypeScript; Node unit tests live in tests/spacedRepetition.test.mjs.',
    },
    testingHygiene: {
      testCoverage: 'Node.js test suite (tests/spacedRepetition.test.mjs) + tsc --noEmit',
      testTypes: [
        'Unit Tests: node --test tests/*.test.mjs validating SM-2 spaced repetition intervals & ease factor floor',
        'Type Checking: tsc --noEmit strict TypeScript 5.8 check (npm run lint)',
        'Build Check: vite build && esbuild server.ts bundling both client and Express server',
      ],
      ciGates: 'GitHub Actions workflow (.github/) running build and type checks.',
      defensiveInvariants: [
        'Ease factor floor clamped at >= 1.3 in SM-2 interval logic',
        'Separate TypeScript & esbuild bundle verification for client and server',
      ],
    },
  },
  {
    id: 'solaria-estates',
    name: 'Solaria Estates — Canvas2D Frame Scroller & Spatial Showcase',
    summary:
      'High-frame-rate Mediterranean real estate showcase built with React 19, Vite 8, JavaScript, and HTML5 Canvas2D—featuring a 150-frame pre-decoded image sequence scroller, 72-stage villa tour views, and Web Audio coastal soundscapes.',
    problem:
      'Loading dozens of large high-resolution property images directly as scrolling DOM elements triggers layout shifts and frame drops during fast scrubbing.',
    solution:
      'Pre-decoded a 150-frame architectural flythrough sequence for Canvas2D rendering in React 19 and Vite 8, paired with interactive stage controls, day/night lighting toggles, and Web Audio ambient synthesis.',
    architecture: [
      '150-frame Canvas2D scroll-scrubbing engine avoiding DOM image layout thrashing',
      '72-stage architectural walkthrough view selector across villa perspectives',
      'Day & Night lighting toggle paired with procedural Web Audio ocean soundscape',
      'Oxlint static analysis + Vite 8 production bundler with Sharp asset optimization scripts',
    ],
    metrics: [
      'Rendering: 150-frame Canvas2D sequence scrubbing engine',
      'Spatial Views: 72 interactive perspective stages across residence models',
      'Tooling: React 19 + Vite 8 + Oxlint static checks',
    ],
    features: [
      'Scroll-driven 150-frame Canvas2D flythrough viewer',
      'Interactive multi-stage villa perspective explorer',
      'Day & Night ambient lighting switch',
      'Web Audio procedural coastal soundscape toggle',
    ],
    tech: ['React 19', 'Vite 8', 'JavaScript', 'Canvas2D', 'Motion', 'Oxlint'],
    learnings:
      'Drawing pre-decoded frames onto a single Canvas2D surface keeps scroll scrubbing smooth compared to mutating dozens of full-bleed <img> DOM nodes.',
    future: [
      'Migrate codebase to TypeScript and add Vitest frame-clamping unit tests',
      'Deploy live production demo on Netlify/Vercel',
    ],
    github: 'https://github.com/SriniwasAwasthi/solaria-luxury-estates',
    coverColor: 'bg-[#00FF87]',
    previewImage: '/projects/solaria-estates.png',
    videoUrl: '/videos/solaria-estates.mp4',
    captionsUrl: '/videos/captions/solaria-estates.vtt',
    videoDuration: '02:00',
    adr: {
      context:
        'Scroll-linked architectural flythroughs need smooth frame transitions without triggering DOM reflows on every scroll tick.',
      languageAndStack:
        'React 19.2, JavaScript, Vite 8.2, Motion 13, Oxlint, and HTML5 Canvas2D.',
      previousImplementation:
        'Rendering high-resolution frames as individual stacked DOM images caused heavy decode stalls and layout shifts during rapid scroll.',
      improvedSolution:
        'Pre-loaded frame assets into memory and rendered the active frame index onto a single Canvas2D element mapped to scroll progress.',
      tradeoffs:
        'Upfront frame asset pre-loading uses more initial memory, and the repo currently uses JavaScript + Oxlint rather than TypeScript or runtime unit tests.',
    },
    warStory: {
      title: 'Frame Decode Hitches During Rapid Scroll Scrubbing',
      symptom:
        'Scrubbing rapidly through the 150-frame flythrough initially caused visible stutters whenever un-decoded image frames entered view.',
      investigation:
        'Checked frame draw callbacks during scroll events in Chrome DevTools Performance panel.',
      rootCause:
        'Decoding image frames lazily inside scroll handlers forced main-thread decode work right when frames needed to paint.',
      permanentFix:
        'Pre-decoded frames upfront into memory buffers so scroll handlers only index into ready frames and draw onto Canvas2D.',
    },
    telemetry: {
      coldBoot: 'Vite 8 React 19 SPA startup + background frame preloading',
      warmStart: 'In-memory frame index lookup during scroll',
      p50Latency: 'Single Canvas2D drawImage call per scroll frame',
      p95Latency: 'Single pre-decoded bitmap draw pass per scroll tick',
      p99Latency: 'Bounded by initial asset preload completion',
      memoryFootprint: 'Holds 150 decoded frame bitmaps in client memory during active tour',
      throughputOrFps: 'Pre-decoded Canvas2D scroll scrubbing',
      notes: 'Repo is JavaScript (97%+) verified with Oxlint and Vite 8 build; runtime unit tests are not yet configured.',
    },
    testingHygiene: {
      testCoverage: 'Oxlint static analysis + Vite 8 build check (0 runtime unit tests yet)',
      testTypes: [
        'Static Linting: npm run lint powered by Oxlint (oxlint)',
        'Build Check: vite build asset & bundle verification',
        'Asset Pipeline: sharp build-time image processing scripts in scripts/',
      ],
      ciGates: 'GitHub Actions workflow (.github/) + Oxlint + Vite 8 build check.',
      defensiveInvariants: [
        'Frame index clamping between first and last sequence frame',
        'Canvas resize handling aligned with viewport dimensions',
      ],
    },
  },
];

/** Fallback export for backwards compatibility */
export const projectsData: Project[] = flagshipProjects;
