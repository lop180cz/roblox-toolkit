const translations = {
cs:{
workspace:"PRACOVNÍ PROSTOR",home:"Přehled",library:"Knihovna",tools:"Nástroje",favorites:"Oblíbené",settings:"Nastavení",freePlan:"Bezplatný účet",allSystems:"Vše běží",upgrade:"Pro verze ↗",creatorWorkspace:"TVŮJ TVŮRČÍ PROSTOR",heroTitle:"Vytvářej víc.",heroAccent:"Bez zbytečné práce.",heroText:"Jedno místo pro Roblox vývoj, užitečné nástroje a vlastní skripty. Tohle je začátek.",openEditor:"Otevřít Leaderstats Editor",exploreLibrary:"Prozkoumat knihovnu",quickAccess:"RYCHLÝ PŘÍSTUP",startHere:"Začni tady",leaderstatsDesc:"Vytvářej statistiky a ukládání dat bez ručního psaní.",scriptLibrary:"Knihovna skriptů",scriptLibraryDesc:"Ukázky a užitečné kódy na jednom místě.",devTools:"Vývojářské nástroje",devToolsDesc:"Malé pomocníky pro každodenní práci.",buildingTogether:"Tohle je teprve začátek.",buildingText:"Platformu budeme stavět postupně. Další funkce přibudou podle tvých nápadů.",editorIntro:"Nastav statistiky, viditelnost a ukládání. Potom vygeneruj hotový serverový Lua skript.",configuration:"NASTAVENÍ",statsSettings:"Nastavení statistik",folderName:"Název viditelné složky",folderHint:"Aby Roblox zobrazoval statistiky v hráčském leaderboardu, složka se musí jmenovat přesně leaderstats.",enableSaving:"Ukládat data",enableSavingHint:"Načíst a uložit statistiky přes DataStoreService",storeName:"Název DataStore",autosave:"Automatické ukládání (sekundy)",addDefault:"Vytvořit statistiky při prvním připojení",addDefaultHint:"Výchozí hodnoty použité, pokud hráč nemá uložená data",generateCode:"Vygenerovat Lua skript →",yourStats:"TVOJE STATISTIKY",statistics:"Statistiky",addStat:"Přidat statistiku",statName:"Název",type:"Typ",defaultValue:"Výchozí hodnota",visibility:"Viditelnost",visibilityNote:"Viditelné statistiky se vytvoří ve složce leaderstats. Skryté statistiky se uloží do PlayerData a nebudou v Roblox leaderboardu.",generatedScript:"Vygenerovaný skript",copyCode:"Kopírovat kód",studioSetupTitle:"Před použitím v Roblox Studiu",studioSetupText:"Vlož skript jako Script do ServerScriptService. Hru publikuj a v Game Settings → Security povol Enable Studio Access to API Services pro testování v Studiu. DataStore testuj opatrně; testovací a živá data mohou být oddělená.",libraryIntro:"Přehled ukázkových skriptů. Vyber položku a zobraz její kód.",searchPlaceholder:"Hledat skript...",toolsIntro:"Základní místo pro budoucí vývojářské pomocníky.",comingSoon:"Připravujeme – brzy přidáme.",favoritesIntro:"Tady budou tvoje uložené skripty a nástroje.",nothingSaved:"Zatím tu nic není",nothingSavedDesc:"Až přidáme ukládání oblíbených položek, najdeš je tady.",settingsIntro:"Uprav si základní nastavení platformy.",languageSetting:"Jazyk rozhraní",languageDesc:"Vyber jazyk, ve kterém chceš platformu používat.",about:"O projektu",madeForCreators:"Vytvořeno pro tvůrce.",copied:"Kód zkopírován!",copyFailed:"Kopírování se nepodařilo.",noResults:"Nic jsme nenašli.",chooseScript:"Vyber skript",visible:"Viditelné",hidden:"Skryté",remove:"Odebrat",newStat:"Nová statistika",visibleFolder:"Viditelná složka",hiddenFolder:"Skrytá složka",needStat:"Přidej alespoň jednu statistiku.",invalidName:"Použij název složky bez mezer a speciálních znaků.",storeRequired:"Zadej název DataStore.",generated:"Skript byl vygenerován."},
en:{
workspace:"WORKSPACE",home:"Dashboard",library:"Library",tools:"Tools",favorites:"Favorites",settings:"Settings",freePlan:"Free account",allSystems:"All systems normal",upgrade:"Go Pro ↗",creatorWorkspace:"YOUR CREATOR WORKSPACE",heroTitle:"Create more.",heroAccent:"Skip the busywork.",heroText:"One place for Roblox development, useful tools and your own scripts. This is just the beginning.",openEditor:"Open Leaderstats Editor",exploreLibrary:"Explore library",quickAccess:"QUICK ACCESS",startHere:"Start here",leaderstatsDesc:"Build stats and data saving without writing everything by hand.",scriptLibrary:"Script library",scriptLibraryDesc:"Examples and useful code in one place.",devTools:"Developer tools",devToolsDesc:"Small helpers for your everyday workflow.",buildingTogether:"This is only the beginning.",buildingText:"We will build the platform step by step. New features will follow your ideas.",editorIntro:"Configure stats, visibility and saving. Then generate a complete server-side Lua script.",configuration:"CONFIGURATION",statsSettings:"Statistics settings",folderName:"Visible folder name",folderHint:"For Roblox to show stats in the player list, the folder must be named exactly leaderstats.",enableSaving:"Save data",enableSavingHint:"Load and save stats using DataStoreService",storeName:"DataStore name",autosave:"Autosave interval (seconds)",addDefault:"Create stats on first join",addDefaultHint:"Default values used when the player has no saved data",generateCode:"Generate Lua script →",yourStats:"YOUR STATS",statistics:"Statistics",addStat:"Add statistic",statName:"Name",type:"Type",defaultValue:"Default value",visibility:"Visibility",visibilityNote:"Visible stats are created inside leaderstats. Hidden stats are stored in PlayerData and do not appear in the Roblox player list.",generatedScript:"Generated script",copyCode:"Copy code",studioSetupTitle:"Before using in Roblox Studio",studioSetupText:"Insert the script as a Script inside ServerScriptService. Publish the game and enable Studio Access to API Services in Game Settings → Security for Studio testing. Test DataStores carefully; test and live data may be separate.",libraryIntro:"Browse example scripts. Select an item to view its code.",searchPlaceholder:"Search scripts...",toolsIntro:"A home for future developer utilities.",comingSoon:"In development – coming soon.",favoritesIntro:"Your saved scripts and tools will appear here.",nothingSaved:"Nothing here yet",nothingSavedDesc:"Your saved favorites will appear here once that feature is added.",settingsIntro:"Adjust the basic platform settings.",languageSetting:"Interface language",languageDesc:"Choose the language you want to use.",about:"About",madeForCreators:"Made for creators.",copied:"Code copied!",copyFailed:"Could not copy the code.",noResults:"No results found.",chooseScript:"Choose a script",visible:"Visible",hidden:"Hidden",remove:"Remove",newStat:"New stat",visibleFolder:"Visible folder",hiddenFolder:"Hidden folder",needStat:"Add at least one statistic.",invalidName:"Use a folder name without spaces or special characters.",storeRequired:"Enter a DataStore name.",generated:"Script generated."}
};
const examples=[
{name:"Simple Leaderstats",code:`game.Players.PlayerAdded:Connect(function(player)\n    local leaderstats = Instance.new("Folder")\n    leaderstats.Name = "leaderstats"\n    leaderstats.Parent = player\n\n    local coins = Instance.new("IntValue")\n    coins.Name = "Coins"\n    coins.Value = 0\n    coins.Parent = leaderstats\nend)`},
{name:"Part Color Changer",code:`local part = workspace.Part\npart.Color = Color3.fromRGB(255, 0, 0)`},
{name:"Player WalkSpeed",code:`local Players = game:GetService("Players")\nlocal player = Players.LocalPlayer\nlocal character = player.Character or player.CharacterAdded:Wait()\nlocal humanoid = character:WaitForChild("Humanoid")\nhumanoid.WalkSpeed = 24`},
{name:"Kill Brick",code:`local part = script.Parent\n\npart.Touched:Connect(function(hit)\n    local character = hit.Parent\n    local humanoid = character:FindFirstChildOfClass("Humanoid")\n    if humanoid then\n        humanoid.Health = 0\n    end\nend)`},
{name:"Speed Pad",code:`local pad = script.Parent\nlocal BOOST_SPEED = 32\nlocal BOOST_TIME = 5\n\npad.Touched:Connect(function(hit)\n    local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")\n    if not humanoid then return end\n    local oldSpeed = humanoid.WalkSpeed\n    humanoid.WalkSpeed = BOOST_SPEED\n    task.delay(BOOST_TIME, function()\n        if humanoid.Parent then\n            humanoid.WalkSpeed = oldSpeed\n        end\n    end)\nend)`},
{name:"Coin Pickup",code:`local coin = script.Parent\nlocal Players = game:GetService("Players")\nlocal collected = false\n\ncoin.Touched:Connect(function(hit)\n    if collected then return end\n    local player = Players:GetPlayerFromCharacter(hit.Parent)\n    if not player then return end\n    local stats = player:FindFirstChild("leaderstats")\n    local coins = stats and stats:FindFirstChild("Coins")\n    if not coins then return end\n    collected = true\n    coins.Value += 1\n    coin:Destroy()\nend)`},
{name:"Checkpoint",code:`local checkpoint = script.Parent\n\ncheckpoint.Touched:Connect(function(hit)\n    local character = hit.Parent\n    local humanoid = character:FindFirstChildOfClass("Humanoid")\n    local player = game.Players:GetPlayerFromCharacter(character)\n    if humanoid and player then\n        player:SetAttribute("Checkpoint", checkpoint.Name)\n    end\nend)`},
{name:"Open Door with ProximityPrompt",code:`local door = script.Parent\nlocal prompt = door:WaitForChild("ProximityPrompt")\nlocal isOpen = false\n\nprompt.Triggered:Connect(function(player)\n    isOpen = not isOpen\n    door.Transparency = isOpen and 0.6 or 0\n    door.CanCollide = not isOpen\nend)`}
];
let language=localStorage.getItem("rt-language")||"cs", selectedExample=examples[0];
let stats=[{name:"Coins",type:"IntValue",value:"0",visible:true},{name:"Level",type:"IntValue",value:"1",visible:true},{name:"SecretXP",type:"IntValue",value:"0",visible:false}];
let favorites=JSON.parse(localStorage.getItem("rt-favorites")||"[]");
const t=k=>translations[language][k]||k;
function applyLanguage(){
 document.documentElement.lang=language;
 document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n)});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
 document.getElementById("languageButton").textContent=language.toUpperCase();
 document.getElementById("languageSelect").value=language;
 const active=document.querySelector(".nav-item.active");if(active)document.getElementById("pageName").textContent=active.innerText.trim();
 renderStats();renderExamples(document.getElementById("scriptSearch").value);
}
function showPage(name){
 document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));
 document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
 const active=document.querySelector(`.nav-item[data-page="${name}"]`);document.getElementById("pageName").textContent=active?active.innerText.trim():name;
 document.getElementById("sidebar").classList.remove("open");
}
document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("languageButton").addEventListener("click",()=>{language=language==="cs"?"en":"cs";localStorage.setItem("rt-language",language);applyLanguage()});
document.getElementById("languageSelect").addEventListener("change",e=>{language=e.target.value;localStorage.setItem("rt-language",language);applyLanguage()});
document.getElementById("upgradeButton").addEventListener("click",()=>alert(language==="cs"?"Placená verze zatím není aktivní.":"The paid version is not available yet."));
document.getElementById("enableSaving").addEventListener("change",e=>document.getElementById("savingOptions").classList.toggle("disabled",!e.target.checked));

