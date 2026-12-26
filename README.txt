ROBLOX TOOLKIT 0.3.0
====================

NOVINKY 0.3.0
- Online kontrola dostupnosti nové verze.
- Verze aplikace se kontroluje přes version.json.
- Verzionovaná cache Service Workeru pro webovou instalaci.
- Aktualizace se načítají z GitHub Pages bez ručního stahování ZIPu.

FUNKCE
- Leaderstats Editor: IntValue, NumberValue, StringValue, BoolValue.
- Viditelné a skryté statistiky.
- Generování serverového Lua skriptu.
- Volitelné ukládání přes DataStoreService.
- Čeština / angličtina.
- Knihovna ukázkových skriptů.

ZAPNUTÍ WEBU
1. Otevři repository: https://github.com/lop180cz/roblox-toolkit
2. Jdi do Settings > Pages.
3. V části Build and deployment nastav Source na GitHub Actions.
4. Otevři Actions a počkej na dokončení workflow "Deploy Roblox Toolkit to GitHub Pages".
5. Web bude dostupný na:
   https://lop180cz.github.io/roblox-toolkit/

AKTUALIZACE
- Další změny se nahrají do větve main.
- GitHub Actions automaticky znovu nasadí web.
- Online kontrola v aplikaci zjišťuje version.json.
- Uživatelé musí web otevřít přes HTTPS GitHub Pages; samotný soubor file:// nepodporuje Service Worker ani plnohodnotné online aktualizace.

DŮLEŽITÉ PRO ROBLOX STUDIO
1. Vlož vygenerovaný kód jako Script do ServerScriptService.
2. Pro DataStore publikuj hru a povol Game Settings > Security > Enable Studio Access to API Services pro testování.
3. Roblox zobrazuje statistiky pouze ze složky pojmenované přesně leaderstats.
4. DataStore vzor je potřeba otestovat před nasazením do živé hry.
