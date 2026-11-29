import React, { useEffect, useRef } from "react";
import { Info, ShieldCheck } from "lucide-react";

interface AdSenseBannerProps {
  slotId?: string;
  format?: "auto" | "horizontal" | "rectangle" | "banner";
  className?: string;
  label?: string;
}

export const AdSenseBanner: React.FC<AdSenseBannerProps> = ({
  slotId,
  format = "horizontal",
  className = "",
  label = "스폰서 광고",
}) => {
  const adRef = useRef<HTMLDivElement | null>(null);
  const adsenseClientId =
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_ADSENSE_CLIENT_ID || "ca-pub-9570087715213390";
  const isAdSenseConfigured = Boolean(slotId && adsenseClientId.startsWith("ca-pub-"));

  useEffect(() => {
    if (isAdSenseConfigured && window) {
      try {
        // Load AdSense script dynamically if not yet added
        const scriptId = "google-adsense-script";
        if (!document.getElementById(scriptId)) {
          const script = document.createElement("script");
          script.id = scriptId;
          script.async = true;
          script.crossOrigin = "anonymous";
          script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`;
          document.head.appendChild(script);
        }

        // Push ad call
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (err) {
        console.warn("AdSense push initialization error:", err);
      }
    }
  }, [isAdSenseConfigured, adsenseClientId]);

  // 광고 단위(슬롯) ID가 없으면 빈 광고 상자를 표시하지 않습니다.
  if (!isAdSenseConfigured) return null;

  return (
    <div className={`w-full my-6 select-none ${className}`}>
      {/* Top Header Badge required by Google AdSense policy */}
      <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1 px-1">
        <span className="font-semibold uppercase tracking-wider flex items-center gap-1 text-slate-400">
          <Info className="w-2.5 h-2.5" />
          <span>{label}</span>
        </span>
        <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
          <ShieldCheck className="w-2.5 h-2.5 text-slate-400" />
          <span>Google AdSense</span>
        </span>
      </div>

      {/* Real Google AdSense Unit */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 min-h-[90px] flex items-center justify-center">
        <ins
          className="adsbygoogle"
          style={{ display: "block", textAlign: "center" }}
          data-ad-client={adsenseClientId}
          data-ad-slot={slotId}
          data-ad-format={format === "horizontal" ? "horizontal" : "auto"}
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
};
