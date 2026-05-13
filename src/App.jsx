import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home, Map, Briefcase, ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  Lock, Check, ArrowRight, BookOpen, FileText, Video, Github, Globe,
  Award, Target, TrendingUp, X, Plus, ExternalLink, Sparkle, Layers,
  Flag, Search, Filter, ListChecks,
} from 'lucide-react';
import { NODES, AREAS, PHASES } from './data.js';

// ============================================================
// STORAGE
// ============================================================
const STORAGE_KEY = 'thinking-in-inference:progress:v1';

function defaultProgress() {
  return {
    onboarded: false,
    completed: {},     // { nodeId: { evidence: '...', date: '...', kind: 'url'|'text' } }
    inProgress: {},    // { nodeId: true }
    notes: {},         // { nodeId: 'free-form notes' }
    showLocked: 'always',  // 'always' | 'unlocked-only' (treat as "scary tree" toggle)
    viewMode: 'area',  // 'area' | 'phase'
    focusArea: null,   // optional filter
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaultProgress(), ...JSON.parse(raw) };
  } catch (e) {}
  return defaultProgress();
}
function saveProgress(p) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (e) {}
}

// ============================================================
// NODE STATUS HELPERS
// ============================================================
// Status: 'completed' | 'unlocked' | 'locked'
function nodeStatus(node, progress) {
  if (progress.completed[node.id]) return 'completed';
  const allPrereqsDone = node.prereqs.every(p => progress.completed[p]);
  return allPrereqsDone ? 'unlocked' : 'locked';
}

// Find recommended next node — earliest unlocked node not yet completed,
// preferring lower-id areas (Systems first), then signature capstones last.
function recommendNext(progress) {
  const unlocked = NODES.filter(n => nodeStatus(n, progress) === 'unlocked');
  if (unlocked.length === 0) return null;
  // Sort by area order (Systems → ... → Capstones), then by id within area
  const areaOrder = { S: 1, P: 2, G: 3, T: 4, M: 5, I: 6, D: 7, O: 8, X: 99 };
  unlocked.sort((a, b) => {
    const ao = areaOrder[a.area] - areaOrder[b.area];
    if (ao !== 0) return ao;
    return a.id.localeCompare(b.id);
  });
  return unlocked[0];
}

// Compute progress %
function overallProgress(progress) {
  const total = NODES.length;
  const done = Object.keys(progress.completed).length;
  return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
}

// Stretch path: for a locked node, the chain of prereqs needed to unlock it
function stretchPath(node, progress, visited = new Set()) {
  if (visited.has(node.id) || progress.completed[node.id]) return [];
  visited.add(node.id);
  const missing = node.prereqs.filter(p => !progress.completed[p]);
  if (missing.length === 0) return [node.id];
  const chain = [];
  for (const m of missing) {
    const mNode = NODES.find(n => n.id === m);
    if (mNode) {
      const sub = stretchPath(mNode, progress, visited);
      sub.forEach(s => { if (!chain.includes(s)) chain.push(s); });
    }
  }
  chain.push(node.id);
  return chain;
}

// ============================================================
// SHARED UI
// ============================================================

function confDot(conf) {
  if (conf === 'green') return { color: 'bg-emerald-400', label: 'Load-bearing' };
  if (conf === 'yellow') return { color: 'bg-amber-400', label: 'Important' };
  return { color: 'bg-sky-400', label: 'Stretch' };
}

function resourceIcon(kind) {
  switch (kind) {
    case 'book': return BookOpen;
    case 'paper': return FileText;
    case 'video': return Video;
    case 'repo': return Github;
    case 'community': return Globe;
    case 'course': return Award;
    default: return Globe;
  }
}

function StatusBar() {
  const [isStandalone, setIsStandalone] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia?.('(display-mode: standalone)');
    setIsStandalone(mql?.matches || window.navigator.standalone === true);
  }, []);
  if (isStandalone) return <div style={{ height: 'env(safe-area-inset-top)' }} />;
  return (
    <div className="px-5 pt-2 pb-1 flex items-center justify-between text-xs text-slate-500">
      <div>{(() => {
        const d = new Date();
        return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
      })()}</div>
      <div className="text-slate-700">●●●○</div>
    </div>
  );
}

