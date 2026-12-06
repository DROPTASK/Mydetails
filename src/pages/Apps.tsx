import { Link } from "react-router-dom";
import { Terminal, HardDrive, Gamepad2, ArrowRight, Sparkles, Code2 } from "lucide-react";
import { AssetList } from "./AssetList";
import { sfxClick } from "../lib/sound";

export function Apps() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Featured Core Built-in Applications */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--accent)]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
            Built-in Web Utilities &amp; Systems
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* Strategy Builder (12th) Card */}
          <Link
            to="/apps/strategy-builder"
            onClick={sfxClick}
            className="surface-elevated p-4 rounded-2xl border-2 border-[var(--ink)]/40 hover:border-[var(--accent)] hover:shadow-lg transition-all flex flex-col justify-between group relative overflow-hidden bg-[var(--surface)]"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[var(--surface-2)] text-[var(--ink)] border border-[var(--hairline)] flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm">
                  12th Board Strategy
                </span>
              </div>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-[var(--ink)] group-hover:underline transition-colors">
                    Strategy Builder (12th)
                  </h3>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--hairline)] shrink-0">
                    CBSE 2025-26
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)] mt-1 line-clamp-2 leading-snug">
                  Datewise chapter studying play, school attendance, holidays &amp; self-leave tracker, syllabus PDFs, and dynamic backlog recalculator.
                </p>
              </div>
            </div>

            <div className="pt-3 mt-2 border-t border-[var(--hairline)] flex items-center justify-between text-xs font-semibold text-[var(--ink)]">
              <span>Open Study Planner</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* Python Interpreter Card */}
          <Link
            to="/apps/python"
            onClick={sfxClick}
            className="surface-elevated p-4 rounded-2xl border border-[var(--hairline)] hover:border-[var(--accent)]/60 hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[var(--surface-2)] text-[var(--ink)] border border-[var(--hairline)] flex items-center justify-center">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-[var(--ink)] group-hover:underline transition-colors">
                    Python Interpreter
                  </h3>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--hairline)] shrink-0">
                    CPython WASM
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)] mt-1 line-clamp-2 leading-snug">
                  In-browser Python 3.12 runner with script editor, interactive REPL shell, and math algorithms.
                </p>
              </div>
            </div>

            <div className="pt-3 mt-2 border-t border-[var(--hairline)] flex items-center justify-between text-xs font-semibold text-[var(--ink)]">
              <span>Launch IDE</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* Projects File Explorer Card */}
          <Link
            to="/projects"
            onClick={sfxClick}
            className="surface-elevated p-4 rounded-2xl border border-[var(--hairline)] hover:border-[var(--accent)]/60 hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[var(--surface-2)] text-[var(--ink)] border border-[var(--hairline)] flex items-center justify-center">
                <HardDrive className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-[var(--ink)] group-hover:underline transition-colors">
                    Projects Explorer
                  </h3>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--hairline)] shrink-0">
                    Filesystem
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)] mt-1 line-clamp-2 leading-snug">
                  Computer path virtual file system. Browse source repositories, code samples, notes, and uploaded files.
                </p>
              </div>
            </div>

            <div className="pt-3 mt-2 border-t border-[var(--hairline)] flex items-center justify-between text-xs font-semibold text-[var(--ink)]">
              <span>Browse Path</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 8-Ball Pool Card */}
          <Link
            to="/games/8ball-pool"
            onClick={sfxClick}
            className="surface-elevated p-4 rounded-2xl border border-[var(--hairline)] hover:border-[var(--accent)]/60 hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[var(--surface-2)] text-[var(--ink)] border border-[var(--hairline)] flex items-center justify-center">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-[var(--ink)] group-hover:underline transition-colors">
                    8-Ball Pool
                  </h3>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--hairline)] shrink-0">
                    Canvas Physics
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)] mt-1 line-clamp-2 leading-snug">
                  Classic billiards simulation with realistic ball collisions, spin control, and Player vs AI.
                </p>
              </div>
            </div>

            <div className="pt-3 mt-2 border-t border-[var(--hairline)] flex items-center justify-between text-xs font-semibold text-[var(--ink)]">
              <span>Play Now</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </div>

      {/* Published Portfolio Web Applications */}
      <AssetList type="app" title="Curated Applications" empty="No additional external apps published yet. Add them in admin." />
    </div>
  );
}
