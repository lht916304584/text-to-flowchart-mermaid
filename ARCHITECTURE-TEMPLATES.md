# System Architecture & Workflow Flowchart Templates (Mermaid)

Ready-to-paste Mermaid flowcharts for engineering specs, onboarding docs, and product reviews. Paste any snippet directly into **[OnlineFlowchartMaker.com](https://onlineflowchartmaker.com/?utm_source=github&utm_medium=template&utm_campaign=arch_templates)** to edit visually and export watermark-free 2× PNG or PDF with zero signup.

## 1. SaaS Checkout & Webhook Fulfillment Flow
```mermaid
flowchart TD
  A[User clicks Upgrade] --> B[Create Pending Order in D1]
  B --> C[Redirect to Hosted Checkout]
  C --> D{Payment Succeeded?}
  D -- Yes --> E[Verify Webhook Signature]
  E --> F[Idempotent Unlock Pro Entitlement]
  D -- No --> G[Keep Free Tier & Log Retry]
```

## 2. Microservice API Gateway & Cache-Aside Pattern
```mermaid
flowchart LR
  C[Client] --> GW[Edge API Gateway]
  GW --> R{Cache Hit?}
  R -- Yes --> C
  R -- No --> S[Origin Service]
  S --> DB[(Primary DB)]
  DB --> S --> GW --> C
```

## 3. Incident Response Escalation Flowchart
```mermaid
flowchart TD
  A[Alert Triggered] --> B{Severity P0/P1?}
  B -- Yes --> C[Page On-Call & Open Incident Channel]
  C --> D[Mitigate / Rollback]
  D --> E[Write Blameless Postmortem]
  B -- No --> F[Log Ticket for Next Sprint]
```
