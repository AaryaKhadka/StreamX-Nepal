import React, { useState, useEffect, useRef } from "react";
import {
  Home, Trophy, Radio, User, Bell, Wallet, ChevronRight, ChevronLeft,
  Play, Users, Zap, Shield, Star, TrendingUp, Clock, CheckCircle2,
  ArrowLeft, Swords, Flame, Award, Eye, MessageCircle, Send,
  Gamepad2, Crosshair, BadgeCheck, Sparkles, Wifi, Signal, BatteryFull,
  Calendar, MapPin, ShieldCheck
} from "lucide-react";

/* ---------- Design tokens ----------
  Deep Navy      #081229  (base background)
  Midnight Blue  #0F172A  (panels / cards)
  Electric Blue  #3B82F6  (primary accent / CTA)
  Cyan Accent    #06B6D4  (live / secondary accent)
  Indigo         #6366F1  (tertiary accent)
  Soft Purple    #8B5CF6  (premium, used sparingly)
  Text High      #F8FAFC
  Text Mid       #94A3B8
  Text Low       #64748B
------------------------------------ */

const C = {
  navy: "#081229",
  midnight: "#0F172A",
  panel: "#111D3A",
  panelBorder: "#1E2B4D",
  blue: "#3B82F6",
  cyan: "#06B6D4",
  indigo: "#6366F1",
  purple: "#8B5CF6",
  textHi: "#F8FAFC",
  textMid: "#94A3B8",
  textLow: "#5B6B8C",
};

function GradientBanner({ children, variant = "blue", tall = false }) {
  const gradients = {
    blue: `linear-gradient(135deg, ${C.navy} 0%, #0B1E42 40%, ${C.blue} 130%)`,
    cyan: `linear-gradient(135deg, ${C.navy} 0%, #0B2A38 40%, ${C.cyan} 140%)`,
    purple: `linear-gradient(135deg, ${C.navy} 0%, #1A1240 45%, ${C.purple} 140%)`,
    indigo: `linear-gradient(135deg, ${C.navy} 0%, #151640 45%, ${C.indigo} 140%)`,
  };
  return (
    <div
      style={{
        background: gradients[variant],
        height: tall ? 180 : 128,
        position: "relative",
        overflow: "hidden",
      }}
      className="rounded-2xl"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(255,255,255,0.10) 0%, transparent 45%)",
        }}
      />
      <svg
        style={{ position: "absolute", right: -20, bottom: -30, opacity: 0.14 }}
        width="180"
        height="180"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1"
      >
        <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" strokeLinecap="round" />
        <circle cx="12" cy="12" r="10" />
      </svg>
      {children}
    </div>
  );
}

function StatusBar() {
  return (
    <div
      className="flex items-center justify-between px-6 pt-3 pb-1"
      style={{ color: C.textHi, fontSize: 13, fontWeight: 600 }}
    >
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={13} />
        <Wifi size={13} />
        <BatteryFull size={15} />
      </div>
    </div>
  );
}

function TopBar({ title, wallet, onBell }) {
  return (
    <div className="flex items-center justify-between px-5 pt-2 pb-4">
      <div>
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: "-0.02em",
            color: C.textHi,
          }}
        >
          {title}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{
            background: "rgba(59,130,246,0.12)",
            border: `1px solid rgba(59,130,246,0.35)`,
          }}
        >
          <Wallet size={13} color={C.cyan} />
          <span style={{ fontSize: 12, fontWeight: 700, color: C.textHi }}>
            {wallet}
          </span>
        </div>
        <button
          onClick={onBell}
          style={{
            width: 34,
            height: 34,
            borderRadius: 999,
            background: C.panel,
            border: `1px solid ${C.panelBorder}`,
          }}
          className="flex items-center justify-center relative"
        >
          <Bell size={15} color={C.textHi} />
          <span
            style={{
              position: "absolute",
              top: 7,
              right: 8,
              width: 6,
              height: 6,
              borderRadius: 999,
              background: C.cyan,
            }}
          />
        </button>
      </div>
    </div>
  );
}

function SectionHeader({ label, action, onAction }) {
  return (
    <div className="flex items-center justify-between px-5 mb-3 mt-6">
      <span
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          fontSize: 15,
          color: C.textHi,
        }}
      >
        {label}
      </span>
      {action && (
        <button
          onClick={onAction}
          className="flex items-center gap-0.5"
          style={{ fontSize: 12, fontWeight: 600, color: C.cyan }}
        >
          {action} <ChevronRight size={13} />
        </button>
      )}
    </div>
  );
}

