# Roblox Toolkit 2.0.0 — Roblox Studio Plugin

Everything in this plugin is free. There are no PRO/PRO+ gates, subscriptions, logins, or external network requests.

## Included
- Searchable library of 289 Luau examples from the web toolkit.
- Insert selected Script, LocalScript, or ModuleScript into common Roblox services.
- Visual Script Builder with 100 blocks in 10 categories.
- Basic ScreenGui generator for StarterGui.
- Dark dockable Studio interface.

## Install as a local plugin
1. Open Roblox Studio and enable **Plugin Debugging Enabled** in Studio Settings if you want to debug/reload it.
2. In Explorer, insert a **Script** inside **ServerStorage** and name it RobloxToolkit.
3. Open RobloxToolkitPlugin.lua from this repository, copy its entire contents, and paste it into that Script.
4. Select the Script in Explorer.
5. In Studio's **Plugins** menu, choose **Save as Local Plugin** and confirm **Save**.
6. The plugin should appear in Studio's Plugins toolbar. You can now delete the temporary Script from ServerStorage.

Official Roblox instructions: https://create.roblox.com/docs/studio/plugins

## Important
- Review generated code before running it. Some examples expect named objects or RemoteEvents to already exist.
- Visual Builder combines snippets; it does not guarantee that independently selected snippets form one complete working system.
- The GUI Generator creates a visual starter layout; it does not add game-specific button behavior.
- This is a local Studio plugin; it does not sync web accounts or paid entitlements.
