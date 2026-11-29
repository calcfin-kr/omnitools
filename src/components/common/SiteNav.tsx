import React from "react";
import { SITE_PAGES } from "../../utils/routes";

export const SiteNav: React.FC<{ className?: string }> = ({ className = "" }) => (
  <nav aria-label="사이트 메뉴" className={`flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-600 ${className}`}>
    {SITE_PAGES.map((page) => (
      <a key={page.href} href={page.href} className="hover:text-indigo-600 hover:underline">
        {page.label}
      </a>
    ))}
  </nav>
);
