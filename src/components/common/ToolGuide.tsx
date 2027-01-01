import React from "react";
import { GUIDES } from "../../data/guides";
import { GUIDE_EXTRAS } from "../../data/guideExtras";

export const ToolGuide: React.FC<{ toolId: string }> = ({ toolId }) => {
  const guide = GUIDES[toolId];
  if (!guide) return null;
  const extra = GUIDE_EXTRAS[toolId];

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
      {extra && (
        <>
          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">{extra.exampleTitle}</h2>
            <p>{extra.exampleText}</p>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={extra.exampleTitle}>
              <table className="w-full text-left text-xs break-keep">
                <thead>
                  <tr>
                    {extra.table[0].map((cell) => (
                      <th key={cell} scope="col" className="py-2 pr-4 font-semibold text-slate-800 border-b border-slate-300">{cell}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {extra.table.slice(1).map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) => (
                        <td key={c} className="py-2 pr-4 border-b border-slate-100">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{extra.exampleNote}</p>
          </section>
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">이럴 때는 이렇게</h2>
            {extra.tips.map((tip) => (
              <div key={tip.title} className="space-y-1">
                <h3 className="font-semibold text-slate-800">{tip.title}</h3>
                <p>{tip.text}</p>
              </div>
            ))}
            {extra.links?.map((link) => (
              <p key={link.href}>
                <a href={link.href} className="text-indigo-600 underline">{link.label}</a>
              </p>
            ))}
          </section>
        </>
      )}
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
