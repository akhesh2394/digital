"use client";

import { ReactNode, useMemo, useState } from "react";

export type Tab = { id: string; label: string; content: ReactNode };

export default function Tabs({ tabs, initialId }: { tabs: Tab[]; initialId?: string }) {
  const first = useMemo(() => initialId ?? tabs[0]?.id, [initialId, tabs]);
  const [active, setActive] = useState(first);

  const activeTab = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 border-b pb-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={[
              "rounded-full px-3 py-1 text-sm transition",
              t.id === active ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-800 hover:bg-slate-200",
            ].join(" ")}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="pt-4">{activeTab?.content}</div>
    </div>
  );
}
