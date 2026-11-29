---
title: "Server Application Framework"
description: "Sword is an asynchronous, modular Rust framework for server applications: web, Socket.IO, gRPC, events and jobs. It includes dependency injection, interceptors and reusable layers."
keywords:
  [
    "sword framework",
    "rust server framework",
    "grpc",
    "socket.io",
    "events",
    "jobs",
    "dependency injection",
    "axum",
    "tokio",
  ]

layout: home

hero:
  text: "The Server-side Application Framework"
  tagline: Progressive, modular and opinionated
  image:
    light:
      src: /logo-new-dark.png
      alt: Sword Logo
    dark:
      src: /logo-new.png
      alt: Sword Logo

  actions:
    - theme: brand
      text: What is Sword?
      link: /en/0.7/introduction/
    - theme: alt
      text: Getting Started
      link: /en/0.7/introduction/getting-started
    - theme: alt
      text: GitHub
      link: "https://github.com/sword-web/"
---

## Why Sword?

- **Async by default**: built on the Tokio ecosystem.
- **Modular**: modules and dependency injection as first-class citizens.
- **Web, Socket.IO, and gRPC**: one framework for all your APIs.
- **Scheduled jobs**: cron, repeated, and one-shot background tasks.
- **Batteries included**: built-in support for validation, standardized error handling, TOML-based configuration, and more.

## Quick start

Clone the repository and run the `web` example to see Sword in action:

```bash
git clone https://github.com/sword-web/sword.git
cd sword/examples/web
cargo run
```

The API listens on `http://localhost:8081/api`, and the bundled browser client is at
`http://localhost:8081/api/static/`.

<div class="sword-cta">
<h2>Ready to build with Sword?</h2>
<div class="sword-cta-actions">
<a class="sword-cta-btn brand" href="/en/0.7/introduction/getting-started">Get Started</a>
<a class="sword-cta-btn alt" href="https://github.com/sword-web">Star on GitHub</a>
</div>
</div>
