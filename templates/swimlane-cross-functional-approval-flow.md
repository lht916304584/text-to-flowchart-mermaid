# Cross-Functional Swimlane Approval Flowchart Template (Mermaid)

A ready-to-edit **swimlane diagram** (cross-functional flowchart) for purchase requests, legal review, and finance sign-off across 3 departments.

```mermaid
flowchart TD
  subgraph Requester["Team / Requester"]
    A([Submit Request Form]) --> B[Attach Vendor Quote]
    B --> C{Budget > $2,500?}
  end

  subgraph Manager["Department Lead"]
    C -- No --> D[Quick Approve]
    C -- Yes --> E[Review Scope & ROI]
    E --> F{Approved?}
    F -- No --> G([Return with Comments])
  end

  subgraph Finance["Finance & Procurement"]
    D --> H[Issue PO Number]
    F -- Yes --> I[Compliance & Tax Check]
    I --> H
    H --> J([Payment Scheduled])
  end
```

## Edit Visually or Export Clean SVG / PNG
Paste this template directly into [OnlineFlowchartMaker](https://onlineflowchartmaker.com/?utm_source=github&utm_medium=template&utm_campaign=ofm_swimlane_flow) to customize swimlane colors, auto-layout from plain English, and export watermark-free SVG/PNG files in the browser.
