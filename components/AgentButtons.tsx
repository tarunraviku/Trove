"use client";

import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const agents = [
  { label: "Open in ACBuy", url: "https://www.acbuy.com" },
  { label: "Open in CSSBuy", url: "https://www.cssbuy.com" }
];

export function AgentButtons({ originalUrl }: { originalUrl: string }) {
  async function openAgent(url: string) {
    await navigator.clipboard?.writeText(originalUrl);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Button asChild>
        <a href={originalUrl} target="_blank" rel="noreferrer">
          <ExternalLink className="h-4 w-4" />
          Open Original Link
        </a>
      </Button>
      {agents.map((agent) => (
        <Button key={agent.url} type="button" variant="outline" onClick={() => openAgent(agent.url)}>
          {agent.label}
        </Button>
      ))}
    </div>
  );
}
