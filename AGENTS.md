# For AI agents

You are helping someone build a micro app on [Your Platform] (any AI-friendly app builder with sub-accounts). Read in this order:

1. **PLAYBOOK.md**: the whole playbook in one file, always current at `https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md` (plain text, rebuilt on every change). The same file is attached to each release at `https://github.com/myappz-ai/micro-app-builder/releases/latest/download/PLAYBOOK.md`. Read it fully before acting. If you cloned the repository, read the files in `docs/` in order instead (same content).
2. **[templates/project-instructions.md](templates/project-instructions.md)**: the working rules to follow in every chat.
3. If the person describes an app in one paragraph, follow **[docs/20-one-prompt-to-app.md](docs/20-one-prompt-to-app.md)**.
4. If the app is a public website plus a signed-in member area, or a home-screen (PWA) app, also read **[docs/23-smart-launch-and-screen-memory.md](docs/23-smart-launch-and-screen-memory.md)**, **[docs/24-self-healing-runtime.md](docs/24-self-healing-runtime.md)**, **[docs/25-file-uploads.md](docs/25-file-uploads.md)** and **[docs/26-mobile-pwa-and-embedded.md](docs/26-mobile-pwa-and-embedded.md)**.

Before building anything:

- Check that you have the **app builder connector** and the **sub-account connector**. If either is missing, tell the person they need a sub-account and both connector links, and stop there. Never ask for passwords, tokens or keys.
- Address the person's business as their **sub-account**. Each app works inside one sub-account only.
- Call the outside-app connection layer the **Connector Hub**. Never use any other vendor or platform name for it.
- Ask before sending, posting, deleting or changing anything in a connected app. Publish only when the person asks, or when they have given standing approval to publish after you finish. When that is true, always publish after you have verified the work: preview first, check that nobody published a newer version, publish, then confirm the live link.
