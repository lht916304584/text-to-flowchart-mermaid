# OAuth 2.0 Authorization Code Sequence Diagram (Mermaid)

A clean, copy-ready **sequence diagram** showing the standard OAuth 2.0 Authorization Code + PKCE login handshake between Browser, App Backend, and Identity Provider.

```mermaid
sequenceDiagram
  actor User
  participant App as Web App
  participant Auth as OAuth Provider
  participant API as Resource API

  User->>App: Click "Sign in"
  App->>Auth: Redirect with client_id + PKCE challenge
  Auth->>User: Login & Consent Screen
  User->>Auth: Approve Access
  Auth-->>App: Redirect with Authorization Code
  App->>Auth: Exchange Code + PKCE Verifier
  Auth-->>App: Access Token + Refresh Token
  App->>API: GET /me (Bearer Access Token)
  API-->>App: 200 OK User Profile
```

## Edit Visually or Export Clean SVG / PNG
Paste this Mermaid code or describe your own API flow in plain English at [OnlineFlowchartMaker](https://onlineflowchartmaker.com/?utm_source=github&utm_medium=template&utm_campaign=ofm_sequence_oauth2) for instant auto-layout and watermark-free SVG/PNG export.