function LiveBadge({ small }) {
  return (
    <div
      className="flex items-center gap-1 rounded-md"
      style={{
        background: "#EF4444",
        padding: small ? "2px 6px" : "3px 8px",
      }}
    >
      <span
        className="live-dot"
        style={{
          width: 5,
          height: 5,
          borderRadius: 999,
          background: "white",
        }}
      />
      <span
        style={{
          fontSize: small ? 9 : 10,
          fontWeight: 800,
          color: "white",
          letterSpacing: "0.03em",
        }}
      >
        LIVE
      </span>
    </div>
  );
}

function GameTag({ game }) {
  const isML = game.includes("Mobile Legends");
  return (
    <div
      className="flex items-center gap-1 px-2 py-0.5 rounded-md w-fit"
      style={{
        background: isML ? "rgba(99,102,241,0.15)" : "rgba(249,115,22,0.15)",
        border: `1px solid ${isML ? "rgba(99,102,241,0.4)" : "rgba(249,115,22,0.4)"}`,
      }}
    >
      {isML ? <Crosshair size={10} color={C.indigo} /> : <Flame size={10} color="#F97316" />}
      <span style={{ fontSize: 9.5, fontWeight: 700, color: isML ? "#A5B4FC" : "#FDBA74" }}>
        {game}
      </span>
    </div>
  );
}

