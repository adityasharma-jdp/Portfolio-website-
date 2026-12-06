import React from "react";
import { Cpu, Database, FileSpreadsheet, Layers, Smartphone, Terminal } from "lucide-react";

/**
 * Renders an honest, clearly labeled architectural blueprint schematic
 * for projects without live screenshots (FarmPulse AI & Bharat BC App).
 */
export function ProjectBlueprintVisual({
  kind,
}: {
  kind: "farmpulse-blueprint" | "bharat-bc-blueprint";
}) {
  if (kind === "farmpulse-blueprint") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#171717] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(241,241,241,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(241,241,241,0.16) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-3">
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#F1F1F1]">
            System Architecture Schematic · kisan-Setu
          </span>
          <span className="rounded border border-white/20 bg-[#292929] px-2 py-0.5 font-mono-meta text-[10px] text-[#F1F1F1]">
            NO LIVE DEPLOYMENT
          </span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-1 gap-4 py-6 sm:grid-cols-3">
          <div className="rounded-xl border border-white/12 bg-[#080808]/90 p-4">
            <div className="mb-2 flex items-center gap-2 text-[#F1F1F1]">
              <Layers className="h-4 w-4 text-[#777777]" />
              <span className="font-mono-meta text-[11px] uppercase tracking-wider">
                Frontend
              </span>
            </div>
            <p className="text-sm font-medium text-[#F1F1F1]">
              React 18 + TypeScript
            </p>
            <p className="mt-1 text-xs text-[#777777]">
              15 routes · Recharts telemetry · EN / HI portal
            </p>
          </div>

          <div className="rounded-xl border border-white/25 bg-[#292929]/90 p-4">
            <div className="mb-2 flex items-center gap-2 text-[#F1F1F1]">
              <Terminal className="h-4 w-4 text-[#F1F1F1]" />
              <span className="font-mono-meta text-[11px] uppercase tracking-wider">
                FastAPI Core
              </span>
            </div>
            <p className="text-sm font-medium text-[#F1F1F1]">
              26 REST Endpoints
            </p>
            <p className="mt-1 text-xs text-[#F1F1F1]/75">
              Digital twin · Work orders · Alerts · CSV export
            </p>
          </div>

          <div className="rounded-xl border border-white/12 bg-[#080808]/90 p-4">
            <div className="mb-2 flex items-center gap-2 text-[#F1F1F1]">
              <Cpu className="h-4 w-4 text-[#777777]" />
              <span className="font-mono-meta text-[11px] uppercase tracking-wider">
                ML &amp; Schema
              </span>
            </div>
            <p className="text-sm font-medium text-[#F1F1F1]">
              scikit-learn + 12 Tables
            </p>
            <p className="mt-1 text-xs text-[#777777]">
              Random Forest models · Simulated fleet telemetry
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3 font-mono-meta text-[10px] text-[#777777]">
          <span>SOURCE-VERIFIED ARCHITECTURE DIAGRAM</span>
          <span>SYNTHETIC DATASET ONLY</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#171717] p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(241,241,241,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(241,241,241,0.16) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-3">
        <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#F1F1F1]">
          Planned Mobile Architecture · Owner-Reported
        </span>
        <span className="rounded border border-white/20 bg-[#292929] px-2 py-0.5 font-mono-meta text-[10px] text-[#F1F1F1]">
          IN DEVELOPMENT
        </span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-1 gap-4 py-6 sm:grid-cols-3">
        <div className="rounded-xl border border-white/12 bg-[#080808]/90 p-4">
          <div className="mb-2 flex items-center gap-2 text-[#F1F1F1]">
            <Smartphone className="h-4 w-4 text-[#777777]" />
            <span className="font-mono-meta text-[11px] uppercase tracking-wider">
              Client
            </span>
          </div>
          <p className="text-sm font-medium text-[#F1F1F1]">
            Flutter + Dart
          </p>
          <p className="mt-1 text-xs text-[#777777]">
            Collection ledger · Hindi / Devanagari support
          </p>
        </div>

        <div className="rounded-xl border border-white/25 bg-[#292929]/90 p-4">
          <div className="mb-2 flex items-center gap-2 text-[#F1F1F1]">
            <Database className="h-4 w-4 text-[#F1F1F1]" />
            <span className="font-mono-meta text-[11px] uppercase tracking-wider">
              Backend
            </span>
          </div>
          <p className="text-sm font-medium text-[#F1F1F1]">
            Supabase
          </p>
          <p className="mt-1 text-xs text-[#F1F1F1]/75">
            Member tracking · Due-date schedules
          </p>
        </div>

        <div className="rounded-xl border border-white/12 bg-[#080808]/90 p-4">
          <div className="mb-2 flex items-center gap-2 text-[#F1F1F1]">
            <FileSpreadsheet className="h-4 w-4 text-[#777777]" />
            <span className="font-mono-meta text-[11px] uppercase tracking-wider">
              Receipts
            </span>
          </div>
          <p className="text-sm font-medium text-[#F1F1F1]">
            PDF Generation Scope
          </p>
          <p className="mt-1 text-xs text-[#777777]">
            White &amp; blue receipt layout · Data export
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3 font-mono-meta text-[10px] text-[#777777]">
        <span>CONCEPTUAL SPEC · NO MEMBER DATA SHOWN</span>
        <span>PERSONAL / FAMILY BUILD</span>
      </div>
    </div>
  );
}