function renderStats(){
 const host=document.getElementById("statsRows");host.innerHTML="";
 stats.forEach((s,i)=>{
  const row=document.createElement("div");row.className="stat-row";
  const name=document.createElement("input");name.className="field compact";name.value=s.name;name.maxLength=40;name.setAttribute("aria-label",t("statName"));name.addEventListener("input",()=>stats[i].name=name.value);
  const type=document.createElement("select");type.className="field compact";["IntValue","NumberValue","StringValue","BoolValue"].forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;type.appendChild(o)});type.value=s.type;type.addEventListener("change",()=>{stats[i].type=type.value;if(type.value==="StringValue")value.value="";else if(type.value==="BoolValue")value.value="false";else value.value="0";stats[i].value=value.value});
  const value=document.createElement("input");value.className="field compact";value.value=s.value;value.setAttribute("aria-label",t("defaultValue"));value.addEventListener("input",()=>stats[i].value=value.value);
  const vis=document.createElement("select");vis.className="field compact";[{v:"true",label:t("visible")},{v:"false",label:t("hidden")}].forEach(x=>{const o=document.createElement("option");o.value=x.v;o.textContent=x.label;vis.appendChild(o)});vis.value=String(s.visible);vis.addEventListener("change",()=>{stats[i].visible=vis.value==="true"});
  const del=document.createElement("button");del.className="remove-button";del.textContent="×";del.title=t("remove");del.addEventListener("click",()=>{stats.splice(i,1);renderStats()});
  row.append(name,type,value,vis,del);host.appendChild(row);
 });
}
document.getElementById("addStat").addEventListener("click",()=>{stats.push({name:"NewStat",type:"IntValue",value:"0",visible:true});renderStats()});
function luaString(s){return '"'+String(s).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n")+'"'}
function validIdentifier(s){return /^[A-Za-z_][A-Za-z0-9_]*$/.test(s)}
function buildScript(){
 const folder=document.getElementById("folderName").value.trim();
 const save=document.getElementById("enableSaving").checked;
 const store=document.getElementById("storeName").value.trim();
 const autosave=Math.max(60,Math.min(900,Number(document.getElementById("autoSave").value)||120));
 if(!stats.length){alert(t("needStat"));return}
 if(!validIdentifier(folder)){alert(t("invalidName"));return}
 if(save&&!store){alert(t("storeRequired"));return}
 for(const s of stats){if(!validIdentifier(s.name)){alert((language==="cs"?"Neplatný název statistiky: ":"Invalid stat name: ")+s.name);return}}
 const visible=stats.filter(s=>s.visible),hidden=stats.filter(s=>!s.visible);
 const lines=[];
 lines.push('-- Generated by Roblox Toolkit');
 lines.push('local Players = game:GetService("Players")');
 if(save) lines.push('local DataStoreService = game:GetService("DataStoreService")',`local StatsStore = DataStoreService:GetDataStore(${luaString(store)})`);
 lines.push('',`local VISIBLE_FOLDER_NAME = ${luaString(folder)}`,'');
 lines.push('local DEFAULT_DATA = {');
 stats.forEach(s=>lines.push(`    [${luaString(s.name)}] = ${s.type==="StringValue"?luaString(s.value):s.type==="BoolValue"?(s.value.toLowerCase()==="true"?"true":"false"):(Number(s.value)||0)},`));
 lines.push('}','');
 lines.push('local function createValue(parent, name, className, value)');
 lines.push('    local object = Instance.new(className)');
 lines.push('    object.Name = name');
 lines.push('    object.Value = value');
 lines.push('    object.Parent = parent');
 lines.push('    return object');
 lines.push('end','');
 lines.push('local function setupPlayer(player)');
 if(save) lines.push('    local loadedData = {}','    local success, result = pcall(function()','        return StatsStore:GetAsync("Player_" .. player.UserId)','    end)','    if success and type(result) == "table" then','        loadedData = result','    elseif not success then','        warn("Could not load data for " .. player.Name .. ": " .. tostring(result))','    end','');
 lines.push('    local visibleFolder = Instance.new("Folder")',`    visibleFolder.Name = VISIBLE_FOLDER_NAME`,'    visibleFolder.Parent = player','');
 if(hidden.length) lines.push('    local hiddenFolder = Instance.new("Folder")','    hiddenFolder.Name = "PlayerData"','    hiddenFolder.Parent = player','');
 stats.forEach(s=>{
  const parent=s.visible?"visibleFolder":"hiddenFolder";
  let fallback=s.type==="StringValue"?luaString(s.value):s.type==="BoolValue"?(s.value.toLowerCase()==="true"?"true":"false"):(Number(s.value)||0);
  lines.push(`    local ${"value_"+s.name} = createValue(${parent}, ${luaString(s.name)}, ${luaString(s.type)}, ${fallback})`);
  if(save) lines.push(`    if loadedData[${luaString(s.name)}] ~= nil and typeof(loadedData[${luaString(s.name)}]) == ${luaString(s.type==="StringValue"?"string":s.type==="BoolValue"?"boolean":"number")} then`, `        ${"value_"+s.name}.Value = loadedData[${luaString(s.name)}]`, '    end');
 });
 lines.push('','    player:SetAttribute("DataLoaded", true)','end','');
 if(save){
  lines.push('local function savePlayer(player)','    if player:GetAttribute("DataLoaded") ~= true then return end','    local data = {}');
  stats.forEach(s=>lines.push(`    local ${"folder_"+s.name} = player:FindFirstChild(${luaString(s.visible?folder:"PlayerData")})`, `    local ${"stat_"+s.name} = ${"folder_"+s.name} and ${"folder_"+s.name}:FindFirstChild(${luaString(s.name)})`, `    if ${"stat_"+s.name} then data[${luaString(s.name)}] = ${"stat_"+s.name}.Value end`));
  lines.push('    local success, err = pcall(function()','        StatsStore:SetAsync("Player_" .. player.UserId, data)','    end)','    if not success then warn("Could not save data for " .. player.Name .. ": " .. tostring(err)) end','end','');
 }
 lines.push('Players.PlayerAdded:Connect(setupPlayer)');
 if(save){
  lines.push('Players.PlayerRemoving:Connect(savePlayer)','','task.spawn(function()','    while true do',`        task.wait(${autosave})`,'        for _, player in ipairs(Players:GetPlayers()) do','            task.spawn(savePlayer, player)','        end','    end','end)','','game:BindToClose(function()','    local players = Players:GetPlayers()','    local remaining = #players','    if remaining == 0 then return end','    for _, player in ipairs(players) do','        task.spawn(function()','            savePlayer(player)','            remaining -= 1','        end)','    end','    local startTime = os.clock()','    while remaining > 0 and os.clock() - startTime < 25 do','        task.wait(0.1)','    end','end)');
 }
 return lines.join("\n");
}
document.getElementById("generateButton").addEventListener("click",()=>{document.getElementById("generatedCode").textContent=buildScript();document.getElementById("generatedMessage").textContent=t("generated")});
document.getElementById("copyGenerated").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("generatedCode").textContent);document.getElementById("generatedMessage").textContent=t("copied")}catch{document.getElementById("generatedMessage").textContent=t("copyFailed")}});
function renderExamples(query=""){
 const host=document.getElementById("scriptItems");host.innerHTML="";
 const found=examples.filter(s=>s.name.toLowerCase().includes(query.toLowerCase()));
 if(!found.length){host.textContent=t("noResults");return}
 found.forEach(s=>{const b=document.createElement("button");b.className="script-item";b.dataset.name=s.name;b.textContent=s.name;b.addEventListener("click",()=>selectExample(s));host.appendChild(b)});
 if(!found.includes(selectedExample))selectExample(found[0]);else selectExample(selectedExample);
}
const exampleGuides={"Simple Leaderstats":{"type":"Script (serverový)","where":"ServerScriptService","steps":["Otevři Explorer → ServerScriptService.","Klikni na + a vlož Script (ne LocalScript).","Vlož kód a spusť Play. Coins se zobrazí v seznamu hráčů."],"values":"Coins.Value = 0 je počáteční počet mincí. Název Coins musí souhlasit s názvem používaným v dalších skriptech."},"Part Color Changer":{"type":"Script (serverový)","where":"Dovnitř Partu ve Workspace","steps":["Otevři Workspace a vyber Part.","Klikni na + u Partu a vlož Script.","Pokud se Part nejmenuje Part, změň workspace.Part na jeho přesný název.","Vlož kód a spusť Play."],"values":"Color3.fromRGB(255,0,0) = červená. RGB čísla jsou vždy 0–255: (0,255,0) zelená, (0,0,255) modrá, (255,255,0) žlutá, (255,255,255) bílá, (0,0,0) černá. Měň jednotlivá čísla."},"Player WalkSpeed":{"type":"LocalScript (klientský)","where":"StarterPlayer → StarterPlayerScripts","steps":["Otevři StarterPlayer → StarterPlayerScripts.","Klikni na + a vlož LocalScript.","Vlož kód a spusť Play."],"values":"WalkSpeed = 24 určuje rychlost. Výchozí Roblox rychlost je 16. Tento příklad mění rychlost na klientovi; důležité herní hodnoty ověřuj na serveru."},"Kill Brick":{"type":"Script (serverový)","where":"Dovnitř zabijáckého Partu ve Workspace","steps":["Vyber Part, který má hráče zabít.","Vlož Script přímo dovnitř tohoto Partu.","script.Parent znamená Part, ve kterém je Script.","Spusť Play a dotkni se kostky."],"values":"Humanoid je část postavy, která řídí zdraví. humanoid.Health = 0 nastaví zdraví na nulu."},"Speed Pad":{"type":"Script (serverový)","where":"Dovnitř rychlostní podložky (Part) ve Workspace","steps":["Vytvoř Part ve Workspace.","Vlož do něj obyčejný Script.","Vlož kód a spusť Play.","Dotkni se podložky."],"values":"BOOST_SPEED = 32 určuje rychlost. BOOST_TIME = 5 určuje dobu v sekundách. Můžeš změnit obě čísla."},"Coin Pickup":{"type":"Script (serverový)","where":"Dovnitř mince (Part) ve Workspace","steps":["Vytvoř Part jako minci ve Workspace.","V hráči musí existovat leaderstats a uvnitř IntValue s názvem Coins.","Vlož Script dovnitř mince.","Spusť Play a dotkni se mince."],"values":"coins.Value += 1 přidá jednu minci. Název Coins musí přesně odpovídat názvu statistiky. coin:Destroy() minci odstraní."},"Checkpoint":{"type":"Script (serverový)","where":"Dovnitř checkpoint Partu ve Workspace","steps":["Vytvoř Part ve Workspace a pojmenuj ho třeba Checkpoint.","Vlož obyčejný Script dovnitř Partu.","Spusť Play a dotkni se checkpointu."],"values":"Tato ukázka uloží název checkpointu do atributu hráče. Sama ještě hráče po smrti nevrátí na checkpoint."},"Open Door with ProximityPrompt":{"type":"Script (serverový)","where":"Dovnitř dveří (Part) ve Workspace; ProximityPrompt musí být také uvnitř dveří","steps":["Vyber dveře (Part) ve Workspace.","Přidej do nich ProximityPrompt přes tlačítko +.","Přidej do dveří také Script.","Vlož kód. Spusť Play a přijdi ke dveřím."],"values":"Transparency 0 = neprůhledné, 1 = úplně průhledné. CanCollide false = lze projít. isOpen přepíná stav dveří."}};
const exampleGuidesEN={
"Simple Leaderstats":{title:"Where to put the script and how to set it up",type:"Script (server-side)",where:"ServerScriptService",steps:["Open Explorer → ServerScriptService.","Click the + button and insert a Script (not a LocalScript).","Paste the code and press Play. Coins will appear in the player list."],values:'Coins.Value = 0 sets the starting number of coins. The name "Coins" must match the name used by your other scripts.'},
"Part Color Changer":{title:"Where to put the script and how to set it up",type:"Script (server-side)",where:"Inside the Part in Workspace",steps:["Open Workspace and select the Part.","Click the + button next to the Part and insert a Script.","If your Part is not named Part, change workspace.Part to its exact name.","Paste the code and press Play."],values:"Color3.fromRGB(255,0,0) = red. RGB values are always 0–255: (0,255,0) green, (0,0,255) blue, (255,255,0) yellow, (255,255,255) white, (0,0,0) black. Change the individual numbers."},
"Player WalkSpeed":{title:"Where to put the script and how to set it up",type:"LocalScript (client-side)",where:"StarterPlayer → StarterPlayerScripts",steps:["Open StarterPlayer → StarterPlayerScripts.","Click the + button and insert a LocalScript.","Paste the code and press Play."],values:"WalkSpeed = 24 sets the movement speed. The default Roblox speed is 16. This example changes speed on the client; important gameplay values should be validated on the server."},
"Kill Brick":{title:"Where to put the script and how to set it up",type:"Script (server-side)",where:"Inside the kill Part in Workspace",steps:["Select the Part that should eliminate the player.","Insert a Script directly inside this Part.","script.Parent means the Part that contains the Script.","Press Play and touch the block."],values:"Humanoid is the character component that controls health. humanoid.Health = 0 sets health to zero."},
"Speed Pad":{title:"Where to put the script and how to set it up",type:"Script (server-side)",where:"Inside the speed pad (Part) in Workspace",steps:["Create a Part in Workspace.","Insert a regular Script inside it.","Paste the code and press Play.","Touch the speed pad."],values:"BOOST_SPEED = 32 sets the speed. BOOST_TIME = 5 sets the duration in seconds. You can change both numbers."},
"Coin Pickup":{title:"Where to put the script and how to set it up",type:"Script (server-side)",where:"Inside the coin (Part) in Workspace",steps:["Create a Part to use as a coin in Workspace.","The player must have leaderstats with an IntValue named Coins inside it.","Insert a Script inside the coin Part.","Press Play and touch the coin."],values:"coins.Value += 1 adds one coin. The name Coins must exactly match your stat name. coin:Destroy() removes the coin."},
"Checkpoint":{title:"Where to put the script and how to set it up",type:"Script (server-side)",where:"Inside the checkpoint Part in Workspace",steps:["Create a Part in Workspace and name it, for example, Checkpoint.","Insert a regular Script inside the Part.","Press Play and touch the checkpoint."],values:"This example stores the checkpoint name in a player attribute. It does not yet respawn the player at the checkpoint after death."},
"Open Door with ProximityPrompt":{title:"Where to put the script and how to set it up",type:"Script (server-side)",where:"Inside the door (Part) in Workspace; the ProximityPrompt must also be inside the door",steps:["Select the door Part in Workspace.","Add a ProximityPrompt inside the door using the + button.","Add a Script inside the door as well.","Paste the code, press Play, and walk up to the door."],values:"Transparency 0 = opaque; 1 = fully transparent. CanCollide false = players can walk through it. isOpen toggles the door state."}
};
function renderExampleGuide(s){
 const host=document.getElementById("exampleGuide");if(!host)return;
 const d=(language==="en"?exampleGuidesEN:exampleGuides)[s.name]||{type:language==="en"?"See instructions":"Viz postup",where:"—",steps:[],values:""};
 host.innerHTML="";
 const add=(tag,cls,txt)=>{const el=document.createElement(tag);el.className=cls;el.textContent=txt;host.appendChild(el);return el};
 add("h3","",d.title|| (language==="en"?"Where to put the script and how to set it up":"Kam skript vložit a jak ho nastavit"));
 add("p","guide-line",(language==="en"?"Script type: ":"Typ: ")+d.type);
 add("p","guide-line",(language==="en"?"Explorer location: ":"Umístění v Exploreru: ")+d.where);
 const list=document.createElement("ol");d.steps.forEach(step=>{const li=document.createElement("li");li.textContent=step;list.appendChild(li)});host.appendChild(list);
 if(d.values)add("p","guide-values",(language==="en"?"What you can change: ":"Co můžeš měnit: ")+d.values);
 add("p","guide-warning",language==="en"?"Script runs on the server. A LocalScript runs on the player's device. Do not put a LocalScript in Workspace or ServerScriptService. If the guide says to put a script inside a Part, select that Part and insert the Script directly into it.":"Script = běží na serveru. LocalScript = běží na zařízení hráče. LocalScript nedávej do Workspace ani ServerScriptService. Pokud návod říká dovnitř Partu, vyber Part a vlož Script přímo do něj.");
}
function selectExample(s){selectedExample=s;document.getElementById("codeTitle").textContent=s.name;document.getElementById("codeContent").textContent=s.code;renderExampleGuide(s);document.querySelectorAll(".script-item").forEach(b=>b.classList.toggle("selected",b.dataset.name===s.name));updateFavoriteButton()}
function updateFavoriteButton(){const b=document.getElementById("favoriteExample");if(!b)return;const saved=favorites.includes(selectedExample.name);b.textContent=saved?"★ Uloženo":"☆ Uložit";b.classList.toggle("is-favorite",saved)}
function toggleFavorite(name){if(favorites.includes(name))favorites=favorites.filter(x=>x!==name);else favorites.push(name);localStorage.setItem("rt-favorites",JSON.stringify(favorites));updateFavoriteButton();renderFavorites()}
function renderFavorites(){const host=document.getElementById("favoritesList");if(!host)return;host.innerHTML="";const saved=examples.filter(s=>favorites.includes(s.name));if(!saved.length){host.innerHTML='<div class="empty-state panel"><div class="empty-icon">☆</div><h3>Zatím tu nic není</h3><p>V knihovně klikni na „Uložit“ a skript se objeví tady.</p></div>';return;}saved.forEach(s=>{const card=document.createElement("div");card.className="favorite-card panel";const title=document.createElement("strong");title.textContent=s.name;const open=document.createElement("button");open.className="secondary-button small";open.textContent="Otevřít";open.addEventListener("click",()=>{showPage("library");selectExample(s)});const remove=document.createElement("button");remove.className="remove-button";remove.textContent="×";remove.title="Odebrat z oblíbených";remove.addEventListener("click",()=>toggleFavorite(s.name));card.append(title,open,remove);host.appendChild(card)})}
document.getElementById("favoriteExample").addEventListener("click",()=>toggleFavorite(selectedExample.name));
document.getElementById("scriptSearch").addEventListener("input",e=>renderExamples(e.target.value));
const apiItems=[
{name:"Players",kind:"Service",desc:"Spravuje hráče připojené do hry.",code:'local Players = game:GetService("Players")\nPlayers.PlayerAdded:Connect(function(player)\n    print(player.Name .. " joined")\nend)'},
{name:"Workspace",kind:"Service",desc:"Obsahuje objekty herního světa.",code:'local part = workspace:WaitForChild("Part")\npart.Anchored = true'},
{name:"ReplicatedStorage",kind:"Service",desc:"Místo pro objekty sdílené serverem i klientem.",code:'local ReplicatedStorage = game:GetService("ReplicatedStorage")\nlocal event = ReplicatedStorage:WaitForChild("MyRemoteEvent")'},
{name:"ServerScriptService",kind:"Service",desc:"Místo pro serverové skripty, které hráči běžně nevidí.",code:'local Players = game:GetService("Players")\nprint("Server script is running")'},
{name:"DataStoreService",kind:"Service",desc:"Ukládá data hráčů mezi herními servery.",code:'local DataStoreService = game:GetService("DataStoreService")\nlocal store = DataStoreService:GetDataStore("PlayerData_v1")'},
{name:"Part",kind:"Class",desc:"Základní 3D díl ve světě. Má vlastnosti jako Color, Size, Position a Anchored.",code:'local part = Instance.new("Part")\npart.Size = Vector3.new(4, 1, 4)\npart.Anchored = true\npart.Parent = workspace'},
{name:"Humanoid",kind:"Class",desc:"Řídí vlastnosti postavy, například zdraví a rychlost chůze.",code:'local humanoid = character:FindFirstChildOfClass("Humanoid")\nif humanoid then\n    humanoid.WalkSpeed = 20\nend'},
{name:"Model",kind:"Class",desc:"Kontejner pro skupinu objektů, často používaný pro postavy a stavby.",code:'local model = Instance.new("Model")\nmodel.Name = "MyModel"\nmodel.Parent = workspace'},
{name:"RemoteEvent",kind:"Class",desc:"Posílá zprávy mezi klientem a serverem. Server musí ověřovat požadavky klienta.",code:'-- Client\nRemoteEvent:FireServer("Hello")\n\n-- Server\nRemoteEvent.OnServerEvent:Connect(function(player, message)\n    print(player.Name, message)\nend)'},
{name:"ProximityPrompt",kind:"Class",desc:"Umožní hráči aktivovat objekt zblízka klávesou nebo tlačítkem.",code:'local prompt = Instance.new("ProximityPrompt")\nprompt.ActionText = "Otevřít"\nprompt.ObjectText = "Dveře"\nprompt.Parent = workspace.Door'}
];
function renderApi(query=""){const host=document.getElementById("apiExplorer");if(!host)return;host.innerHTML="";const items=apiItems.filter(x=>(x.name+" "+x.kind+" "+x.desc).toLowerCase().includes(query.toLowerCase()));if(!items.length){host.textContent="Nic jsme nenašli.";return;}items.forEach(item=>{const card=document.createElement("article");card.className="api-card panel";const top=document.createElement("div");top.className="api-card-top";const title=document.createElement("strong");title.textContent=item.name;const tag=document.createElement("span");tag.className="pill";tag.textContent=item.kind;top.append(title,tag);const desc=document.createElement("p");desc.textContent=item.desc;const guide=document.createElement("p");guide.className="api-guide";guide.textContent=item.name==="Part"?"Umístění: Part obvykle vytvoř ve Workspace. Script pro tento díl vlož přímo dovnitř Partu. Barvy RGB: (255,0,0) červená; (0,255,0) zelená; (0,0,255) modrá; (255,255,0) žlutá; (255,255,255) bílá; (0,0,0) černá. Každé číslo je 0 až 255.":item.name==="ServerScriptService"?"Sem patří obyčejné Script pro server.":item.name==="Workspace"?"Sem patří herní svět, například Part a Model. Skript může být vložen přímo do Partu.":item.name==="ReplicatedStorage"?"Sem patří sdílené objekty, například RemoteEvent.":item.name==="Humanoid"?"Najdeš ho uvnitř postavy. Řídí zdraví, rychlost a další vlastnosti postavy.":item.kind==="Service"?"Služba se získává pomocí game:GetService(). Vyber umístění skriptu podle toho, zda jde o Script nebo LocalScript.":"Třída popisuje typ objektu. Instance.new vytvoří objekt a Parent určuje, kam se vloží.";const pre=document.createElement("pre");const code=document.createElement("code");code.textContent=item.code;pre.appendChild(code);const copy=document.createElement("button");copy.className="secondary-button small";copy.textContent="Kopírovat ukázku";copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(item.code);copy.textContent="Zkopírováno ✓";setTimeout(()=>copy.textContent="Kopírovat ukázku",1800)}catch{copy.textContent="Kopírování selhalo"}});card.append(top,desc,guide,pre,copy);host.appendChild(card)})}
document.getElementById("apiSearch").addEventListener("input",e=>renderApi(e.target.value));
renderApi();renderFavorites();
document.getElementById("copyCode").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(selectedExample.code);document.getElementById("copyMessage").textContent=t("copied")}catch{document.getElementById("copyMessage").textContent=t("copyFailed")}});
applyLanguage();showPage("home");renderStats();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));