function StreamCard({ s, onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded-xl overflow-hidden text-left shrink-0"
      style={{ width: 168, background: C.panel, border: `1px solid ${C.panelBorder}` }}
    >
      <GradientBanner variant={s.id % 2 === 0 ? "cyan" : "indigo"}>
        <div className="absolute top-2 left-2">
          <LiveBadge small />
        </div>
        <div
          className="absolute bottom-2 left-2 flex items-center gap-1 px-1.5 py-0.5 rounded"
          style={{ background: "rgba(8,18,41,0.7)" }}
        >
          <Eye size={10} color="white" />
          <span style={{ fontSize: 9.5, color: "white", fontWeight: 700 }}>{s.viewers}</span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-90">
          <Play size={26} color="white" fill="white" style={{ opacity: 0.85 }} />
        </div>
      </GradientBanner>
      <div className="p-2.5">
        <div className="flex items-center gap-1.5 mb-1">
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`,
            }}
          />
          <span style={{ fontSize: 11.5, fontWeight: 700, color: C.textHi }}>{s.streamer}</span>
          {s.verified && <BadgeCheck size={11} color={C.cyan} />}
        </div>
        <p style={{ fontSize: 11, color: C.textMid, lineHeight: 1.3 }}>{s.title}</p>
        <div className="mt-1.5">
          <GameTag game={s.game} />
        </div>
      </div>
    </button>
  );
}

function TournamentCard({ t, onClick, compact }) {
  const statusColors = {
    open: { bg: "rgba(6,182,212,0.15)", border: "rgba(6,182,212,0.4)", text: C.cyan, label: "Registration Open" },
    live: { bg: "rgba(239,68,68,0.15)", border: "rgba(239,68,68,0.4)", text: "#F87171", label: "Live Now" },
    ended: { bg: "rgba(100,116,139,0.15)", border: "rgba(100,116,139,0.4)", text: C.textMid, label: "Completed" },
  };
  const sc = statusColors[t.status];
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl overflow-hidden text-left"
      style={{ background: C.panel, border: `1px solid ${C.panelBorder}` }}
    >
      <GradientBanner variant={t.variant} tall={!compact}>
        <div className="absolute top-3 left-3">
          <GameTag game={t.game} />
        </div>
        <div
          className="absolute top-3 right-3 px-2 py-0.5 rounded-md"
          style={{ background: sc.bg, border: `1px solid ${sc.border}` }}
        >
          <span style={{ fontSize: 9.5, fontWeight: 700, color: sc.text }}>{sc.label}</span>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div style={{ fontSize: 15, fontWeight: 800, color: "white" }}>{t.title}</div>
        </div>
      </GradientBanner>
      <div className="p-3.5 flex items-center justify-between">
        <div>
          <div style={{ fontSize: 9.5, color: C.textLow, fontWeight: 600 }}>PRIZE POOL</div>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: C.textHi }}>{t.prize}</div>
        </div>
        <div>
          <div style={{ fontSize: 9.5, color: C.textLow, fontWeight: 600 }}>ENTRY</div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: C.textHi }}>{t.entry}</div>
        </div>
        <div>
          <div style={{ fontSize: 9.5, color: C.textLow, fontWeight: 600 }}>SLOTS</div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: C.textHi }}>{t.slots}</div>
        </div>
        <ChevronRight size={16} color={C.textMid} />
      </div>
    </button>
  );
}

function BottomNav({ active, setActive }) {
  const items = [
    { key: "home", icon: Home, label: "Home" },
    { key: "tournaments", icon: Trophy, label: "Tournaments" },
    { key: "live", icon: Radio, label: "Live" },
    { key: "profile", icon: User, label: "Profile" },
  ];
  return (
    <div
      className="flex items-center justify-around px-2 pt-2.5"
      style={{
        background: "rgba(15,23,42,0.92)",
        borderTop: `1px solid ${C.panelBorder}`,
        backdropFilter: "blur(12px)",
        paddingBottom: 22,
      }}
    >
      {items.map((it) => {
        const isActive = active === it.key;
        const Icon = it.icon;
        return (
          <button
            key={it.key}
            onClick={() => setActive(it.key)}
            className="flex flex-col items-center gap-1"
            style={{ width: 64 }}
          >
            <Icon size={20} color={isActive ? C.cyan : C.textLow} strokeWidth={isActive ? 2.4 : 2} />
            <span
              style={{
                fontSize: 10,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? C.cyan : C.textLow,
              }}
            >
              {it.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------------- Screens ---------------- */

function HomeScreen({ nav, streams, tournaments, creators }) {
  return (
    <div className="pb-4">
      <TopBar title="StreamX" wallet="Rs 2,450" />
      <div className="px-5">
        <GradientBanner variant="purple" tall>
          <div className="absolute inset-0 flex flex-col justify-end p-4">
            <div className="flex items-center gap-1 mb-1.5">
              <Sparkles size={12} color={C.cyan} />
              <span style={{ fontSize: 10, fontWeight: 700, color: C.cyan, letterSpacing: "0.04em" }}>
                FEATURED TOURNAMENT
              </span>
            </div>
            <div style={{ fontSize: 19, fontWeight: 800, color: "white", lineHeight: 1.15 }}>
              StreamX Winter{"\n"}Championship
            </div>
            <div className="flex items-center gap-3 mt-2">
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>
                Prize Pool: Rs 500,000
              </span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>
                Starts July 15
              </span>
            </div>
          </div>
        </GradientBanner>
      </div>

      <SectionHeader label="Live Now" action="See all" onAction={() => nav("live")} />
      <div className="flex gap-3 px-5 overflow-x-auto no-scrollbar">
        {streams.map((s) => (
          <StreamCard key={s.id} s={s} onClick={() => nav("live", s)} />
        ))}
      </div>

      <SectionHeader label="Upcoming Tournaments" action="See all" onAction={() => nav("tournaments")} />
      <div className="px-5 flex flex-col gap-3">
        {tournaments.slice(0, 2).map((t) => (
          <TournamentCard key={t.id} t={t} compact onClick={() => nav("tournamentDetail", t)} />
        ))}
      </div>

      <SectionHeader label="Top Creators" />
      <div className="flex gap-4 px-5 overflow-x-auto no-scrollbar">
        {creators.map((c) => (
          <div key={c.id} className="flex flex-col items-center gap-1.5 shrink-0" style={{ width: 66 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 999,
                background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`,
                padding: 2,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 999,
                  background: C.midnight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Gamepad2 size={20} color={C.textMid} />
              </div>
            </div>
            <span style={{ fontSize: 10, fontWeight: 600, color: C.textHi, textAlign: "center" }}>
              {c.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TournamentsScreen({ nav, tournaments }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Mobile Legends", "Free Fire"];
  const filtered =
    filter === "All" ? tournaments : tournaments.filter((t) => t.game.includes(filter));

  return (
    <div className="pb-4">
      <TopBar title="Tournaments" wallet="Rs 2,450" />
      <div className="flex gap-2 px-5 mb-1 overflow-x-auto no-scrollbar">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-3.5 py-1.5 rounded-full shrink-0"
            style={{
              background: filter === f ? C.blue : C.panel,
              border: `1px solid ${filter === f ? C.blue : C.panelBorder}`,
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: filter === f ? "white" : C.textMid }}>
              {f}
            </span>
          </button>
        ))}
      </div>
      <div className="px-5 flex flex-col gap-4 mt-4">
        {filtered.map((t) => (
          <TournamentCard key={t.id} t={t} onClick={() => nav("tournamentDetail", t)} />
        ))}
      </div>
    </div>
  );
}

