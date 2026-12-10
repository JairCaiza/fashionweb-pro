import { Sparkles } from "lucide-react";

import { brandConfig } from "../../config/brand.config";

export default function AnnouncementBar() {
  return (
    <div className="bg-primary px-4 py-2.5 text-white">
      <div className="flex items-center justify-center gap-2">
        <Sparkles size={14} className="shrink-0" aria-hidden="true" />

        <p className="text-center text-[10px] font-semibold tracking-[0.2em] sm:text-xs">
          {brandConfig.announcement}
        </p>
      </div>
    </div>
  );
}