// ROBLOX TOOLKIT ONLINE UPDATER
(() => {
  const CURRENT_VERSION = "0.5.1";
  const VERSION_URL = "./version.json";
  const button = document.getElementById("updateButton");
  const label = document.getElementById("updateLabel");
  if (!button || !label) return;
  let checking = false;
  const setLabel = (value) => { label.textContent = value; };
  async function checkForUpdates(manual = false) {
    if (checking) return;
    checking = true;
    setLabel("Kontroluji…");
    try {
      const response = await fetch(VERSION_URL + "?t=" + Date.now(), { cache: "no-store" });
      if (!response.ok) throw new Error("Version endpoint unavailable");
      const data = await response.json();
      if (data.version && data.version !== CURRENT_VERSION) {
        setLabel("Nová verze " + data.version + " – aktualizovat");
        button.classList.add("update-available");
        button.onclick = async () => {
          setLabel("Instaluji aktualizaci…");
          try {
            if ("serviceWorker" in navigator) {
              const reg = await navigator.serviceWorker.getRegistration();
              if (reg) {
                await reg.update();
                if (reg.installing) {
                  await new Promise(resolve => {
                    const worker = reg.installing;
                    if (!worker) return resolve();
                    worker.addEventListener("statechange", () => {
                      if (worker.state === "installed" || worker.state === "activated" || worker.state === "redundant") resolve();
                    });
                  });
                }
                if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
                else location.reload();
              } else location.reload();
            } else location.reload();
          } catch { location.reload(); }
        };
      } else {
        setLabel("Aktuální verze " + CURRENT_VERSION);
        button.classList.remove("update-available");
        if (manual) setTimeout(() => setLabel("Zkontrolovat aktualizace"), 3500);
      }
    } catch (error) {
      setLabel(location.protocol === "file:" ? "Otevři online verzi webu" : "Kontrola se nezdařila");
      if (manual) console.warn("Roblox Toolkit update check:", error);
    } finally { checking = false; }
  }
  button.addEventListener("click", () => checkForUpdates(true));
  checkForUpdates(false);
  setInterval(() => checkForUpdates(false), 5 * 60 * 1000);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("controllerchange", () => location.reload());
  }
})();