function BracketMatch({ a, b, winner }) {
  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{ width: 132, border: `1px solid ${C.panelBorder}` }}
    >
      {[a, b].map((team, i) => (
        <div
          key={i}
          className="flex items-center justify-between px-2 py-1.5"
          style={{
            background: winner === i ? "rgba(6,182,212,0.12)" : C.panel,
            borderBottom: i === 0 ? `1px solid ${C.panelBorder}` : "none",
          }}
        >
          <span
            style={{
              fontSize: 10.5,
              fontWeight: winner === i ? 800 : 500,
              color: winner === i ? C.cyan : C.textMid,
            }}
          >
            {team}
          </span>
          {winner === i && <CheckCircle2 size={11} color={C.cyan} />}
        </div>
      ))}
    </div>
  );
}

function TournamentDetailScreen({ nav, back, tournament: t, onRegister }) {
  return (
    <div className="pb-4">
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={back} style={{ width: 32, height: 32 }} className="flex items-center justify-center">
          <ArrowLeft size={18} color={C.textHi} />
        </button>
        <span style={{ fontSize: 15, fontWeight: 700, color: C.textHi }}>Tournament Details</span>
      </div>
      <div className="px-5">
        <GradientBanner variant={t.variant} tall>
          <div className="absolute top-3 left-3">
            <GameTag game={t.game} />
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <div style={{ fontSize: 18, fontWeight: 800, color: "white" }}>{t.title}</div>
          </div>
        </GradientBanner>
      </div>

      <div className="px-5 grid grid-cols-3 gap-2 mt-4">
        {[
          { label: "Prize Pool", val: t.prize, icon: Trophy },
          { label: "Entry Fee", val: t.entry, icon: Wallet },
          { label: "Slots Filled", val: t.slots, icon: Users },
        ].map((s, i) => (
          <div
            key={i}
            className="rounded-xl p-3 flex flex-col gap-1.5"
            style={{ background: C.panel, border: `1px solid ${C.panelBorder}` }}
          >
            <s.icon size={14} color={C.cyan} />
            <span style={{ fontSize: 9, color: C.textLow, fontWeight: 600 }}>{s.label}</span>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: C.textHi }}>{s.val}</span>
          </div>
        ))}
      </div>

      <div className="px-5 mt-5">
        <div className="flex items-center gap-2 mb-2.5">
          <Calendar size={14} color={C.textMid} />
          <span style={{ fontSize: 12.5, color: C.textMid, fontWeight: 600 }}>{t.date}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={14} color={C.textMid} />
          <span style={{ fontSize: 12.5, color: C.textMid, fontWeight: 600 }}>Online — Nepal Region Server</span>
        </div>
      </div>

      <SectionHeader label="Bracket Preview" />
      <div className="px-5 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-4" style={{ width: "max-content" }}>
          <div className="flex flex-col gap-3">
            <BracketMatch a="Team Garuda" b="Team Vex" winner={0} />
            <BracketMatch a="Nova Squad" b="Ronin Five" winner={1} />
            <BracketMatch a="Team Kestrel" b="Obsidian" winner={0} />
            <BracketMatch a="Sherpa Kings" b="Team Vortex" winner={0} />
          </div>
          <div className="flex flex-col gap-8">
            <BracketMatch a="Team Garuda" b="Ronin Five" winner={0} />
            <BracketMatch a="Team Kestrel" b="Sherpa Kings" winner={1} />
          </div>
          <div className="flex flex-col justify-center">
            <BracketMatch a="Team Garuda" b="Sherpa Kings" winner={-1} />
            <span style={{ fontSize: 9, color: C.textLow, marginTop: 6, textAlign: "center", fontWeight: 600 }}>
              FINAL — Jul 20
            </span>
          </div>
        </div>
      </div>

      <div className="px-5 mt-6">
        <div
          className="rounded-xl p-3.5"
          style={{ background: "rgba(59,130,246,0.08)", border: `1px solid rgba(59,130,246,0.25)` }}
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <ShieldCheck size={13} color={C.blue} />
            <span style={{ fontSize: 11.5, fontWeight: 700, color: C.textHi }}>Fair Play Guaranteed</span>
          </div>
          <p style={{ fontSize: 11, color: C.textMid, lineHeight: 1.5 }}>
            Anti-cheat monitoring, verified brackets, and escrowed prize payouts on every StreamX tournament.
          </p>
        </div>
      </div>

      <div className="px-5 mt-6">
        <button
          onClick={() => onRegister(t)}
          className="w-full rounded-xl py-3.5 flex items-center justify-center gap-2"
          style={{ background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})` }}
        >
          <Swords size={16} color="white" />
          <span style={{ fontSize: 14, fontWeight: 800, color: "white" }}>
            {t.status === "open" ? "Register Now" : "View Results"}
          </span>
        </button>
      </div>
    </div>
  );
}

function RegisterScreen({ back, tournament: t, wallet }) {
  const [confirmed, setConfirmed] = useState(false);
  if (confirmed) {
    return (
      <div className="pb-4 flex flex-col items-center px-6 pt-16">
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 999,
            background: "rgba(6,182,212,0.12)",
            border: `1px solid rgba(6,182,212,0.4)`,
          }}
          className="flex items-center justify-center mb-5"
        >
          <CheckCircle2 size={34} color={C.cyan} />
        </div>
        <span style={{ fontSize: 17, fontWeight: 800, color: C.textHi, textAlign: "center" }}>
          You're In!
        </span>
        <p style={{ fontSize: 12.5, color: C.textMid, textAlign: "center", marginTop: 8, lineHeight: 1.5 }}>
          Your squad is registered for <strong style={{ color: C.textHi }}>{t.title}</strong>. Match schedule
          and lobby details will appear under Tournaments 24 hours before kickoff.
        </p>
        <button
          onClick={back}
          className="w-full rounded-xl py-3.5 mt-8"
          style={{ background: C.panel, border: `1px solid ${C.panelBorder}` }}
        >
          <span style={{ fontSize: 13.5, fontWeight: 700, color: C.textHi }}>Back to Tournament</span>
        </button>
      </div>
    );
  }
  return (
    <div className="pb-4">
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={back} style={{ width: 32, height: 32 }} className="flex items-center justify-center">
          <ArrowLeft size={18} color={C.textHi} />
        </button>
        <span style={{ fontSize: 15, fontWeight: 700, color: C.textHi }}>Confirm Registration</span>
      </div>

      <div className="px-5 mt-2">
        <div className="rounded-xl p-4" style={{ background: C.panel, border: `1px solid ${C.panelBorder}` }}>
          <span style={{ fontSize: 10, color: C.textLow, fontWeight: 600 }}>TOURNAMENT</span>
          <div style={{ fontSize: 15, fontWeight: 800, color: C.textHi, marginTop: 3 }}>{t.title}</div>
          <div className="mt-2">
            <GameTag game={t.game} />
          </div>
        </div>
      </div>

      <div className="px-5 mt-4">
        <div className="rounded-xl p-4 flex flex-col gap-3" style={{ background: C.panel, border: `1px solid ${C.panelBorder}` }}>
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 12, color: C.textMid, fontWeight: 600 }}>Team Name</span>
            <span style={{ fontSize: 12.5, color: C.textHi, fontWeight: 700 }}>Sherpa Kings</span>
          </div>
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 12, color: C.textMid, fontWeight: 600 }}>Squad Size</span>
            <span style={{ fontSize: 12.5, color: C.textHi, fontWeight: 700 }}>5 Players</span>
          </div>
          <div className="h-px" style={{ background: C.panelBorder }} />
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 12, color: C.textMid, fontWeight: 600 }}>Entry Fee</span>
            <span style={{ fontSize: 12.5, color: C.textHi, fontWeight: 700 }}>{t.entry}</span>
          </div>
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 12, color: C.textMid, fontWeight: 600 }}>Wallet Balance</span>
            <span style={{ fontSize: 12.5, color: C.cyan, fontWeight: 700 }}>{wallet}</span>
          </div>
        </div>
      </div>

      <div className="px-5 mt-5">
        <div
          className="rounded-xl p-3 flex items-start gap-2"
          style={{ background: "rgba(139,92,246,0.08)", border: `1px solid rgba(139,92,246,0.25)` }}
        >
          <Shield size={14} color={C.purple} style={{ marginTop: 1 }} />
          <p style={{ fontSize: 11, color: C.textMid, lineHeight: 1.5 }}>
            Entry fee is held in escrow and refunded in full if the tournament is cancelled.
          </p>
        </div>
      </div>

      <div className="px-5 mt-6">
        <button
          onClick={() => setConfirmed(true)}
          className="w-full rounded-xl py-3.5 flex items-center justify-center gap-2"
          style={{ background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})` }}
        >
          <span style={{ fontSize: 14, fontWeight: 800, color: "white" }}>
            Confirm & Pay {t.entry}
          </span>
        </button>
      </div>
    </div>
  );
}

