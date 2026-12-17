# Text to Flowchart (Mermaid & Interactive SVG)

[![Live Demo](https://img.shields.io/badge/Live%20Tool-OnlineFlowchartMaker.com-2563eb)](https://onlineflowchartmaker.com/?utm_source=github&utm_medium=readme)

A lightweight, zero-dependency helper to convert plain-text steps (`->` arrows or bullet lists) into valid [Mermaid](https://mermaid.js.org/) flowchart syntax in JavaScript.

Need a visual **AI text-to-flowchart editor** with drag-and-drop alignment, 5 presentation themes, inline editing, and 4K PNG / editable SVG / PDF export? Try the full hosted tool at **[OnlineFlowchartMaker.com](https://onlineflowchartmaker.com/?utm_source=github&utm_medium=readme)**.

## Quick Links
- [Online Flowchart Maker](https://onlineflowchartmaker.com/) — Free AI text-to-flowchart studio (no sign-up)
- [AI Flowchart Generator](https://onlineflowchartmaker.com/flowchart-generator) — Paste messy SOPs or meeting notes
- [Gantt Chart & Roadmap Generator](https://onlineflowchartmaker.com/gantt-chart-generator) — Horizontal project timelines
- [Org Chart Generator](https://onlineflowchartmaker.com/org-chart-generator) — Balanced team hierarchies

## Usage

```js
import { textToMermaid } from './index.js';

const input = `
User Signs Up -> Email Verified?
Email Verified? -> [Yes] Onboarding Wizard -> Dashboard
Email Verified? -> [No] Resend Magic Link
`;

console.log(textToMermaid(input));
```

## Output

```mermaid
flowchart TD
  n1(["User Signs Up"])
  n2{"Email Verified?"}
  n3["Onboarding Wizard"]
  n4(["Dashboard"])
  n5["Resend Magic Link"]
  n1 --> n2
  n2 -->|Yes| n3
  n3 --> n4
  n2 -->|No| n5
```

## License
MIT
