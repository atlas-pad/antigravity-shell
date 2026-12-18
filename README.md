# antigravity-shell

[![npm version](https://img.shields.io/npm/v/@atlas-pad/antigravity-shell?color=1f4d3a)](https://www.npmjs.com/package/@atlas-pad/antigravity-shell) [![License: MIT](https://img.shields.io/badge/License-MIT-ffdc4a.svg)](./LICENSE) [![Live Demo](https://img.shields.io/badge/Live_Demo-atlaspad.ai-1f4d3a)](https://atlaspad.ai) [![Discord](https://img.shields.io/badge/Discord-Join-5865F2)](https://discord.gg/yRRkJKAUc)

Standalone, interactive **Antigravity-style** dark obsidian desktop demo shell for React.

Showcase your web app, MCP App side panel, or agent workflow inside an Antigravity-inspired desktop shell right on your landing page or docs—zero backend and zero live LLM calls required.

## Install

```bash
npm install antigravity-shell lucide-react
```

## Quick Start

```tsx
import { useRef, useState } from "react";
import { AntigravityShell, AntigravityToolRow } from "@atlas-pad/antigravity-shell";
import "@atlas-pad/antigravity-shell/style.css";

export function Demo() {
  const messagesRef = useRef<HTMLDivElement>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobilePane, setMobilePane] = useState<"chat" | "board">("chat");

  return (
    <AntigravityShell
      sectionId="demo"
      headingId="demo-heading"
      chrome={{
        automations: "Automations",
        threads: "Threads",
        now: "now",
        settings: "Settings",
        updating: "Updating...",
      }}
      threads={[{ id: "t1", title: "Plan Q3 launch", active: true }]}
      chatTitle="Plan Q3 launch"
      folderName="my-app"
      panelOpen={panelOpen}
      sidebarCollapsed={collapsed}
      onSidebarCollapsedChange={setCollapsed}
      mobilePane={mobilePane}
      onMobilePaneChange={setMobilePane}
      messagesRef={messagesRef}
      messages={<AntigravityToolRow summary="Opened live preview" done />}
      composerState="ready"
      composerContent="Compare the two pricing layouts side by side."
      onSend={() => setPanelOpen(true)}
      atlasTabs={[{ id: "preview", brand: "MyApp", title: "Pricing", active: true }]}
      atlasStageContent={<div>Your interactive React app goes here</div>}
    />
  );
}
```

## Disclaimer

`antigravity-shell` is an independent open-source UI component inspired by modern agentic desktop interfaces. It is not affiliated with or endorsed by Google.

## License

MIT