function LiveScreen({ streams, initial, nav }) {
  const [selected, setSelected] = useState(initial || streams[0]);
  const [messages] = useState([
    { u: "Prashant_29", m: "LET'S GOOO 🔥 wait no emojis, this is huge!" },
    { u: "TenzinM", m: "that rotation was insane" },
    { u: "kt_frags", m: "GG WP either way" },
    { u: "AnjaliRai", m: "who's the jungler again?" },
    { u: "RojanG", m: "clip that ASAP" },
  ]);

  return (
    <div className="pb-4">
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <span style={{ fontSize: 20, fontWeight: 800, color: C.textHi, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Live
        </span>
      </div>

      <div className="px-5">
        <div className="rounded-2xl overflow-hidden relative" style={{ background: "black" }}>
          <div
            style={{
              height: 200,
              background: `linear-gradient(135deg, ${C.navy}, #0B1E42, ${C.blue})`,
              position: "relative",
            }}
            className="flex items-center justify-center"
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.08), transparent 50%)",
              }}
            />
            <Play size={40} color="white" fill="white" style={{ opacity: 0.85 }} />
            <div className="absolute top-3 left-3">
              <LiveBadge />
            </div>
            <div
              className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-md"
              style={{ background: "rgba(0,0,0,0.5)" }}
            >
              <Eye size={11} color="white" />
              <span style={{ fontSize: 10.5, color: "white", fontWeight: 700 }}>{selected.viewers}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 mt-3">
        <div className="flex items-center gap-2.5">
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`,
            }}
          />
          <div className="flex-1">
            <div className="flex items-center gap-1">
              <span style={{ fontSize: 14, fontWeight: 800, color: C.textHi }}>{selected.streamer}</span>
              {selected.verified && <BadgeCheck size={13} color={C.cyan} />}
            </div>
            <p style={{ fontSize: 11.5, color: C.textMid }}>{selected.title}</p>
          </div>
          <button
            className="px-4 py-2 rounded-lg"
            style={{ background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})` }}
          >
            <span style={{ fontSize: 11.5, fontWeight: 700, color: "white" }}>Follow</span>
          </button>
        </div>
        <div className="mt-2.5">
          <GameTag game={selected.game} />
        </div>
      </div>

      <SectionHeader label="Live Chat" />
      <div className="px-5">
        <div
          className="rounded-xl p-3 flex flex-col gap-2.5"
          style={{ background: C.panel, border: `1px solid ${C.panelBorder}`, maxHeight: 160, overflowY: "auto" }}
        >
          {messages.map((m, i) => (
            <div key={i} className="flex items-start gap-1.5">
              <span style={{ fontSize: 11.5, fontWeight: 700, color: C.indigo }}>{m.u}:</span>
              <span style={{ fontSize: 11.5, color: C.textMid }}>{m.m.replace(" 🔥", "")}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-2.5">
          <div
            className="flex-1 rounded-lg px-3 py-2.5"
            style={{ background: C.panel, border: `1px solid ${C.panelBorder}` }}
          >
            <span style={{ fontSize: 11.5, color: C.textLow }}>Send a message</span>
          </div>
          <button
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: C.blue,
            }}
            className="flex items-center justify-center"
          >
            <Send size={15} color="white" />
          </button>
        </div>
      </div>

      <SectionHeader label="More Live Streams" />
      <div className="flex gap-3 px-5 overflow-x-auto no-scrollbar">
        {streams
          .filter((s) => s.id !== selected.id)
          .map((s) => (
            <StreamCard key={s.id} s={s} onClick={() => setSelected(s)} />
          ))}
      </div>
    </div>
  );
}

