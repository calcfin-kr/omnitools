import React from "react";
import { GUIDES } from "../../data/guides";

export const ToolGuide: React.FC<{ toolId: string }> = ({ toolId }) => {
  const guide = GUIDES[toolId];
  if (!guide) return null;

  return (
    <article className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6 text-sm leading-relaxed text-slate-600">
      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">이 도구는</h2>
        <p>{guide.intro}</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">사용 방법</h2>
        <ol className="list-decimal pl-5 space-y-1">
          {guide.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">계산 기준과 주의할 점</h2>
        <ul className="list-disc pl-5 space-y-1">
          {guide.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">자주 묻는 질문</h2>
        {guide.faq.map((item) => (
          <div key={item.q} className="space-y-1">
            <h3 className="font-semibold text-slate-800">{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>
    </article>
  );
};
