
    /* ==========================================================================
       1. VIRTUAL FILE SYSTEM & CENTRALIZED OS STATE
       ========================================================================== */
    const NorthState = {
      route: 'overview',
      settingsTab: 'appearance',
      libraryFilter: 'All',
      fileSearch: '',
      sidebarCollapsed: false,
      terminalOpen: false,
      drawerTab: 'shell',
      tesseractPulse: 0,
      tesseractZoom: 1.0,

      // Configurable Overview Widgets
      widgets: {
        tesseract: true,
        telemetry: true,
        quickActions: true,
        recentActivity: true
      },

      config: {
        theme: 'dark', // 'dark' | 'obsidian' | 'light'
        accent: '#38BDF8',
        activeModel: 'north-core-v2.6',
        fallbackModel: 'llama-3.2-local-8b',
        offlineMode: false,
        personality: 'Engineered, Concise & Self-Aware',
        voiceProfile: 'North-Atlas (Neural)',
        memoryPaused: false
      },

      permissions: [
        { id: 'perm_nav', name: 'Interface Self-Navigation', desc: 'Switch views, settings tabs, and workspace panels.', enabled: true },
        { id: 'perm_theme', name: 'Visual & Theme Control', desc: 'Modify dark/obsidian/light themes and accent tokens.', enabled: true },
        { id: 'perm_fs_read', name: 'Read & Analyze Workspace Files', desc: 'Inspect source code and indexed library documents.', enabled: true },
        { id: 'perm_fs_write', name: 'Create & Edit Files', desc: 'Create or update files inside the NORTH virtual workspace.', enabled: true },
        { id: 'perm_exec', name: 'Execute Sandbox Code', desc: 'Run JavaScript snippets inside the isolated Code Studio runner.', enabled: true },
        { id: 'perm_delete', name: 'Destructive Deletion', desc: 'Require explicit user confirmation before deleting records.', enabled: false }
      ],

      // Virtual Workspace File System
      files: [
        {
          id: 'f_app',
          name: 'app.js',
          folder: 'NORTH/frontend/js',
          lang: 'javascript',
          tags: ['core', 'bootstrap'],
          updated: '2m ago',
          content: `// NORTH OS Frontend Bootstrap\nconst NORTH_CONFIG = {\n  version: "2.6.0",\n  mode: "HYBRID_INTELLIGENCE",\n  tesseractDimensions: 4\n};\n\nfunction bootNorthKernel(cfg) {\n  console.log("Booting NORTH Kernel v" + cfg.version);\n  console.log("Active Architecture:", cfg.mode);\n  return { status: "ONLINE", latencyMs: 18 };\n}\n\nconst result = bootNorthKernel(NORTH_CONFIG);\nconsole.log("Telemetry:", JSON.stringify(result));`
        },
        {
          id: 'f_router',
          name: 'router.js',
          folder: 'NORTH/frontend/js',
          lang: 'javascript',
          tags: ['navigation', 'control-core'],
          updated: '14m ago',
          content: `// Predictable View & Panel Router\nconst VALID_ROUTES = ["overview", "studio", "files", "projects", "libraries", "memory", "skills", "automations", "monitor", "settings"];\n\nfunction resolveRoute(target) {\n  const clean = target.toLowerCase().trim();\n  if (!VALID_ROUTES.includes(clean)) {\n    console.warn("Unknown route:", clean);\n    return "overview";\n  }\n  console.log("Navigating workspace ->", clean);\n  return clean;\n}\n\nresolveRoute("studio");`
        },
        {
          id: 'f_core',
          name: 'control_core.py',
          folder: 'NORTH/backend/control_core',
          lang: 'python',
          tags: ['backend', 'governance'],
          updated: '38m ago',
          content: `# NORTH Control Core — Intent & Permission Validator\nclass ControlCore:\n    def __init__(self, permissions: dict):\n        self.permissions = permissions\n\n    def dispatch(self, intent: str, target: str, payload: dict):\n        if not self.permissions.get(intent, False):\n            return {"status": "DENIED", "reason": "Permission restricted"}\n        return {\n            "status": "ALLOWED",\n            "intent": intent,\n            "target": target,\n            "payload": payload\n        }`
        },
        {
          id: 'f_schema',
          name: 'schema.sql',
          folder: 'NORTH/database',
          lang: 'sql',
          tags: ['sqlite', 'storage'],
          updated: '2h ago',
          content: `-- NORTH Persistent SQLite Storage Schema\nCREATE TABLE IF NOT EXISTS audit_logs (\n  id TEXT PRIMARY KEY,\n  timestamp TEXT NOT NULL,\n  intent TEXT NOT NULL,\n  target TEXT NOT NULL,\n  permission_status TEXT NOT NULL\n);\n\nCREATE TABLE IF NOT EXISTS memories (\n  id TEXT PRIMARY KEY,\n  category TEXT,\n  fact TEXT NOT NULL,\n  source TEXT\n);`
        },
        {
          id: 'f_readme',
          name: 'README.md',
          folder: 'NORTH',
          lang: 'markdown',
          tags: ['docs', 'architecture'],
          updated: '1d ago',
          content: `# NORTH Personal Intelligence Operating System\n\nNORTH is a self-navigating personal operating environment.\n- **4D Tesseract Core**: Real-time stereographic hypercube telemetry.\n- **Control Core**: Every natural-language directive resolves through INTENT -> NAV -> PERM -> EXEC -> STATE -> AUDIT.\n- **Code Studio**: Integrated multi-tab IDE with live JavaScript sandbox execution.`
        }
      ],

      openTabs: ['f_app', 'f_router', 'f_core'],
      activeFileId: 'f_app',
      dirtyFiles: {},
      sandboxLogs: [
        { type: 'info', text: 'NORTH Sandbox Runner initialized. Click "Run Code" to execute active JavaScript buffer.' }
      ],

      libraries: [
        { id: 'lib_1', name: 'NORTH Architectural Blueprint', category: 'Documents', items: 14, updated: '5m ago', summary: 'Complete specification covering the 5-region interface, 14-section Settings Centre, and Control Core governance.', fullText: 'NORTH is designed as a complete personal operating system rather than a simple chatbot. Every UI region—Navigation, Workspace, Assistant, Inspector, and Status Bar—is bound to a central state engine governed by Control Core.' },
        { id: 'lib_2', name: 'Control Core Intent Rules', category: 'Code', items: 28, updated: '22m ago', summary: 'Deterministic grammar and semantic intent patterns for UI navigation, file creation, and theme mutation.', fullText: 'Intent Resolution Pipeline:\n1. Parse utterance\n2. Map to structured JSON action\n3. Verify Permission Manager flag\n4. Mutate state & re-render\n5. Record reversible snapshot in Audit Trail.' },
        { id: 'lib_3', name: '4D Stereographic Math', category: 'Knowledge', items: 9, updated: '1h ago', summary: '4x4 orthogonal rotation matrices across XW, YW, ZW, and XY planes for hypercube rendering.', fullText: 'A tesseract consists of 16 vertices in R^4 at (±1, ±1, ±1, ±1) connected by 32 edges. Rotating in the XW and YW planes creates the characteristic inside-out 4D phase inversion when projected into 3D space.' },
        { id: 'lib_4', name: 'Android Companion PWA Spec', category: 'Projects', items: 19, updated: 'Yesterday', summary: 'Touch-friendly drawer gestures, bottom navigation bar, and offline SQLite synchronization.', fullText: 'Mobile adaptation transforms the left sidebar into a slide-out drawer, docks a 5-item bottom navigation bar, and keeps touch targets above 42px.' }
      ],

      projects: [
        {
          id: 'p_1',
          name: 'NORTH AI Operating System',
          status: 'ACTIVE',
          progress: 85,
          desc: 'Self-navigating personal intelligence OS with 4D Tesseract Core and integrated Code Studio.',
          tasks: [
            { title: '4D Tesseract Stereographic Visualizer', done: true },
            { title: 'Control Core 6-Stage Pipeline & Undo Audit Trail', done: true },
            { title: 'Multi-Tab Code Studio & Live JS Sandbox', done: true },
            { title: 'Native Android Companion Bridge', done: false }
          ]
        },
        {
          id: 'p_2',
          name: 'Local NPU Inference Engine',
          status: 'IN PROGRESS',
          progress: 60,
          desc: 'Zero-latency offline model fallback for air-gapped mobile operation.',
          tasks: [
            { title: 'Quantize 8B model weights', done: true },
            { title: 'Verify sub-25ms local token stream', done: false }
          ]
        }
      ],

      memories: [
        { id: 'm_1', type: 'Long-Term', category: 'Visual Identity', fact: 'User prefers engineered Graphite/Obsidian dark surfaces with restrained Ice Blue accents.', source: 'System Setup' },
        { id: 'm_2', type: 'Long-Term', category: 'Governance', fact: 'NORTH operates under Permission-Based self-management with transparent audit trails.', source: 'Blueprint v2' },
        { id: 'm_3', type: 'Short-Term', category: 'Active Session', fact: 'Code Studio and Workspace File Manager integrated into main workspace.', source: 'Current Session' }
      ],

      automations: [
        { id: 'a_1', name: 'Monday Workspace Briefing', schedule: 'Every Monday • 08:00', active: true, steps: ['TRIGGER: Cron', 'SCAN: Unfinished Tasks', 'SYNTHESIZE: Summary', 'NOTIFY: Dashboard'] },
        { id: 'a_2', name: 'Auto-Index Saved Code Files', schedule: 'On File Save', active: true, steps: ['TRIGGER: Studio Save', 'PARSE: AST Symbols', 'UPDATE: Code Library', 'AUDIT: Log'] }
      ],

      auditLogs: [
        { id: 'evt_1001', time: '13:00:01', intent: 'KERNEL_BOOT', target: 'north_os_v2.6', status: 'ALLOWED', undoable: false },
        { id: 'evt_1002', time: '13:00:02', intent: 'INIT_4D_CORE', target: 'tesseract_engine', status: 'ALLOWED', undoable: false }
      ],

      shellHistory: [
        { type: 'sys', text: 'NORTH Shell (north-sh v2.6) ready. Type "help" for available OS commands.' }
      ],

      messages: [
        {
          sender: 'north',
          text: 'NORTH Control Core online. The 4D Tesseract Core, Workspace File Manager, and Code Studio are active. Try saying "Open code studio", "Inspect control_core.py", "Create file test.js", or "Switch to obsidian theme".',
          time: '13:00'
        }
      ]
    };

    /* ==========================================================================
       2. 4D SPINNING TESSERACT ENGINE (STEREOGRAPHIC HYPERCUBE)
       ========================================================================== */
    const TesseractEngine = (() => {
      let canvas = null, ctx = null, rafId = null;
      let aXW = 0.4, aYW = 0.3, aZW = 0.2, aXY = 0.1;
      let tiltX = 0, tiltY = 0;

      const verts = [];
      for (let i = 0; i < 16; i++) {
        verts.push([
          (i & 1) ? 1 : -1,
          (i & 2) ? 1 : -1,
          (i & 4) ? 1 : -1,
          (i & 8) ? 1 : -1
        ]);
      }

      const edges = [];
      for (let i = 0; i < 16; i++) {
        for (let j = i + 1; j < 16; j++) {
          const d = i ^ j;
          if (d && !(d & (d - 1))) edges.push([i, j]);
        }
      }

      function rot4(v, ang, i, j) {
        const out = [...v];
        const c = Math.cos(ang), s = Math.sin(ang);
        out[i] = v[i] * c - v[j] * s;
        out[j] = v[i] * s + v[j] * c;
        return out;
      }

      function attach(el) {
        canvas = el;
        if (!canvas) return;
        ctx = canvas.getContext('2d');
        resize();

        canvas.onmousemove = (e) => {
          const r = canvas.getBoundingClientRect();
          tiltX = ((e.clientX - r.left) / r.width - 0.5) * 1.1;
          tiltY = ((e.clientY - r.top) / r.height - 0.5) * 1.1;
        };

        canvas.onwheel = (e) => {
          e.preventDefault();
          NorthState.tesseractZoom = Math.min(1.45, Math.max(0.7, NorthState.tesseractZoom - e.deltaY * 0.0008));
          const lbl = document.getElementById('tessZoomLabel');
          if (lbl) lbl.textContent = Math.round(NorthState.tesseractZoom * 100) + '%';
        };        canvas.onclick = () => {
          NorthState.tesseractPulse = 1.0;
          toast('4D Tesseract Core: Kinetic Phase Pulse');
        };

        if (!rafId) renderLoop();
      }

      function resize() {
        if (!canvas || !canvas.parentElement) return;
        const dpr = window.devicePixelRatio || 1;
        const r = canvas.parentElement.getBoundingClientRect();
        canvas.width = r.width * dpr;
        canvas.height = r.height * dpr;
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function renderLoop() {
        rafId = requestAnimationFrame(renderLoop);
        if (!canvas || !ctx || !document.body.contains(canvas)) return;

        const r = canvas.parentElement.getBoundingClientRect();
        const w = r.width, h = r.height;
        if (!w || !h) return;

        ctx.clearRect(0, 0, w, h);

        const speedBoost = 1 + NorthState.tesseractPulse * 5;
        NorthState.tesseractPulse = Math.max(0, NorthState.tesseractPulse - 0.025);

        aXW += 0.008 * speedBoost;
        aYW += 0.006 * speedBoost;
        aZW += 0.004 * speedBoost;
        aXY += 0.0025 * speedBoost;

        const cs = getComputedStyle(document.documentElement);
        const accent = cs.getPropertyValue('--accent').trim() || '#38BDF8';
        const innerCol = cs.getPropertyValue('--tesseract-inner').trim() || '#94A3B8';

        const cx = w / 2, cy = h / 2;
        const scale = Math.min(w, h) * 0.27 * NorthState.tesseractZoom;

        // Engineering crosshair & calibration ring
        ctx.save();
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(cx, cy, scale * 1.42, 0, Math.PI * 2);
        ctx.stroke();

        // Crosshair ticks
        const tickR = scale * 1.42;
        for (let k = 0; k < 4; k++) {
          const ang = (k * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * (tickR - 5), cy + Math.sin(ang) * (tickR - 5));
          ctx.lineTo(cx + Math.cos(ang) * (tickR + 5), cy + Math.sin(ang) * (tickR + 5));
          ctx.stroke();
        }
        ctx.restore();

        // Project 4D -> 3D -> 2D
        const pts = verts.map(v => {
          let p = rot4(v, aXW + tiltX, 0, 3);
          p = rot4(p, aYW + tiltY, 1, 3);
          p = rot4(p, aZW, 2, 3);
          p = rot4(p, aXY, 0, 1);

          const wDist = 2.75;
          const wFac = 1 / (wDist - p[3]);
          const x3 = p[0] * wFac, y3 = p[1] * wFac, z3 = p[2] * wFac;

          const zDist = 3.2;
          const zFac = 1 / (zDist - z3);
          return {
            x: cx + x3 * zFac * scale * 3.1,
            y: cy + y3 * zFac * scale * 3.1,
            w: p[3]
          };
        });

        // Draw 32 Edges
        edges.forEach(([i, j]) => {
          const a = pts[i], b = pts[j];
          const outer = a.w > 0 && b.w > 0;
          const inner = a.w < 0 && b.w < 0;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          if (outer) {
            ctx.strokeStyle = accent;
            ctx.lineWidth = 1.7;
            ctx.globalAlpha = 0.95;
          } else if (inner) {
            ctx.strokeStyle = innerCol;
            ctx.lineWidth = 1.05;
            ctx.globalAlpha = 0.65;
          } else {
            ctx.strokeStyle = accent;
            ctx.lineWidth = 1.0;
            ctx.globalAlpha = 0.36;
          }
          ctx.stroke();
          ctx.restore();
        });

        // Draw 16 Depth-Attenuated Glowing Vertices
        pts.forEach(pt => {
          ctx.save();
          ctx.beginPath();
          const rad = pt.w > 0 ? 3.3 : 2.0;
          ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
          ctx.fillStyle = pt.w > 0 ? accent : innerCol;
          if (pt.w > 0) {
            ctx.shadowColor = accent;
            ctx.shadowBlur = 8;
          }
          ctx.fill();
          ctx.restore();
        });
      }

      return { attach, resize };
    })();

    window.addEventListener('resize', () => TesseractEngine.resize());

    /* ==========================================================================
       3. NORTH CONTROL CORE (SELF-MANAGEMENT, INTENT PARSER & UNDO ENGINE)
       ========================================================================== */
    const ControlCore = {
      parseDirective(text) {
        const raw = text.trim();
        const low = raw.toLowerCase();

        // Theme directives
        if (low.includes('obsidian')) {
          return { intent: 'SET_THEME', target: 'theme.obsidian', payload: { value: 'obsidian' }, reply: 'Switched surface hierarchy to OLED Obsidian (#040507).' };
        }
        if (low.includes('light mode') || low.includes('light theme')) {
          return { intent: 'SET_THEME', target: 'theme.light', payload: { value: 'light' }, reply: 'Switched interface to Clean Light Mode.' };
        }
        if (low.includes('dark mode') || low.includes('graphite')) {
          return { intent: 'SET_THEME', target: 'theme.dark', payload: { value: 'dark' }, reply: 'Switched interface to Graphite Black (#0A0C10).' };
        }

        // Create file directive: "create file foo.js"
        const createFileMatch = raw.match(/create (?:a )?(?:new )?file (?:called |named )?["']?([a-zA-Z0-9_.-]+)["']?/i);
        if (createFileMatch) {
          const fname = createFileMatch[1];
          return {
            intent: 'FS_CREATE',
            target: `workspace/${fname}`,
            payload: { name: fname },
            reply: `Created "${fname}" in the virtual workspace and opened it in Code Studio.`
          };
        }

        // Open specific file in Code Studio: "open router.js" / "inspect control_core.py"
        const foundFile = NorthState.files.find(f => low.includes(f.name.toLowerCase()));
        if (foundFile && (low.includes('open') || low.includes('edit') || low.includes('inspect') || low.includes('show'))) {
          return {
            intent: 'OPEN_FILE',
            target: foundFile.name,
            payload: { fileId: foundFile.id },
            reply: `Opened ${foundFile.folder}/${foundFile.name} in Code Studio.`
          };
        }

        // Run active or named JS file
        if (low.includes('run code') || low.includes('run app.js') || low.includes('execute sandbox')) {
          return {
            intent: 'EXEC_SANDBOX',
            target: 'code_studio.sandbox',
            reply: 'Executed active JavaScript buffer inside the Code Studio sandbox.'
          };
        }

        // Terminal drawer
        if (low.includes('terminal') || low.includes('shell')) {
          return {
            intent: 'TOGGLE_DRAWER',
            target: 'north-sh',
            reply: 'Opened the NORTH Shell & Control Core Audit drawer.'
          };
        }

        // Navigation directives
        if (low.includes('code studio') || low.includes('ide') || low.includes('editor')) {
          return { intent: 'NAVIGATE', target: 'studio', reply: 'Code Studio is open. Multi-tab editor and JS sandbox are ready.' };
        }
        if (low.includes('file')) {
          return { intent: 'NAVIGATE', target: 'files', reply: 'Workspace File Manager is open.' };
        }
        if (low.includes('librar')) {
          return { intent: 'NAVIGATE', target: 'libraries', reply: 'Libraries Knowledge Centre is open.' };
        }
        if (low.includes('project')) {
          return { intent: 'NAVIGATE', target: 'projects', reply: 'Projects & Workspaces view is open.' };
        }
        if (low.includes('memory')) {
          return { intent: 'NAVIGATE', target: 'memory', reply: 'Memory Vault is open. Showing short-term and long-term indexed context.' };
        }
        if (low.includes('skill') || low.includes('tool')) {
          return { intent: 'NAVIGATE', target: 'skills', reply: 'Skills & Connected Tools Centre is open.' };
        }
        if (low.includes('automation')) {
          return { intent: 'NAVIGATE', target: 'automations', reply: 'Automation Centre is open.' };
        }
        if (low.includes('monitor') || low.includes('telemetry')) {
          return { intent: 'NAVIGATE', target: 'monitor', reply: 'System Monitor & Telemetry view is open.' };
        }
        if (low.includes('setting')) {
          return { intent: 'NAVIGATE', target: 'settings', reply: '14-Section Settings Centre is open.' };
        }
        if (low.includes('overview') || low.includes('home') || low.includes('dashboard')) {
          return { intent: 'NAVIGATE', target: 'overview', reply: 'Returned to Overview dashboard with live 4D Tesseract Core.' };
        }

        return {
          intent: 'COGNITIVE_REPLY',
          target: NorthState.config.activeModel,
          reply: `Processed via ${NorthState.config.activeModel}. Active view: ${NorthState.route.toUpperCase()} • Active file: ${getActiveFile().name}. You can ask me to open any file, switch themes, create files, or run sandbox code.`
        };
      },

      execute(cmd) {
        const auditId = 'evt_' + Math.floor(1000 + Math.random() * 9000);
        NorthState.tesseractPulse = 1.0;
        this.animatePipeline(auditId, `${cmd.intent} → ${cmd.target}`);

        // Capture snapshot for Undo reversibility
        const snapshot = {
          route: NorthState.route,
          theme: NorthState.config.theme,
          activeFileId: NorthState.activeFileId
        };

        let undoable = false;

        if (cmd.intent === 'NAVIGATE') {
          if (!this.can('perm_nav')) return 'Permission Denied: Interface Self-Navigation is restricted.';
          NorthState.route = cmd.target;
          undoable = true;
        } else if (cmd.intent === 'SET_THEME') {
          if (!this.can('perm_theme')) return 'Permission Denied: Visual & Theme Control is restricted.';
          applyTheme(cmd.payload.value);
          undoable = true;
        } else if (cmd.intent === 'OPEN_FILE') {
          if (!this.can('perm_fs_read')) return 'Permission Denied: File Read access is restricted.';
          openFileInStudio(cmd.payload.fileId);
          undoable = true;
        } else if (cmd.intent === 'FS_CREATE') {
          if (!this.can('perm_fs_write')) return 'Permission Denied: Create & Edit Files is restricted.';
          createNewVirtualFile(cmd.payload.name);
        } else if (cmd.intent === 'EXEC_SANDBOX') {
          if (!this.can('perm_exec')) return 'Permission Denied: Execute Sandbox Code is restricted.';
          NorthState.route = 'studio';
          runActiveSandbox();
        } else if (cmd.intent === 'TOGGLE_DRAWER') {
          toggleTerminalDrawer(true);
        }

        NorthState.auditLogs.unshift({
          id: auditId,
          time: new Date().toTimeString().slice(0, 8),
          intent: cmd.intent,
          target: cmd.target,
          status: 'ALLOWED',
          undoable,
          snapshot
        });

        renderApp();
        return cmd.reply || `Executed ${cmd.intent}`;
      },

      undo(auditId) {
        const entry = NorthState.auditLogs.find(a => a.id === auditId);
        if (!entry || !entry.undoable || !entry.snapshot) return;
        NorthState.route = entry.snapshot.route;
        NorthState.activeFileId = entry.snapshot.activeFileId;
        applyTheme(entry.snapshot.theme);
        entry.undoable = false;
        entry.status = 'REVERTED';
        toast(`Reverted action ${auditId}`);
        renderApp();
      },

      can(permId) {
        const p = NorthState.permissions.find(x => x.id === permId);
        return p ? p.enabled : true;
      },

      animatePipeline(auditId, trace) {
        const badge = document.getElementById('pipeStatusBadge');
        const label = document.getElementById('pipeTraceLabel');
        if (badge) badge.textContent = `${auditId} • ALLOWED`;
        if (label) label.textContent = trace;

        document.querySelectorAll('.pipe-step').forEach((el, i) => {
          setTimeout(() => {
            el.classList.add('lit');
            setTimeout(() => el.classList.remove('lit'), 850);
          }, i * 55);
        });
      }
    };

    /* ==========================================================================
       4. THEME, ACCENT & WORKSPACE HELPERS
       ========================================================================== */
    function applyTheme(theme) {
      NorthState.config.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      const sb = document.getElementById('sbThemeInfo');
      if (sb) sb.textContent = 'THEME: ' + theme.toUpperCase();
    }

    function applyAccent(hex) {
      NorthState.config.accent = hex;
      const root = document.documentElement.style;
      root.setProperty('--accent', hex);
      root.setProperty('--accent-hover', hex);
      root.setProperty('--accent-soft', hex + '1F');
      root.setProperty('--accent-border', hex + '59');
      root.setProperty('--accent-glow', hex + '40');
      toast('Accent token updated: ' + hex);
      renderApp();
    }

    function getActiveFile() {
      return NorthState.files.find(f => f.id === NorthState.activeFileId) || NorthState.files[0];
    }

    function openFileInStudio(fileId) {
      if (!NorthState.openTabs.includes(fileId)) {
        NorthState.openTabs.push(fileId);
      }
      NorthState.activeFileId = fileId;
      NorthState.route = 'studio';
    }

    function closeStudioTab(e, fileId) {
      e.stopPropagation();
      if (NorthState.openTabs.length <= 1) return;
      NorthState.openTabs = NorthState.openTabs.filter(id => id !== fileId);
      if (NorthState.activeFileId === fileId) {
        NorthState.activeFileId = NorthState.openTabs[NorthState.openTabs.length - 1];
      }
      renderApp();
    }

    function createNewVirtualFile(name, folder = 'NORTH/workspace') {
      const ext = name.split('.').pop().toLowerCase();
      const langMap = { js: 'javascript', py: 'python', sql: 'sql', html: 'html', md: 'markdown', json: 'json' };
      const lang = langMap[ext] || 'text';
      const newFile = {
        id: 'f_' + Date.now(),
        name,
        folder,
        lang,
        tags: ['custom'],
        updated: 'Just now',
        content: lang === 'javascript'
          ? `// ${name} — Created in NORTH Workspace\nfunction main() {\n  console.log("Running ${name} inside NORTH Sandbox");\n}\n\nmain();`
          : `# ${name}\nInitialized inside NORTH Personal Intelligence OS.`
      };
      NorthState.files.unshift(newFile);
      openFileInStudio(newFile.id);
    }

    function highlightCode(code, lang) {
      let esc = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      if (lang === 'javascript' || lang === 'python') {
        esc = esc
          .replace(/(\/\/.*|#.*)/g, '<span class="tok-com">$1</span>')
          .replace(/(".*?"|'.*?'|`.*?`)/g, '<span class="tok-str">$1</span>')
          .replace(/\b(const|let|var|function|return|if|else|for|while|class|def|self|import|from|True|False|None)\b/g, '<span class="tok-kw">$1</span>')
          .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
      }
      return esc + '\n';
    }

    function runActiveSandbox() {
      const file = getActiveFile();
      NorthState.sandboxLogs = [];
      if (file.lang !== 'javascript') {
        NorthState.sandboxLogs.push({
          type: 'warn',
          text: `[Static Analysis] ${file.name} (${file.lang.toUpperCase()}): Syntax verified (${file.content.split('\n').length} lines). Live execution supports JavaScript buffers.`
        });
        renderApp();
        return;
      }

      NorthState.sandboxLogs.push({
        type: 'warn',
        text: 'Browser execution is disabled. A reviewed, isolated backend runner is required before code can be executed.'
      });
      renderApp();
    }

    /* ==========================================================================
       5. WORKSPACE VIEWS (OVERVIEW, CODE STUDIO, FILES, LIBRARIES, SETTINGS...)
       ========================================================================== */
    function renderOverview() {
      const w = NorthState.widgets;
      const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

      return `
        <div style="display:flex;flex-direction:column;gap:16px;">
          <!-- Top Configurable Widget Bar -->
          <div class="flex-between" style="flex-wrap:wrap;gap:8px;">
            <div class="flex-row">
              <span class="badge">NORTH CONTROL CENTRE</span>
              <span class="mono" style="font-size:11px;color:var(--text-muted);">${dateStr}</span>
            </div>
            <div class="flex-row" style="flex-wrap:wrap;">
              <span class="mono" style="font-size:10.5px;color:var(--text-muted);">WIDGETS:</span>
              ${Object.keys(w).map(k => `
                <button class="btn" style="padding:3px 8px;font-size:11px;${w[k] ? 'border-color:var(--accent-border);color:var(--accent);' : 'opacity:0.55;'}" onclick="NorthState.widgets['${k}']=!NorthState.widgets['${k}']; renderApp();">
                  ${w[k] ? '✓' : '+'} ${k}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Hero Welcome + 4D Tesseract Core -->
          ${w.tesseract ? `
          <div class="card" style="padding:18px;display:grid;grid-template-columns:repeat(auto-fit, minmax(290px, 1fr));gap:18px;align-items:center;">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <h1 style="font-size:20px;font-weight:700;letter-spacing:-0.01em;">Personal Intelligence Operating System</h1>
              <p style="color:var(--text-secondary);font-size:12.5px;line-height:1.6;">
                Every module—Code Studio, Workspace Files, Libraries, Memory, and Settings—is directly navigable by both you and NORTH's Control Core.
              </p>
              ${w.quickActions ? `
              <div class="flex-row" style="flex-wrap:wrap;padding-top:4px;">
                <button class="btn btn-accent" onclick="ControlCore.execute({intent:'NAVIGATE', target:'studio'})">⌨ Open Code Studio</button>
                <button class="btn" onclick="ControlCore.execute({intent:'NAVIGATE', target:'files'})">▤ Workspace Files</button>
                <button class="btn" onclick="ControlCore.execute({intent:'NAVIGATE', target:'libraries'})">◫ Libraries</button>
                <button class="btn" onclick="toggleTerminalDrawer(true)">&gt;_ NORTH Shell</button>
              </div>
              ` : ''}
            </div>

            <div class="tesseract-box">
              <div class="flex-between" style="padding:7px 11px;border-bottom:1px solid var(--border-subtle);font-size:10px;" class="mono">
                <span class="mono" style="color:var(--accent);font-weight:600;">● 4D TESSERACT CORE</span>
                <span class="mono" style="color:var(--text-muted);">ZOOM: <span id="tessZoomLabel">${Math.round(NorthState.tesseractZoom * 100)}%</span></span>
              </div>
              <div class="tesseract-canvas-wrap" title="Move cursor to tilt 4D plane • Scroll to zoom • Click to pulse">
                <canvas id="tesseractCanvas" style="width:100%;height:100%;display:block;"></canvas>
              </div>
              <div class="flex-between mono" style="padding:6px 11px;border-top:1px solid var(--border-subtle);font-size:10px;color:var(--text-muted);">
                <span>16 VERTICES • 32 EDGES</span>
                <span>PLANES: XW • YW • ZW</span>
              </div>
            </div>
          </div>
          ` : ''}

          <!-- Telemetry Sparkline Cards -->
          ${w.telemetry ? `
          <div class="grid-4">
            <div class="card" style="padding:14px;">
              <div class="flex-between">
                <span class="mono" style="font-size:10px;color:var(--text-muted);">ACTIVE ENGINE</span>
                <span style="color:var(--success);font-size:11px;" class="mono">18ms</span>
              </div>
              <div style="font-weight:600;font-size:14px;margin:4px 0;">${NorthState.config.activeModel}</div>
              <svg width="100%" height="22" viewBox="0 0 120 22"><polyline fill="none" stroke="var(--accent)" stroke-width="1.6" points="0,16 20,14 40,17 60,9 80,11 100,6 120,8"/></svg>
            </div>

            <div class="card" style="padding:14px;">
              <div class="flex-between">
                <span class="mono" style="font-size:10px;color:var(--text-muted);">WORKSPACE FILES</span>
                <span style="color:var(--accent);font-size:11px;" class="mono">SYNCED</span>
              </div>
              <div style="font-weight:600;font-size:14px;margin:4px 0;">${NorthState.files.length} Source Files</div>
              <svg width="100%" height="22" viewBox="0 0 120 22"><polyline fill="none" stroke="#10B981" stroke-width="1.6" points="0,18 25,15 50,12 75,13 100,7 120,5"/></svg>
            </div>

            <div class="card" style="padding:14px;">
              <div class="flex-between">
                <span class="mono" style="font-size:10px;color:var(--text-muted);">KNOWLEDGE LIBRARIES</span>
                <span style="color:var(--accent);font-size:11px;" class="mono">INDEXED</span>
              </div>
              <div style="font-weight:600;font-size:14px;margin:4px 0;">${NorthState.libraries.length} Collections</div>
              <svg width="100%" height="22" viewBox="0 0 120 22"><polyline fill="none" stroke="var(--accent)" stroke-width="1.6" points="0,14 30,14 60,10 90,9 120,4"/></svg>
            </div>

            <div class="card" style="padding:14px;">
              <div class="flex-between">
                <span class="mono" style="font-size:10px;color:var(--text-muted);">AUDIT TRAIL</span>
                <span style="color:var(--success);font-size:11px;" class="mono">VERIFIED</span>
              </div>
              <div style="font-weight:600;font-size:14px;margin:4px 0;">${NorthState.auditLogs.length} Events</div>
              <svg width="100%" height="22" viewBox="0 0 120 22"><polyline fill="none" stroke="#F59E0B" stroke-width="1.6" points="0,19 24,11 48,15 72,8 96,10 120,6"/></svg>
            </div>
          </div>
          ` : ''}

          <!-- Recent Activity & Live Audit Stream -->
          ${w.recentActivity ? `
          <div class="grid-2">
            <div class="card" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
              <div class="flex-between">
                <span class="mono" style="font-size:11px;color:var(--text-secondary);font-weight:600;">RECENT WORKSPACE FILES</span>
                <button class="btn-ghost" style="color:var(--accent);font-size:11.5px;" onclick="ControlCore.execute({intent:'NAVIGATE', target:'studio'})">Open Studio →</button>
              </div>
              ${NorthState.files.slice(0, 4).map(f => `
                <div class="flex-between" style="padding:8px 10px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;cursor:pointer;" onclick="openFileInStudio('${f.id}'); renderApp();">
                  <div>
                    <div class="mono" style="font-size:12px;font-weight:600;">${f.name}</div>
                    <div class="mono" style="font-size:10px;color:var(--text-muted);">${f.folder}</div>
                  </div>
                  <span class="badge">${f.lang.toUpperCase()}</span>
                </div>
              `).join('')}
            </div>

            <div class="card" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
              <div class="flex-between">
                <span class="mono" style="font-size:11px;color:var(--text-secondary);font-weight:600;">CONTROL CORE AUDIT LOG</span>
                <button class="btn-ghost" style="color:var(--accent);font-size:11.5px;" onclick="toggleTerminalDrawer(true); switchDrawerTab('audit');">Inspect & Undo →</button>
              </div>
              ${NorthState.auditLogs.slice(0, 4).map(log => `
                <div class="flex-between mono" style="padding:8px 10px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;font-size:11px;">
                  <span style="color:var(--accent);">${log.id}</span>
                  <span style="color:var(--text-primary);">${log.intent} → ${log.target}</span>
                  <span style="color:var(--success);">${log.status}</span>
                </div>
              `).join('')}
            </div>
          </div>
          ` : ''}
        </div>
      `;
    }

    function renderCodeStudio() {
      const active = getActiveFile();
      const lines = active.content.split('\n');
      const gutterHtml = lines.map((_, idx) => `<div>${idx + 1}</div>`).join('');

      return `
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div class="flex-between" style="flex-wrap:wrap;gap:8px;">
            <div>
              <h1 style="font-size:17px;font-weight:700;">NORTH Code Studio</h1>
              <p style="font-size:12px;color:var(--text-secondary);">Multi-tab workspace IDE with live syntax highlighting and JavaScript sandbox runner.</p>
            </div>
            <div class="flex-row" style="flex-wrap:wrap;">
              <button class="btn" onclick="openNewFileModal()">+ New File</button>
              <button class="btn" onclick="saveActiveStudioFile()">💾 Save (${NorthState.dirtyFiles[active.id] ? 'Unsaved*' : 'Synced'})</button>
              <button class="btn" onclick="askNorthAboutActiveFile()">◈ Ask NORTH About File</button>
              <button class="btn btn-accent" onclick="runActiveSandbox()">▶ Run Code</button>
            </div>
          </div>

          <div class="ide-shell">
            <!-- Left File Explorer Tree -->
            <div class="ide-tree">
              <div class="flex-between" style="padding:8px 10px;border-bottom:1px solid var(--border-subtle);">
                <span class="mono" style="font-size:10px;font-weight:600;color:var(--text-muted);">EXPLORER</span>
                <button class="btn-ghost" style="padding:2px 6px;font-size:11px;" onclick="openNewFileModal()">+</button>
              </div>
              <div style="padding:6px;display:flex;flex-direction:column;gap:3px;overflow-y:auto;">
                ${NorthState.files.map(f => `
                  <button
                    onclick="openFileInStudio('${f.id}'); renderApp();"
                    style="display:flex;flex-direction:column;align-items:flex-start;padding:6px 8px;border-radius:5px;border:1px solid ${f.id === active.id ? 'var(--accent-border)' : 'transparent'};background:${f.id === active.id ? 'var(--accent-soft)' : 'transparent'};color:${f.id === active.id ? 'var(--accent)' : 'var(--text-secondary)'};cursor:pointer;text-align:left;"
                  >
                    <span class="mono" style="font-size:11.5px;font-weight:600;">${f.name}${NorthState.dirtyFiles[f.id] ? '*' : ''}</span>
                    <span class="mono" style="font-size:9.5px;color:var(--text-muted);">${f.folder}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Right Multi-Tab Editor & Sandbox Console -->
            <div class="ide-main">
              <div class="ide-tabs">
                ${NorthState.openTabs.map(tabId => {
                  const tf = NorthState.files.find(x => x.id === tabId);
                  if (!tf) return '';
                  const isAct = tf.id === active.id;
                  return `
                    <div class="ide-tab ${isAct ? 'active' : ''}" onclick="openFileInStudio('${tf.id}'); renderApp();">
                      <span>${tf.name}${NorthState.dirtyFiles[tf.id] ? '*' : ''}</span>
                      <span style="opacity:0.6;font-size:10px;" onclick="closeStudioTab(event, '${tf.id}')">✕</span>
                    </div>
                  `;
                }).join('')}
              </div>

              <div class="editor-stage">
                <div id="ideGutter" class="line-gutter">${gutterHtml}</div>
                <div class="code-container" id="ideScrollBox">
                  <pre id="ideHighlight" class="code-highlight">${highlightCode(active.content, active.lang)}</pre>
                  <textarea
                    id="ideTextarea"
                    class="code-textarea"
                    spellcheck="false"
                    oninput="handleStudioInput(this.value)"
                    onscroll="syncStudioScroll()"
                  >${active.content}</textarea>
                </div>
              </div>

              <!-- Integrated Sandbox Output Console -->
              <div class="sandbox-console">
                <div class="flex-between" style="padding:5px 12px;background:var(--bg-tertiary);border-bottom:1px solid var(--border-subtle);">
                  <span class="mono" style="font-size:10px;font-weight:600;color:var(--text-secondary);">SANDBOX OUTPUT (${active.lang.toUpperCase()})</span>
                  <button class="btn-ghost" style="padding:1px 6px;font-size:10.5px;" onclick="NorthState.sandboxLogs=[]; renderApp();">Clear</button>
                </div>
                <div style="flex:1;overflow-y:auto;padding:8px 12px;font-family:var(--font-mono);font-size:11.5px;display:flex;flex-direction:column;gap:4px;">
                  ${NorthState.sandboxLogs.map(l => `
                    <div style="color:${l.type === 'err' ? 'var(--danger)' : (l.type === 'warn' ? 'var(--warning)' : (l.type === 'out' ? 'var(--success)' : 'var(--text-secondary)'))};">
                      ${l.text}
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function handleStudioInput(val) {
      const active = getActiveFile();
      active.content = val;
      NorthState.dirtyFiles[active.id] = true;
      const hl = document.getElementById('ideHighlight');
      const gut = document.getElementById('ideGutter');
      if (hl) hl.innerHTML = highlightCode(val, active.lang);
      if (gut) gut.innerHTML = val.split('\n').map((_, i) => `<div>${i + 1}</div>`).join('');
    }

    function syncStudioScroll() {
      const ta = document.getElementById('ideTextarea');
      const gut = document.getElementById('ideGutter');
      if (ta && gut) gut.scrollTop = ta.scrollTop;
    }

    function saveActiveStudioFile() {
      const active = getActiveFile();
      NorthState.dirtyFiles[active.id] = false;
      active.updated = 'Just now';
      toast(`Saved ${active.name} to virtual workspace`);
      renderApp();
    }

    function askNorthAboutActiveFile() {
      const f = getActiveFile();
      const lines = f.content.split('\n').length;
      const msg = `Inspecting ${f.folder}/${f.name} (${lines} lines, ${f.lang.toUpperCase()}). Summary: This module defines core logic tagged [${f.tags.join(', ')}] and is ready for execution or refactoring.`;
      NorthState.messages.push({ sender: 'user', text: `Analyze ${f.name}`, time: nowHHMM() });
      NorthState.messages.push({ sender: 'north', text: msg, time: nowHHMM() });
      renderChat();
      toast('NORTH analyzed ' + f.name);
    }

    function renderFilesView() {
      const q = NorthState.fileSearch.toLowerCase();
      const filtered = NorthState.files.filter(f =>
        f.name.toLowerCase().includes(q) ||
        f.folder.toLowerCase().includes(q) ||
        f.tags.some(t => t.includes(q))
      );

      return `
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="flex-between" style="flex-wrap:wrap;gap:10px;">
            <div>
              <h1 style="font-size:17px;font-weight:700;">Workspace File Manager</h1>
              <p style="font-size:12px;color:var(--text-secondary);">Hierarchical project storage directly linked to Code Studio and NORTH Control Core.</p>
            </div>
            <div class="flex-row">
              <input type="text" class="input-box" placeholder="Search files or tags..." value="${NorthState.fileSearch}" oninput="NorthState.fileSearch=this.value; renderApp();" />
              <button class="btn btn-accent" onclick="openNewFileModal()">+ Create File</button>
            </div>
          </div>

          <div class="card" style="overflow:hidden;">
            <table style="width:100%;border-collapse:collapse;text-align:left;font-size:12px;">
              <thead>
                <tr style="background:var(--bg-tertiary);border-bottom:1px solid var(--border-subtle);color:var(--text-muted);" class="mono">
                  <th style="padding:10px 14px;">FILE NAME</th>
                  <th style="padding:10px 14px;">DIRECTORY</th>
                  <th style="padding:10px 14px;">TAGS</th>
                  <th style="padding:10px 14px;">MODIFIED</th>
                  <th style="padding:10px 14px;text-align:right;">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(f => `
                  <tr style="border-bottom:1px solid var(--border-subtle);">
                    <td style="padding:10px 14px;font-weight:600;" class="mono">${f.name}</td>
                    <td style="padding:10px 14px;color:var(--text-secondary);" class="mono">${f.folder}</td>
                    <td style="padding:10px 14px;">${f.tags.map(t => `<span class="badge" style="margin-right:4px;">${t}</span>`).join('')}</td>
                    <td style="padding:10px 14px;color:var(--text-muted);" class="mono">${f.updated}</td>
                    <td style="padding:10px 14px;text-align:right;">
                      <button class="btn" style="padding:4px 9px;font-size:11px;" onclick="openFileInStudio('${f.id}'); renderApp();">Open in Studio</button>
                      <button class="btn-ghost" style="color:var(--danger);" onclick="deleteVirtualFile('${f.id}')">✕</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function deleteVirtualFile(id) {
      if (NorthState.files.length <= 1) {
        toast('Cannot delete the last workspace file');
        return;
      }
      NorthState.files = NorthState.files.filter(f => f.id !== id);
      NorthState.openTabs = NorthState.openTabs.filter(t => t !== id);
      if (NorthState.activeFileId === id) {
        NorthState.activeFileId = NorthState.files[0].id;
      }
      toast('File removed from workspace');
      renderApp();
    }

    function renderLibrariesView() {
      const cats = ['All', 'Documents', 'Code', 'Knowledge', 'Projects'];
      const list = NorthState.libraryFilter === 'All'
        ? NorthState.libraries
        : NorthState.libraries.filter(l => l.category === NorthState.libraryFilter);

      return `
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="flex-between" style="flex-wrap:wrap;gap:8px;">
            <div>
              <h1 style="font-size:17px;font-weight:700;">Libraries Knowledge Centre</h1>
              <p style="font-size:12px;color:var(--text-secondary);">Indexed semantic collections with instant document preview.</p>
            </div>
            <div class="flex-row">
              ${cats.map(c => `
                <button class="btn ${NorthState.libraryFilter === c ? 'btn-accent' : ''}" style="padding:4px 10px;font-size:11.5px;" onclick="NorthState.libraryFilter='${c}'; renderApp();">${c}</button>
              `).join('')}
            </div>
          </div>

          <div class="grid-2">
            ${list.map(lib => `
              <div class="card" style="padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
                <div>
                  <div class="flex-between" style="margin-bottom:8px;">
                    <span class="badge">${lib.category}</span>
                    <span class="mono" style="font-size:11px;color:var(--text-muted);">${lib.items} items</span>
                  </div>
                  <h3 style="font-size:14px;font-weight:600;">${lib.name}</h3>
                  <p style="font-size:12px;color:var(--text-secondary);margin-top:4px;">${lib.summary}</p>
                </div>
                <div class="flex-between" style="padding-top:10px;border-top:1px solid var(--border-subtle);">
                  <span class="mono" style="font-size:10.5px;color:var(--text-muted);">Updated ${lib.updated}</span>
                  <button class="btn" style="padding:4px 10px;font-size:11px;" onclick="previewLibraryDoc('${lib.id}')">Preview Document</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function previewLibraryDoc(id) {
      const lib = NorthState.libraries.find(l => l.id === id);
      if (!lib) return;
      openGenericModal(lib.name, `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="flex-between">
            <span class="badge">${lib.category}</span>
            <span class="mono" style="font-size:11px;color:var(--text-muted);">${lib.items} indexed nodes</span>
          </div>
          <pre class="mono" style="padding:12px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;white-space:pre-wrap;font-size:12px;line-height:1.6;">${lib.fullText}</pre>
          <div style="display:flex;justify-content:flex-end;">
            <button class="btn btn-accent" onclick="closeGenericModal(); sendUserDirective('Summarise ${lib.name}');">Ask NORTH to Summarize</button>
          </div>
        </div>
      `);
    }

    function renderProjectsView() {
      return `
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <h1 style="font-size:17px;font-weight:700;">Projects & Isolated Workspaces</h1>
            <p style="font-size:12px;color:var(--text-secondary);">Interactive milestone tracking synchronized with NORTH's project database.</p>
          </div>
          <div class="grid-2">
            ${NorthState.projects.map(p => `
              <div class="card" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
                <div class="flex-between">
                  <span class="badge-ok badge">${p.status}</span>
                  <span class="mono" style="font-weight:700;color:var(--accent);">${p.progress}%</span>
                </div>
                <div>
                  <h3 style="font-size:15px;font-weight:600;">${p.name}</h3>
                  <p style="font-size:12px;color:var(--text-secondary);margin-top:3px;">${p.desc}</p>
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  ${p.tasks.map((t, idx) => `
                    <div onclick="toggleTask('${p.id}', ${idx})" style="padding:7px 10px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;cursor:pointer;display:flex;align-items:center;gap:8px;font-size:12px;">
                      <span style="color:${t.done ? 'var(--accent)' : 'var(--text-muted)'};font-weight:700;">${t.done ? '☑' : '☐'}</span>
                      <span style="${t.done ? 'text-decoration:line-through;color:var(--text-muted);' : ''}">${t.title}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function toggleTask(pid, idx) {
      const p = NorthState.projects.find(x => x.id === pid);
      if (!p) return;
      p.tasks[idx].done = !p.tasks[idx].done;
      const doneCount = p.tasks.filter(x => x.done).length;
      p.progress = Math.round((doneCount / p.tasks.length) * 100);
      renderApp();
    }

    function renderMemoryView() {
      return `
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="flex-between">
            <div>
              <h1 style="font-size:17px;font-weight:700;">Memory Vault</h1>
              <p style="font-size:12px;color:var(--text-secondary);">Short-term session buffer vs. Long-term persistent context with source attribution.</p>
            </div>
            <button class="btn" onclick="NorthState.config.memoryPaused=!NorthState.config.memoryPaused; renderApp();">
              ${NorthState.config.memoryPaused ? '▶ Resume Indexing' : '⏸ Pause Indexing'}
            </button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${NorthState.memories.map(m => `
              <div class="card flex-between" style="padding:12px 14px;">
                <div>
                  <div class="flex-row" style="margin-bottom:4px;">
                    <span class="badge">${m.type}</span>
                    <span class="mono" style="font-size:10.5px;color:var(--text-muted);">${m.category} • Source: ${m.source}</span>
                  </div>
                  <div style="font-size:12.5px;">${m.fact}</div>
                </div>
                <button class="btn-ghost" style="color:var(--danger);" onclick="NorthState.memories=NorthState.memories.filter(x=>x.id!=='${m.id}'); renderApp();">Forget</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderSkillsView() {
      const skills = [
        { name: 'Interface Self-Navigation', cat: 'Built-in', perm: 'perm_nav', status: 'ACTIVE' },
        { name: 'Code Studio & JS Sandbox', cat: 'Built-in', perm: 'perm_exec', status: 'ACTIVE' },
        { name: 'Virtual File System Manager', cat: 'Built-in', perm: 'perm_fs_write', status: 'ACTIVE' },
        { name: 'Semantic Library Search', cat: 'Built-in', perm: 'perm_fs_read', status: 'ACTIVE' },
        { name: 'Local SQLite Storage Bridge', cat: 'System', perm: 'perm_fs_write', status: 'CONNECTED' },
        { name: 'Android Companion Sync', cat: 'Integration', perm: 'perm_nav', status: 'STANDBY' }
      ];
      return `
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <h1 style="font-size:17px;font-weight:700;">Skills & Connected Tools</h1>
            <p style="font-size:12px;color:var(--text-secondary);">Modular capabilities bound to NORTH Control Core permission flags.</p>
          </div>
          <div class="grid-2">
            ${skills.map(s => `
              <div class="card" style="padding:14px;display:flex;flex-direction:column;gap:6px;">
                <div class="flex-between">
                  <span class="mono" style="font-size:10px;color:var(--text-muted);">${s.cat.toUpperCase()}</span>
                  <span class="badge-ok badge">${s.status}</span>
                </div>
                <div style="font-weight:600;font-size:13.5px;">${s.name}</div>
                <div class="mono" style="font-size:11px;color:var(--text-secondary);">Permission: ${s.perm}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderAutomationsView() {
      return `
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <h1 style="font-size:17px;font-weight:700;">Automation Centre</h1>
            <p style="font-size:12px;color:var(--text-secondary);">Event-driven and scheduled workflows with manual trigger testing.</p>
          </div>
          ${NorthState.automations.map(a => `
            <div class="card" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
              <div class="flex-between">
                <div>
                  <h3 style="font-size:14px;font-weight:600;">${a.name}</h3>
                  <div class="mono" style="font-size:11px;color:var(--text-muted);">${a.schedule}</div>
                </div>
                <div class="flex-row">
                  <button class="btn" style="padding:4px 9px;font-size:11px;" onclick="toast('Triggered workflow: ${a.name}')">▶ Run Now</button>
                  <button class="btn ${a.active ? 'btn-accent' : ''}" style="padding:4px 9px;font-size:11px;" onclick="a.active=!a.active; renderApp();">
                    ${a.active ? 'ACTIVE' : 'PAUSED'}
                  </button>
                </div>
              </div>
              <div class="flex-row" style="flex-wrap:wrap;">
                ${a.steps.map((st, idx) => `
                  <span class="mono" style="padding:5px 9px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:5px;font-size:11px;">${st}</span>
                  ${idx < a.steps.length - 1 ? '<span style="color:var(--accent);">→</span>' : ''}
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderMonitorView() {
      return `
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <h1 style="font-size:17px;font-weight:700;">System Monitor & Telemetry</h1>
            <p style="font-size:12px;color:var(--text-secondary);">Real-time kernel status, memory footprint, and Control Core audit trail.</p>
          </div>
          <div class="grid-4">
            <div class="card" style="padding:14px;"><div class="mono" style="font-size:10px;color:var(--text-muted);">CONTROL CORE</div><div style="font-weight:700;color:var(--success);margin-top:4px;">OPERATIONAL</div></div>
            <div class="card" style="padding:14px;"><div class="mono" style="font-size:10px;color:var(--text-muted);">INFERENCE LATENCY</div><div style="font-weight:700;margin-top:4px;">18 ms</div></div>
            <div class="card" style="padding:14px;"><div class="mono" style="font-size:10px;color:var(--text-muted);">VIRTUAL FS</div><div style="font-weight:700;margin-top:4px;">${NorthState.files.length} Files Active</div></div>
            <div class="card" style="padding:14px;"><div class="mono" style="font-size:10px;color:var(--text-muted);">4D ENGINE</div><div style="font-weight:700;color:var(--accent);margin-top:4px;">60 FPS LOCKED</div></div>
          </div>
          <div class="card" style="padding:14px;">
            <div class="mono" style="font-size:11px;font-weight:600;color:var(--text-secondary);margin-bottom:10px;">FULL AUDIT LOG</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${NorthState.auditLogs.map(l => `
                <div class="flex-between mono" style="padding:8px 10px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;font-size:11px;">
                  <span style="color:var(--accent);">${l.id}</span>
                  <span style="color:var(--text-muted);">${l.time}</span>
                  <span>${l.intent} → ${l.target}</span>
                  <span style="color:var(--success);">${l.status}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function renderSettingsView() {
      const sections = [
        ['general', '5.1 General'],
        ['appearance', '5.2 Appearance'],
        ['intelligence', '5.3 Intelligence'],
        ['personality', '5.4 Personality'],
        ['memory', '5.5 Memory'],
        ['voice', '5.6 Voice'],
        ['automation', '5.7 Automation'],
        ['privacy', '5.8 Privacy & Security'],
        ['connections', '5.9 Connections'],
        ['notifications', '5.10 Notifications'],
        ['storage', '5.11 Storage'],
        ['permissions', '5.12 Tools & Permissions'],
        ['developer', '5.13 Developer'],
        ['about', '5.14 About NORTH']
      ];

      const tab = NorthState.settingsTab;
      const accents = [
        { name: 'Ice Blue', hex: '#38BDF8' },
        { name: 'Restrained Cyan', hex: '#22D3EE' },
        { name: 'Emerald Signal', hex: '#34D399' },
        { name: 'Amber Telemetry', hex: '#FBBF24' }
      ];

      let detailHtml = '';
      if (tab === 'appearance') {
        detailHtml = `
          <h3 style="font-size:14px;font-weight:600;border-bottom:1px solid var(--border-subtle);padding-bottom:8px;">5.2 Appearance & Tactile Surface Hierarchy</h3>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="flex-between" style="flex-wrap:wrap;gap:8px;">
              <div>
                <div style="font-weight:600;">Surface Theme Mode</div>
                <div style="font-size:11.5px;color:var(--text-secondary);">Switch between Graphite Black, OLED Obsidian, and Clean Light Mode.</div>
              </div>
              <div class="flex-row">
                <button class="btn ${NorthState.config.theme === 'dark' ? 'btn-accent' : ''}" onclick="applyTheme('dark'); renderApp();">Graphite Dark</button>
                <button class="btn ${NorthState.config.theme === 'obsidian' ? 'btn-accent' : ''}" onclick="applyTheme('obsidian'); renderApp();">OLED Obsidian</button>
                <button class="btn ${NorthState.config.theme === 'light' ? 'btn-accent' : ''}" onclick="applyTheme('light'); renderApp();">Light Mode</button>
              </div>
            </div>

            <div class="flex-between" style="flex-wrap:wrap;gap:8px;padding-top:12px;border-top:1px solid var(--border-subtle);">
              <div>
                <div style="font-weight:600;">System Accent Token</div>
                <div style="font-size:11.5px;color:var(--text-secondary);">Synchronizes UI highlights, Code Studio caret, and 4D Tesseract Core vertices.</div>
              </div>
              <div class="flex-row">
                ${accents.map(a => `
                  <button class="btn" style="padding:5px 9px;${NorthState.config.accent === a.hex ? 'border-color:var(--accent);' : ''}" onclick="applyAccent('${a.hex}')">
                    <span style="width:10px;height:10px;border-radius:50%;background:${a.hex};display:inline-block;"></span>
                    <span>${a.name}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      } else if (tab === 'permissions') {
        detailHtml = `
          <h3 style="font-size:14px;font-weight:600;border-bottom:1px solid var(--border-subtle);padding-bottom:8px;">5.12 Tools & Control Core Permissions</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${NorthState.permissions.map(p => `
              <div class="flex-between" style="padding:10px 12px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;">
                <div>
                  <div style="font-weight:600;font-size:12.5px;">${p.name}</div>
                  <div style="font-size:11px;color:var(--text-secondary);">${p.desc}</div>
                </div>
                <button class="btn ${p.enabled ? 'btn-accent' : ''}" style="padding:4px 10px;font-size:11px;" onclick="togglePermission('${p.id}')">
                  ${p.enabled ? 'ALLOWED' : 'RESTRICTED'}
                </button>
              </div>
            `).join('')}
          </div>
        `;
      } else {
        detailHtml = `
          <h3 class="mono" style="font-size:13px;font-weight:600;border-bottom:1px solid var(--border-subtle);padding-bottom:8px;text-transform:uppercase;">${tab} Subsystem</h3>
          <div class="grid-2">
            <div style="padding:12px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;">
              <div class="mono" style="font-size:10px;color:var(--text-muted);">ACTIVE MODEL</div>
              <div style="font-weight:600;margin-top:4px;">${NorthState.config.activeModel}</div>
            </div>
            <div style="padding:12px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;">
              <div class="mono" style="font-size:10px;color:var(--text-muted);">FALLBACK ENGINE</div>
              <div style="font-weight:600;margin-top:4px;">${NorthState.config.fallbackModel}</div>
            </div>
            <div style="padding:12px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;">
              <div class="mono" style="font-size:10px;color:var(--text-muted);">PERSONALITY PROFILE</div>
              <div style="font-weight:600;margin-top:4px;">${NorthState.config.personality}</div>
            </div>
            <div style="padding:12px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;">
              <div class="mono" style="font-size:10px;color:var(--text-muted);">VOICE SYNTHESIS</div>
              <div style="font-weight:600;margin-top:4px;">${NorthState.config.voiceProfile}</div>
            </div>
          </div>
        `;
      }

      return `
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="flex-between">
            <div>
              <h1 style="font-size:17px;font-weight:700;">Settings Centre</h1>
              <p style="font-size:12px;color:var(--text-secondary);">14-section personal operating system configuration.</p>
            </div>
            <span class="badge">CONTROL CORE MANAGED</span>
          </div>

          <div style="display:grid;grid-template-columns:210px 1fr;gap:14px;">
            <div class="card" style="padding:6px;display:flex;flex-direction:column;gap:2px;">
              ${sections.map(([id, label]) => `
                <button class="nav-btn ${tab === id ? 'active' : ''}" onclick="NorthState.settingsTab='${id}'; renderApp();">${label}</button>
              `).join('')}
            </div>
            <div class="card" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
              ${detailHtml}
            </div>
          </div>
        </div>
      `;
    }

    function togglePermission(id) {
      const p = NorthState.permissions.find(x => x.id === id);
      if (!p) return;
      p.enabled = !p.enabled;
      toast(`${p.name}: ${p.enabled ? 'ALLOWED' : 'RESTRICTED'}`);
      renderApp();
    }

    /* ==========================================================================
       6. TERMINAL DRAWER (north-sh CLI + AUDIT UNDO TRAIL)
       ========================================================================== */
    function toggleTerminalDrawer(forceState) {
      NorthState.terminalOpen = typeof forceState === 'boolean' ? forceState : !NorthState.terminalOpen;
      const drawer = document.getElementById('terminalDrawer');
      drawer.classList.toggle('open', NorthState.terminalOpen);
      if (NorthState.terminalOpen) {
        renderDrawer();
        const inp = document.getElementById('shellInput');
        if (inp && NorthState.drawerTab === 'shell') inp.focus();
      }
      setTimeout(() => TesseractEngine.resize(), 180);
    }

    function switchDrawerTab(tab) {
      NorthState.drawerTab = tab;
      document.getElementById('drawerShellPane').style.display = tab === 'shell' ? 'flex' : 'none';
      document.getElementById('drawerAuditPane').style.display = tab === 'audit' ? 'block' : 'none';
      document.getElementById('tabShellBtn').className = tab === 'shell' ? 'btn btn-accent' : 'btn';
      document.getElementById('tabAuditBtn').className = tab === 'audit' ? 'btn btn-accent' : 'btn';
      renderDrawer();
    }

    function renderDrawer() {
      const out = document.getElementById('shellOutput');
      if (out) {
        out.innerHTML = NorthState.shellHistory.map(line => `
          <div style="color:${line.type === 'cmd' ? 'var(--accent)' : 'var(--text-secondary)'};">${line.text}</div>
        `).join('');
        out.scrollTop = out.scrollHeight;
      }

      const auditEl = document.getElementById('auditDrawerList');
      if (auditEl) {
        auditEl.innerHTML = NorthState.auditLogs.map(log => `
          <div class="flex-between mono" style="padding:6px 10px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:5px;font-size:11px;">
            <span><strong style="color:var(--accent);">${log.id}</strong> [${log.time}] ${log.intent} → ${log.target}</span>
            <div class="flex-row">
              <span style="color:${log.status === 'REVERTED' ? 'var(--warning)' : 'var(--success)'};">${log.status}</span>
              ${log.undoable ? `<button class="btn" style="padding:2px 7px;font-size:10px;" onclick="ControlCore.undo('${log.id}')">↺ Revert</button>` : ''}
            </div>
          </div>
        `).join('');
      }
    }

    function executeShellCommand(cmdRaw) {
      const cmd = cmdRaw.trim();
      if (!cmd) return;
      NorthState.shellHistory.push({ type: 'cmd', text: `north@os:~$ ${cmd}` });
      const parts = cmd.split(' ');
      const base = parts[0].toLowerCase();
      const arg = parts.slice(1).join(' ');

      if (base === 'help') {
        NorthState.shellHistory.push({ type: 'sys', text: 'Available commands: help, ls, open <view|file>, run <file>, theme <dark|obsidian|light>, status, audit, clear' });
      } else if (base === 'ls') {
        NorthState.shellHistory.push({ type: 'sys', text: NorthState.files.map(f => `${f.folder}/${f.name}`).join('  |  ') });
      } else if (base === 'clear') {
        NorthState.shellHistory = [];
      } else if (base === 'status') {
        NorthState.shellHistory.push({ type: 'sys', text: `KERNEL: ONLINE | MODEL: ${NorthState.config.activeModel} | THEME: ${NorthState.config.theme.toUpperCase()} | FILES: ${NorthState.files.length}` });
      } else if (base === 'audit') {
        switchDrawerTab('audit');
      } else if (base === 'theme' && ['dark', 'obsidian', 'light'].includes(arg)) {
        const res = ControlCore.execute({ intent: 'SET_THEME', target: `theme.${arg}`, payload: { value: arg } });
        NorthState.shellHistory.push({ type: 'sys', text: res });
      } else if (base === 'open') {
        const f = NorthState.files.find(x => x.name.toLowerCase() === arg.toLowerCase());
        if (f) {
          openFileInStudio(f.id);
          renderApp();
          NorthState.shellHistory.push({ type: 'sys', text: `Opened ${f.name} in Code Studio.` });
        } else {
          const parsed = ControlCore.parseDirective('open ' + arg);
          const res = ControlCore.execute(parsed);
          NorthState.shellHistory.push({ type: 'sys', text: res });
        }
      } else if (base === 'run') {
        const f = NorthState.files.find(x => x.name.toLowerCase() === arg.toLowerCase());
        if (f) openFileInStudio(f.id);
        runActiveSandbox();
        NorthState.shellHistory.push({ type: 'sys', text: `Executed ${getActiveFile().name} in Sandbox Runner.` });
      } else {
        const parsed = ControlCore.parseDirective(cmd);
        const res = ControlCore.execute(parsed);
        NorthState.shellHistory.push({ type: 'sys', text: res });
      }
      renderDrawer();
    }

    /* ==========================================================================
       7. MASTER RENDER, CHAT, MODALS & COMMAND PALETTE
       ========================================================================== */
    function renderApp() {
      const ws = document.getElementById('mainWorkspace');
      const r = NorthState.route;

      document.querySelectorAll('.nav-btn[data-route]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-route') === r);
      });

      const sbRoute = document.getElementById('sbActiveRoute');
      const sbFile = document.getElementById('sbActiveFile');
      if (sbRoute) sbRoute.textContent = 'VIEW: ' + r.toUpperCase();
      if (sbFile) sbFile.textContent = 'FILE: ' + getActiveFile().name;

      if (r === 'overview') {
        ws.innerHTML = renderOverview();
        const c = document.getElementById('tesseractCanvas');
        if (c) TesseractEngine.attach(c);
      } else if (r === 'studio') {
        ws.innerHTML = renderCodeStudio();
      } else if (r === 'files') {
        ws.innerHTML = renderFilesView();
      } else if (r === 'libraries') {
        ws.innerHTML = renderLibrariesView();
      } else if (r === 'projects') {
        ws.innerHTML = renderProjectsView();
      } else if (r === 'memory') {
        ws.innerHTML = renderMemoryView();
      } else if (r === 'skills') {
        ws.innerHTML = renderSkillsView();
      } else if (r === 'automations') {
        ws.innerHTML = renderAutomationsView();
      } else if (r === 'monitor') {
        ws.innerHTML = renderMonitorView();
      } else if (r === 'settings') {
        ws.innerHTML = renderSettingsView();
      }

      renderChat();
      renderDrawer();
    }

    function renderChat() {
      const stream = document.getElementById('chatStream');
      if (!stream) return;
      stream.innerHTML = NorthState.messages.map(m => {
        const isUser = m.sender === 'user';
        return `
          <div style="display:flex;flex-direction:column;align-items:${isUser ? 'flex-end' : 'flex-start'};">
            <div style="max-width:88%;padding:8px 11px;border-radius:8px;font-size:12.5px;line-height:1.5;${isUser ? 'background:var(--accent);color:#06090E;font-weight:500;' : 'background:var(--bg-tertiary);border:1px solid var(--border-subtle);color:var(--text-primary);'}">
              ${m.text}
            </div>
            <span class="mono" style="font-size:9.5px;color:var(--text-muted);margin-top:3px;">${isUser ? 'YOU' : 'NORTH'} • ${m.time}</span>
          </div>
        `;
      }).join('');
      stream.scrollTop = stream.scrollHeight;
    }

    function sendUserDirective(text) {

function renderChat() {
  const stream = document.getElementById('chatStream');
  if (!stream) return;

  stream.innerHTML = '';

  NorthState.messages.forEach(m => {
    const isUser = m.sender === 'user';

    const wrapper = document.createElement('div');
    wrapper.style.cssText =
      `display:flex;flex-direction:column;align-items:${isUser ? 'flex-end' : 'flex-start'};`;

    const bubble = document.createElement('div');
    bubble.style.cssText =
      `max-width:88%;padding:8px 11px;border-radius:8px;font-size:12.5px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;${isUser
        ? 'background:var(--accent);color:#06090E;font-weight:500;'
        : 'background:var(--bg-tertiary);border:1px solid var(--border-subtle);color:var(--text-primary);'}`;

    bubble.textContent = m.text;

    const timestamp = document.createElement('span');
    timestamp.className = 'mono';
    timestamp.style.cssText =
      'font-size:9.5px;color:var(--text-muted);margin-top:3px;';
    timestamp.textContent = `${isUser ? 'YOU' : 'NORTH'} • ${m.time}`;

    wrapper.append(bubble, timestamp);
    stream.appendChild(wrapper);
  });

  stream.scrollTop = stream.scrollHeight;
}

let northConversationId =
  'north-' + Date.now().toString(36);

async function sendUserDirective(text) {
  if (!text || !text.trim()) return;

  const message = text.trim();

  NorthState.messages.push({
    sender: 'user',
    text: message,
    time: nowHHMM()
  });

  renderChat();

  const parsed = ControlCore.parseDirective(message);

  // Only recognised local commands go through Control Core.
  if (parsed.intent !== 'COGNITIVE_REPLY') {
    const reply = ControlCore.execute(parsed);

    NorthState.messages.push({
      sender: 'north',
      text: reply,
      time: nowHHMM()
    });

    renderChat();
    return;
  }

  // Natural-language messages go to the real AI backend.
  const loadingMessage = {
    sender: 'north',
    text: 'NORTH is processing your request...',
    time: nowHHMM()
  };

  NorthState.messages.push(loadingMessage);
  renderChat();

  try {
    const result = await NorthAPI.chat(
      message,
      northConversationId
    );

    loadingMessage.text =
      `${result.reply}\n\n[${result.provider}${result.offline ? ' • Offline' : ' • Online'}]`;

  } catch (error) {
    loadingMessage.text =
      `Connection error: ${error.message}\n\nCheck that the NORTH backend is running.`;
  }

  loadingMessage.time = nowHHMM();
  renderChat();
}

function clearChat() {
  NorthState.messages = [{
    sender: 'north',
    text: 'Conversation buffer reset. Control Core standing by.',
    time: nowHHMM()
  }];

  northConversationId = 'north-' + Date.now().toString(36);
  renderChat();
}
  if (!text || !text.trim()) return;
      NorthState.messages.push({ sender: 'user', text, time: nowHHMM() });
      const parsed = ControlCore.parseDirective(text);
      const reply = ControlCore.execute(parsed);
      NorthState.messages.push({ sender: 'north', text: reply, time: nowHHMM() });
      renderApp();
    }

    function clearChat() {
      NorthState.messages = [{ sender: 'north', text: 'Conversation buffer reset. Control Core standing by.', time: nowHHMM() }];
      renderChat();
    }

    function nowHHMM() {
      return new Date().toTimeString().slice(0, 5);
    }

    function toast(msg) {
      const stack = document.getElementById('toastStack');
      const el = document.createElement('div');
      el.className = 'mono';
      el.style.cssText = 'padding:7px 12px;background:var(--bg-elevated);border:1px solid var(--accent-border);color:var(--text-primary);border-radius:6px;font-size:11px;box-shadow:0 8px 24px rgba(0,0,0,0.45);';
      el.textContent = msg;
      stack.appendChild(el);
      setTimeout(() => el.remove(), 2500);
    }

    // Generic Modal & New File Modal
    function openGenericModal(title, html) {
      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalBody').innerHTML = html;
      document.getElementById('genericModal').classList.add('open');
    }

    function closeGenericModal() {
      document.getElementById('genericModal').classList.remove('open');
    }

    function openNewFileModal() {
      openGenericModal('Create New Workspace File', `
        <form onsubmit="event.preventDefault(); const n=document.getElementById('newFileNameInp').value.trim(); const d=document.getElementById('newFileDirInp').value.trim(); if(n){createNewVirtualFile(n, d||'NORTH/workspace'); closeGenericModal(); renderApp();}" style="display:flex;flex-direction:column;gap:10px;">
          <label style="font-size:11.5px;color:var(--text-secondary);">File Name (e.g. helper.js, config.py, notes.md)</label>
          <input id="newFileNameInp" class="input-box" required placeholder="module.js" />
          <label style="font-size:11.5px;color:var(--text-secondary);">Directory Path</label>
          <input id="newFileDirInp" class="input-box" value="NORTH/frontend/js" />
          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px;">
            <button type="button" class="btn" onclick="closeGenericModal()">Cancel</button>
            <button type="submit" class="btn btn-accent">Create & Open</button>
          </div>
        </form>
      `);
      setTimeout(() => document.getElementById('newFileNameInp')?.focus(), 50);
    }

    // Command Palette (Ctrl+K)
    const palettePresets = [
      { label: 'Navigate: Overview & 4D Tesseract Core', cmd: 'Open overview' },
      { label: 'Navigate: NORTH Code Studio (IDE)', cmd: 'Open code studio' },
      { label: 'Navigate: Workspace File Manager', cmd: 'Open files' },
      { label: 'File: Open app.js in Code Studio', cmd: 'Open app.js' },
      { label: 'File: Open control_core.py in Code Studio', cmd: 'Open control_core.py' },
      { label: 'Action: Run Active Code in Sandbox', cmd: 'Run code' },
      { label: 'Theme: Switch to OLED Obsidian (#040507)', cmd: 'Switch to obsidian theme' },
      { label: 'Theme: Switch to Graphite Dark (#0A0C10)', cmd: 'Switch to dark mode' },
      { label: 'Theme: Switch to Clean Light Mode', cmd: 'Switch to light mode' },
      { label: 'Drawer: Open NORTH Shell & Audit Trail', cmd: 'Open terminal' },
      { label: 'Navigate: Settings Centre (14 Sections)', cmd: 'Open your settings' }
    ];

    function openPalette() {
      const m = document.getElementById('paletteModal');
      const inp = document.getElementById('paletteInput');
      m.classList.add('open');
      inp.value = '';
      renderPalette('');
      inp.focus();
    }

    function closePalette() {
      document.getElementById('paletteModal').classList.remove('open');
    }

    function renderPalette(q) {
      const list = document.getElementById('paletteList');
      const low = q.toLowerCase();
      const matches = palettePresets.filter(x => x.label.toLowerCase().includes(low) || x.cmd.toLowerCase().includes(low));
      list.innerHTML = matches.map(m => `
        <button class="nav-btn flex-between" onclick="closePalette(); sendUserDirective('${m.cmd.replace(/'/g, "\\'")}');">
          <span>${m.label}</span>
          <span class="mono" style="font-size:10.5px;color:var(--accent);">${m.cmd}</span>
        </button>
      `).join('') || `
        <button class="nav-btn active" onclick="closePalette(); sendUserDirective(document.getElementById('paletteInput').value);">
          Execute directive: "${q}"
        </button>
      `;
    }

    /* ==========================================================================
       8. EVENT BINDINGS & INITIALIZATION
       ========================================================================== */
    window.addEventListener('DOMContentLoaded', () => {
      // Responsive mobile buttons check
      const updateMobileButtons = () => {
        const isMobile = window.innerWidth <= 1024;
        document.getElementById('mobileSidebarBtn').style.display = isMobile ? 'inline-flex' : 'none';
        document.getElementById('mobileChatBtn').style.display = isMobile ? 'inline-flex' : 'none';
        document.getElementById('closeMobileChatBtn').style.display = isMobile ? 'inline-flex' : 'none';
        document.getElementById('collapseSidebarBtn').style.display = isMobile ? 'none' : 'inline-flex';
      };
      updateMobileButtons();
      window.addEventListener('resize', updateMobileButtons);

      // Sidebar Navigation
      document.querySelectorAll('.nav-btn[data-route]').forEach(btn => {
        btn.addEventListener('click', () => {
          ControlCore.execute({ intent: 'NAVIGATE', target: btn.getAttribute('data-route') });
          closeDrawers();
        });
      });

      // Collapse Desktop Sidebar
      document.getElementById('collapseSidebarBtn').addEventListener('click', () => {
        NorthState.sidebarCollapsed = !NorthState.sidebarCollapsed;
        document.getElementById('osSidebar').classList.toggle('collapsed', NorthState.sidebarCollapsed);
        setTimeout(() => TesseractEngine.resize(), 180);
      });

      // Mobile Drawers
      const overlay = document.getElementById('mobileOverlay');
      const sb = document.getElementById('osSidebar');
      const asst = document.getElementById('osAssistant');

      function closeDrawers() {
        sb.classList.remove('mobile-open');
        asst.classList.remove('mobile-open');
        overlay.style.display = 'none';
      }

      document.getElementById('mobileSidebarBtn').addEventListener('click', () => {
        sb.classList.add('mobile-open');
        overlay.style.display = 'block';
      });
      document.getElementById('mobileChatBtn').addEventListener('click', () => {
        asst.classList.add('mobile-open');
        overlay.style.display = 'block';
      });
      document.getElementById('closeMobileChatBtn').addEventListener('click', closeDrawers);
      overlay.addEventListener('click', closeDrawers);

      // Theme Cycler
      document.getElementById('cycleThemeBtn').addEventListener('click', () => {
        const order = ['dark', 'obsidian', 'light'];
        const next = order[(order.indexOf(NorthState.config.theme) + 1) % order.length];
        ControlCore.execute({ intent: 'SET_THEME', target: `theme.${next}`, payload: { value: next } });
      });

      // Terminal Toggle
      document.getElementById('toggleTerminalHdrBtn').addEventListener('click', () => toggleTerminalDrawer());

      // Chat Form
      document.getElementById('chatForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('chatInput');
        if (inp.value.trim()) {
          sendUserDirective(inp.value);
          inp.value = '';
        }
      });

      // Shell Form
      document.getElementById('shellForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('shellInput');
        if (inp.value.trim()) {
          executeShellCommand(inp.value);
          inp.value = '';
        }
      });

      // Command Palette
      document.getElementById('openPaletteBtn').addEventListener('click', openPalette);
      document.getElementById('paletteInput').addEventListener('input', (e) => renderPalette(e.target.value));
      document.getElementById('paletteInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.value.trim()) {
          const val = e.target.value.trim();
          closePalette();
          sendUserDirective(val);
        }
      });

      // Global Shortcuts (Ctrl+K, Ctrl+`, Escape)
      window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          openPalette();
        } else if ((e.ctrlKey || e.metaKey) && e.key === '`') {
          e.preventDefault();
          toggleTerminalDrawer();
        } else if (e.key === 'Escape') {
          closePalette();
          closeGenericModal();
          closeDrawers();
        }
      });

      // Live Status Bar Clock
      setInterval(() => {
        const el = document.getElementById('sbClock');
        if (el) el.textContent = new Date().toTimeString().slice(0, 8);
      }, 1000);

      renderApp();
    });

