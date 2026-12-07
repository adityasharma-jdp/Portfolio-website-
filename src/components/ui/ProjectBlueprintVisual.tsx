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
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFFFF] p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(147,101,232,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(147,101,232,0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between border-b border-[#111111]/12 pb-3">
          <span className="font-mono-meta text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111]">
            System Architecture · kisan-Setu
          </span>
          <span className="rounded-full border border-[#9365E8]/40 bg-[#9365E8]/12 px-2.5 py-0.5 font-mono-meta text-[10px] font-medium text-[#4B239C]">
            PROTOTYPE · NOT DEPLOYED
          </span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-1 gap-3 py-5 sm:grid-cols-3">
          <div className="rounded-xl border border-[#111111]/12 bg-[#FAFAFA] p-3.5">
            <div className="mb-1.5 flex items-center gap-2 text-[#9365E8]">
              <Layers className="h-4 w-4" />
              <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
                Frontend
              </span>
            </div>
            <p className="text-xs font-semibold text-[#111111]">
              React 18 + TypeScript
            </p>
            <p className="mt-1 text-[11px] text-[#555555]">
              15 routes · Recharts · EN/HI
            </p>
          </div>

          <div className="rounded-xl border border-[#9365E8]/35 bg-[#9365E8]/[0.07] p-3.5">
            <div className="mb-1.5 flex items-center gap-2 text-[#9365E8]">
              <Terminal className="h-4 w-4" />
              <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
                FastAPI Core
              </span>
            </div>
            <p className="text-xs font-semibold text-[#111111]">
              26 REST Endpoints
            </p>
            <p className="mt-1 text-[11px] text-[#555555]">
              Digital twin · Alerts · CSV
            </p>
          </div>

          <div className="rounded-xl border border-[#111111]/12 bg-[#FAFAFA] p-3.5">
            <div className="mb-1.5 flex items-center gap-2 text-[#9365E8]">
              <Cpu className="h-4 w-4" />
              <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
                ML &amp; Schema
              </span>
            </div>
            <p className="text-xs font-semibold text-[#111111]">
              scikit-learn + 12 Tables
            </p>
            <p className="mt-1 text-[11px] text-[#555555]">
              Simulated fleet telemetry
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/12 pt-3 font-mono-meta text-[10px] text-[#555555]">
          <span>SOURCE-VERIFIED ARCHITECTURE</span>
          <span>SYNTHETIC DATA ONLY</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFFFF] p-5 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,223,112,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,223,112,0.35) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative z-10 flex items-center justify-between border-b border-[#111111]/12 pb-3">
        <span className="font-mono-meta text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111]">
          Mobile Architecture · Owner-Reported
        </span>
        <span className="rounded-full border border-[#111111]/20 bg-[#FFF7D6] px-2.5 py-0.5 font-mono-meta text-[10px] font-medium text-[#111111]">
          IN DEVELOPMENT
        </span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-1 gap-3 py-5 sm:grid-cols-3">
        <div className="rounded-xl border border-[#111111]/12 bg-[#FAFAFA] p-3.5">
          <div className="mb-1.5 flex items-center gap-2 text-[#9365E8]">
            <Smartphone className="h-4 w-4" />
            <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
              Client
            </span>
          </div>
          <p className="text-xs font-semibold text-[#111111]">
            Flutter + Dart
          </p>
          <p className="mt-1 text-[11px] text-[#555555]">
            BC ledger · Hindi font
          </p>
        </div>

        <div className="rounded-xl border border-[#9365E8]/35 bg-[#9365E8]/[0.07] p-3.5">
          <div className="mb-1.5 flex items-center gap-2 text-[#9365E8]">
            <Database className="h-4 w-4" />
            <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
              Backend
            </span>
          </div>
          <p className="text-xs font-semibold text-[#111111]">
            Supabase
          </p>
          <p className="mt-1 text-[11px] text-[#555555]">
            Member &amp; due-date sync
          </p>
        </div>

        <div className="rounded-xl border border-[#111111]/12 bg-[#FAFAFA] p-3.5">
          <div className="mb-1.5 flex items-center gap-2 text-[#9365E8]">
            <FileSpreadsheet className="h-4 w-4" />
            <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
              Receipts
            </span>
          </div>
          <p className="text-xs font-semibold text-[#111111]">
            PDF Receipt Scope
          </p>
          <p className="mt-1 text-[11px] text-[#555555]">
            White &amp; blue layout
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/12 pt-3 font-mono-meta text-[10px] text-[#555555]">
        <span>CONCEPTUAL SPEC · NO MEMBER DATA</span>
        <span>FAMILY BUILD IN PROGRESS</span>
      </div>
    </div>
  );
}