function BottomNav({ current, onChange }) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'tree', icon: Map, label: 'Tree' },
    { id: 'portfolio', icon: Briefcase, label: 'Portfolio' },
  ];
  return (
    <div className="flex items-center justify-around border-t border-slate-900 bg-black px-2 py-1"
         style={{ paddingBottom: 'calc(0.25rem + env(safe-area-inset-bottom))' }}>
      {tabs.map(t => {
        const Icon = t.icon;
        const active = current === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-colors ${active ? 'text-violet-300' : 'text-slate-500'}`}
          >
            <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
            <span className="text-[10px] font-bold tracking-wider">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ============================================================
// ONBOARDING
// ============================================================
function OnboardingScreen({ onFinish }) {
  const [step, setStep] = useState(0);
  const stats = useMemo(() => {
    const byArea = {};
    NODES.forEach(n => byArea[n.area] = (byArea[n.area] || 0) + 1);
    return byArea;
  }, []);

  return (
    <div className="flex flex-col h-full bg-black text-white">
      <StatusBar />
      <div className="px-5 pt-2 pb-1">
        <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-violet-500 transition-all duration-500" style={{ width: `${((step + 1) / 3) * 100}%` }} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-6 pb-4">
        {step === 0 && (
          <div className="pt-8">
            <div className="flex justify-center mb-4">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-5xl">🗺️</div>
            </div>
            <h1 className="text-3xl font-extrabold text-center">Thinking in Inference</h1>
            <p className="text-slate-300 text-center mt-3 leading-relaxed">
              A skill tree from "I write code" to "I'm a Staff-level LLM inference systems engineer."
            </p>
            <p className="text-slate-500 text-center mt-4 text-sm leading-relaxed">
              70 nodes across 8 skill areas. Each one has a strict checkpoint — a real artifact you build, link, and keep. The tree shows the whole landscape, but locked nodes stay locked until you've earned the prereqs. No catastrophic mismatches.
            </p>
          </div>
        )}
        {step === 1 && (
          <div className="pt-4">
            <h2 className="text-2xl font-extrabold">The 8 skill areas</h2>
            <p className="text-slate-400 mt-2 leading-snug">Plus six signature capstones that synthesize across areas.</p>
            <div className="space-y-2 mt-5">
              {AREAS.map(a => (
                <div key={a.id} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-lg" style={{ background: `${a.color}25`, color: a.color, border: `1px solid ${a.color}66` }}>
                    {a.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm">{a.name}</div>
                    <div className="text-xs text-slate-500">{stats[a.id]} nodes</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="pt-4">
            <h2 className="text-2xl font-extrabold">How it works</h2>
            <div className="space-y-3 mt-5">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-500/40 flex items-center justify-center flex-shrink-0">
                    <Target className="w-4 h-4 text-violet-300" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Recommended next</div>
                    <div className="text-xs text-slate-400 mt-1">Always one obvious move. You can pick a different unlocked node, but you can't skip prereqs.</div>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-emerald-300" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Strict checkpoints</div>
                    <div className="text-xs text-slate-400 mt-1">Each node requires a real deliverable — a repo, blog post, writeup, or recording. Capture the link as portfolio evidence.</div>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center flex-shrink-0">
                    <Lock className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Stretch paths visible</div>
                    <div className="text-xs text-slate-400 mt-1">Locked nodes show you which prereqs to finish to unlock them. No dead ends.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="px-5 py-4 border-t border-slate-900">
        <div className="flex gap-2">
          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="px-5 py-3.5 rounded-full border border-slate-700 text-slate-300 font-bold">
              Back
            </button>
          )}
          <button
            onClick={() => step === 2 ? onFinish() : setStep(step + 1)}
            className="flex-1 py-3.5 rounded-full bg-violet-500 text-white font-bold active:scale-95 transition-transform"
            style={{ boxShadow: '0 10px 30px -5px rgba(124, 58, 237, 0.5)' }}
          >
            {step === 2 ? 'Start' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// HOME SCREEN
// ============================================================
function HomeScreen({ progress, onOpenNode, onTabChange, currentTab }) {
  const stats = overallProgress(progress);
  const nextNode = recommendNext(progress);
  const inProgressNodes = Object.keys(progress.inProgress).filter(id => !progress.completed[id]);

  // Recent activity (last 3 completed by date)
  const recent = Object.entries(progress.completed)
    .map(([id, data]) => ({ id, ...data, node: NODES.find(n => n.id === id) }))
    .filter(x => x.node)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 3);

  // Area progress
  const areaProgress = AREAS.map(a => {
    const total = NODES.filter(n => n.area === a.id).length;
    const done = NODES.filter(n => n.area === a.id && progress.completed[n.id]).length;
    return { ...a, total, done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
  });

  return (
    <div className="flex flex-col h-full bg-black text-white">
      <StatusBar />
      <div className="flex-1 overflow-y-auto pb-4">
        <div className="px-5 pt-2">
          <h1 className="text-2xl font-extrabold">Skill Tree</h1>
          <p className="text-slate-500 text-sm mt-0.5">Staff-level LLM Inference Engineer</p>
        </div>

        {/* Overall progress */}
        <div className="mx-5 mt-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 tracking-wider">OVERALL PROGRESS</span>
            <span className="text-xs font-bold text-violet-300">{stats.done} / {stats.total}</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-700" style={{ width: `${stats.pct}%` }} />
          </div>
          <div className="text-2xl font-extrabold mt-2 text-white">{stats.pct}%</div>
        </div>

        {/* Recommended next */}
        {nextNode && (
          <div className="mx-5 mt-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-violet-400" />
              <span className="text-xs font-bold text-slate-500 tracking-wider">RECOMMENDED NEXT</span>
            </div>
            <button
              onClick={() => onOpenNode(nextNode.id)}
              className="w-full text-left p-4 rounded-2xl border-2 border-violet-500/40 bg-violet-500/5 active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-violet-400 font-bold">{nextNode.id}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${confDot(nextNode.conf).color}`} />
                  </div>
                  <div className="font-bold text-sm leading-snug">{nextNode.title}</div>
                  <div className="text-xs text-slate-500 mt-1">{AREAS.find(a => a.id === nextNode.area)?.name}</div>
                </div>
                <ChevronRight className="w-5 h-5 text-violet-400 flex-shrink-0" />
              </div>
            </button>
          </div>
        )}

        {/* In progress */}
        {inProgressNodes.length > 0 && (
          <div className="mx-5 mt-5">
            <div className="flex items-center gap-2 mb-2">
              <ListChecks className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-slate-500 tracking-wider">IN PROGRESS ({inProgressNodes.length})</span>
            </div>
            <div className="space-y-2">
              {inProgressNodes.map(id => {
                const n = NODES.find(x => x.id === id);
                if (!n) return null;
                return (
                  <button
                    key={id}
                    onClick={() => onOpenNode(id)}
                    className="w-full text-left p-3 rounded-xl bg-slate-950 border border-amber-700/30 active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-amber-400 font-bold">{n.id}</span>
                      <span className="font-bold text-sm flex-1 truncate">{n.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Recent activity */}
        {recent.length > 0 && (
          <div className="mx-5 mt-5">
            <div className="flex items-center gap-2 mb-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-500 tracking-wider">RECENT WINS</span>
            </div>
            <div className="space-y-2">
              {recent.map(r => (
                <button
                  key={r.id}
                  onClick={() => onOpenNode(r.id)}
                  className="w-full text-left p-3 rounded-xl bg-slate-950 border border-slate-800 active:scale-[0.98]"
                >
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono text-slate-500 font-bold">{r.node.id}</span>
                    <span className="font-bold text-sm flex-1 truncate">{r.node.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Area progress */}
        <div className="mx-5 mt-5">
          <div className="flex items-center gap-2 mb-3">
            <Layers className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-500 tracking-wider">BY AREA</span>
          </div>
          <div className="space-y-2">
            {areaProgress.map(a => (
              <div key={a.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold flex-shrink-0"
                         style={{ background: `${a.color}25`, color: a.color, border: `1px solid ${a.color}66` }}>
                      {a.id}
                    </div>
                    <span className="font-bold text-xs truncate">{a.short}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-400 flex-shrink-0">{a.done} / {a.total}</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${a.pct}%`, background: a.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav current={currentTab} onChange={onTabChange} />
    </div>
  );
}

// ============================================================
// TREE SCREEN — by area or by phase
// ============================================================
function TreeScreen({ progress, onOpenNode, onTabChange, currentTab, onUpdateProgress }) {
  const [viewMode, setViewMode] = useState(progress.viewMode || 'area');
  const [expanded, setExpanded] = useState(() => {
    // First area expanded by default
    return new Set([viewMode === 'area' ? 'S' : 'P1']);
  });

  useEffect(() => {
    onUpdateProgress({ ...progress, viewMode });
  }, [viewMode]);

  function toggle(key) {
    setExpanded(prev => {
      const s = new Set(prev);
      if (s.has(key)) s.delete(key); else s.add(key);
      return s;
    });
  }

  // Group nodes
  const groups = viewMode === 'area'
    ? AREAS.map(a => ({ id: a.id, label: a.name, short: a.short, color: a.color, nodes: NODES.filter(n => n.area === a.id) }))
    : PHASES.map(p => ({ id: p.id, label: p.name, short: p.weeks, color: '#a855f7', nodes: NODES.filter(n => n.phase === p.id) }));

  return (
    <div className="flex flex-col h-full bg-black text-white">
      <StatusBar />
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-2xl font-extrabold">Tree</h1>
      </div>

      {/* View toggle */}
      <div className="px-5 mb-3 flex gap-2">
        <button
          onClick={() => setViewMode('area')}
          className={`flex-1 py-2 rounded-full text-sm font-bold transition-colors ${viewMode === 'area' ? 'bg-violet-500 text-white' : 'bg-slate-900 border border-slate-800 text-slate-400'}`}
        >
          By Area
        </button>
        <button
          onClick={() => setViewMode('phase')}
          className={`flex-1 py-2 rounded-full text-sm font-bold transition-colors ${viewMode === 'phase' ? 'bg-violet-500 text-white' : 'bg-slate-900 border border-slate-800 text-slate-400'}`}
        >
          By Phase
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {groups.map(g => {
          const isOpen = expanded.has(g.id);
          const doneCount = g.nodes.filter(n => progress.completed[n.id]).length;
          return (
            <div key={g.id} className="mb-2 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
              <button
                onClick={() => toggle(g.id)}
                className="w-full flex items-center justify-between px-4 py-3.5 active:bg-slate-900"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {viewMode === 'area' && (
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-extrabold flex-shrink-0"
                         style={{ background: `${g.color}25`, color: g.color, border: `1px solid ${g.color}66` }}>
                      {g.id}
                    </div>
                  )}
                  <div className="text-left min-w-0">
                    <div className="font-bold text-sm">{viewMode === 'area' ? g.short : g.label.replace(/^Phase \d+ — /, '')}</div>
                    <div className="text-xs text-slate-500">
                      {viewMode === 'phase' ? g.short : `${doneCount} / ${g.nodes.length} complete`}
                    </div>
                  </div>
                </div>
                {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>
              {isOpen && (
                <div className="border-t border-slate-800 p-2 space-y-1">
                  {g.nodes.map(node => (
                    <NodeRow
                      key={node.id}
                      node={node}
                      progress={progress}
                      onClick={() => onOpenNode(node.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <BottomNav current={currentTab} onChange={onTabChange} />
    </div>
  );
}

function NodeRow({ node, progress, onClick }) {
  const status = nodeStatus(node, progress);
  const inProgress = progress.inProgress[node.id] && status !== 'completed';
  const c = confDot(node.conf);

  const bgColor = status === 'completed' ? 'bg-emerald-500/10 border-emerald-500/30'
    : status === 'locked' ? 'bg-slate-900/60 border-slate-800 opacity-60'
    : inProgress ? 'bg-amber-500/5 border-amber-700/40'
    : 'bg-slate-900/60 border-slate-700 hover:bg-slate-900';

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-xl border ${bgColor} px-3 py-2.5 active:scale-[0.98] transition-transform`}
    >
      <div className="flex items-center gap-2">
        <div className="flex-shrink-0">
          {status === 'completed' && <Check className="w-4 h-4 text-emerald-400" />}
          {status === 'locked' && <Lock className="w-4 h-4 text-slate-600" />}
          {status === 'unlocked' && !inProgress && <div className="w-4 h-4 rounded-full border-2 border-slate-600" />}
          {inProgress && <div className="w-4 h-4 rounded-full border-2 border-amber-400" />}
        </div>
        <span className="text-xs font-mono font-bold text-slate-500">{node.id}</span>
        <span className={`w-1.5 h-1.5 rounded-full ${c.color} flex-shrink-0`} />
        <span className="font-bold text-sm flex-1 truncate">{node.title}</span>
      </div>
    </button>
  );
}

// ============================================================
// NODE DETAIL SCREEN
// ============================================================
function NodeDetailScreen({ nodeId, progress, onBack, onUpdateProgress, onOpenNode }) {
  const node = NODES.find(n => n.id === nodeId);
  if (!node) return null;
  const status = nodeStatus(node, progress);
  const area = AREAS.find(a => a.id === node.area);
  const phase = PHASES.find(p => p.id === node.phase);
  const inProgress = !!progress.inProgress[node.id];
  const completionData = progress.completed[node.id];
  const c = confDot(node.conf);

  const [submitOpen, setSubmitOpen] = useState(false);
  const [evidence, setEvidence] = useState(completionData?.evidence || '');
  const [notes, setNotes] = useState(progress.notes[node.id] || '');

  // Stretch path for locked nodes
  const path = status === 'locked' ? stretchPath(node, progress).filter(id => id !== node.id) : [];

  // Children (nodes that depend on this one)
  const children = NODES.filter(n => n.prereqs.includes(node.id));

  function markInProgress() {
    const updated = { ...progress, inProgress: { ...progress.inProgress, [node.id]: true } };
    onUpdateProgress(updated);
  }
  function unmarkInProgress() {
    const ip = { ...progress.inProgress };
    delete ip[node.id];
    onUpdateProgress({ ...progress, inProgress: ip });
  }
  function submitCheckpoint() {
    if (!evidence.trim()) return;
    const today = new Date().toISOString().slice(0, 10);
    const c = { ...progress.completed, [node.id]: { evidence: evidence.trim(), date: today, kind: evidence.startsWith('http') ? 'url' : 'text' } };
    const ip = { ...progress.inProgress };
    delete ip[node.id];
    const n = { ...progress.notes };
    if (notes.trim()) n[node.id] = notes.trim();
    onUpdateProgress({ ...progress, completed: c, inProgress: ip, notes: n });
    setSubmitOpen(false);
  }
  function uncomplete() {
    const c = { ...progress.completed };
    delete c[node.id];
    onUpdateProgress({ ...progress, completed: c });
  }
  function saveNotes(v) {
    setNotes(v);
    const n = { ...progress.notes };
    if (v.trim()) n[node.id] = v.trim();
    else delete n[node.id];
    onUpdateProgress({ ...progress, notes: n });
  }

  return (
    <div className="flex flex-col h-full bg-black text-white">
      <StatusBar />
      {/* Header */}
      <div className="flex items-center px-3 pt-2 pb-2 border-b border-slate-900">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center -ml-2">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1 text-center px-2">
          <div className="text-xs font-mono font-bold text-slate-500">{node.id}</div>
        </div>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-4">
        {/* Title block */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: area?.color }}>{area?.short}</span>
          <span className="text-slate-700">·</span>
          <span className="text-xs text-slate-500">{phase?.weeks}</span>
        </div>
        <h1 className="text-2xl font-extrabold leading-tight">{node.title}</h1>
        <div className="flex items-center gap-2 mt-2">
          <span className={`w-2 h-2 rounded-full ${c.color}`} />
          <span className="text-xs text-slate-400 font-semibold">{c.label}</span>
          {status === 'completed' && (
            <>
              <span className="text-slate-700">·</span>
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-xs text-emerald-300 font-semibold">Completed</span>
            </>
          )}
          {status === 'locked' && (
            <>
              <span className="text-slate-700">·</span>
              <Lock className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-xs text-slate-500 font-semibold">Locked</span>
            </>
          )}
          {inProgress && status !== 'completed' && (
            <>
              <span className="text-slate-700">·</span>
              <span className="text-xs text-amber-300 font-semibold">In progress</span>
            </>
          )}
        </div>

        {/* Prereqs */}
        {node.prereqs.length > 0 && (
          <div className="mt-5">
            <div className="text-xs font-bold text-slate-500 tracking-wider mb-2">PREREQUISITES</div>
            <div className="flex flex-wrap gap-1.5">
              {node.prereqs.map(pid => {
                const p = NODES.find(n => n.id === pid);
                if (!p) return null;
                const done = progress.completed[pid];
                return (
                  <button
                    key={pid}
                    onClick={() => onOpenNode(pid)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${done ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300' : 'bg-amber-500/10 border border-amber-700/40 text-amber-300'}`}
                  >
                    {done ? <Check className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                    {pid}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Description */}
        <div className="mt-5">
          <div className="text-xs font-bold text-slate-500 tracking-wider mb-2">DESCRIPTION</div>
          <p className="text-sm text-slate-200 leading-relaxed">{node.desc}</p>
        </div>

        {/* Stretch path (only for locked) */}
        {status === 'locked' && path.length > 0 && (
          <div className="mt-5 p-4 rounded-2xl bg-amber-500/5 border border-amber-700/40">
            <div className="flex items-center gap-2 mb-2">
              <Flag className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-amber-300 tracking-wider">PATH TO UNLOCK</span>
            </div>
            <div className="text-xs text-slate-400 mb-3">
              Finish these {path.length} node{path.length === 1 ? '' : 's'} in order:
            </div>
            <div className="space-y-1.5">
              {path.map((id, idx) => {
                const n = NODES.find(x => x.id === id);
                if (!n) return null;
                return (
                  <button
                    key={id}
                    onClick={() => onOpenNode(id)}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/60 active:scale-[0.98]"
                  >
                    <span className="text-xs font-bold text-amber-400 w-5">{idx + 1}.</span>
                    <span className="text-xs font-mono text-slate-500 font-bold">{n.id}</span>
                    <span className="text-sm font-bold flex-1 text-left truncate">{n.title}</span>
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Checkpoint */}
        <div className="mt-5">
          <div className="text-xs font-bold text-slate-500 tracking-wider mb-2">CHECKPOINT</div>
          <div className="p-4 rounded-2xl bg-violet-500/5 border border-violet-500/30">
            <div className="flex items-start gap-2">
              <Target className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-slate-100 leading-relaxed">{node.checkpoint}</p>
            </div>
          </div>
        </div>

        {/* Completed evidence */}
        {completionData && (
          <div className="mt-5 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/30">
            <div className="flex items-center gap-2 mb-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-emerald-300 tracking-wider">EVIDENCE — {completionData.date}</span>
            </div>
            {completionData.kind === 'url' ? (
              <a href={completionData.evidence} target="_blank" rel="noreferrer"
                 className="flex items-center gap-2 text-sm text-violet-300 underline break-all">
                <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="break-all">{completionData.evidence}</span>
              </a>
            ) : (
              <p className="text-sm text-slate-200 whitespace-pre-wrap">{completionData.evidence}</p>
            )}
          </div>
        )}

        {/* Resources */}
        <div className="mt-5">
          <div className="text-xs font-bold text-slate-500 tracking-wider mb-2">
            RESOURCES ({node.resources.length})
          </div>
          <div className="space-y-2">
            {node.resources.map((r, i) => {
              const Icon = resourceIcon(r.kind);
              return (
                <a
                  key={i}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-3 rounded-xl bg-slate-950 border border-slate-800 active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold leading-snug">{r.title}</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] text-slate-600 uppercase tracking-wider">{r.kind}</span>
                        <span className="text-slate-700">·</span>
                        <span className={`text-[10px] uppercase tracking-wider font-semibold ${
                          r.conf === 'verified' ? 'text-emerald-400' :
                          r.conf === 'canonical' ? 'text-violet-400' :
                          'text-slate-500'
                        }`}>
                          {r.conf}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
                  </div>
                </a>
              );
            })}
          </div>
          <div className="mt-3 px-3 py-2 rounded-lg bg-slate-950 border border-slate-900">
            <div className="text-[10px] text-slate-600 leading-relaxed">
              <span className="text-emerald-400 font-bold">VERIFIED</span> = search-confirmed current ·
              <span className="text-violet-400 font-bold ml-1">CANONICAL</span> = well-established ·
              <span className="text-slate-500 font-bold ml-1">AUTHOR</span> = my recommendation
            </div>
          </div>
        </div>

        {/* Children */}
        {children.length > 0 && (
          <div className="mt-5">
            <div className="text-xs font-bold text-slate-500 tracking-wider mb-2">
              THIS UNLOCKS ({children.length})
            </div>
            <div className="space-y-1.5">
              {children.map(ch => (
                <button
                  key={ch.id}
                  onClick={() => onOpenNode(ch.id)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 active:scale-[0.98]"
                >
                  <span className="text-xs font-mono text-slate-500 font-bold">{ch.id}</span>
                  <span className="text-sm font-bold flex-1 text-left truncate">{ch.title}</span>
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        <div className="mt-5">
          <div className="text-xs font-bold text-slate-500 tracking-wider mb-2">NOTES</div>
          <textarea
            value={notes}
            onChange={e => saveNotes(e.target.value)}
            placeholder="Your thoughts, links, breadcrumbs…"
            rows={3}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white outline-none resize-none"
          />
        </div>
      </div>

      {/* Action bar */}
      {status !== 'locked' && (
        <div className="px-4 py-3 border-t border-slate-900 flex gap-2"
             style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}>
          {status === 'completed' ? (
            <>
              <button
                onClick={uncomplete}
                className="px-4 py-3 rounded-full border border-slate-700 text-slate-400 text-sm font-bold"
              >
                Un-complete
              </button>
              <button
                onClick={() => setSubmitOpen(true)}
                className="flex-1 py-3 rounded-full bg-slate-900 border border-slate-700 text-white font-bold text-sm"
              >
                Edit evidence
              </button>
            </>
          ) : (
            <>
              {!inProgress && (
                <button
                  onClick={markInProgress}
                  className="flex-1 py-3 rounded-full border border-amber-700/60 text-amber-300 font-bold text-sm active:scale-95"
                >
                  Start
                </button>
              )}
              {inProgress && (
                <button
                  onClick={unmarkInProgress}
                  className="px-4 py-3 rounded-full border border-slate-700 text-slate-400 font-bold text-sm"
                >
                  Pause
                </button>
              )}
              <button
                onClick={() => setSubmitOpen(true)}
                className="flex-1 py-3 rounded-full bg-violet-500 text-white font-bold text-sm active:scale-95"
                style={{ boxShadow: '0 8px 20px -5px rgba(124, 58, 237, 0.5)' }}
              >
                Submit checkpoint
              </button>
            </>
          )}
        </div>
      )}

      {/* Submit modal */}
      {submitOpen && (
        <div className="absolute inset-0 z-50 bg-black/80 flex items-end" onClick={() => setSubmitOpen(false)}>
          <div
            className="w-full bg-slate-950 border-t border-slate-700 rounded-t-3xl p-4 overflow-y-auto"
            style={{ maxHeight: '90%', paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-extrabold">Submit checkpoint</h2>
              <button onClick={() => setSubmitOpen(false)} className="w-9 h-9 flex items-center justify-center">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-3 rounded-xl bg-violet-500/5 border border-violet-500/30 mb-3">
              <div className="flex items-start gap-2">
                <Target className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-200 leading-relaxed">{node.checkpoint}</p>
              </div>
            </div>
            <label className="text-xs font-bold text-slate-500 tracking-wider">EVIDENCE</label>
            <p className="text-[10px] text-slate-600 mt-1 mb-2">
              Paste a URL (GitHub repo, blog post, etc.) or a short writeup. This becomes your portfolio entry.
            </p>
            <textarea
              value={evidence}
              onChange={e => setEvidence(e.target.value)}
              placeholder="https://github.com/me/my-benchmark   ‒‒OR‒‒   I built X, measured Y, achieved Z%..."
              rows={6}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white outline-none resize-none"
            />
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setSubmitOpen(false)}
                className="flex-1 py-3 rounded-full border border-slate-700 text-slate-300 text-sm font-bold"
              >
                Cancel
              </button>
              <button
                onClick={submitCheckpoint}
                disabled={!evidence.trim()}
                className={`flex-1 py-3 rounded-full font-bold text-sm ${evidence.trim() ? 'bg-emerald-500 text-white active:scale-95' : 'bg-slate-800 text-slate-600'}`}
              >
                Mark complete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// PORTFOLIO SCREEN
// ============================================================
function PortfolioScreen({ progress, onOpenNode, onTabChange, currentTab }) {
  const completed = Object.entries(progress.completed)
    .map(([id, data]) => ({ id, ...data, node: NODES.find(n => n.id === id) }))
    .filter(x => x.node)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const stats = overallProgress(progress);
  const capstones = completed.filter(c => c.node.area === 'X');
  const inProgress = Object.keys(progress.inProgress).filter(id => !progress.completed[id]);

  return (
    <div className="flex flex-col h-full bg-black text-white">
      <StatusBar />
      <div className="flex-1 overflow-y-auto pb-4">
        <div className="px-5 pt-2">
          <h1 className="text-2xl font-extrabold">Portfolio</h1>
          <p className="text-slate-500 text-sm mt-0.5">{stats.done} checkpoints captured</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mx-5 mt-4">
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
            <div className="text-2xl font-extrabold text-violet-300">{stats.done}</div>
            <div className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-wider">Done</div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
            <div className="text-2xl font-extrabold text-amber-300">{inProgress.length}</div>
            <div className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-wider">Active</div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
            <div className="text-2xl font-extrabold text-emerald-300">{capstones.length}</div>
            <div className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-wider">Capstones</div>
          </div>
        </div>

        {completed.length === 0 ? (
          <div className="mx-5 mt-10 text-center text-slate-500">
            <Briefcase className="w-12 h-12 mx-auto mb-3 text-slate-700" />
            <p className="text-sm">No portfolio entries yet.</p>
            <p className="text-xs mt-1">Complete a node's checkpoint to add evidence here.</p>
          </div>
        ) : (
          <div className="mx-5 mt-5 space-y-2">
            <div className="text-xs font-bold text-slate-500 tracking-wider mb-2">ALL EVIDENCE</div>
            {completed.map(c => {
              const area = AREAS.find(a => a.id === c.node.area);
              return (
                <button
                  key={c.id}
                  onClick={() => onOpenNode(c.id)}
                  className="w-full text-left p-3 rounded-2xl bg-slate-950 border border-slate-800 active:scale-[0.98]"
                >
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-1" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-xs font-mono text-slate-500 font-bold">{c.node.id}</span>
                        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: area?.color }}>{area?.short}</span>
                        <span className="text-slate-700 ml-auto text-xs">{c.date}</span>
                      </div>
                      <div className="font-bold text-sm leading-snug">{c.node.title}</div>
                      {c.evidence && (
                        <div className="mt-1.5 text-xs text-slate-400 truncate">
                          {c.kind === 'url' ? (
                            <span className="text-violet-300 underline">{c.evidence}</span>
                          ) : (
                            c.evidence.slice(0, 100) + (c.evidence.length > 100 ? '...' : '')
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <BottomNav current={currentTab} onChange={onTabChange} />
    </div>
  );
}

// ============================================================
// ROOT
// ============================================================
export default function App() {
  const [progress, setProgress] = useState(defaultProgress());
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState('home');
  const [view, setView] = useState('home'); // 'home' | 'tree' | 'portfolio' | 'node'
  const [activeNodeId, setActiveNodeId] = useState(null);

  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    setHydrated(true);
  }, []);

  function updateProgress(p) {
    setProgress(p);
    saveProgress(p);
  }

  function handleTabChange(id) {
    setTab(id);
    setView(id);
    setActiveNodeId(null);
  }
  function openNode(id) {
    setActiveNodeId(id);
    setView('node');
  }
  function closeNode() {
    setActiveNodeId(null);
    setView(tab);
  }
  function finishOnboarding() {
    updateProgress({ ...progress, onboarded: true });
  }

  return (
    <>
      <div
        className="w-full md:flex md:items-center md:justify-center md:p-4"
        style={{
          minHeight: '100dvh',
          background: 'radial-gradient(ellipse at top, #1e1b4b 0%, #0a0a0a 60%)',
        }}
      >
        <style>{`
          .phone-frame {
            width: 100%;
            height: 100dvh;
            background: #000;
            position: relative;
            overflow: hidden;
          }
          @media (min-width: 768px) {
            .phone-frame {
              max-width: 420px;
              height: min(900px, calc(100dvh - 32px));
              border-radius: 44px;
              box-shadow: 0 25px 50px -12px rgba(124, 58, 237, 0.35), 0 0 0 1px rgb(30 41 59);
            }
          }
        `}</style>
        <div className="phone-frame">
          {!hydrated ? (
            <div className="flex flex-col h-full items-center justify-center bg-black text-slate-500">
              <div className="text-3xl">🗺️</div>
              <div className="mt-2 text-sm">Loading…</div>
            </div>
          ) : !progress.onboarded ? (
            <OnboardingScreen onFinish={finishOnboarding} />
          ) : view === 'node' ? (
            <NodeDetailScreen
              nodeId={activeNodeId}
              progress={progress}
              onBack={closeNode}
              onUpdateProgress={updateProgress}
              onOpenNode={openNode}
            />
          ) : view === 'home' ? (
            <HomeScreen
              progress={progress}
              onOpenNode={openNode}
              onTabChange={handleTabChange}
              currentTab={tab}
            />
          ) : view === 'tree' ? (
            <TreeScreen
              progress={progress}
              onOpenNode={openNode}
              onTabChange={handleTabChange}
              currentTab={tab}
              onUpdateProgress={updateProgress}
            />
          ) : (
            <PortfolioScreen
              progress={progress}
              onOpenNode={openNode}
              onTabChange={handleTabChange}
              currentTab={tab}
            />
          )}
        </div>
      </div>
    </>
  );
}
