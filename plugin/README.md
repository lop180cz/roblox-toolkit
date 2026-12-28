# Roblox Toolkit 2.0.0 — Roblox Studio Plugin

Everything in this plugin is free. There are no PRO/PRO+ gates, subscriptions, logins, or external network requests.

## Included
- Searchable library of 289 Luau examples from the web toolkit.
- Insert selected Script, LocalScript, or ModuleScript into common Roblox services.
- Visual Script Builder with 100 blocks in 10 categories.
- Basic ScreenGui generator for StarterGui.
- Dark dockable Studio interface.

## Install locally
1. Open Roblox Studio.
2. In Explorer, create a **Script** under the **Plugins** folder (or use a local plugin workflow supported by your Studio installation).
3. Open `RobloxToolkitPlugin.lua`, copy its entire contents, and paste into that Script.
4. Save the place. The **Roblox Toolkit** toolbar button should appear in Studio's Plugins tab.

For public distribution, select the plugin Script and use **Plugins → Publish as Plugin**. Follow Roblox Creator Hub's current publishing requirements.

## Important
- Review generated code before running it. Some examples expect named objects or RemoteEvents to already exist.
- Visual Builder combines snippets; it does not guarantee that independently selected snippets form one complete working system.
- The GUI Generator creates a visual starter layout; it does not add game-specific button behavior.
- This is a local Studio plugin; it does not sync web accounts or paid entitlements.
