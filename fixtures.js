(() => {
  const DEFAULT_TOKENS = {
    '--bg': '#f2f2f5',
    '--sidebar-bg': '#e9e9ee',
    '--card-bg': '#ffffff',
    '--ink': '#18181b',
    '--ink-muted': '#646473',
    '--accent': '#3f3f46',
    '--plot-bg': '#16161b',
  };

  const NOW = '2026-11-29T00:15:00Z';
  const NOW_MS = Date.parse(NOW);

  const COMPLETED_TASKS = [
    {
      id: 'task-001',
      completedAt: '2026-11-28T23:40:00Z',
      status: 'done',
      repo: 'yo-illuminate',
      cwd: '/Users/yoshih/yo-illuminate',
      title: 'Wire local Braintrust-style turn trace viewer',
      summary: 'Added GET /api/trace endpoint and turn stepper UI in stage.js.',
      verification: ['go test ./...', 'node --check ui/js/*.js'],
      agent: {
        kind: 'agy',
        conversationId: '7f158b34-1234-4abc-9def-001122334455',
      },
      plan: {
        path: '~/.gemini/antigravity-cli/brain/7f158b34/implementation_plan.md',
        title: 'Local Turn Trace Viewer',
        excerpt: 'Parse on-disk transcript JSONL into turns + tool spans.',
      },
      git: {
        branch: 'main',
        commit: '57ef3c51234567890abcdef',
        shortSha: '57ef3c5',
        filesChanged: 5,
        insertions: 284,
        deletions: 19,
      },
    },
    {
      id: 'task-002',
      completedAt: '2026-11-28T21:10:00Z',
      status: 'done',
      repo: 'yo-illuminate',
      cwd: '/Users/yoshih/yo-illuminate',
      title: 'Add 10-segment vertical VU meter for P(godspeed)',
      summary: 'Replaced static progress bar with vertical LED VU meter + sparkline.',
      verification: ['go test ./...', 'manual HUD check'],
      agent: {
        kind: 'agy',
        conversationId: '7f158b34-1234-4abc-9def-001122334455',
      },
      plan: {
        path: '~/.gemini/antigravity-cli/brain/7f158b34/implementation_plan.md',
        title: 'Vertical VU Meter',
        excerpt: '10-segment red -> amber -> green LED stack.',
      },
      git: {
        branch: 'main',
        commit: 'a1b2c3d4567890abcdef123',
        shortSha: 'a1b2c3d',
        filesChanged: 3,
        insertions: 142,
        deletions: 28,
      },
    },
  ];

  const CONVERSATIONS = [
    {
      conversationId: '7f158b34-1234-4abc-9def-001122334455',
      agentKind: 'agy',
      repo: 'yo-illuminate',
      lastCompleted: '2026-11-28T23:40:00Z',
      tasks: COMPLETED_TASKS,
    },
  ];

  const HUD_PAYLOADS = {
    pray: {
      ok: true,
      liveCount: 2,
      updatedAt: NOW,
      s1Server: {
        status: 'online',
        running: true,
        endpoint: 'http://127.0.0.1:8080/v1/systemone',
        model: 'Clef-Flash',
        lastLatencyMs: 420,
        queueDepth: 0,
        lastError: null,
      },
      completedTasks: COMPLETED_TASKS,
      conversations: CONVERSATIONS,
      godspeedRuns: [],
      agents: [
        {
          ok: true,
          id: 'pid:42101',
          pid: 42101,
          isLive: true,
          kind: 'agy',
          modelProvider: 'gemini',
          conversationId: '7f158b34-1234-4abc-9def-001122334455',
          filePath: null,
          fileName: 'transcript.jsonl',
          repo: 'yo-illuminate',
          header: 'agy · yo-illuminate',
          sidebarLabel: 'api-refactor',
          summary: 'Pre-Flight Spec locked for 2-state HUD simplification.',
          pwd: '~/yo-illuminate',
          cwdFull: '/Users/yoshih/yo-illuminate',
          currentCmd: 'go test ./...',
          impliedObjective: 'Simplify HUD to 2 states (pray / godspeed) + double-click detailed view',
          pPercent: 88,
          ctaReady: true,
          isCompleted: false,
          lastUserPromptMs: NOW_MS - 15000,
          impulse: {
            pConfidence: 0.88,
            pPercent: 88,
            model: 'clef-flash',
            inputTokens: 482,
            latencyMs: 420,
            evaluatedAt: NOW,
          },
          s1Status: 'scored',
          s1Error: null,
          history: [
            { turn: 1, p: 28, contextTokens: 3200 },
            { turn: 2, p: 51, contextTokens: 7800 },
            { turn: 3, p: 72, contextTokens: 13400 },
            { turn: 4, p: 88, contextTokens: 18200 },
          ],
          lastActiveMs: NOW_MS - 4000,
          contextTokens: 18200,
          metrics: {
            steps: 14,
            cacheHitPct: 84,
            contextTokens: 18200,
            humanPhraseCount: 9,
            agentSignalChars: 1640,
            filesTouched: 4,
            errorCount: 0,
          },
          updatedAt: NOW,
        },
        {
          ok: true,
          id: 'pid:42198',
          pid: 42198,
          isLive: true,
          kind: 'agy',
          modelProvider: 'gemini',
          conversationId: '9c441e02-5678-4def-8abc-667788990011',
          filePath: null,
          fileName: 'transcript.jsonl',
          repo: 'analytics',
          header: 'agy · analytics',
          sidebarLabel: 'data-ingest',
          summary: 'Clarifying input schema and deduplication window.',
          pwd: '~/analytics',
          cwdFull: '/Users/yoshih/analytics',
          currentCmd: 'rg "schema" pipelines/',
          impliedObjective: 'Build nightly R2 Iceberg rollup for session telemetry',
          pPercent: 46,
          ctaReady: false,
          isCompleted: false,
          lastUserPromptMs: NOW_MS - 60000,
          impulse: {
            pConfidence: 0.46,
            pPercent: 46,
            model: 'clef-flash',
            inputTokens: 390,
            latencyMs: 380,
            evaluatedAt: NOW,
          },
          s1Status: 'scored',
          s1Error: null,
          history: [
            { turn: 1, p: 22, contextTokens: 2100 },
            { turn: 2, p: 39, contextTokens: 5400 },
            { turn: 3, p: 46, contextTokens: 9100 },
          ],
          lastActiveMs: NOW_MS - 12000,
          contextTokens: 9100,
          metrics: {
            steps: 7,
            cacheHitPct: 71,
            contextTokens: 9100,
            humanPhraseCount: 4,
            agentSignalChars: 980,
            filesTouched: 2,
            errorCount: 1,
          },
          updatedAt: NOW,
        },
      ],
    },

    godspeed: {
      ok: true,
      liveCount: 2,
      updatedAt: NOW,
      s1Server: {
        status: 'online',
        running: true,
        endpoint: 'http://127.0.0.1:8080/v1/systemone',
        model: 'Clef-Flash',
        lastLatencyMs: 390,
        queueDepth: 0,
        lastError: null,
      },
      completedTasks: COMPLETED_TASKS,
      conversations: CONVERSATIONS,
      godspeedRuns: [
        {
          id: 'run-1',
          pid: 42101,
          conversationId: '7f158b34-1234-4abc-9def-001122334455',
          repo: 'yo-illuminate',
          cwd: '/Users/yoshih/yo-illuminate',
          status: 'fin',
          startedAt: '2026-11-29T00:02:00Z',
          finishedAt: '2026-11-29T00:11:00Z',
          resultUrl: 'https://github.com/yoshih/yo-illuminate/commit/57ef3c5',
          commitSha: '57ef3c5',
          summary: 'Shipped 2-state HUD + double-click Trace/History panel.',
        },
      ],
      agents: [
        {
          ok: true,
          id: 'pid:42101',
          pid: 42101,
          isLive: true,
          kind: 'agy',
          modelProvider: 'gemini',
          conversationId: '7f158b34-1234-4abc-9def-001122334455',
          filePath: null,
          fileName: 'transcript.jsonl',
          repo: 'yo-illuminate',
          header: 'agy · yo-illuminate',
          sidebarLabel: 'api-refactor',
          summary: 'Shipped 2-state HUD + double-click Trace/History panel.',
          pwd: '~/yo-illuminate',
          cwdFull: '/Users/yoshih/yo-illuminate',
          currentCmd: 'make test',
          impliedObjective: 'Simplify HUD to 2 states (pray / godspeed) + double-click detailed view',
          pPercent: 92,
          ctaReady: false,
          isCompleted: true,
          completedAt: '2026-11-29T00:11:00Z',
          completedTaskId: 'task-001',
          resultUrl: 'https://github.com/yoshih/yo-illuminate/commit/57ef3c5',
          lastUserPromptMs: NOW_MS - 300000,
          impulse: {
            pConfidence: 0.92,
            pPercent: 92,
            model: 'clef-flash',
            inputTokens: 510,
            latencyMs: 390,
            evaluatedAt: NOW,
          },
          s1Status: 'scored',
          s1Error: null,
          history: [
            { turn: 1, p: 40, contextTokens: 4200 },
            { turn: 2, p: 78, contextTokens: 11200 },
            { turn: 3, p: 92, contextTokens: 21400 },
          ],
          lastActiveMs: NOW_MS - 30000,
          contextTokens: 21400,
          metrics: {
            steps: 22,
            cacheHitPct: 89,
            contextTokens: 21400,
            humanPhraseCount: 9,
            agentSignalChars: 2100,
            filesTouched: 6,
            errorCount: 0,
          },
          updatedAt: NOW,
        },
      ],
    },

    empty: {
      ok: true,
      liveCount: 0,
      updatedAt: NOW,
      s1Server: {
        status: 'offline',
        running: false,
        endpoint: 'http://127.0.0.1:8080/v1/systemone',
        model: 'Clef-Flash',
        lastLatencyMs: null,
        queueDepth: 0,
        lastError: 'connection refused',
      },
      completedTasks: COMPLETED_TASKS,
      conversations: CONVERSATIONS,
      godspeedRuns: [],
      agents: [],
    },
  };

  const TRACE_FIXTURE = {
    ok: true,
    pid: 42101,
    conversationId: '7f158b34-1234-4abc-9def-001122334455',
    repo: 'yo-illuminate',
    turns: [
      {
        turnIndex: 1,
        timestamp: '2026-11-29T00:02:10Z',
        userPrompt: 'Simplify HUD to only 2 states: pray and godspeed. Put trace and history in double-click menu.',
        model: 'gemini-4-neon',
        inputTokens: 6420,
        cacheReadTokens: 4100,
        outputTokens: 410,
        errorCount: 0,
        toolSpans: [
          {
            name: 'read_file',
            summary: 'ui/js/sidebar.js',
            status: 'DONE',
            outputPreview: '84 lines read',
          },
        ],
        assistantOutput: 'Locked Pre-Flight Spec for 2-state HUD + double-click detailed view.',
      },
      {
        turnIndex: 2,
        timestamp: '2026-11-29T00:06:42Z',
        userPrompt: '/godspeed',
        model: 'gemini-4-neon',
        inputTokens: 14800,
        cacheReadTokens: 12100,
        outputTokens: 890,
        errorCount: 0,
        toolSpans: [
          {
            name: 'edit_file',
            summary: 'ui/js/sidebar.js',
            status: 'DONE',
            outputPreview: 'Updated sidebar rows + dblclick handler',
          },
          {
            name: 'run_command',
            summary: 'make test',
            status: 'DONE',
            outputPreview: 'go test ./... PASS\nui/js syntax: ok',
          },
        ],
        assistantOutput: 'Done! All tests pass and the 2-state HUD is ready for review.',
      },
    ],
  };

  const PLAN_FIXTURE = {
    ok: true,
    taskId: 'task-001',
    title: 'Local Turn Trace Viewer',
    path: '~/.gemini/antigravity-cli/brain/7f158b34/implementation_plan.md',
    content: [
      '# Implementation Plan — Local Turn Trace Viewer',
      '',
      '## Goal',
      'Inspect on-disk agy transcripts turn-by-turn without leaving the HUD.',
      '',
      '## Steps',
      '1. Parse transcript JSONL into `TraceTurn` + `TraceToolSpan`.',
      '2. Expose `GET /api/trace?pid=<pid>|conversation=<id>`.',
      '3. Render turn stepper (`← Prev` / `Next →`) inside the Detailed View.',
    ].join('\n'),
  };

  // 5-slide cohesive purple deck differentiating PRAY, GODSPEED, and FIN by SHAPE + PURPLE INTENSITY.
  const STARTER_DECK = {
    name: 'illuminate-v2',
    canvasWidth: 1200,
    canvasHeight: 750,
    tokens: { ...DEFAULT_TOKENS },
    slides: [
      {
        id: 'slide-pray',
        title: '1. PRAY (Dashed Blueprint)',
        notes: 'PRAY = Dashed rectangular blueprint (sharp 6px corners, flat white -> soft lavender wash as % rises, zero glow).',
        background: '#f2f2f5',
        elements: [
          { id: 'pr-top', type: 'rect', x: 0, y: 0, w: 1200, h: 48, fill: '#f8f8fa', stroke: '#e2e2e7', strokeWidth: 1, radius: 0, text: '', fontSize: 13, fontWeight: 600, color: '#18181b', align: 'left' },
          { id: 'pr-brand', type: 'text', x: 20, y: 12, w: 130, h: 24, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'ILLUMINATE', fontSize: 12, fontWeight: 800, color: '#18181b', align: 'left' },
          { id: 'pr-theme', type: 'pill', x: 1094, y: 11, w: 86, h: 26, fill: '#e9e9ee', stroke: '#d4d4d8', strokeWidth: 1, radius: 999, text: '☾ Dark', fontSize: 11, fontWeight: 700, color: '#27272a', align: 'center' },

          // Left Sidebar — Dashed Blueprint PRAY tiles + Vertical VU
          { id: 'pr-side', type: 'rect', x: 0, y: 48, w: 264, h: 702, fill: '#e9e9ee', stroke: '#dcdce2', strokeWidth: 1, radius: 0, text: '', fontSize: 12, fontWeight: 500, color: '#18181b', align: 'left' },

          { id: 'pr-row1', type: 'rect', x: 14, y: 74, w: 236, h: 62, fill: 'linear-gradient(135deg, #ffffff 0%, #ede9fe 100%)', stroke: '#a855f7', strokeWidth: 1.5, borderStyle: 'dashed', radius: 6, text: '      api-refactor\n      PRAY', fontSize: 12, fontWeight: 600, color: '#3b0764', align: 'left' },
          { id: 'pr-r1-vu-bg', type: 'rect', x: 24, y: 83, w: 10, h: 44, fill: '#f3e8ff', stroke: '#c4b5fd', strokeWidth: 1, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#6b21a8', align: 'center' },
          { id: 'pr-r1-vu-fill', type: 'rect', x: 25, y: 97, w: 8, h: 29, fill: 'linear-gradient(0deg, #d8b4fe 0%, #9333ea 100%)', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center' },

          { id: 'pr-row2', type: 'rect', x: 14, y: 148, w: 236, h: 62, fill: 'linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)', stroke: '#c4b5fd', strokeWidth: 1.5, borderStyle: 'dashed', radius: 6, text: '      ui-polish\n      PRAY', fontSize: 12, fontWeight: 600, color: '#4c1d95', align: 'left' },
          { id: 'pr-r2-vu-bg', type: 'rect', x: 24, y: 157, w: 10, h: 44, fill: '#f5f3ff', stroke: '#ddd6fe', strokeWidth: 1, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#6b21a8', align: 'center' },
          { id: 'pr-r2-vu-fill', type: 'rect', x: 25, y: 179, w: 8, h: 21, fill: 'linear-gradient(0deg, #e9d5ff 0%, #a855f7 100%)', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center' },

          { id: 'pr-row3', type: 'rect', x: 14, y: 222, w: 236, h: 62, fill: '#ffffff', stroke: '#d4d4d8', strokeWidth: 1.5, borderStyle: 'dashed', radius: 6, text: '      data-ingest\n      PRAY', fontSize: 12, fontWeight: 600, color: '#3f3f46', align: 'left' },
          { id: 'pr-r3-vu-bg', type: 'rect', x: 24, y: 231, w: 10, h: 44, fill: '#f4f4f5', stroke: '#e4e4e7', strokeWidth: 1, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#71717a', align: 'center' },
          { id: 'pr-r3-vu-fill', type: 'rect', x: 25, y: 264, w: 8, h: 10, fill: '#d8b4fe', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#581c87', align: 'center' },

          // Right Stage — Dashed Architectural Blueprints (sharp corners, flat, white -> lavender)
          { id: 'pr-list1', type: 'rect', x: 296, y: 84, w: 864, h: 132, fill: 'linear-gradient(135deg, #ffffff 0%, #ede9fe 75%, #ddd6fe 100%)', stroke: '#a855f7', strokeWidth: 2, borderStyle: 'dashed', radius: 6, text: '', fontSize: 13, fontWeight: 500, color: '#3b0764', align: 'left' },
          { id: 'pr-l1-info', type: 'text', x: 328, y: 116, w: 630, h: 68, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'api-refactor\nClarifying Pre-Flight Spec and verification split', fontSize: 15, fontWeight: 700, color: '#3b0764', align: 'left' },
          { id: 'pr-l1-state', type: 'text', x: 1006, y: 136, w: 126, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '◌ PRAY', fontSize: 13, fontWeight: 800, color: '#7c3aed', align: 'right' },

          { id: 'pr-list2', type: 'rect', x: 296, y: 236, w: 864, h: 132, fill: 'linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)', stroke: '#c4b5fd', strokeWidth: 2, borderStyle: 'dashed', radius: 6, text: '', fontSize: 13, fontWeight: 500, color: '#4c1d95', align: 'left' },
          { id: 'pr-l2-info', type: 'text', x: 328, y: 268, w: 630, h: 68, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'ui-polish\nLocking purple theme + shape differentiation', fontSize: 15, fontWeight: 600, color: '#4c1d95', align: 'left' },
          { id: 'pr-l2-state', type: 'text', x: 1006, y: 288, w: 126, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '◌ PRAY', fontSize: 13, fontWeight: 700, color: '#8b5cf6', align: 'right' },

          { id: 'pr-list3', type: 'rect', x: 296, y: 388, w: 864, h: 132, fill: '#ffffff', stroke: '#d4d4d8', strokeWidth: 2, borderStyle: 'dashed', radius: 6, text: '', fontSize: 13, fontWeight: 500, color: '#27272a', align: 'left' },
          { id: 'pr-l3-info', type: 'text', x: 328, y: 420, w: 630, h: 68, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'data-ingest\nDefining input schema and Iceberg rollup cadence', fontSize: 15, fontWeight: 600, color: '#27272a', align: 'left' },
          { id: 'pr-l3-state', type: 'text', x: 1006, y: 440, w: 126, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '◌ PRAY', fontSize: 13, fontWeight: 700, color: '#71717a', align: 'right' },
        ],
      },
      {
        id: 'slide-godspeed',
        title: '2. GODSPEED (Neon Capsule)',
        notes: 'All 3 shapes side-by-side in Light Grey: GODSPEED = tall glowing pill-capsule (28px radius, full electric neon purple), PRAY = dashed sharp blueprint (6px radius), FIN = compact sealed bar (84px tall, recessed).',
        background: '#f2f2f5',
        elements: [
          { id: 'p-top', type: 'rect', x: 0, y: 0, w: 1200, h: 48, fill: '#f8f8fa', stroke: '#e2e2e7', strokeWidth: 1, radius: 0, text: '', fontSize: 13, fontWeight: 600, color: '#18181b', align: 'left' },
          { id: 'p-brand', type: 'text', x: 20, y: 12, w: 130, h: 24, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'ILLUMINATE', fontSize: 12, fontWeight: 800, color: '#18181b', align: 'left' },
          { id: 'p-theme', type: 'pill', x: 1094, y: 11, w: 86, h: 26, fill: '#e9e9ee', stroke: '#d4d4d8', strokeWidth: 1, radius: 999, text: '☾ Dark', fontSize: 11, fontWeight: 700, color: '#27272a', align: 'center' },

          { id: 'p-side', type: 'rect', x: 0, y: 48, w: 264, h: 702, fill: '#e9e9ee', stroke: '#dcdce2', strokeWidth: 1, radius: 0, text: '', fontSize: 12, fontWeight: 500, color: '#18181b', align: 'left' },

          // Left 1: GODSPEED Capsule (24px pill radius, full neon purple)
          { id: 'p-row1', type: 'rect', x: 14, y: 74, w: 236, h: 68, fill: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 42%, #c026d3 100%)', stroke: '#f0abfc', strokeWidth: 2, radius: 24, text: '      api-refactor\n      ⚡ GODSPEED', fontSize: 12, fontWeight: 700, color: '#ffffff', align: 'left', shadow: '0 8px 24px rgba(147,51,234,0.48)' },
          { id: 'p-r1-vu-bg', type: 'rect', x: 26, y: 86, w: 10, h: 44, fill: 'rgba(15, 7, 32, 0.5)', stroke: 'rgba(255,255,255,0.35)', strokeWidth: 1, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center' },
          { id: 'p-r1-vu-fill', type: 'rect', x: 27, y: 88, w: 8, h: 40, fill: 'linear-gradient(0deg, #ffffff 0%, #f0abfc 50%, #e879f9 100%)', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center', anim: 'vu-fill-up' },

          // Left 2: PRAY Blueprint (dashed, sharp 6px)
          { id: 'p-row2', type: 'rect', x: 14, y: 158, w: 236, h: 60, fill: 'linear-gradient(135deg, #ffffff 0%, #ede9fe 100%)', stroke: '#a855f7', strokeWidth: 1.5, borderStyle: 'dashed', radius: 6, text: '      ui-polish\n      ◌ PRAY', fontSize: 12, fontWeight: 600, color: '#3b0764', align: 'left' },
          { id: 'p-r2-vu-bg', type: 'rect', x: 24, y: 166, w: 10, h: 44, fill: '#f3e8ff', stroke: '#c4b5fd', strokeWidth: 1, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#6b21a8', align: 'center' },
          { id: 'p-r2-vu-fill', type: 'rect', x: 25, y: 184, w: 8, h: 25, fill: 'linear-gradient(0deg, #d8b4fe 0%, #9333ea 100%)', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center' },

          // Left 3: FIN Sealed Compact Bar (short 48px, crisp 4px, double border)
          { id: 'p-row3', type: 'rect', x: 14, y: 234, w: 236, h: 48, fill: '#e4dff0', stroke: '#7e22ce', strokeWidth: 3, borderStyle: 'double', radius: 4, text: '      data-ingest · ✓ FIN', fontSize: 12, fontWeight: 700, color: '#3b0764', align: 'left' },
          { id: 'p-r3-vu-bg', type: 'rect', x: 24, y: 242, w: 8, h: 32, fill: '#c4b5fd', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#3b0764', align: 'center' },

          // Right 1 — GODSPEED: Tall Elevated Neon Capsule (radius 28px)
          { id: 'p-list1', type: 'rect', x: 296, y: 84, w: 864, h: 164, fill: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 42%, #c026d3 100%)', stroke: '#f0abfc', strokeWidth: 2, radius: 28, text: '', fontSize: 13, fontWeight: 500, color: '#ffffff', align: 'left', shadow: '0 16px 46px rgba(147,51,234,0.58)' },
          { id: 'p-l1-info', type: 'text', x: 334, y: 130, w: 620, h: 68, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'api-refactor\nAutonomous execution in progress', fontSize: 16, fontWeight: 700, color: '#ffffff', align: 'left' },
          { id: 'p-l1-state', type: 'text', x: 990, y: 152, w: 136, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '⚡ GODSPEED', fontSize: 14, fontWeight: 800, color: '#ffffff', align: 'right' },

          // Right 2 — PRAY: Dashed Sharp Blueprint (radius 6px, flat)
          { id: 'p-list2', type: 'rect', x: 296, y: 274, w: 864, h: 130, fill: 'linear-gradient(135deg, #ffffff 0%, #ede9fe 70%, #ddd6fe 100%)', stroke: '#a855f7', strokeWidth: 2, borderStyle: 'dashed', radius: 6, text: '', fontSize: 13, fontWeight: 500, color: '#3b0764', align: 'left' },
          { id: 'p-l2-info', type: 'text', x: 328, y: 306, w: 630, h: 68, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'ui-polish\nDashed blueprint shape while praying (gradually deepens purple)', fontSize: 15, fontWeight: 600, color: '#3b0764', align: 'left' },
          { id: 'p-l2-state', type: 'text', x: 1006, y: 324, w: 126, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '◌ PRAY', fontSize: 13, fontWeight: 800, color: '#7c3aed', align: 'right' },

          // Right 3 — FIN: Compact Sealed Stamp Bar (82px tall, sharp 4px, double border)
          { id: 'p-list3', type: 'rect', x: 296, y: 428, w: 864, h: 82, fill: '#e8e3f3', stroke: '#7e22ce', strokeWidth: 3, borderStyle: 'double', radius: 4, text: '', fontSize: 13, fontWeight: 500, color: '#3b0764', align: 'left' },
          { id: 'p-l3-bar', type: 'rect', x: 299, y: 431, w: 8, h: 76, fill: '#7e22ce', stroke: 'transparent', strokeWidth: 0, radius: 2, text: '', fontSize: 10, fontWeight: 700, color: '#ffffff', align: 'center' },
          { id: 'p-l3-info', type: 'text', x: 328, y: 446, w: 630, h: 48, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'data-ingest   ·   Completed nightly Iceberg rollup', fontSize: 14, fontWeight: 700, color: '#3b0764', align: 'left' },
          { id: 'p-l3-state', type: 'text', x: 1006, y: 454, w: 126, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '✓ FIN', fontSize: 13, fontWeight: 800, color: '#6b21a8', align: 'right' },
        ],
      },
      {
        id: 'slide-fin',
        title: '3. FIN (Sealed Bars)',
        notes: 'FIN = Compact, sealed, double-bordered archival bars (82px tall, sharp 4px corners, solid purple left stamp stripe). Visually settles down so nothing competes with active GODSPEED capsules.',
        background: '#f2f2f5',
        elements: [
          { id: 'f-top', type: 'rect', x: 0, y: 0, w: 1200, h: 48, fill: '#f8f8fa', stroke: '#e2e2e7', strokeWidth: 1, radius: 0, text: '', fontSize: 13, fontWeight: 600, color: '#18181b', align: 'left' },
          { id: 'f-brand', type: 'text', x: 20, y: 12, w: 130, h: 24, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'ILLUMINATE', fontSize: 12, fontWeight: 800, color: '#18181b', align: 'left' },
          { id: 'f-theme', type: 'pill', x: 1094, y: 11, w: 86, h: 26, fill: '#e9e9ee', stroke: '#d4d4d8', strokeWidth: 1, radius: 999, text: '☾ Dark', fontSize: 11, fontWeight: 700, color: '#27272a', align: 'center' },

          { id: 'f-side', type: 'rect', x: 0, y: 48, w: 264, h: 702, fill: '#e9e9ee', stroke: '#dcdce2', strokeWidth: 1, radius: 0, text: '', fontSize: 12, fontWeight: 500, color: '#18181b', align: 'left' },
          { id: 'f-row1', type: 'rect', x: 14, y: 74, w: 236, h: 48, fill: '#e8e3f3', stroke: '#7e22ce', strokeWidth: 3, borderStyle: 'double', radius: 4, text: '      api-refactor · ✓ FIN', fontSize: 12, fontWeight: 700, color: '#3b0764', align: 'left' },
          { id: 'f-r1-vu', type: 'rect', x: 24, y: 82, w: 8, h: 32, fill: '#7e22ce', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center' },
          { id: 'f-row2', type: 'rect', x: 14, y: 134, w: 236, h: 48, fill: '#e8e3f3', stroke: '#7e22ce', strokeWidth: 3, borderStyle: 'double', radius: 4, text: '      ui-polish · ✓ FIN', fontSize: 12, fontWeight: 700, color: '#3b0764', align: 'left' },
          { id: 'f-r2-vu', type: 'rect', x: 24, y: 142, w: 8, h: 32, fill: '#7e22ce', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center' },

          // Right Stage — Compact Sealed FIN Bars
          { id: 'f-list1', type: 'rect', x: 296, y: 84, w: 864, h: 84, fill: '#e8e3f3', stroke: '#7e22ce', strokeWidth: 3, borderStyle: 'double', radius: 4, text: '', fontSize: 13, fontWeight: 500, color: '#3b0764', align: 'left' },
          { id: 'f-l1-bar', type: 'rect', x: 299, y: 87, w: 8, h: 78, fill: '#7e22ce', stroke: 'transparent', strokeWidth: 0, radius: 2, text: '', fontSize: 10, fontWeight: 700, color: '#ffffff', align: 'center' },
          { id: 'f-l1-info', type: 'text', x: 328, y: 104, w: 640, h: 48, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'api-refactor   ·   Shipped monitor-only HUD (Commit 57ef3c5)', fontSize: 14, fontWeight: 700, color: '#3b0764', align: 'left' },
          { id: 'f-l1-state', type: 'text', x: 1006, y: 112, w: 126, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '✓ FIN', fontSize: 13, fontWeight: 800, color: '#6b21a8', align: 'right' },

          { id: 'f-list2', type: 'rect', x: 296, y: 186, w: 864, h: 84, fill: '#e8e3f3', stroke: '#7e22ce', strokeWidth: 3, borderStyle: 'double', radius: 4, text: '', fontSize: 13, fontWeight: 500, color: '#3b0764', align: 'left' },
          { id: 'f-l2-bar', type: 'rect', x: 299, y: 189, w: 8, h: 78, fill: '#7e22ce', stroke: 'transparent', strokeWidth: 0, radius: 2, text: '', fontSize: 10, fontWeight: 700, color: '#ffffff', align: 'center' },
          { id: 'f-l2-info', type: 'text', x: 328, y: 206, w: 640, h: 48, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'ui-polish   ·   Shipped purple theme + 3-shape hierarchy', fontSize: 14, fontWeight: 700, color: '#3b0764', align: 'left' },
          { id: 'f-l2-state', type: 'text', x: 1006, y: 214, w: 126, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '✓ FIN', fontSize: 13, fontWeight: 800, color: '#6b21a8', align: 'right' },
        ],
      },
      {
        id: 'slide-dark',
        title: '4. Dark Grey (All 3 Shapes)',
        notes: 'Dark Grey mode (#16161a) showing all 3 purple shapes together: GODSPEED (tall glowing neon capsule), PRAY (dashed sharp blueprint), FIN (compact sealed double-border bar) + 2x-click VU % peek.',
        background: '#16161a',
        elements: [
          { id: 'g-top', type: 'rect', x: 0, y: 0, w: 1200, h: 48, fill: '#1e1e24', stroke: '#2e2e38', strokeWidth: 1, radius: 0, text: '', fontSize: 13, fontWeight: 600, color: '#f4f4f5', align: 'left' },
          { id: 'g-brand', type: 'text', x: 20, y: 12, w: 130, h: 24, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'ILLUMINATE', fontSize: 12, fontWeight: 800, color: '#f4f4f5', align: 'left' },
          { id: 'g-theme', type: 'pill', x: 1094, y: 11, w: 86, h: 26, fill: '#27272f', stroke: '#3f3f46', strokeWidth: 1, radius: 999, text: '☀ Light', fontSize: 11, fontWeight: 700, color: '#f4f4f5', align: 'center' },

          { id: 'g-side', type: 'rect', x: 0, y: 48, w: 264, h: 702, fill: '#1c1c21', stroke: '#2e2e38', strokeWidth: 1, radius: 0, text: '', fontSize: 12, fontWeight: 500, color: '#f4f4f5', align: 'left' },

          { id: 'g-row1', type: 'rect', x: 14, y: 74, w: 236, h: 68, fill: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 40%, #c026d3 100%)', stroke: '#f0abfc', strokeWidth: 2, radius: 24, text: '      api-refactor\n      ⚡ GODSPEED', fontSize: 12, fontWeight: 700, color: '#ffffff', align: 'left', shadow: '0 8px 24px rgba(168,85,247,0.52)' },
          { id: 'g-r1-vu-bg', type: 'rect', x: 26, y: 86, w: 10, h: 44, fill: 'rgba(15, 7, 32, 0.55)', stroke: 'rgba(255,255,255,0.35)', strokeWidth: 1, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center' },
          { id: 'g-r1-vu-fill', type: 'rect', x: 27, y: 88, w: 8, h: 40, fill: 'linear-gradient(0deg, #ffffff 0%, #f0abfc 50%, #e879f9 100%)', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center', anim: 'vu-fill-up' },
          { id: 'g-r1-peek', type: 'pill', x: 14, y: 54, w: 48, h: 20, fill: '#09090b', stroke: '#e879f9', strokeWidth: 1, radius: 999, text: '92%', fontSize: 10, fontWeight: 800, color: '#f0abfc', align: 'center' },

          { id: 'g-row2', type: 'rect', x: 14, y: 158, w: 236, h: 60, fill: '#22202d', stroke: '#a855f7', strokeWidth: 1.5, borderStyle: 'dashed', radius: 6, text: '      ui-polish\n      ◌ PRAY', fontSize: 12, fontWeight: 600, color: '#e9d5ff', align: 'left' },
          { id: 'g-r2-vu-bg', type: 'rect', x: 24, y: 166, w: 10, h: 44, fill: '#16161a', stroke: '#581c87', strokeWidth: 1, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#a855f7', align: 'center' },
          { id: 'g-r2-vu-fill', type: 'rect', x: 25, y: 186, w: 8, h: 23, fill: '#a855f7', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center' },

          { id: 'g-row3', type: 'rect', x: 14, y: 234, w: 236, h: 48, fill: '#201c2a', stroke: '#7e22ce', strokeWidth: 3, borderStyle: 'double', radius: 4, text: '      data-ingest · ✓ FIN', fontSize: 12, fontWeight: 700, color: '#d8b4fe', align: 'left' },
          { id: 'g-r3-vu', type: 'rect', x: 24, y: 242, w: 8, h: 32, fill: '#9333ea', stroke: 'transparent', strokeWidth: 0, radius: 999, text: '', fontSize: 8, fontWeight: 700, color: '#ffffff', align: 'center' },

          // Right Stage — 3 unmistakable shapes in Dark Grey + Purple
          { id: 'g-list1', type: 'rect', x: 296, y: 84, w: 864, h: 164, fill: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 40%, #c026d3 100%)', stroke: '#f0abfc', strokeWidth: 2, radius: 28, text: '', fontSize: 13, fontWeight: 500, color: '#ffffff', align: 'left', shadow: '0 18px 48px rgba(168,85,247,0.62)' },
          { id: 'g-l1-body', type: 'text', x: 334, y: 130, w: 620, h: 68, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'api-refactor\nAutonomous execution in progress', fontSize: 16, fontWeight: 700, color: '#ffffff', align: 'left' },
          { id: 'g-l1-state', type: 'text', x: 990, y: 152, w: 136, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '⚡ GODSPEED', fontSize: 14, fontWeight: 800, color: '#ffffff', align: 'right' },

          { id: 'g-list2', type: 'rect', x: 296, y: 274, w: 864, h: 130, fill: 'linear-gradient(135deg, #222228 0%, #2d2342 100%)', stroke: '#a855f7', strokeWidth: 2, borderStyle: 'dashed', radius: 6, text: '', fontSize: 13, fontWeight: 500, color: '#e9d5ff', align: 'left' },
          { id: 'g-l2-body', type: 'text', x: 328, y: 306, w: 630, h: 68, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'ui-polish\nDashed blueprint shape while praying (gradually deepens purple)', fontSize: 15, fontWeight: 600, color: '#e9d5ff', align: 'left' },
          { id: 'g-l2-state', type: 'text', x: 1006, y: 324, w: 126, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '◌ PRAY', fontSize: 13, fontWeight: 800, color: '#c084fc', align: 'right' },

          { id: 'g-list3', type: 'rect', x: 296, y: 428, w: 864, h: 82, fill: '#201c2a', stroke: '#7e22ce', strokeWidth: 3, borderStyle: 'double', radius: 4, text: '', fontSize: 13, fontWeight: 500, color: '#d8b4fe', align: 'left' },
          { id: 'g-l3-bar', type: 'rect', x: 299, y: 431, w: 8, h: 76, fill: '#9333ea', stroke: 'transparent', strokeWidth: 0, radius: 2, text: '', fontSize: 10, fontWeight: 700, color: '#ffffff', align: 'center' },
          { id: 'g-l3-body', type: 'text', x: 328, y: 446, w: 630, h: 48, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'data-ingest   ·   Completed nightly Iceberg rollup', fontSize: 14, fontWeight: 700, color: '#d8b4fe', align: 'left' },
          { id: 'g-l3-state', type: 'text', x: 1006, y: 454, w: 126, h: 28, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: '✓ FIN', fontSize: 13, fontWeight: 800, color: '#c084fc', align: 'right' },
        ],
      },
      {
        id: 'slide-details',
        title: '5. 2x-Click Details',
        notes: 'Double-clicking any left-panel row opens Detailed View (Trace + History).',
        background: '#f2f2f5',
        elements: [
          { id: 'd-top', type: 'rect', x: 0, y: 0, w: 1200, h: 48, fill: '#f8f8fa', stroke: '#e2e2e7', strokeWidth: 1, radius: 0, text: '', fontSize: 13, fontWeight: 600, color: '#18181b', align: 'left' },
          { id: 'd-brand', type: 'text', x: 20, y: 12, w: 130, h: 24, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, radius: 0, text: 'ILLUMINATE', fontSize: 12, fontWeight: 800, color: '#18181b', align: 'left' },

          { id: 'd-side', type: 'rect', x: 0, y: 48, w: 248, h: 702, fill: '#e9e9ee', stroke: '#dcdce2', strokeWidth: 1, radius: 0, text: '', fontSize: 12, fontWeight: 500, color: '#18181b', align: 'left' },
          { id: 'd-row1', type: 'rect', x: 14, y: 74, w: 220, h: 58, fill: '#ffffff', stroke: '#7c3aed', strokeWidth: 2, radius: 12, text: 'api-refactor (2x)\nGODSPEED', fontSize: 13, fontWeight: 700, color: '#18181b', align: 'left' },
          { id: 'd-menu', type: 'rect', x: 26, y: 140, w: 196, h: 86, fill: '#18181b', stroke: '#3f3f46', strokeWidth: 1, radius: 10, text: '▸ Trace\n▸ History', fontSize: 13, fontWeight: 600, color: '#ffffff', align: 'left' },

          { id: 'd-stage', type: 'rect', x: 288, y: 84, w: 872, h: 616, fill: '#ffffff', stroke: '#dcdce2', strokeWidth: 1, radius: 18, text: '', fontSize: 13, fontWeight: 500, color: '#18181b', align: 'left' },
          { id: 'd-tab1', type: 'pill', x: 312, y: 108, w: 110, h: 32, fill: '#18181b', stroke: '#18181b', strokeWidth: 1, radius: 8, text: 'Trace', fontSize: 13, fontWeight: 700, color: '#ffffff', align: 'center' },
          { id: 'd-tab2', type: 'pill', x: 432, y: 108, w: 110, h: 32, fill: '#f4f4f5', stroke: '#e4e4e7', strokeWidth: 1, radius: 8, text: 'History', fontSize: 13, fontWeight: 600, color: '#3f3f46', align: 'center' },
          { id: 'd-close', type: 'pill', x: 1072, y: 108, w: 64, h: 32, fill: '#f4f4f5', stroke: '#e4e4e7', strokeWidth: 1, radius: 8, text: '✕', fontSize: 13, fontWeight: 700, color: '#3f3f46', align: 'center' },

          { id: 'd-turns', type: 'rect', x: 312, y: 160, w: 210, h: 516, fill: '#f8f8fa', stroke: '#e4e4e7', strokeWidth: 1, radius: 12, text: 'T1  ·  1 span\n\nT2  ·  2 spans  ◀', fontSize: 13, fontWeight: 600, color: '#18181b', align: 'left' },
          { id: 'd-span', type: 'rect', x: 540, y: 160, w: 596, h: 516, fill: '#ffffff', stroke: '#e4e4e7', strokeWidth: 1, radius: 12, text: 'TURN 2\n\nUSER: /godspeed\n\nSPANS:\n  edit_file  ui/js/sidebar.js\n  run_command  make test\n\nOUTPUT:\n  Done! All tests pass.', fontSize: 13, fontWeight: 500, color: '#27272a', align: 'left' },
        ],
      },
    ],
  };

  window.STUDIO_FIXTURES = {
    DEFAULT_TOKENS,
    HUD_PAYLOADS,
    TRACE_FIXTURE,
    PLAN_FIXTURE,
    STARTER_DECK,
  };
})();
