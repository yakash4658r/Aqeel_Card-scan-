import { useState, useEffect, useRef, useCallback } from "react";
import {
  LayoutDashboard,
  ScanLine,
  Users,
  Settings,
  Bell,
  Upload,
  Cpu,
  CheckCircle2,
  Mail,
  Phone,
  Globe,
  ChevronRight,
  Sparkles,
  WifiOff,
  Download,
  Share2,
  X,
  BadgeCheck,
  Search,
  PanelLeft,
  AlertTriangle,
  GitMerge,
  UserCheck,
  Trash2,
  ArrowRightLeft,
  ShieldAlert,
  Eye,
  ChevronDown,
  ChevronUp,
  Inbox,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type ScanState = "idle" | "uploading" | "scanning" | "completed";

// ─── Mock Data ────────────────────────────────────────────────────────────────

// ─── Duplicate Detection Mock Data ───────────────────────────────────────────
interface DupField {
  label: string;
  scanned: string;
  existing: string;
  match: "exact" | "partial" | "conflict";
  icon: React.ReactNode;
}

interface DuplicateContact {
  id: string;
  name: string;
  avatar: string;
  avatarGradient: string;
  title: string;
  company: string;
  matchScore: number;
  addedDate: string;
  source: string;
  fields: DupField[];
}

const DUPLICATE_CONTACTS: DuplicateContact[] = [];

// ─── Confidence Badge ─────────────────────────────────────────────────────────
// ─── Upload Zone ──────────────────────────────────────────────────────────────
function UploadZone({
  onSelect,
  onRemove,
  hasUploaded,
  fileName,
}: {
  onSelect: (name: string) => void;
  onRemove: () => void;
  hasUploaded: boolean;
  fileName: string;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    onSelect(file ? file.name : "business_card_nexus.png");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onSelect(file.name);
    }
  };

  return (
    <div
      onDragOver={hasUploaded ? undefined : handleDragOver}
      onDragLeave={hasUploaded ? undefined : handleDragLeave}
      onDrop={hasUploaded ? undefined : handleDrop}
      onClick={hasUploaded ? undefined : () => fileRef.current?.click()}
      className={`
        relative group rounded-3xl border-2 transition-all duration-300
        flex flex-col items-center justify-center gap-4 p-10 overflow-hidden
        ${hasUploaded ? "border-indigo-100 bg-indigo-50/20 cursor-default" : "border-dashed cursor-pointer"}
        ${!hasUploaded && isDragging
          ? "border-indigo-500 bg-indigo-50 scale-[1.01]"
          : !hasUploaded ? "border-gray-200 bg-gray-50/50 hover:border-indigo-400 hover:bg-indigo-50/40" : ""
        }
      `}
      style={{ minHeight: 200 }}
    >
      {hasUploaded ? (
        <div className="relative z-10 w-full flex flex-col items-center justify-center gap-3 py-6 px-4 animate-fadeIn">
          <div className="flex items-center gap-4 p-4 w-full rounded-2xl bg-white border border-indigo-100/50 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500 flex-shrink-0">
              <Sparkles size={20} className="animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-800 text-sm truncate">{fileName || "business_card_nexus.png"}</p>
              <p className="text-xs text-gray-400 mt-0.5">Ready for AI extraction · 1.4 MB</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Pulse rings on hover */}
          <div
            className={`absolute inset-0 rounded-3xl transition-opacity duration-300 ${isDragging ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
          >
            <div
              className="absolute inset-0 rounded-3xl animate-ping"
              style={{
                border: "2px solid #6366F120",
                animationDuration: "1.5s",
              }}
            />
            <div
              className="absolute inset-2 rounded-3xl animate-ping"
              style={{
                border: "1px solid #6366F110",
                animationDuration: "2s",
                animationDelay: "0.3s",
              }}
            />
          </div>

          {/* Background gradient blob */}
          <div
            className={`absolute inset-0 transition-opacity duration-500 rounded-3xl ${isDragging ? "opacity-20" : "opacity-0 group-hover:opacity-10"
              }`}
            style={{
              background: "radial-gradient(ellipse at center, #6366F1 0%, transparent 70%)",
            }}
          />

          {/* Icon */}
          <div
            className={`
              relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300
              ${isDragging ? "bg-indigo-500 scale-110" : "bg-white shadow-lg group-hover:bg-indigo-500 group-hover:scale-105"}
            `}
            style={{ boxShadow: isDragging ? "0 0 30px #6366F140" : undefined }}
          >
            <Upload
              size={28}
              className={`transition-colors duration-300 ${isDragging ? "text-white" : "text-indigo-400 group-hover:text-white"
                }`}
            />
          </div>

          <div className="relative z-10 text-center">
            <p className="font-semibold text-gray-800 text-base">
              {isDragging ? "Drop to scan instantly" : "Drag & drop your business card"}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              or{" "}
              <span className="text-indigo-500 font-medium hover:underline cursor-pointer">browse files</span>{" "}
              · PNG, JPG, PDF supported
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-2 flex-wrap justify-center">
            <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 shadow-sm flex items-center gap-1">
              <WifiOff size={10} /> Works Offline
            </span>
          </div>
        </>
      )}

      <input ref={fileRef} type="file" className="hidden" accept="image/*,.pdf" onChange={handleFileChange} />
    </div>
  );
}

// ─── Laser Scanner ────────────────────────────────────────────────────────────
function LaserScanner({ state }: { state: ScanState }) {
  if (state === "idle") {
    return (
      <div
        className="relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 flex flex-col items-center justify-center p-8 gap-3 animate-fadeIn"
        style={{ minHeight: 220 }}
      >
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500 shadow-sm border border-indigo-100/50">
          <ScanLine size={20} className="animate-pulse" />
        </div>
        <div className="text-center space-y-1">
          <p className="text-sm font-bold text-gray-700">Awaiting Card Scan</p>
          <p className="text-[11px] text-gray-400 max-w-[220px]">
            Upload a business card above and click "Start AI Scan" to see preview analysis.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative rounded-3xl overflow-hidden bg-gray-900 shadow-2xl animate-fadeIn"
      style={{ minHeight: 220, boxShadow: "0 25px 60px -10px #6366F130" }}
    >
      {/* Simulated business card */}
      <div
        className="absolute inset-4 rounded-2xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #1e3a5f 100%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        {/* Card content */}
        <div className="absolute inset-0 p-5 flex flex-col justify-between">
          {/* Top area */}
          <div className="flex justify-between items-start">
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-400/30 flex items-center justify-center border border-indigo-400/20">
                <Sparkles size={18} className="text-indigo-300" />
              </div>
            </div>
            <div className="text-right">
              <div className="text-white/40 text-[9px] font-medium tracking-widest uppercase">
                NEXUS DYNAMICS
              </div>
            </div>
          </div>

          {/* Name & title */}
          <div>
            <div className="text-white font-bold text-lg leading-tight">Alexandra Chen</div>
            <div className="text-indigo-300 text-xs font-medium mt-0.5">Chief Product Officer</div>
            <div className="mt-3 space-y-1">
              <div className="text-white/50 text-[10px] flex items-center gap-1.5">
                <Mail size={8} className="text-indigo-400" /> a.chen@nexusdynamics.io
              </div>
              <div className="text-white/50 text-[10px] flex items-center gap-1.5">
                <Phone size={8} className="text-indigo-400" /> +1 (415) 882-3940
              </div>
              <div className="text-white/50 text-[10px] flex items-center gap-1.5">
                <Globe size={8} className="text-indigo-400" /> nexusdynamics.io
              </div>
            </div>
          </div>
        </div>

        {/* Corner decoration */}
        <div
          className="absolute bottom-0 right-0 w-24 h-24 rounded-tl-3xl opacity-10"
          style={{ background: "radial-gradient(circle, #818CF8, transparent)" }}
        />

        {/* Scan corner brackets */}
        {(state === "scanning" || state === "completed") && (
          <>
            {[
              "top-1 left-1 border-t-2 border-l-2 rounded-tl-lg",
              "top-1 right-1 border-t-2 border-r-2 rounded-tr-lg",
              "bottom-1 left-1 border-b-2 border-l-2 rounded-bl-lg",
              "bottom-1 right-1 border-b-2 border-r-2 rounded-br-lg",
            ].map((cls, i) => (
              <div
                key={i}
                className={`absolute w-5 h-5 border-indigo-400 ${cls}`}
                style={{ animation: "fadeIn 0.3s ease forwards", animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </>
        )}
      </div>

      {/* Laser Line */}
      {state === "scanning" && (
        <div
          className="absolute left-4 right-4 h-0.5 z-20 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, #6366F1, #818CF8, #6366F1, transparent)",
            boxShadow: "0 0 12px 4px #6366F180, 0 0 24px 8px #6366F140",
            animation: "laserScan 2s ease-in-out infinite",
            top: "16px",
          }}
        />
      )}

      {/* Completed overlay */}
      {state === "completed" && (
        <div className="absolute inset-4 rounded-2xl flex items-center justify-center bg-emerald-500/10 backdrop-blur-[1px] border border-emerald-400/30 z-20">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
              <CheckCircle2 size={24} className="text-white" />
            </div>
            <span className="text-emerald-400 text-sm font-semibold">Scan Complete</span>
          </div>
        </div>
      )}

      {/* Status Bar */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-white/10">
          {state === "scanning" && (
            <>
              <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              <span className="text-white/80 text-[11px] font-medium">AI Scanning…</span>
            </>
          )}
          {state === "completed" && (
            <>
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-white/80 text-[11px] font-medium">Extraction Complete · 97.3% avg</span>
            </>
          )}
          {state === "uploading" && (
            <>
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-white/80 text-[11px] font-medium">Uploading…</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Duplicate Detection Panel ───────────────────────────────────────────────
function DuplicateDetectionPanel({ state, visible }: { state: ScanState; visible: number }) {
  const [expandedId, setExpandedId] = useState<string | null>("dup-1");
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const [mergedIds, setMergedIds] = useState<string[]>([]);
  const [selectedDup, setSelectedDup] = useState<string>("dup-1");

  const activeDups = DUPLICATE_CONTACTS.filter(
    (d) => !dismissedIds.includes(d.id) && !mergedIds.includes(d.id)
  );
  const resolvedCount = dismissedIds.length + mergedIds.length;

  const matchColor = (m: DupField["match"]) => {
    if (m === "exact") return { bg: "#DCFCE7", text: "#15803D", border: "#BBF7D0", label: "Exact Match" };
    if (m === "partial") return { bg: "#FEF9C3", text: "#A16207", border: "#FDE68A", label: "Partial Match" };
    return { bg: "#FEE2E2", text: "#B91C1C", border: "#FECACA", label: "Conflict" };
  };

  const matchIcon = (m: DupField["match"]) => {
    if (m === "exact") return <CheckCircle2 size={11} />;
    if (m === "partial") return <ArrowRightLeft size={11} />;
    return <AlertTriangle size={11} />;
  };

  const scoreColor = (s: number) =>
    s >= 90 ? "#EF4444" : s >= 75 ? "#F59E0B" : "#6366F1";

  const scoreLabel = (s: number) =>
    s >= 90 ? "High Risk" : s >= 75 ? "Possible" : "Low Risk";

  // Idle / loading skeleton
  if (state === "idle" || state === "uploading") {
    return (
      <div className="space-y-3">
        {/* Header skeleton */}
        <div className="flex items-center gap-3 mb-2 animate-pulse">
          <div className="w-8 h-8 rounded-xl bg-gray-200" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-40 bg-gray-200 rounded-full" />
            <div className="h-2 w-28 bg-gray-200 rounded-full" />
          </div>
        </div>
        {[1, 2].map((i) => (
          <div key={i} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 animate-pulse space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-200" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-32 bg-gray-200 rounded-full" />
                <div className="h-2.5 w-24 bg-gray-200 rounded-full" />
              </div>
              <div className="w-12 h-6 bg-gray-200 rounded-full" />
            </div>
            <div className="h-1.5 bg-gray-200 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  // Scanning — show partial skeleton + hint
  if (state === "scanning") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 p-3 rounded-2xl bg-indigo-50 border border-indigo-100">
          <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-xs font-semibold text-indigo-600">Checking for duplicates in your contacts…</span>
        </div>
        {[1, 2].map((i) => (
          <div key={i} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 animate-pulse space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-200" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-32 bg-gray-200 rounded-full" />
                <div className="h-2.5 w-24 bg-gray-200 rounded-full" />
              </div>
              <div className="w-12 h-6 bg-gray-200 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Completed — show real duplicates
  return (
    <div className="space-y-3">
      {/* Summary banner */}
      {visible >= 4 && (
        <div
          className="slide-up flex items-center gap-3 p-3 rounded-2xl border"
          style={{
            background: activeDups.length > 0
              ? "linear-gradient(135deg, #FFF7ED, #FEF3C7)"
              : "linear-gradient(135deg, #F0FDF4, #DCFCE7)",
            borderColor: activeDups.length > 0 ? "#FDE68A" : "#BBF7D0",
          }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: activeDups.length > 0 ? "#F59E0B20" : "#10B98120" }}
          >
            {activeDups.length > 0
              ? <ShieldAlert size={18} className="text-amber-500" />
              : <UserCheck size={18} className="text-emerald-500" />
            }
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold" style={{ color: activeDups.length > 0 ? "#92400E" : "#065F46" }}>
              {activeDups.length > 0
                ? `${activeDups.length} Potential Duplicate${activeDups.length > 1 ? "s" : ""} Found`
                : "No Duplicates — Contact is Unique!"}
            </div>
            <div className="text-xs mt-0.5" style={{ color: activeDups.length > 0 ? "#B45309" : "#047857" }}>
              {activeDups.length > 0
                ? `Matched against 947 contacts · ${resolvedCount} resolved`
                : "Safe to save as new contact"}
            </div>
          </div>
          {activeDups.length > 0 && (
            <span
              className="flex-shrink-0 text-xs font-bold px-2.5 py-1 rounded-full"
              style={{ background: "#FEF3C7", color: "#92400E", border: "1px solid #FDE68A" }}
            >
              Review
            </span>
          )}
        </div>
      )}

      {/* Duplicate cards */}
      {visible >= 6 && activeDups.map((dup, idx) => {
        const isExpanded = expandedId === dup.id;
        const isSelected = selectedDup === dup.id;
        const sColor = scoreColor(dup.matchScore);
        const sLabel = scoreLabel(dup.matchScore);
        const exactCount = dup.fields.filter(f => f.match === "exact").length;
        const partialCount = dup.fields.filter(f => f.match === "partial").length;
        const conflictCount = dup.fields.filter(f => f.match === "conflict").length;

        return (
          <div
            key={dup.id}
            className="field-row rounded-2xl border overflow-hidden transition-all duration-300"
            style={{
              animationDelay: `${idx * 0.15}s`,
              borderColor: isSelected ? "#A5B4FC" : "#E5E7EB",
              boxShadow: isSelected ? "0 0 0 2px #6366F120, 0 4px 16px rgba(99,102,241,0.08)" : "0 2px 8px rgba(0,0,0,0.04)",
              background: "#fff",
            }}
          >
            {/* Card Header */}
            <div
              className="flex items-center gap-3 p-4 cursor-pointer group"
              onClick={() => {
                setExpandedId(isExpanded ? null : dup.id);
                setSelectedDup(dup.id);
              }}
            >
              {/* Avatar */}
              <div
                className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-sm"
                style={{ background: dup.avatarGradient }}
              >
                {dup.avatar}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-900 truncate">{dup.name}</span>
                  <span className="text-[10px] font-medium text-gray-400 flex-shrink-0">{dup.source}</span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                  <span className="text-xs text-gray-500 truncate">{dup.title} · {dup.company}</span>
                </div>
                {/* Mini field match pills */}
                <div className="flex items-center gap-1.5 mt-1.5">
                  {exactCount > 0 && (
                    <span className="flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                      <CheckCircle2 size={8} /> {exactCount} exact
                    </span>
                  )}
                  {partialCount > 0 && (
                    <span className="flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
                      <ArrowRightLeft size={8} /> {partialCount} partial
                    </span>
                  )}
                  {conflictCount > 0 && (
                    <span className="flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-100">
                      <AlertTriangle size={8} /> {conflictCount} conflict
                    </span>
                  )}
                </div>
              </div>

              {/* Score + expand */}
              <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: `${sColor}15`, color: sColor, border: `1px solid ${sColor}30` }}
                  >
                    {sLabel}
                  </span>
                  <span className="text-lg font-black" style={{ color: sColor }}>
                    {dup.matchScore}%
                  </span>
                </div>
                {/* Score bar */}
                <div className="w-20 h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${dup.matchScore}%`, background: sColor, boxShadow: `0 0 4px ${sColor}60` }}
                  />
                </div>
                {isExpanded
                  ? <ChevronUp size={14} className="text-gray-400 mt-0.5" />
                  : <ChevronDown size={14} className="text-gray-400 mt-0.5" />
                }
              </div>
            </div>

            {/* Expanded field comparison */}
            {isExpanded && (
              <div className="px-4 pb-4 space-y-2 border-t border-gray-50 pt-3">
                {/* Column headers */}
                <div className="grid grid-cols-12 gap-2 px-2 mb-1">
                  <div className="col-span-3 text-[9px] font-bold text-gray-400 uppercase tracking-widest">Field</div>
                  <div className="col-span-4 text-[9px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1">
                    <ScanLine size={8} /> Scanned
                  </div>
                  <div className="col-span-4 text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                    <Eye size={8} /> Existing
                  </div>
                  <div className="col-span-1" />
                </div>

                {dup.fields.map((field, fi) => {
                  const mc = matchColor(field.match);
                  return (
                    <div
                      key={fi}
                      className="grid grid-cols-12 gap-2 items-center p-2 rounded-xl transition-colors duration-150"
                      style={{ background: `${mc.bg}60`, border: `1px solid ${mc.border}` }}
                    >
                      {/* Label */}
                      <div className="col-span-3 flex items-center gap-1.5">
                        <span className="text-gray-400">{field.icon}</span>
                        <span className="text-[10px] font-semibold text-gray-500 truncate">{field.label}</span>
                      </div>
                      {/* Scanned value */}
                      <div className="col-span-4">
                        <span className="text-[11px] font-semibold text-indigo-700 break-all leading-tight">
                          {field.scanned}
                        </span>
                      </div>
                      {/* Existing value */}
                      <div className="col-span-4">
                        <span
                          className="text-[11px] font-medium break-all leading-tight"
                          style={{ color: field.match === "conflict" ? "#B91C1C" : "#374151" }}
                        >
                          {field.existing}
                        </span>
                      </div>
                      {/* Match badge */}
                      <div className="col-span-1 flex justify-end">
                        <span style={{ color: mc.text }}>
                          {matchIcon(field.match)}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Action buttons */}
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => setMergedIds((p) => [...p, dup.id])}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)", boxShadow: "0 3px 10px #6366F140" }}
                  >
                    <GitMerge size={13} /> Merge Contact
                  </button>
                  <button
                    onClick={() => setDismissedIds((p) => [...p, dup.id])}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-red-50 hover:text-red-500 border border-gray-200 hover:border-red-200 transition-all duration-200"
                  >
                    <Trash2 size={13} /> Dismiss
                  </button>
                  <button className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 transition-all duration-200">
                    <Eye size={13} /> View
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* All resolved state */}
      {visible >= 6 && activeDups.length === 0 && resolvedCount > 0 && (
        <div className="slide-up flex flex-col items-center justify-center gap-3 py-8 rounded-2xl bg-emerald-50 border border-emerald-100">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-200">
            <UserCheck size={22} className="text-white" />
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-emerald-800">All Duplicates Resolved!</div>
            <div className="text-xs text-emerald-500 mt-0.5">
              {mergedIds.length} merged · {dismissedIds.length} dismissed
            </div>
          </div>
          <button
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white transition-all hover:scale-[1.02]"
            style={{ background: "linear-gradient(135deg, #10B981, #059669)", boxShadow: "0 3px 10px #10B98140" }}
          >
            <Download size={13} /> Save as New Contact
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Nav Item ─────────────────────────────────────────────────────────────────
function NavItem({
  icon,
  label,
  active = false,
  badge,
  collapsed,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: string;
  collapsed: boolean;
}) {
  return (
    <div
      className={`
        group relative flex items-center gap-3 px-3 py-2.5 rounded-2xl cursor-pointer transition-all duration-200
        ${active ? "bg-purple-100/70 text-purple-700 font-semibold" : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"}
      `}
    >
      <div
        className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-200
        ${active ? "text-purple-700" : "text-gray-400 group-hover:text-gray-600"}`}
      >
        {icon}
      </div>
      {!collapsed && (
        <>
          <span className="flex-1 text-sm">{label}</span>
          {badge && (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-purple-100 text-purple-600">
              {badge}
            </span>
          )}
        </>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [visibleFields, setVisibleFields] = useState<number>(0);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(window.innerWidth < 768);
  const [activeNav, setActiveNav] = useState("Scan Card");
  const [hasUploadedCard, setHasUploadedCard] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const startScan = useCallback(() => {
    clearTimers();
    setVisibleFields(0);
    setScanState("uploading");

    timerRef.current = setTimeout(() => {
      setScanState("scanning");

      timerRef.current = setTimeout(() => {
        setScanState("completed");
        // Reveal fields one by one
        let i = 0;
        const reveal = () => {
          if (i <= 8) {
            setVisibleFields(i++);
            timerRef.current = setTimeout(reveal, 120);
          }
        };
        reveal();
      }, 3500);
    }, 800);
  }, []);

  const resetScan = () => {
    clearTimers();
    setScanState("idle");
    setVisibleFields(0);
    setHasUploadedCard(false);
    setUploadedFileName("");
  };

  useEffect(() => {
    const handleResize = () => {
      setSidebarCollapsed(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      clearTimers();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isCompleted = scanState === "completed";
  const isScanning = scanState === "scanning" || scanState === "uploading";

  return (
    <div
      className="min-h-screen bg-white flex"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* ── Global CSS for laser animation ── */}
      <style>{`
        @keyframes laserScan {
          0%   { top: 16px; opacity: 0.8; }
          45%  { top: calc(100% - 56px); opacity: 1; }
          50%  { top: calc(100% - 56px); opacity: 0.6; }
          95%  { top: 16px; opacity: 1; }
          100% { top: 16px; opacity: 0.8; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .slide-up { animation: slideUp 0.4s ease forwards; }
        .field-row { opacity: 0; animation: slideUp 0.35s ease forwards; }
      `}</style>

      {/* Mobile Sidebar Overlay */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden transition-opacity duration-300"
          onClick={() => setSidebarCollapsed(true)}
        />
      )}

      {/* ─────────────────── SIDEBAR ─────────────────── */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 md:relative md:translate-x-0
          flex-shrink-0 flex flex-col bg-white border-r border-gray-100 transition-all duration-300 ease-in-out
          ${sidebarCollapsed ? "-translate-x-full md:translate-x-0" : "translate-x-0"}
        `}
        style={{
          width: sidebarCollapsed ? 72 : 240,
          boxShadow: "2px 0 20px rgba(0,0,0,0.04)",
        }}
      >
        {/* Workspace Label */}
        <div className="px-6 pt-6 pb-2">
          {!sidebarCollapsed ? (
            <div className="text-[11px] font-bold tracking-widest text-gray-400 uppercase">
              WORKSPACE
            </div>
          ) : (
            <div className="text-center text-[10px] font-bold tracking-widest text-gray-400">
              WS
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          {[
            { icon: <LayoutDashboard size={16} />, label: "Dashboard" },
            { icon: <ScanLine size={16} />, label: "Scan Card" },
            { icon: <Users size={16} />, label: "Contacts" },
            { icon: <Inbox size={16} />, label: "Queue Center" },
            { icon: <Settings size={16} />, label: "Settings" },
          ].map((item) => (
            <div key={item.label} onClick={() => setActiveNav(item.label)}>
              <NavItem
                icon={item.icon}
                label={item.label}
                active={activeNav === item.label}
                badge={"badge" in item ? (item as any).badge : undefined}
                collapsed={sidebarCollapsed}
              />
            </div>
          ))}
        </nav>

        {/* Bottom user profile */}
        <div className="p-3 border-t border-gray-100">
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-gray-50 cursor-pointer transition-colors duration-200 group">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow"
                style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}
              >
                AK
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-800 truncate">Arjun Kapoor</div>
                <div className="text-[10px] text-gray-400 truncate">Pro Plan · 1,284 scans</div>
              </div>
              <ChevronRight size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
            </div>
          ) : (
            <div className="flex justify-center">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold cursor-pointer shadow"
                style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}
              >
                AK
              </div>
            </div>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="absolute top-6 -right-3 w-6 h-6 rounded-full bg-white border border-gray-200 hidden md:flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-200 hover:border-indigo-300 z-50"
          style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
        >
          <PanelLeft
            size={12}
            className={`text-gray-400 transition-transform duration-300 ${sidebarCollapsed ? "rotate-180" : ""}`}
          />
        </button>
      </aside>

      {/* ─────────────────── MAIN CONTENT ─────────────────── */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC] overflow-hidden">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-4 md:px-6 py-4 bg-white border-b border-gray-100"
          style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.03)" }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="md:hidden p-2 -ml-1 rounded-xl hover:bg-gray-50 text-gray-500 hover:text-indigo-600 transition-colors"
            >
              <PanelLeft size={20} />
            </button>
            <div>
              <h1 className="text-base md:text-lg font-bold text-gray-900 leading-tight">Business Card Scanner</h1>
              <p className="text-[10px] md:text-xs text-gray-400 mt-0.5">AI-powered extraction with 98% accuracy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden md:flex items-center">
              <Search size={14} className="absolute left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search contacts, companies, queue items…"
                className="pl-8 pr-4 py-2 text-sm rounded-xl bg-gray-50 border border-gray-100 text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 transition-all w-64 focus:w-80"
              />
            </div>

            {/* Bell */}
            <button className="relative w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-indigo-50 hover:border-indigo-200 transition-all duration-200">
              <Bell size={15} className="text-gray-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 ring-2 ring-white" />
            </button>

            {/* User Profile Avatar */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
              style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)" }}
            >
              AK
            </div>
          </div>
        </header>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">

          <div className="space-y-4">
            {/* Top row: Upload Card & Live Scan Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Upload Zone */}
              <div
                className="bg-white rounded-3xl p-5 border border-gray-100"
                style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-sm font-bold text-gray-900">Upload Card</h2>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-gray-400">Any format, any orientation</p>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-semibold border border-emerald-100/60 shadow-sm">
                        <WifiOff size={9} /> Offline Ready
                      </span>
                    </div>
                  </div>
                  {isCompleted && (
                    <button
                      onClick={resetScan}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-gray-500 bg-gray-50 hover:bg-red-50 hover:text-red-500 border border-gray-100 hover:border-red-200 transition-all duration-200"
                    >
                      <X size={12} /> Reset
                    </button>
                  )}
                </div>
                <UploadZone
                  hasUploaded={hasUploadedCard}
                  fileName={uploadedFileName}
                  onSelect={(name) => {
                    setUploadedFileName(name);
                    setHasUploadedCard(true);
                  }}
                  onRemove={() => {
                    setHasUploadedCard(false);
                    setUploadedFileName("");
                  }}
                />

                {hasUploadedCard && scanState === "idle" && (
                  <div className="mt-4 pt-2 animate-slideUp">
                    <button
                      onClick={startScan}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
                      style={{
                        background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                        boxShadow: "0 4px 14px rgba(99,102,241,0.4)",
                      }}
                    >
                      <Cpu size={16} />
                      <span>Start AI Scan</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Live Scan Preview */}
              <div
                className="bg-white rounded-3xl p-5 border border-gray-100"
                style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-sm font-bold text-gray-900">Live Scan Preview</h2>
                    <p className="text-xs text-gray-400">AI is analyzing the card in real-time</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {isScanning && (
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                        LIVE
                      </span>
                    )}
                    {isCompleted && (
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                        <BadgeCheck size={11} /> VERIFIED
                      </span>
                    )}
                  </div>
                </div>
                <LaserScanner state={scanState} />

                {/* Progress bar for scanning */}
                {isScanning && (
                  <div className="mt-3">
                    <div className="flex justify-between text-[10px] text-gray-400 mb-1.5">
                      <span>Processing fields…</span>
                      <span>{scanState === "uploading" ? "Uploading" : "Extracting data"}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          background: "linear-gradient(90deg, #6366F1, #8B5CF6)",
                          width: scanState === "uploading" ? "25%" : "85%",
                          boxShadow: "0 0 8px #6366F160",
                          transition: "width 0.8s ease",
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom row: Duplicate Detection (full width) */}
            <div className="w-full">
              {/* Duplicate Detection panel */}
              <div
                className="bg-white rounded-3xl p-5 border border-gray-100"
                style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}
              >
                {/* Panel header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: "linear-gradient(135deg, #FEF3C720, #FDE68A40)", border: "1px solid #FDE68A" }}
                    >
                      <ShieldAlert size={17} className="text-amber-500" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-gray-900">Duplicate Detection</h2>
                      <p className="text-xs text-gray-400">
                        {isCompleted
                          ? "AI found possible matches in your contacts"
                          : "Scanning your contact database…"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isCompleted && (
                      <>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors duration-200 border border-indigo-100">
                          <Share2 size={12} /> Export
                        </button>
                        <button
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white rounded-xl transition-all duration-200 hover:scale-[1.02]"
                          style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)", boxShadow: "0 3px 10px #6366F140" }}
                        >
                          <Download size={12} /> Save Contact
                        </button>
                      </>
                    )}
                    {isCompleted && (
                      <button
                        onClick={resetScan}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-gray-400 bg-gray-50 hover:bg-red-50 hover:text-red-500 border border-gray-100 hover:border-red-200 transition-all duration-200"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Legend */}
                {isCompleted && (
                  <div className="flex items-center gap-3 mb-4 px-1">
                    {[
                      { color: "#10B981", bg: "#DCFCE7", border: "#BBF7D0", label: "Exact Match", icon: <CheckCircle2 size={9} /> },
                      { color: "#D97706", bg: "#FEF9C3", border: "#FDE68A", label: "Partial Match", icon: <ArrowRightLeft size={9} /> },
                      { color: "#DC2626", bg: "#FEE2E2", border: "#FECACA", label: "Conflict", icon: <AlertTriangle size={9} /> },
                    ].map((l) => (
                      <div key={l.label} className="flex items-center gap-1.5">
                        <span
                          className="flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                          style={{ background: l.bg, color: l.color, border: `1px solid ${l.border}` }}
                        >
                          {l.icon} {l.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <DuplicateDetectionPanel state={scanState} visible={visibleFields} />

                {/* Empty idle hint */}
                {scanState === "idle" && (
                  <div className="text-center py-6">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-3 border border-gray-100">
                      <GitMerge size={20} className="text-gray-300" />
                    </div>
                    <p className="text-xs text-gray-300 font-medium">
                      Scan a card to detect potential duplicates
                    </p>
                  </div>
                )}
              </div>


            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


