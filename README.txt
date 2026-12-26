ROBLOX TOOLKIT 0.2.0
--------------------
Novinky:
- Leaderstats Editor
- Přidávání, přejmenování a mazání statistik
- Typy IntValue, NumberValue, StringValue a BoolValue
- Viditelné statistiky v leaderstats
- Skryté statistiky v PlayerData
- Generování serverového Lua skriptu
- Volitelné ukládání přes DataStoreService
- Automatické ukládání, načítání a ukládání při odchodu hráče
- Čeština / angličtina

SPUŠTĚNÍ:
1. Rozbal ZIP.
2. Otevři složku ve VS Code.
3. Otevři index.html přes Live Server.

POUŽITÍ V ROBLOX STUDIU:
1. V editoru nastav statistiky.
2. Klikni na Vygenerovat Lua skript.
3. Zkopíruj kód.
4. V Roblox Studiu vlož nový Script do ServerScriptService.
5. Hru publikuj. Pro testování DataStore v Studiu zapni Game Settings > Security > Enable Studio Access to API Services.

DŮLEŽITÉ:
- Roblox zobrazuje statistiky jen z Folderu pojmenovaného přesně "leaderstats".
- Skryté statistiky se vytváří ve složce PlayerData na serveru a nejsou v player listu.
- Skript je generátor základního vzoru. Před nasazením do živé hry ho otestuj.
- DataStore má limity a SetAsync může při souběžném ukládání přepsat novější data; pro pokročilou produkční hru lze později přidat UpdateAsync, retry/backoff a session locking.
- Jde o frontend bez účtů, databáze webu a plateb.