function CountUp({ target, prefix = "", duration = 900 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) ref.current = requestAnimationFrame(tick);
    }
    ref.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(ref.current);
  }, [target]);
  return <>{prefix}{val.toLocaleString()}</>;
}

function ProfileScreen() {
  const [tab, setTab] = useState("stats");
  const achievements = [
    { icon: Trophy, label: "Tournament\nChampion", color: C.cyan },
    { icon: BadgeCheck, label: "Verified\nCreator", color: C.blue },
    { icon: Flame, label: "10 Win\nStreak", color: "#F97316" },
    { icon: Crosshair, label: "Top\nFragger", color: C.purple },
  ];
  const matches = [
    { opp: "Team Vex", result: "Win", game: "Mobile Legends", score: "+180 pts" },
    { opp: "Ronin Five", result: "Win", game: "Mobile Legends", score: "+165 pts" },
    { opp: "Obsidian", result: "Loss", game: "Free Fire", score: "−40 pts" },
  ];
  return (
    <div className="pb-4">
      <TopBar title="Profile" wallet="Rs 2,450" />
      <div className="px-5 flex flex-col items-center">
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 999,
            background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`,
            padding: 3,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 999,
              background: C.midnight,
            }}
            className="flex items-center justify-center"
          >
            <Gamepad2 size={30} color={C.textMid} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 mt-3">
          <span style={{ fontSize: 17, fontWeight: 800, color: C.textHi }}>Sujata_Rex</span>
          <BadgeCheck size={15} color={C.cyan} />
        </div>
        <span style={{ fontSize: 11.5, color: C.textMid, marginTop: 2 }}>Captain — Sherpa Kings</span>

        <div className="flex gap-2 mt-3">
          <div className="px-2.5 py-1 rounded-md" style={{ background: "rgba(99,102,241,0.15)", border: `1px solid rgba(99,102,241,0.35)` }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: "#A5B4FC" }}>Mobile Legends</span>
          </div>
          <div className="px-2.5 py-1 rounded-md" style={{ background: "rgba(249,115,22,0.15)", border: `1px solid rgba(249,115,22,0.35)` }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: "#FDBA74" }}>Free Fire</span>
          </div>
        </div>
      </div>

      <div className="px-5 grid grid-cols-3 gap-2 mt-6">
        {[
          { label: "Matches", val: 342 },
          { label: "Win Rate", val: "68%", raw: true },
          { label: "Earnings", val: 84200, prefix: "Rs " },
        ].map((s, i) => (
          <div key={i} className="rounded-xl p-3 text-center" style={{ background: C.panel, border: `1px solid ${C.panelBorder}` }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.textHi }}>
              {s.raw ? s.val : <CountUp target={typeof s.val === "number" ? s.val : 0} prefix={s.prefix || ""} />}
            </div>
            <div style={{ fontSize: 9.5, color: C.textLow, fontWeight: 600, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="px-5 flex gap-6 mt-6 border-b" style={{ borderColor: C.panelBorder }}>
        {["stats", "matches", "achievements"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="pb-2.5"
            style={{ borderBottom: tab === t ? `2px solid ${C.cyan}` : "2px solid transparent" }}
          >
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 700,
                color: tab === t ? C.textHi : C.textLow,
                textTransform: "capitalize",
              }}
            >
              {t}
            </span>
          </button>
        ))}
      </div>

      {tab === "achievements" && (
        <div className="px-5 grid grid-cols-4 gap-3 mt-5">
          {achievements.map((a, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: `${a.color}1F`,
                  border: `1px solid ${a.color}55`,
                }}
                className="flex items-center justify-center"
              >
                <a.icon size={20} color={a.color} />
              </div>
              <span style={{ fontSize: 9, color: C.textMid, textAlign: "center", fontWeight: 600, whiteSpace: "pre-line" }}>
                {a.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === "matches" && (
        <div className="px-5 flex flex-col gap-2.5 mt-5">
          {matches.map((m, i) => (
            <div key={i} className="rounded-xl p-3 flex items-center justify-between" style={{ background: C.panel, border: `1px solid ${C.panelBorder}` }}>
              <div className="flex items-center gap-2.5">
                <div
                  style={{
                    width: 6,
                    height: 30,
                    borderRadius: 4,
                    background: m.result === "Win" ? C.cyan : "#EF4444",
                  }}
                />
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: C.textHi }}>vs {m.opp}</div>
                  <div style={{ fontSize: 10.5, color: C.textLow }}>{m.game}</div>
                </div>
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: m.result === "Win" ? C.cyan : "#F87171" }}>
                {m.score}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === "stats" && (
        <div className="px-5 mt-5">
          <div className="rounded-xl p-4" style={{ background: C.panel, border: `1px solid ${C.panelBorder}` }}>
            {[
              { label: "K/D Ratio", val: "4.2", pct: 84 },
              { label: "MVP Rate", val: "31%", pct: 31 },
              { label: "Tournaments Won", val: "12", pct: 60 },
            ].map((r, i) => (
              <div key={i} className={i !== 0 ? "mt-4" : ""}>
                <div className="flex items-center justify-between mb-1.5">
                  <span style={{ fontSize: 11.5, color: C.textMid, fontWeight: 600 }}>{r.label}</span>
                  <span style={{ fontSize: 12, color: C.textHi, fontWeight: 800 }}>{r.val}</span>
                </div>
                <div style={{ height: 6, borderRadius: 999, background: "#0B1730", overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${r.pct}%`,
                      background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})`,
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- App shell ---------------- */

export default function StreamXPrototype() {
  const [tab, setTab] = useState("home");
  const [screen, setScreen] = useState("home"); // home | tournaments | tournamentDetail | register | live | profile
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [selectedStream, setSelectedStream] = useState(null);

  const streams = [
    { id: 1, streamer: "Kaze_Rex", game: "Mobile Legends", viewers: "12.4K", title: "Mythic Grind — Road to Glorious", verified: true },
    { id: 2, streamer: "ShadowNyx", game: "Free Fire", viewers: "8.1K", title: "Ranked Solo Vibes", verified: true },
    { id: 3, streamer: "ProdigyGG", game: "Mobile Legends", viewers: "3.7K", title: "Coaching Session Live", verified: false },
  ];
  const tournaments = [
    { id: 1, game: "Mobile Legends: Bang Bang", title: "StreamX Winter Championship", prize: "Rs 500,000", entry: "Rs 500", slots: "42/64", status: "open", date: "July 15, 2026", variant: "blue" },
    { id: 2, game: "Free Fire", title: "Nepal Fire Cup", prize: "Rs 250,000", entry: "Rs 300", slots: "64/64", status: "live", date: "Live Now", variant: "cyan" },
    { id: 3, game: "Mobile Legends: Bang Bang", title: "Rookie Rumble", prize: "Rs 50,000", entry: "Free Entry", slots: "18/32", status: "open", date: "July 22, 2026", variant: "indigo" },
    { id: 4, game: "Free Fire", title: "Kathmandu Kings Invitational", prize: "Rs 120,000", entry: "Rs 200", slots: "64/64", status: "ended", date: "June 28, 2026", variant: "purple" },
  ];
  const creators = [
    { id: 1, name: "Kaze_Rex" },
    { id: 2, name: "ShadowNyx" },
    { id: 3, name: "ProdigyGG" },
    { id: 4, name: "AnjaliRai" },
    { id: 5, name: "TenzinM" },
  ];

  function nav(dest, payload) {
    if (dest === "tournamentDetail") setSelectedTournament(payload);
    if (dest === "live" && payload) setSelectedStream(payload);
    if (dest === "tournaments" || dest === "home" || dest === "live" || dest === "profile") setTab(dest);
    setScreen(dest);
  }

  function goTab(t) {
    setTab(t);
    setScreen(t);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020611",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 12px",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .live-dot { animation: pulse-dot 1.4s ease-in-out infinite; }
        @keyframes pulse-dot { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
        .screen-fade { animation: fadeIn 0.25s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div
        style={{
          width: 390,
          maxWidth: "100%",
          height: 780,
          background: C.navy,
          borderRadius: 40,
          border: "10px solid #0A0F1C",
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <StatusBar />
        <div className="flex-1 overflow-y-auto no-scrollbar screen-fade" key={screen + (selectedTournament?.id || "") }>
          {screen === "home" && (
            <HomeScreen nav={nav} streams={streams} tournaments={tournaments} creators={creators} />
          )}
          {screen === "tournaments" && <TournamentsScreen nav={nav} tournaments={tournaments} />}
          {screen === "tournamentDetail" && selectedTournament && (
            <TournamentDetailScreen
              nav={nav}
              back={() => setScreen("tournaments")}
              tournament={selectedTournament}
              onRegister={(t) => {
                setSelectedTournament(t);
                setScreen("register");
              }}
            />
          )}
          {screen === "register" && selectedTournament && (
            <RegisterScreen
              back={() => setScreen("tournamentDetail")}
              tournament={selectedTournament}
              wallet="Rs 2,450"
            />
          )}
          {screen === "live" && <LiveScreen streams={streams} initial={selectedStream} nav={nav} />}
          {screen === "profile" && <ProfileScreen />}
        </div>
        <BottomNav active={tab} setActive={goTab} />
      </div>
    </div>
  );
}
