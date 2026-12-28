# Roblox Toolkit 2.1.0 — Roblox Studio Plugin

Everything in this plugin is free. There are no PRO/PRO+ gates, subscriptions, logins, or external network requests.

## Included
- Searchable library of 289 Luau examples from the web toolkit.
- Insert selected Script, LocalScript, or ModuleScript into common Roblox services.
- Visual Script Builder with 100 blocks in 10 categories.
- UI Designer with live preview, five templates (main menu, shop, settings, HUD, notification), five color palettes, editable text fields, and one-click ScreenGui insertion into StarterGui.
- MapFlow: generate modular road/path segments between selected BasePart markers, with adjustable width, thickness, segment length, and material/color.
- Dark dockable Studio interface with dedicated MapFlow and UI Designer pages.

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
- UI Designer inserts a responsive starter ScreenGui with editable labels and buttons; it does not invent game-specific button behavior or purchase logic.
- MapFlow uses the selected BaseParts as route markers in selection order. It replaces the previous `Workspace/MapFlow_Generated` folder when generating a new route; use Undo if you want to revert.
- This is a local Studio plugin; it does not sync web accounts or paid entitlements.
