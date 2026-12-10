
    /* ==========================================================================
       1. VIRTUAL FILE SYSTEM & CENTRALIZED OS STATE
       ========================================================================== */
    const NorthState = {
      route: 'overview',
      settingsTab: 'appearance',
      devices: [],
      devicesLoaded: false,
      deviceScope: 'account',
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
        fontScale: 1,
        fontFamily: 'system',
        voiceName: 'hannah',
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
        { id: 'perm_exec', name: 'Execute Sandbox Code', desc: 'Run code in an isolated JavaScript sandbox (currently unavailable).', enabled: false },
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
        { type: 'info', text: 'Code execution is disabled. NORTH can inspect source files and check Python syntax.' }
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

      adminUsers: [],
      adminUsersLoaded: false,
      workspaceSyncMessage: 'Account sync is ready.',
      voiceAudioUrls: [],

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

    let currentUser = null;
    let offlineGuestMode = false;
    let workspaceStorageError = '';
    let workspaceSyncTimer = 0;
    let conversationSyncTimer = 0;

    function setWorkspaceSyncMessage(message) {
      NorthState.workspaceSyncMessage = message;
      const status = document.getElementById('workspaceSyncStatus');
      if (status) status.textContent = message;
    }

    function setConversationSyncMessage(message) {
      const status = document.getElementById('conversationSyncStatus');
      if (status) status.textContent = message;
    }

    function userStorageKey(key) {
      if (currentUser) return `${key}:${currentUser.id}`;
      return offlineGuestMode ? `${key}:offline-guest` : key;
    }

    function persistWorkspaceState() {
      if (!currentUser && !offlineGuestMode) return;
      const payload = {
        files: NorthState.files,
        memories: NorthState.memories,
        projects: NorthState.projects,
        automations: NorthState.automations,
        auditLogs: NorthState.auditLogs
      };
      try {
        localStorage.setItem(userStorageKey('north-workspace-v1'), JSON.stringify(payload));
      } catch (error) {
        workspaceStorageError = 'Workspace data could not be saved in this browser.';
        console.error(workspaceStorageError, error);
        setWorkspaceSyncMessage(workspaceStorageError);
      }
      if (offlineGuestMode) {
        setWorkspaceSyncMessage('Saved on this device only. Sign in when the backend is available to sync.');
        return;
      }
      window.clearTimeout(workspaceSyncTimer);
      setWorkspaceSyncMessage('Syncing your private workspace…');
      workspaceSyncTimer = window.setTimeout(() => {
        NorthAPI.saveWorkspace(payload).then(() => {
          setWorkspaceSyncMessage('Workspace synced to your account.');
        }).catch(error => {
          setWorkspaceSyncMessage(`Workspace sync failed: ${error.message}`);
        });
      }, 400);
    }

    function restoreWorkspaceState(remotePayload) {
      if (!currentUser && !offlineGuestMode) return;
      try {
        const saved = remotePayload && Object.keys(remotePayload).length
          ? remotePayload
          : JSON.parse(localStorage.getItem(userStorageKey('north-workspace-v1')) || 'null');
        if (!saved || typeof saved !== 'object') return;
        if (Array.isArray(saved.files) && saved.files.every(file =>
          file && typeof file.id === 'string' && typeof file.name === 'string' &&
          typeof file.content === 'string' && Array.isArray(file.tags)
        )) NorthState.files = saved.files;
        if (Array.isArray(saved.memories)) NorthState.memories = saved.memories;
        if (Array.isArray(saved.projects)) NorthState.projects = saved.projects;
        if (Array.isArray(saved.automations)) NorthState.automations = saved.automations;
        if (Array.isArray(saved.auditLogs)) NorthState.auditLogs = saved.auditLogs;
        if (!NorthState.files.some(file => file.id === NorthState.activeFileId)) {
          NorthState.activeFileId = NorthState.files[0].id;
        }
        NorthState.openTabs = NorthState.openTabs.filter(id => NorthState.files.some(file => file.id === id));
        if (!NorthState.openTabs.includes(NorthState.activeFileId)) {
          NorthState.openTabs.push(NorthState.activeFileId);
        }
      } catch (error) {
        workspaceStorageError = 'Saved workspace data could not be restored.';
        console.error(workspaceStorageError, error);
      }
    }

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
            reply: 'JavaScript execution is disabled. Code Studio can inspect this file, but does not run it.'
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
      persistUiSettings();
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
      persistUiSettings();
      renderApp();
    }

    async function loadAdminUsers() {
      try {
        NorthState.adminUsers = await NorthAPI.getUsers();
        NorthState.adminUsersLoaded = true;
        if (NorthState.route === 'settings' && NorthState.settingsTab === 'users') renderApp();
      } catch (error) {
        NorthState.adminUsersLoaded = true;
        const status = document.getElementById('adminUsersStatus');
        if (status) status.textContent = `Could not load accounts: ${error.message}`;
      }
    }

    async function createAdminUser(event) {
      event.preventDefault();
      const form = event.currentTarget;
      const status = document.getElementById('adminUsersStatus');
      const data = new FormData(form);
      try {
        await NorthAPI.createUser(String(data.get('email')), String(data.get('password')));
        form.reset();
        NorthState.adminUsersLoaded = false;
        await loadAdminUsers();
        if (status) status.textContent = 'Account created.';
      } catch (error) {
        if (status) status.textContent = `Could not create account: ${error.message}`;
      }
    }

    function setFontScale(value) {
      const scale = Number(value);
      if (![0.9, 1, 1.1, 1.2].includes(scale)) return;
      NorthState.config.fontScale = scale;
      document.documentElement.style.setProperty('--font-scale', String(scale));
      persistUiSettings();
    }

    function setVoiceName(value) {
      if (!['hannah', 'troy', 'austin'].includes(value)) return;
      NorthState.config.voiceName = value;
      persistUiSettings();
    }

    async function generateVoiceAudio(text, button) {
      const source = String(text || '').trim();
      let status = document.getElementById('voiceSettingsStatus');
      if (!status && button instanceof HTMLButtonElement) {
        status = document.createElement('span');
        status.className = 'voice-status';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        button.insertAdjacentElement('afterend', status);
      }
      if (!source) {
        if (status) status.textContent = 'There is no reply text to convert.';
        return;
      }
      if (source.length > 4000) {
        if (status) status.textContent = 'This reply is over the 4,000-character audio limit.';
        return;
      }

      const buttonText = button instanceof HTMLButtonElement ? button.textContent : '';
      if (button instanceof HTMLButtonElement) {
        button.disabled = true;
        button.textContent = 'Generating audio…';
      }
      if (status) status.textContent = 'Sending this text to the configured voice provider…';
      try {
        const audioBlob = await NorthAPI.speech(source, NorthState.config.voiceName);
        if (!audioBlob.size || !audioBlob.type.includes('audio')) {
          throw new Error('The voice provider returned an invalid audio file.');
        }
        const url = URL.createObjectURL(audioBlob);
        NorthState.voiceAudioUrls.push(url);
        const output = document.createElement('div');
        output.className = 'voice-output';
        const player = document.createElement('audio');
        player.controls = true;
        player.preload = 'none';
        player.src = url;
        const download = document.createElement('a');
        download.className = 'btn';
        download.href = url;
        download.download = `north-voice-${Date.now()}.wav`;
        download.textContent = 'Download WAV';
        output.append(player, download);
        if (button instanceof HTMLButtonElement) {
          button.insertAdjacentElement('afterend', output);
        } else if (status) {
          status.insertAdjacentElement('afterend', output);
        }
        if (status) status.textContent = 'Audio is ready. Play it here or download the WAV file.';
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Audio generation failed.';
        if (status) status.textContent = message;
        else if (button) button.title = message;
      } finally {
        if (button instanceof HTMLButtonElement) {
          button.disabled = false;
          button.textContent = buttonText;
        }
      }
    }

    function setFontFamily(value) {
      const fonts = {
        system: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        serif: 'Georgia, "Times New Roman", serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace'
      };
      if (!Object.prototype.hasOwnProperty.call(fonts, value)) return;
      NorthState.config.fontFamily = value;
      document.documentElement.style.setProperty('--font-sans', fonts[value]);
      persistUiSettings();
    }

    function downloadCurrentStyle() {
      const fonts = {
        system: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        serif: 'Georgia, "Times New Roman", serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace'
      };
      const css = `:root {\n  --font-scale: ${NorthState.config.fontScale};\n  --font-sans: ${fonts[NorthState.config.fontFamily]};\n  --accent: ${NorthState.config.accent};\n}\nhtml { font-size: calc(16px * var(--font-scale)); }\nbody { font-family: var(--font-sans); }\n`;
      const url = URL.createObjectURL(new Blob([css], { type: 'text/css' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'north-custom-style.css';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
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
        const tokenPattern = /(\/\/[^\n]*|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|return|if|else|for|while|class|def|self|import|from|True|False|None)\b|\b\d+(?:\.\d+)?\b)/g;
        esc = esc.replace(tokenPattern, (match) => {
          if (match.startsWith('//') || match.startsWith('#')) {
            return `<span class="tok-com">${match}</span>`;
          }
          if (match.startsWith('"') || match.startsWith("'") || match.startsWith('`')) {
            return `<span class="tok-str">${match}</span>`;
          }
          if (/^\d/.test(match)) {
            return `<span class="tok-num">${match}</span>`;
          }
          return `<span class="tok-kw">${match}</span>`;
        });
      }
      return esc + '\n';
    }

    async function runActiveSandbox() {
      const file = getActiveFile();
      NorthState.sandboxLogs = [];
      if (file.lang === 'python') {
        try {
          const result = await NorthAPI.checkPython(file.content);
          NorthState.sandboxLogs.push({
            type: result.valid ? 'info' : 'err',
            text: result.valid
              ? result.message
              : `Syntax error on line ${result.line || '?'}: ${result.message}`
          });
        } catch (error) {
          NorthState.sandboxLogs.push({ type: 'err', text: `Python syntax check failed: ${error.message}` });
        }
        renderApp();
        return;
      }
      if (file.lang !== 'javascript') {
        NorthState.sandboxLogs.push({
          type: 'warn',
          text: `[Static Analysis] ${file.name} (${file.lang.toUpperCase()}): ${file.content.split('\n').length} lines. This file type is not executable in the browser.`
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
          <div class="flex-between overview-heading" style="flex-wrap:wrap;gap:8px;">
            <div class="flex-row">
              <span class="badge">SYSTEM OVERVIEW</span>
              <span class="mono" style="font-size:11px;color:var(--text-muted);">${dateStr}</span>
            </div>
            <span class="mono overview-status">NORTH • WORKSPACE READY</span>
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
                <div class="flex-between" style="padding:8px 10px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:6px;cursor:pointer;" onclick="openFileInStudio('${escapeHtml(f.id)}'); renderApp();">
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
              <p style="font-size:12px;color:var(--text-secondary);">Multi-tab workspace IDE with syntax highlighting, isolated HTML preview, and Python syntax checks.</p>
            </div>
            <div class="flex-row" style="flex-wrap:wrap;">
              <button class="btn" onclick="openNewFileModal()">+ New File</button>
              <button class="btn" onclick="saveActiveStudioFile()">💾 Save (${NorthState.dirtyFiles[active.id] ? 'Unsaved*' : 'Synced'})</button>
              <button class="btn" onclick="askNorthAboutActiveFile()">◈ Ask NORTH About File</button>
              ${active.lang === 'html' ? '<button class="btn" onclick="openHtmlPreview()">Preview HTML</button>' : ''}
              ${active.lang === 'javascript' ? '<button class="btn btn-accent" onclick="runActiveSandbox()">▶ Run Code</button>' : ''}
              ${active.lang === 'python' ? '<button class="btn btn-accent" onclick="runActiveSandbox()">Check Python syntax</button>' : ''}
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

              ${active.lang === 'image' ? `
                <div class="editor-stage image-editor">
                  <img src="${active.content}" alt="Preview of ${active.name}" />
                </div>
              ` : `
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
                    >${escapeHtml(active.content)}</textarea>
                  </div>
                </div>
              `}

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
      renderApp();
    }

    function openHtmlPreview() {
      const active = getActiveFile();
      if (active.lang !== 'html') return;
      const frame = document.getElementById('htmlPreviewFrame');
      const title = document.getElementById('htmlPreviewTitle');
      const policy = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; media-src data: blob:;">';
      const source = active.content;
      const headIndex = source.toLowerCase().indexOf('<head>');
      frame.srcdoc = headIndex >= 0
        ? source.slice(0, headIndex + 6) + policy + source.slice(headIndex + 6)
        : `<!doctype html><html><head>${policy}</head><body>${source}</body></html>`;
      title.textContent = `Preview: ${active.name}`;
      document.getElementById('htmlPreviewModal').classList.add('open');
    }

    function closeHtmlPreview() {
      document.getElementById('htmlPreviewFrame').srcdoc = '';
      document.getElementById('htmlPreviewModal').classList.remove('open');
    }

    function askNorthAboutActiveFile() {
      const f = getActiveFile();
      const lines = f.content.split('\n').length;
      const msg = `Inspecting ${f.folder}/${f.name} (${lines} lines, ${f.lang.toUpperCase()}). Summary: This module defines core logic tagged [${f.tags.join(', ')}] and is ready for execution or refactoring.`;
      NorthState.messages.push({ sender: 'user', text: `Analyze ${f.name}`, time: nowHHMM() });
      NorthState.messages.push({ sender: 'north', text: msg, time: nowHHMM() });
      renderChat();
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
              <p style="font-size:12px;color:var(--text-secondary);">Private workspace files are synced to your NORTH account. HTML preview runs in an isolated frame; Python is inspected, not executed.</p>
            </div>
            <div class="flex-row">
              <input type="text" class="input-box" placeholder="Search files or tags..." value="${escapeHtml(NorthState.fileSearch)}" oninput="NorthState.fileSearch=this.value; renderApp();" />
              <button class="btn" onclick="document.getElementById('workspaceUpload').click()">Import files</button>
              <button class="btn btn-accent" onclick="openNewFileModal()">+ Create File</button>
              <input id="workspaceUpload" type="file" hidden multiple accept=".txt,.md,.html,.py,.js,.css,.json,.sql,.docx,.png,.jpg,.jpeg,.gif,.webp" onchange="importWorkspaceFiles(this.files)" />
            </div>
          </div>
          <div id="workspaceSyncStatus" role="status" aria-live="polite">${NorthState.workspaceSyncMessage || 'Account sync is ready.'}</div>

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
                    <td style="padding:10px 14px;font-weight:600;" class="mono">${escapeHtml(f.name)}</td>
                    <td style="padding:10px 14px;color:var(--text-secondary);" class="mono">${escapeHtml(f.folder)}</td>
                    <td style="padding:10px 14px;">${f.tags.map(t => `<span class="badge" style="margin-right:4px;">${escapeHtml(t)}</span>`).join('')}</td>
                    <td style="padding:10px 14px;color:var(--text-muted);" class="mono">${f.updated}</td>
                    <td style="padding:10px 14px;text-align:right;">
                      <button class="btn" style="padding:4px 9px;font-size:11px;" onclick="openFileInStudio('${f.id}'); renderApp();">Open in Studio</button>
                      <button class="btn-ghost" style="color:var(--danger);" onclick="deleteVirtualFile('${escapeHtml(f.id)}')" ${NorthState.files.length <= 1 ? 'disabled title="Keep at least one workspace file"' : 'title="Delete file"'}>✕</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    async function importWorkspaceFiles(fileList) {
      const files = Array.from(fileList || []);
      if (!files.length) return;
      let importMessage = '';
      const extensionMap = {
        txt: 'text', md: 'markdown', html: 'html', py: 'python',
        js: 'javascript', css: 'css', json: 'json', sql: 'sql'
      };
      for (const file of files) {
        if (file.size > 5_000_000) {
          importMessage = `${file.name} exceeds the 5 MB import limit.`;
          continue;
        }
        const ext = file.name.split('.').pop().toLowerCase();
        const safeName = file.name.normalize('NFKC').replace(/[^\w .()-]/g, '_').slice(0, 120);
        try {
          let content;
          let lang;
          if (ext === 'docx') {
            const result = await NorthAPI.extractWord(file);
            content = result.text;
            lang = 'text';
          } else if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext)) {
            content = await new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result);
              reader.onerror = () => reject(new Error(`Could not read ${safeName}.`));
              reader.readAsDataURL(file);
            });
            lang = 'image';
          } else if (Object.prototype.hasOwnProperty.call(extensionMap, ext)) {
            content = await file.text();
            lang = extensionMap[ext];
          } else {
            importMessage = `${safeName} is not a supported file type.`;
            continue;
          }
          const entry = {
            id: `import_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            name: safeName,
            folder: 'NORTH/imports',
            lang,
            tags: ['imported'],
            updated: 'Just now',
            content
          };
          NorthState.files.unshift(entry);
          NorthState.openTabs.push(entry.id);
          NorthState.activeFileId = entry.id;
          importMessage = `${safeName} imported into your private workspace.`;
        } catch (error) {
          importMessage = `Could not import ${safeName}: ${error.message}`;
        }
      }
      document.getElementById('workspaceUpload').value = '';
      NorthState.workspaceSyncMessage = importMessage;
      renderApp();
      setWorkspaceSyncMessage(importMessage);
    }

    function deleteVirtualFile(id) {
      if (NorthState.files.length <= 1) {
        return;
      }
      NorthState.files = NorthState.files.filter(f => f.id !== id);
      NorthState.openTabs = NorthState.openTabs.filter(t => t !== id);
      if (NorthState.activeFileId === id) {
        NorthState.activeFileId = NorthState.files[0].id;
      }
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
                  <button class="btn" style="padding:4px 9px;font-size:11px;" onclick="NorthState.shellHistory.push({type:'sys',text:'Triggered workflow: ${a.name}'}); renderDrawer();">▶ Run Now</button>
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
        ['about', '5.14 About NORTH'],
        ['devices', '5.15 Connected Devices']
      ];
      if (currentUser && currentUser.role === 'admin') sections.push(['users', '5.16 Users']);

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

            <div class="typography-settings">
              <div>
                <div style="font-weight:600;">Typography</div>
                <div style="font-size:11.5px;color:var(--text-secondary);">Adjust readable text size and font style across screens.</div>
              </div>
              <label>
                <span>Text size</span>
                <select class="input-box" aria-label="Text size" onchange="setFontScale(this.value)">
                  <option value="0.9" ${NorthState.config.fontScale === 0.9 ? 'selected' : ''}>Compact</option>
                  <option value="1" ${NorthState.config.fontScale === 1 ? 'selected' : ''}>Default</option>
                  <option value="1.1" ${NorthState.config.fontScale === 1.1 ? 'selected' : ''}>Large</option>
                  <option value="1.2" ${NorthState.config.fontScale === 1.2 ? 'selected' : ''}>Extra large</option>
                </select>
              </label>
              <label>
                <span>Font style</span>
                <select class="input-box" aria-label="Font style" onchange="setFontFamily(this.value)">
                  <option value="system" ${NorthState.config.fontFamily === 'system' ? 'selected' : ''}>System sans-serif</option>
                  <option value="serif" ${NorthState.config.fontFamily === 'serif' ? 'selected' : ''}>Serif</option>
                  <option value="mono" ${NorthState.config.fontFamily === 'mono' ? 'selected' : ''}>Monospace</option>
                </select>
              </label>
              <div class="flex-row typography-downloads">
                <button class="btn" onclick="downloadCurrentStyle()">Download current style</button>
                <a class="btn" href="./frontend/assets/css/north.css" download="north.css">Download full stylesheet</a>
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
      } else if (tab === 'intelligence') {
        detailHtml = `
          <h3 style="font-size:14px;font-weight:600;border-bottom:1px solid var(--border-subtle);padding-bottom:8px;">5.3 Intelligence Routing</h3>
          <div class="offline-mode-setting">
            <div>
              <strong>Offline rules mode</strong>
              <p>When enabled, NORTH bypasses cloud AI and uses built-in local rules. This is not a downloaded local language model; advanced reasoning requires the online provider.</p>
            </div>
            <label class="offline-toggle">
              <input type="checkbox" ${NorthState.config.offlineMode ? 'checked' : ''} onchange="setOfflineMode(this.checked)">
              <span>${NorthState.config.offlineMode ? 'ON' : 'OFF'}</span>
            </label>
          </div>
          <p class="voice-status" role="status">Current route: ${NorthState.config.offlineMode ? 'Local rules only' : 'Cloud provider with offline fallback'}.</p>
        `;
      } else if (tab === 'voice') {
        detailHtml = `
          <h3 style="font-size:14px;font-weight:600;border-bottom:1px solid var(--border-subtle);padding-bottom:8px;">5.6 Voice Output</h3>
          <p>Generate and play a downloadable WAV voice track when you choose. Reply text is sent to the configured Groq voice service only after you press a voice button.</p>
          <label class="voice-setting">
            <span>Voice</span>
            <select class="input-box" aria-label="Voice output" onchange="setVoiceName(this.value)">
              <option value="hannah" ${NorthState.config.voiceName === 'hannah' ? 'selected' : ''}>Hannah</option>
              <option value="troy" ${NorthState.config.voiceName === 'troy' ? 'selected' : ''}>Troy</option>
              <option value="austin" ${NorthState.config.voiceName === 'austin' ? 'selected' : ''}>Austin</option>
            </select>
          </label>
          <div id="voiceSettingsStatus" class="voice-status" role="status" aria-live="polite">
            Audio generation requires the backend and NORTH_GROQ_API_KEY.
          </div>
          <button class="btn" onclick="generateVoiceAudio('NORTH voice output test. Your audio file is ready to download.')">Generate test audio</button>
        `;
      } else if (tab === 'devices') {
        if (!NorthState.devicesLoaded) loadNorthDevices();
        detailHtml = `
          <div class="flex-between" style="gap:10px;flex-wrap:wrap;">
            <div>
              <h3 style="font-size:14px;font-weight:600;">Connected devices</h3>
              <p style="font-size:11.5px;color:var(--text-secondary);">Browsers and devices that have signed in to this NORTH account. Each account sees only its own sessions.</p>
            </div>
            ${currentUser && currentUser.role === 'admin' ? `
              <button class="btn ${NorthState.deviceScope === 'account' ? 'btn-accent' : ''}" onclick="setNorthDeviceScope('account')">My account</button>
              <button class="btn ${NorthState.deviceScope === 'all' ? 'btn-accent' : ''}" onclick="setNorthDeviceScope('all')">All NORTH devices</button>
            ` : ''}
            <button class="btn" onclick="refreshNorthDevices()">Refresh</button>
          </div>
          <div id="northDevicesStatus" role="status" aria-live="polite" style="font-size:12px;color:var(--text-secondary);">Loading connected devices…</div>
          <div id="northDevicesList" style="display:flex;flex-direction:column;gap:8px;">
            ${NorthState.devices.map(device => `
              <div class="flex-between" style="gap:12px;flex-wrap:wrap;padding:12px;background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:7px;">
                <div style="min-width:0;flex:1;">
                  <div style="font-weight:600;">${escapeHtml(device.label)} ${device.is_current ? '<span class="badge badge-ok">THIS DEVICE</span>' : ''}</div>
                  ${device.account_email ? '<div style="font-size:11px;color:var(--text-secondary);">' + escapeHtml(device.account_email) + ' · ' + escapeHtml(device.account_role || 'user') + '</div>' : ''}
                  <div style="font-size:11px;color:var(--text-secondary);margin-top:4px;">${device.active ? 'Session active' : 'Session expired'} · Last seen ${new Date(device.last_seen * 1000).toLocaleString()}</div>
                  <div style="font-size:10px;color:var(--text-muted);overflow-wrap:anywhere;margin-top:3px;">${escapeHtml(device.user_agent || 'Browser details unavailable')}</div>
                </div>
                ${device.is_current ? '' : '<button class="btn" onclick="revokeNorthDevice(\'' + escapeHtml(device.id) + '\')">Revoke</button>'}
              </div>
            `).join('') || '<p style="color:var(--text-secondary);font-size:12px;">No other signed-in devices found.</p>'}
          </div>
        `;
      } else if (tab === 'users' && currentUser && currentUser.role === 'admin') {
        if (!NorthState.adminUsersLoaded) loadAdminUsers();
        detailHtml = `
          <h3 style="font-size:14px;font-weight:600;border-bottom:1px solid var(--border-subtle);padding-bottom:8px;">Account Management</h3>
          <p>Only administrators can add users. Each account has its own private chats, settings, workspace files, projects, and memories on this device.</p>
          <form id="adminUserForm" class="auth-form">
            <label>Email address<input name="email" type="email" autocomplete="off" required maxlength="254"></label>
            <label>Temporary password (12+ characters)<input name="password" type="password" autocomplete="new-password" required minlength="12" maxlength="128"></label>
            <button type="submit" class="btn btn-accent">Create user account</button>
          </form>
          <div id="adminUsersStatus" role="status" aria-live="polite"></div>
          <div class="account-list">
            ${NorthState.adminUsers.map(account => `
              <div><strong>${account.email}</strong><span>${account.role}</span></div>
            `).join('') || '<p>Loading user accounts…</p>'}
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

          <div class="settings-layout">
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

    async function loadNorthDevices() {
      const status = document.getElementById('northDevicesStatus');
      try {
        NorthState.devices = NorthState.deviceScope === 'all' && currentUser && currentUser.role === 'admin'
          ? await NorthAPI.getAllDevices()
          : await NorthAPI.getDevices();
        NorthState.devicesLoaded = true;
        renderApp();
      } catch (error) {
        if (status) status.textContent = 'Could not load devices: ' + error.message;
      }
    }

    async function setNorthDeviceScope(scope) {
      if (scope !== 'account' && scope !== 'all') return;
      if (scope === 'all' && (!currentUser || currentUser.role !== 'admin')) return;
      NorthState.deviceScope = scope;
      NorthState.devicesLoaded = false;
      await loadNorthDevices();
    }

    async function refreshNorthDevices() {
      NorthState.devicesLoaded = false;
      await loadNorthDevices();
    }

    async function revokeNorthDevice(deviceId) {
      if (!window.confirm('Revoke this device session? It will need to sign in again.')) return;
      const status = document.getElementById('northDevicesStatus');
      try {
        if (NorthState.deviceScope === 'all' && currentUser && currentUser.role === 'admin') {
          await NorthAPI.adminRevokeDevice(deviceId);
        } else {
          await NorthAPI.revokeDevice(deviceId);
        }
        NorthState.devicesLoaded = false;
        await loadNorthDevices();
      } catch (error) {
        if (status) status.textContent = 'Could not revoke device: ' + error.message;
      }
    }

    window.revokeNorthDevice = revokeNorthDevice;
    window.refreshNorthDevices = refreshNorthDevices;
    window.setNorthDeviceScope = setNorthDeviceScope;

    function togglePermission(id) {
      const p = NorthState.permissions.find(x => x.id === id);
      if (!p) return;
      p.enabled = !p.enabled;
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
        NorthState.shellHistory.push({
          type: 'sys',
          text: `Execution is disabled. NORTH can inspect ${getActiveFile().name} but will not run it.`
        });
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
      document.querySelectorAll('.mobile-nav [data-route]').forEach(btn => {
        if (btn.getAttribute('data-route') === r) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      });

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
      } else if (r === 'conversations') {
        ws.innerHTML = renderConversationsView();
      } else if (r === 'settings') {
        ws.innerHTML = renderSettingsView();
      }

      renderChat();
      renderDrawer();
      persistWorkspaceState();
    }

    const CHAT_HISTORY_KEY = 'north-chat-history-v1';
    const MAX_SAVED_CONVERSATIONS = 30;
    let northConversationId = 'north-' + Date.now().toString(36);
    let conversationStorageError = '';

    function renderMessageMarkdown(value) {
      const source = String(value || '').replace(/\r/g, '');
      return source.split(/```/).map((part, index) => {
        if (index % 2 === 1) {
          const code = part.replace(/^[a-zA-Z0-9_-]+\n/, '');
          return '<pre class="message-code"><code>' + escapeHtml(code.replace(/\n$/, '')) + '</code></pre>';
        }
        return part.split(/\n{2,}/).map(block => {
          const lines = block.split('\n');
          const inline = line => escapeHtml(line)
            .replace(/`([^`\n]+)`/g, '<code>$1</code>')
            .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
          if (lines.every(line => /^\s*[-*]\s+/.test(line))) {
            return '<ul>' + lines.map(line => '<li>' + inline(line.replace(/^\s*[-*]\s+/, '')) + '</li>').join('') + '</ul>';
          }
          if (/^#{1,3}\s+/.test(lines[0])) {
            const heading = lines.shift().replace(/^#{1,3}\s+/, '');
            return '<h4>' + inline(heading) + '</h4>' + (lines.length ? '<p>' + lines.map(inline).join('<br>') + '</p>' : '');
          }
          return '<p>' + lines.map(inline).join('<br>') + '</p>';
        }).join('');
      }).join('');
    }

    async function copyNorthMessage(messageText, statusNode) {
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard access is unavailable in this browser.');
        await navigator.clipboard.writeText(String(messageText || ''));
        if (statusNode) statusNode.textContent = 'Copied.';
      } catch (error) {
        if (statusNode) statusNode.textContent = 'Copy is unavailable. Select the message text to copy it.';
      }
    }

    async function shareNorthMessage(messageText, statusNode) {
      const text = String(messageText || '');
      try {
        if (navigator.share) {
          await navigator.share({ title: 'NORTH AI response', text });
          if (statusNode) statusNode.textContent = 'Shared.';
        } else {
          await copyNorthMessage(text, statusNode);
          if (statusNode && statusNode.textContent === 'Copied.') statusNode.textContent = 'Sharing is unavailable. Text copied instead.';
        }
      } catch (error) {
        if (error && error.name !== 'AbortError' && statusNode) statusNode.textContent = 'Could not open the share sheet.';
      }
    }

    function renderChat() {
      const stream = document.getElementById('chatStream');
      if (!stream) return;

      NorthState.voiceAudioUrls.forEach(url => URL.revokeObjectURL(url));
      NorthState.voiceAudioUrls = [];
      stream.replaceChildren();

      NorthState.messages.forEach(message => {
        const isUser = message.sender === 'user';
        const wrapper = document.createElement('div');
        wrapper.className = 'north-message ' + (isUser ? 'north-message-user' : 'north-message-assistant');

        const bubble = document.createElement('div');
        bubble.className = 'north-message-bubble';
        const cleanText = String(message.text || '').replace(/\n\n\[[^\]]+\]$/, '');
        bubble.innerHTML = renderMessageMarkdown(cleanText);

        const timestamp = document.createElement('span');
        timestamp.className = 'north-message-meta mono';
        timestamp.textContent = (isUser ? 'YOU' : 'NORTH') + ' · ' + (message.time || '');

        wrapper.append(bubble, timestamp);

        if (!isUser) {
          const details = document.createElement('div');
          details.className = 'north-message-meta north-message-provider';
          if (message.provider) {
            details.textContent = message.provider.toUpperCase() + (message.offline ? ' · OFFLINE RULES' : ' · ONLINE');
            wrapper.appendChild(details);
          }
        }

        const actions = document.createElement('div');
        actions.className = 'north-message-actions';
        const status = document.createElement('span');
        status.className = 'message-action-status';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');

        const copyButton = document.createElement('button');
        copyButton.type = 'button';
        copyButton.className = 'message-action';
        copyButton.textContent = 'Copy';
        copyButton.addEventListener('click', () => copyNorthMessage(message.text, status));

        const shareButton = document.createElement('button');
        shareButton.type = 'button';
        shareButton.className = 'message-action';
        shareButton.textContent = 'Share';
        shareButton.addEventListener('click', () => shareNorthMessage(message.text, status));

        const moreButton = document.createElement('button');
        moreButton.type = 'button';
        moreButton.className = 'message-action message-more-button';
        moreButton.textContent = '···';
        moreButton.setAttribute('aria-label', 'More message actions');
        moreButton.setAttribute('aria-expanded', 'false');

        const menu = document.createElement('div');
        menu.className = 'message-more-menu';
        menu.hidden = true;
        const menuCopy = document.createElement('button');
        menuCopy.type = 'button';
        menuCopy.textContent = 'Copy message';
        menuCopy.addEventListener('click', () => {
          copyNorthMessage(message.text, status);
          menu.hidden = true;
          moreButton.setAttribute('aria-expanded', 'false');
        });
        const menuShare = document.createElement('button');
        menuShare.type = 'button';
        menuShare.textContent = 'Share message';
        menuShare.addEventListener('click', () => {
          shareNorthMessage(message.text, status);
          menu.hidden = true;
          moreButton.setAttribute('aria-expanded', 'false');
        });
        menu.append(menuCopy, menuShare);
        if (!isUser) {
          const voiceButton = document.createElement('button');
          voiceButton.type = 'button';
          voiceButton.textContent = 'Create voice audio';
          voiceButton.addEventListener('click', () => {
            menu.hidden = true;
            moreButton.setAttribute('aria-expanded', 'false');
            generateVoiceAudio(message.text, voiceButton);
          });
          menu.appendChild(voiceButton);
        }
        moreButton.addEventListener('click', () => {
          menu.hidden = !menu.hidden;
          moreButton.setAttribute('aria-expanded', String(!menu.hidden));
        });

        actions.append(copyButton, shareButton, moreButton, menu, status);
        wrapper.appendChild(actions);
        stream.appendChild(wrapper);
      });

      stream.scrollTop = stream.scrollHeight;
    }

    function readConversationHistory() {
      try {
        const saved = JSON.parse(localStorage.getItem(userStorageKey(CHAT_HISTORY_KEY)) || '[]');
        return Array.isArray(saved) ? saved : [];
      } catch (error) {
        conversationStorageError = 'Conversation history could not be read from this browser.';
        console.error(conversationStorageError, error);
        return [];
      }
    }

    function saveCurrentConversation() {
      if (!NorthState.messages.some(message => message.sender === 'user')) return;
      const history = readConversationHistory();
      const firstUserMessage = NorthState.messages.find(message => message.sender === 'user');
      const conversation = {
        id: northConversationId,
        title: firstUserMessage.text.slice(0, 72),
        updatedAt: Date.now(),
        messages: NorthState.messages.slice(-100)
      };

      try {
        const updated = [conversation, ...history.filter(item => item.id !== northConversationId)]
          .slice(0, MAX_SAVED_CONVERSATIONS);
        localStorage.setItem(userStorageKey(CHAT_HISTORY_KEY), JSON.stringify(updated));
        conversationStorageError = '';
        if (offlineGuestMode) {
          setConversationSyncMessage('Conversation saved on this device only. It is not synced to an account.');
          return;
        }
        window.clearTimeout(conversationSyncTimer);
        setConversationSyncMessage('Syncing conversation history…');
        conversationSyncTimer = window.setTimeout(() => {
          NorthAPI.saveConversations(updated).then(() => {
            setConversationSyncMessage('Conversation history synced to your account.');
          }).catch(error => {
            setConversationSyncMessage(`Conversation sync failed: ${error.message}`);
          });
        }, 400);
      } catch (error) {
        conversationStorageError = 'Conversation history could not be saved in this browser.';
        console.error(conversationStorageError, error);
      }
    }

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      })[character]);
    }

    function renderConversationsView() {
      const conversations = readConversationHistory();
      return `
        <section class="conversation-history">
          <div class="flex-between" style="flex-wrap:wrap;gap:12px;">
            <div>
              <h1 style="font-size:20px;font-weight:700;">Conversation history</h1>
              <p style="color:var(--text-secondary);margin-top:4px;">Private to your NORTH account and synced to its database.</p>
            </div>
            <button class="btn btn-accent" onclick="startNewConversation()">＋ New conversation</button>
          </div>
          ${conversationStorageError ? `<p role="status" style="color:var(--warning);margin-top:12px;">${escapeHtml(conversationStorageError)}</p>` : ''}
          ${conversations.length ? `
            <div class="conversation-list">
              ${conversations.map(conversation => `
                <button class="conversation-item" data-conversation-id="${escapeHtml(conversation.id)}">
                  <span class="conversation-title">${escapeHtml(conversation.title || 'Untitled conversation')}</span>
                  <span class="conversation-meta">${conversation.messages.length} messages · ${new Date(conversation.updatedAt).toLocaleString()}</span>
                </button>
              `).join('')}
            </div>
          ` : '<p class="conversation-empty">Your saved conversations will appear here.</p>'}
        </section>
      `;
    }

    function loadSavedConversation(id) {
      const conversation = readConversationHistory().find(item => item.id === id);
      if (!conversation || !Array.isArray(conversation.messages)) return;
      northConversationId = conversation.id;
      NorthState.messages = conversation.messages;
      NorthState.route = 'overview';
      renderApp();
    }

    function restoreLatestConversation() {
      const latest = readConversationHistory()
        .sort((left, right) => (right.updatedAt || 0) - (left.updatedAt || 0))[0];
      if (!latest || !Array.isArray(latest.messages)) return;
      northConversationId = latest.id;
      NorthState.messages = latest.messages;
    }

    function startNewConversation() {
      saveCurrentConversation();
      northConversationId = 'north-' + Date.now().toString(36);
      NorthState.messages = [{
        sender: 'north',
        text: 'NORTH Control Core online. Start a new conversation whenever you are ready.',
        time: nowHHMM()
      }];
      NorthState.route = 'overview';
      renderApp();
      document.getElementById('chatInput').focus();
    }

    async function sendUserDirective(text) {
      if (!text || !text.trim()) return;
      const message = text.trim();
      NorthState.messages.push({ sender: 'user', text: message, time: nowHHMM() });
      saveCurrentConversation();
      renderChat();

      const parsed = ControlCore.parseDirective(message);
      if (parsed.intent !== 'COGNITIVE_REPLY') {
        const reply = ControlCore.execute(parsed);
        NorthState.messages.push({ sender: 'north', text: reply, time: nowHHMM(), provider: 'control-core', offline: true });
        saveCurrentConversation();
        renderChat();
        return;
      }

      const loadingMessage = { sender: 'north', text: 'NORTH is processing your request...', time: nowHHMM() };
      NorthState.messages.push(loadingMessage);
      saveCurrentConversation();
      renderChat();

      if (NorthState.config.offlineMode) {
        loadingMessage.text = localOfflineReply(message);
        loadingMessage.provider = 'local-rules';
        loadingMessage.offline = true;
        loadingMessage.time = nowHHMM();
        saveCurrentConversation();
        renderChat();
        return;
      }

      try {
        const history = NorthState.messages
          .slice(0, -2)
          .slice(-16)
          .map(item => ({
            role: item.sender === 'user' ? 'user' : 'assistant',
            content: String(item.text || '').slice(0, 12000)
          }));
        const result = await NorthAPI.chat(message, northConversationId, history, false);
        loadingMessage.text = result.reply;
        loadingMessage.provider = result.provider;
        loadingMessage.offline = Boolean(result.offline);
      } catch (error) {
        loadingMessage.text = 'The NORTH backend is unavailable. ' + localOfflineReply(message);
        loadingMessage.provider = 'local-rules';
        loadingMessage.offline = true;
      }

      loadingMessage.time = nowHHMM();
      saveCurrentConversation();
      renderChat();
    }

    function localOfflineReply(message) {
      const text = String(message || '').trim().toLowerCase();
      if (/^(hi|hello|hey)\b/.test(text)) return 'NORTH local mode is ready. I can handle basic built-in commands, but advanced AI reasoning is unavailable offline.';
      if (text.includes('what can you do') || text === 'help') return 'In offline rules mode, NORTH can handle built-in navigation, theme commands, and basic guidance. Cloud reasoning and a downloaded local model are not available.';
      if (text.includes('time')) return 'Your device time is ' + new Date().toLocaleTimeString() + '.';
      if (text.includes('date')) return 'Today on this device is ' + new Date().toLocaleDateString() + '.';
      return 'I received your message, but NORTH is in local rules mode. This mode does not use cloud AI and cannot provide full conversational reasoning. Switch Offline rules mode off when the backend and cloud provider are available.';
    }

    function setOfflineMode(enabled) {
      NorthState.config.offlineMode = Boolean(enabled);
      persistUiSettings();
      renderApp();
    }

    function clearChat() {
      startNewConversation();
    }

    function nowHHMM() {
      return new Date().toTimeString().slice(0, 5);
    }

    async function refreshBackendStatus() {
      const badge = document.getElementById('backendStatusBadge');
      const label = document.getElementById('hdrModeText');
      if (!badge || !label) return;

      try {
        const status = await NorthAPI.health();
        NorthState.voiceOutputAvailable = Boolean(status.voice_output_configured);
        badge.classList.remove('badge-warn');
        badge.classList.add('badge-ok');
        label.textContent = status.cloud_provider_configured ? 'CLOUD CONFIGURED' : 'RULES FALLBACK';
        badge.title = status.cloud_provider_configured
          ? 'Backend is online; a cloud provider is configured.'
          : 'Backend is online; responses use the built-in rules fallback.';
      } catch (error) {
        badge.classList.remove('badge-ok');
        badge.classList.add('badge-warn');
        label.textContent = 'API OFFLINE';
        badge.title = `NORTH backend is unreachable: ${error.message}`;
      }
    }

    function persistUiSettings() {
      const settings = {
        theme: NorthState.config.theme,
        accent: NorthState.config.accent,
        fontScale: NorthState.config.fontScale,
        fontFamily: NorthState.config.fontFamily,
        voiceName: NorthState.config.voiceName,
        offlineMode: NorthState.config.offlineMode
      };
      try {
        localStorage.setItem(userStorageKey('north-ui-settings-v1'), JSON.stringify(settings));
      } catch (error) {
        console.error('Could not save NORTH appearance settings.', error);
      }
      if (currentUser) {
        NorthAPI.updateSettings({
          theme: settings.theme,
          accent: settings.accent,
          font_scale: settings.fontScale,
          font_family: settings.fontFamily,
          voice_name: settings.voiceName,
          offline_mode: settings.offlineMode
        }).catch(error => {
          const status = document.getElementById('appearanceStatus');
          if (status) status.textContent = `Saved locally; account sync failed: ${error.message}`;
          console.error('Could not sync NORTH appearance settings.', error);
        });
      }
    }

    async function restoreUiSettings() {
      try {
        const localSettings = JSON.parse(localStorage.getItem(userStorageKey('north-ui-settings-v1')) || '{}');
        const remoteSettings = offlineGuestMode ? {} : await NorthAPI.getSettings();
        const settings = {
          ...localSettings,
          ...remoteSettings,
          fontScale: remoteSettings.font_scale ?? localSettings.fontScale,
          fontFamily: remoteSettings.font_family ?? localSettings.fontFamily,
          voiceName: remoteSettings.voice_name ?? localSettings.voiceName,
          offlineMode: remoteSettings.offline_mode ?? localSettings.offlineMode
        };
        if (['dark', 'obsidian', 'light'].includes(settings.theme)) {
          NorthState.config.theme = settings.theme;
          document.documentElement.setAttribute('data-theme', settings.theme);
        }
        if (typeof settings.accent === 'string' && /^#[0-9a-f]{6}$/i.test(settings.accent)) {
          NorthState.config.accent = settings.accent;
          const root = document.documentElement.style;
          root.setProperty('--accent', settings.accent);
          root.setProperty('--accent-hover', settings.accent);
          root.setProperty('--accent-soft', settings.accent + '1F');
          root.setProperty('--accent-border', settings.accent + '59');
          root.setProperty('--accent-glow', settings.accent + '40');
        }
        if ([0.9, 1, 1.1, 1.2].includes(settings.fontScale)) {
          NorthState.config.fontScale = settings.fontScale;
          document.documentElement.style.setProperty('--font-scale', String(settings.fontScale));
        }
        if (['system', 'serif', 'mono'].includes(settings.fontFamily)) {
          NorthState.config.fontFamily = settings.fontFamily;
          const fonts = {
            system: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            serif: 'Georgia, "Times New Roman", serif',
            mono: 'ui-monospace, SFMono-Regular, Menlo, monospace'
          };
          document.documentElement.style.setProperty('--font-sans', fonts[settings.fontFamily]);
        }
        if (['hannah', 'troy', 'austin'].includes(settings.voiceName)) {
          NorthState.config.voiceName = settings.voiceName;
        }
        NorthState.config.offlineMode = Boolean(settings.offlineMode || offlineGuestMode);
      } catch (error) {
        const status = document.getElementById('authStatus');
        if (status) status.textContent = `Could not load your account settings: ${error.message}`;
        throw error;
      }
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
    function activateOfflineGuestMode(error) {
      offlineGuestMode = true;
      currentUser = null;
      NorthState.config.offlineMode = true;
      NorthState.messages = [{
        sender: 'north',
        text: 'NORTH is running in offline guest mode. Your guest workspace is stored only on this device and is separate from your signed-in account. Built-in commands and basic local rules are available; cloud AI and account sync are unavailable.',
        time: nowHHMM(),
        provider: 'local-rules',
        offline: true
      }];
      try {
        const savedSettings = JSON.parse(localStorage.getItem(userStorageKey('north-ui-settings-v1')) || '{}');
        if (['dark', 'obsidian', 'light'].includes(savedSettings.theme)) {
          NorthState.config.theme = savedSettings.theme;
          document.documentElement.setAttribute('data-theme', savedSettings.theme);
        }
        restoreWorkspaceState(null);
      } catch (storageError) {
        console.warn('NORTH offline guest data could not be restored.', storageError);
      }
      const auth = document.getElementById('authScreen');
      if (auth) auth.hidden = true;
      const badge = document.getElementById('backendStatusBadge');
      const label = document.getElementById('hdrModeText');
      if (badge) {
        badge.classList.remove('badge-ok');
        badge.classList.add('badge-warn');
        badge.title = 'Backend unavailable. Offline guest mode is active.';
      }
      if (label) label.textContent = 'OFFLINE GUEST';
      const account = document.getElementById('accountEmail');
      if (account) account.textContent = 'Offline guest';
      const role = document.getElementById('accountRole');
      if (role) role.textContent = 'Local only';
      renderApp();
      console.warn('NORTH entered offline guest mode:', error);
    }

    function showAuthScreen(message, setupAvailable) {
      document.getElementById('authScreen').hidden = false;
      document.getElementById('authStatus').textContent = message;
      document.getElementById('showSetupBtn').hidden = !setupAvailable;
      document.getElementById('setupForm').hidden = true;
      document.getElementById('loginForm').hidden = false;
    }

    async function activateUserSession(user) {
      offlineGuestMode = false;
      currentUser = user;
      document.getElementById('accountEmail').textContent = user.email;
      document.getElementById('accountRole').textContent = user.role === 'admin' ? 'Administrator' : 'User';
      try {
        await restoreUiSettings();
        const [workspace, conversations] = await Promise.all([
          NorthAPI.getWorkspace(),
          NorthAPI.getConversations()
        ]);
        restoreWorkspaceState(workspace.payload);
        if (Array.isArray(conversations.payload) && conversations.payload.length) {
          try {
            localStorage.setItem(userStorageKey(CHAT_HISTORY_KEY), JSON.stringify(conversations.payload));
          } catch (error) {
            conversationStorageError = 'Conversation history could not be cached in this browser.';
            console.error(conversationStorageError, error);
          }
        } else if (readConversationHistory().length) {
          await NorthAPI.saveConversations(readConversationHistory());
        }
        restoreLatestConversation();
        document.getElementById('authScreen').hidden = true;
        await refreshBackendStatus();
        renderApp();
      } catch (error) {
        currentUser = null;
        showAuthScreen(`Signed in, but the account could not be initialized: ${error.message}`, false);
      }
    }

    async function handleSignIn(event) {
      event.preventDefault();
      const form = event.currentTarget;
      const status = document.getElementById('authStatus');
      const submit = form.querySelector('button[type="submit"]');
      const data = new FormData(form);
      submit.disabled = true;
      status.textContent = 'Signing in…';
      try {
        const result = await NorthAPI.login(String(data.get('email')), String(data.get('password')));
        await activateUserSession(result.user);
      } catch (error) {
        status.textContent = error.message;
      } finally {
        submit.disabled = false;
      }
    }

    async function handleAdminSetup(event) {
      event.preventDefault();
      const form = event.currentTarget;
      const status = document.getElementById('authStatus');
      const submit = form.querySelector('button[type="submit"]');
      const data = new FormData(form);
      submit.disabled = true;
      status.textContent = 'Creating the first administrator…';
      try {
        const result = await NorthAPI.setupAdmin(
          String(data.get('email')),
          String(data.get('password')),
          String(data.get('setup_key'))
        );
        await activateUserSession(result.user);
      } catch (error) {
        status.textContent = error.message;
      } finally {
        submit.disabled = false;
      }
    }

    async function signOut() {
      try {
        await NorthAPI.logout();
        window.location.reload();
      } catch (error) {
        console.error('Could not sign out of NORTH.', error);
        document.getElementById('accountRole').textContent = `Sign-out failed: ${error.message}`;
      }
    }

    window.addEventListener('DOMContentLoaded', async () => {
      document.getElementById('loginForm').addEventListener('submit', handleSignIn);
      document.getElementById('setupForm').addEventListener('submit', handleAdminSetup);
      document.getElementById('showSetupBtn').addEventListener('click', () => {
        const setup = document.getElementById('setupForm');
        const login = document.getElementById('loginForm');
        setup.hidden = !setup.hidden;
        login.hidden = !login.hidden;
        document.getElementById('authTitle').textContent = setup.hidden ? 'Sign in to NORTH' : 'Set up NORTH';
      });
      document.getElementById('logoutBtn').addEventListener('click', signOut);
      // Responsive mobile buttons check
      const updateMobileButtons = () => {
        const isMobile = window.innerWidth <= 1199;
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

      document.querySelectorAll('.mobile-nav [data-route]').forEach(btn => {
        btn.addEventListener('click', closeDrawers);
      });

      document.getElementById('mainWorkspace').addEventListener('click', event => {
        const target = event.target instanceof Element
          ? event.target.closest('[data-conversation-id]')
          : null;
        if (target) loadSavedConversation(target.getAttribute('data-conversation-id'));
      });
      document.getElementById('mainWorkspace').addEventListener('submit', event => {
        if (event.target instanceof HTMLFormElement && event.target.id === 'adminUserForm') {
          createAdminUser(event);
        }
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
        overlay.setAttribute('aria-hidden', 'true');
        document.getElementById('mobileSidebarBtn').setAttribute('aria-expanded', 'false');
        document.getElementById('mobileChatBtn').setAttribute('aria-expanded', 'false');
      }

      document.getElementById('mobileSidebarBtn').addEventListener('click', () => {
        asst.classList.remove('mobile-open');
        sb.classList.add('mobile-open');
        overlay.style.display = 'block';
        overlay.setAttribute('aria-hidden', 'false');
        document.getElementById('mobileSidebarBtn').setAttribute('aria-expanded', 'true');
        document.getElementById('mobileChatBtn').setAttribute('aria-expanded', 'false');
      });
      document.getElementById('mobileChatBtn').addEventListener('click', () => {
        sb.classList.remove('mobile-open');
        asst.classList.add('mobile-open');
        overlay.style.display = 'block';
        overlay.setAttribute('aria-hidden', 'false');
        document.getElementById('mobileSidebarBtn').setAttribute('aria-expanded', 'false');
        document.getElementById('mobileChatBtn').setAttribute('aria-expanded', 'true');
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
          closeHtmlPreview();
          closeDrawers();
        }
      });
      document.getElementById('htmlPreviewModal').addEventListener('click', event => {
        if (event.target === event.currentTarget) closeHtmlPreview();
      });

      // Live Status Bar Clock
      setInterval(() => {
        const el = document.getElementById('sbClock');
        if (el) el.textContent = new Date().toTimeString().slice(0, 8);
      }, 1000);

      try {
        const session = await NorthAPI.authSession();
        if (session.authenticated) {
          await activateUserSession(session.user);
        } else {
          showAuthScreen(
            session.setup_available
              ? 'Create the first administrator with the setup key configured on the backend.'
              : 'Sign in to your NORTH account. If this is a new installation, configure NORTH_SETUP_KEY on the backend first.',
            session.setup_available
          );
        }
      } catch (error) {
        activateOfflineGuestMode(error);
      }
    });

