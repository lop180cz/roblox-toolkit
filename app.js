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
,
{"name":"Click Detector","category":"Interaction","type":"Script","where":"Inside a Part in Workspace","code":"local part = script.Parent\nlocal clickDetector = Instance.new(\"ClickDetector\")\nclickDetector.MaxActivationDistance = 20\nclickDetector.Parent = part\n\nclickDetector.MouseClick:Connect(function(player)\n    print(player.Name .. \" clicked the part\")\nend)","values":"MaxActivationDistance controls how far away the player can click."},
{"name":"Touch Counter","category":"Interaction","type":"Script","where":"Inside a Part in Workspace","code":"local part = script.Parent\nlocal count = 0\n\npart.Touched:Connect(function(hit)\n    local character = hit.Parent\n    local humanoid = character:FindFirstChildOfClass(\"Humanoid\")\n    if humanoid then\n        count += 1\n        print(\"Touches: \" .. count)\n    end\nend)","values":"count stores how many character touches were detected. Add a debounce for more complex touch logic."},
{"name":"Animated Door","category":"Animation","type":"Script","where":"Inside the door Part in Workspace","code":"local TweenService = game:GetService(\"TweenService\")\nlocal door = script.Parent\nlocal prompt = door:WaitForChild(\"ProximityPrompt\")\nlocal closedPosition = door.Position\nlocal openPosition = closedPosition + Vector3.new(0, 8, 0)\nlocal isOpen = false\nlocal tweenInfo = TweenInfo.new(0.7, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)\n\nprompt.Triggered:Connect(function()\n    isOpen = not isOpen\n    local target = isOpen and openPosition or closedPosition\n    TweenService:Create(door, tweenInfo, {Position = target}):Play()\nend)","values":"Vector3.new(0, 8, 0) controls how high the door moves. TweenInfo.new(0.7) sets animation duration."},
{"name":"Rotating Part","category":"Animation","type":"Script","where":"Inside a Part in Workspace","code":"local RunService = game:GetService(\"RunService\")\nlocal part = script.Parent\nlocal rotationSpeed = math.rad(90)\n\nRunService.Heartbeat:Connect(function(deltaTime)\n    part.CFrame *= CFrame.Angles(0, rotationSpeed * deltaTime, 0)\nend)","values":"math.rad(90) means 90 degrees per second. Anchor the Part if it should stay in place."},
{"name":"Floating Part","category":"Animation","type":"Script","where":"Inside a Part in Workspace","code":"local TweenService = game:GetService(\"TweenService\")\nlocal part = script.Parent\nlocal startPosition = part.Position\nlocal info = TweenInfo.new(1.5, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true)\nlocal tween = TweenService:Create(part, info, {Position = startPosition + Vector3.new(0, 2, 0)})\ntween:Play()","values":"The Vector3 Y value (2) sets the floating height. -1 repeats forever and true reverses the tween."},
{"name":"Color Cycling Part","category":"Effects","type":"Script","where":"Inside a Part in Workspace","code":"local TweenService = game:GetService(\"TweenService\")\nlocal part = script.Parent\nlocal colors = {\n    Color3.fromRGB(255, 60, 80),\n    Color3.fromRGB(80, 120, 255),\n    Color3.fromRGB(80, 255, 160),\n}\nwhile true do\n    for _, color in ipairs(colors) do\n        local tween = TweenService:Create(part, TweenInfo.new(1), {Color = color})\n        tween:Play()\n        tween.Completed:Wait()\n    end\nend","values":"Change the RGB numbers to choose colors. TweenInfo.new(1) sets the transition time."},
{"name":"Particle Burst","category":"Effects","type":"Script","where":"Inside a Part in Workspace","code":"local emitter = Instance.new(\"ParticleEmitter\")\nemitter.Rate = 0\nemitter.Lifetime = NumberRange.new(1, 2)\nemitter.Speed = NumberRange.new(8, 12)\nemitter.Parent = script.Parent\n\nscript.Parent.Touched:Connect(function(hit)\n    if hit.Parent:FindFirstChildOfClass(\"Humanoid\") then\n        emitter:Emit(25)\n    end\nend)","values":"Emit(25) creates 25 particles per touch. Rate = 0 prevents continuous emission."},
{"name":"Play Sound on Touch","category":"Audio","type":"Script","where":"Inside a Part in Workspace","code":"local part = script.Parent\nlocal sound = Instance.new(\"Sound\")\nsound.SoundId = \"rbxassetid://YOUR_AUDIO_ID\"\nsound.Volume = 0.5\nsound.Parent = part\n\npart.Touched:Connect(function(hit)\n    if hit.Parent:FindFirstChildOfClass(\"Humanoid\") then\n        sound:Play()\n    end\nend)","values":"Replace YOUR_AUDIO_ID with an audio asset you are allowed to use. Volume ranges from 0 to 10."},
{"name":"Button GUI","category":"GUI","type":"LocalScript","where":"Inside a TextButton in StarterGui → ScreenGui","code":"local button = script.Parent\nbutton.Text = \"Click me!\"\nbutton.Activated:Connect(function()\n    button.Text = \"Clicked!\"\nend)","values":"Change the Text property to set the button label. Activated supports mouse, touch and gamepad input."},
{"name":"Toggle GUI Panel","category":"GUI","type":"LocalScript","where":"Inside a TextButton in StarterGui → ScreenGui; the panel must be a sibling Frame named Panel","code":"local button = script.Parent\nlocal panel = button.Parent:WaitForChild(\"Panel\")\n\nbutton.Activated:Connect(function()\n    panel.Visible = not panel.Visible\nend)","values":"The Frame must be named Panel and share the same parent as the button. Visible controls whether it is shown."},
{"name":"Update Text Label","category":"GUI","type":"LocalScript","where":"Inside a TextButton; add a TextLabel named StatusLabel under the same ScreenGui","code":"local button = script.Parent\nlocal label = button.Parent:WaitForChild(\"StatusLabel\")\n\nbutton.Activated:Connect(function()\n    label.Text = \"Welcome!\"\nend)","values":"Change the string inside label.Text to display your own message."},
{"name":"Sprint System","category":"Player","type":"LocalScript","where":"StarterPlayer → StarterPlayerScripts","code":"local UserInputService = game:GetService(\"UserInputService\")\nlocal Players = game:GetService(\"Players\")\nlocal player = Players.LocalPlayer\nlocal WALK_SPEED = 16\nlocal SPRINT_SPEED = 24\n\nlocal function setSpeed(speed)\n    local character = player.Character\n    local humanoid = character and character:FindFirstChildOfClass(\"Humanoid\")\n    if humanoid then humanoid.WalkSpeed = speed end\nend\n\nUserInputService.InputBegan:Connect(function(input, processed)\n    if processed then return end\n    if input.KeyCode == Enum.KeyCode.LeftShift then setSpeed(SPRINT_SPEED) end\nend)\nUserInputService.InputEnded:Connect(function(input)\n    if input.KeyCode == Enum.KeyCode.LeftShift then setSpeed(WALK_SPEED) end\nend)","values":"WALK_SPEED is normal speed; SPRINT_SPEED is sprint speed. This is a basic client-side example, not a secure competitive movement system."},
{"name":"Jump Boost Pad","category":"Player","type":"Script","where":"Inside a Part in Workspace","code":"local pad = script.Parent\nlocal JUMP_POWER = 90\n\npad.Touched:Connect(function(hit)\n    local humanoid = hit.Parent:FindFirstChildOfClass(\"Humanoid\")\n    if humanoid then\n        humanoid.UseJumpPower = true\n        humanoid.JumpPower = JUMP_POWER\n        humanoid.Jump = true\n    end\nend)","values":"JUMP_POWER sets the jump strength. The example changes the value when a character touches the pad."},
{"name":"Heal Pad","category":"Player","type":"Script","where":"Inside a Part in Workspace","code":"local pad = script.Parent\nlocal HEAL_AMOUNT = 25\nlocal debounce = {}\n\npad.Touched:Connect(function(hit)\n    local character = hit.Parent\n    local humanoid = character:FindFirstChildOfClass(\"Humanoid\")\n    if not humanoid or debounce[character] then return end\n    debounce[character] = true\n    humanoid.Health = math.min(humanoid.MaxHealth, humanoid.Health + HEAL_AMOUNT)\n    task.wait(1)\n    debounce[character] = nil\nend)","values":"HEAL_AMOUNT controls how much health is restored. math.min prevents health from exceeding MaxHealth."},
{"name":"Damage Zone","category":"Player","type":"Script","where":"Inside a Part in Workspace","code":"local zone = script.Parent\nlocal DAMAGE = 10\nlocal COOLDOWN = 1\nlocal lastHit = {}\n\nzone.Touched:Connect(function(hit)\n    local character = hit.Parent\n    local humanoid = character:FindFirstChildOfClass(\"Humanoid\")\n    if not humanoid then return end\n    local now = os.clock()\n    if lastHit[humanoid] and now - lastHit[humanoid] < COOLDOWN then return end\n    lastHit[humanoid] = now\n    humanoid:TakeDamage(DAMAGE)\nend)","values":"DAMAGE sets damage per hit. COOLDOWN is the minimum time between hits for the same Humanoid."},
{"name":"Team Assignment","category":"Player","type":"Script","where":"ServerScriptService; create Teams named Red and Blue in the Teams service","code":"local Players = game:GetService(\"Players\")\nlocal Teams = game:GetService(\"Teams\")\n\nlocal function assignTeam(player)\n    local red = Teams:FindFirstChild(\"Red\")\n    local blue = Teams:FindFirstChild(\"Blue\")\n    if not red or not blue then\n        warn(\"Create Red and Blue teams first\")\n        return\n    end\n    local redCount, blueCount = #red:GetPlayers(), #blue:GetPlayers()\n    player.Team = redCount <= blueCount and red or blue\nend\n\nPlayers.PlayerAdded:Connect(assignTeam)","values":"Create two Team objects under the Teams service and name them exactly Red and Blue. The script balances players by team size."},
{"name":"Give Tool on Spawn","category":"Items","type":"Script","where":"ServerScriptService; store a Tool named StarterTool in ServerStorage","code":"local Players = game:GetService(\"Players\")\nlocal ServerStorage = game:GetService(\"ServerStorage\")\nlocal toolTemplate = ServerStorage:WaitForChild(\"StarterTool\")\n\nPlayers.PlayerAdded:Connect(function(player)\n    player.CharacterAdded:Connect(function()\n        local backpack = player:WaitForChild(\"Backpack\")\n        if not backpack:FindFirstChild(toolTemplate.Name) then\n            toolTemplate:Clone().Parent = backpack\n        end\n    end)\nend)","values":"Put a Tool named StarterTool inside ServerStorage. The Tool is cloned into the player's Backpack after each spawn."},
{"name":"Tool Activated Message","category":"Items","type":"Script","where":"Inside a Tool in StarterPack","code":"local tool = script.Parent\n\ntool.Activated:Connect(function()\n    print(tool.Name .. \" was activated\")\nend)","values":"Replace print with the server-side action your tool should perform. Validate important actions on the server."},
{"name":"Moving Platform","category":"Animation","type":"Script","where":"Inside an anchored Part in Workspace","code":"local TweenService = game:GetService(\"TweenService\")\nlocal platform = script.Parent\nlocal startPosition = platform.Position\nlocal endPosition = startPosition + Vector3.new(20, 0, 0)\nlocal info = TweenInfo.new(4, Enum.EasingStyle.Linear, Enum.EasingDirection.InOut, -1, true)\n\nTweenService:Create(platform, info, {Position = endPosition}):Play()","values":"Vector3.new(20,0,0) sets travel direction and distance. TweenInfo.new(4) sets one-way travel time. Anchor the platform."},
{"name":"Fade Out Part","category":"Animation","type":"Script","where":"Inside a Part in Workspace","code":"local TweenService = game:GetService(\"TweenService\")\nlocal part = script.Parent\nlocal info = TweenInfo.new(1.5)\n\nlocal fadeOut = TweenService:Create(part, info, {Transparency = 1})\nlocal fadeIn = TweenService:Create(part, info, {Transparency = 0})\n\nwhile true do\n    fadeOut:Play()\n    fadeOut.Completed:Wait()\n    task.wait(0.5)\n    fadeIn:Play()\n    fadeIn.Completed:Wait()\n    task.wait(0.5)\nend","values":"Transparency 0 is solid/visible and 1 is invisible. Change 1.5 to adjust the fade duration."},
{"name":"Day and Night Cycle","category":"World","type":"Script","where":"ServerScriptService","code":"local Lighting = game:GetService(\"Lighting\")\nlocal DAY_LENGTH_SECONDS = 600\n\nwhile true do\n    local startTime = os.clock()\n    while os.clock() - startTime < DAY_LENGTH_SECONDS do\n        Lighting.ClockTime = (Lighting.ClockTime + 0.01) % 24\n        task.wait(0.1)\n    end\nend","values":"DAY_LENGTH_SECONDS is the approximate cycle duration. Adjust the increment and wait together to tune the speed."},
{"name":"Change Atmosphere","category":"World","type":"Script","where":"ServerScriptService","code":"local Lighting = game:GetService(\"Lighting\")\nlocal atmosphere = Lighting:FindFirstChildOfClass(\"Atmosphere\")\n\nif not atmosphere then\n    atmosphere = Instance.new(\"Atmosphere\")\n    atmosphere.Parent = Lighting\nend\n\natmosphere.Density = 0.3\natmosphere.Haze = 1\natmosphere.Glare = 0.1","values":"Density controls atmospheric thickness; Haze adds distance haze; Glare controls bright-light glow."},
{"name":"Spawn Location Setup","category":"World","type":"Script","where":"Inside a SpawnLocation in Workspace","code":"local spawnLocation = script.Parent\nspawnLocation.Neutral = true\nspawnLocation.Duration = 3\nspawnLocation.Enabled = true","values":"Duration is the spawn protection time in seconds. Neutral allows players from any team to use it."},
{"name":"Round Timer","category":"Game Systems","type":"Script","where":"ServerScriptService","code":"local ROUND_LENGTH = 120\n\nfor remaining = ROUND_LENGTH, 0, -1 do\n    print(\"Time left: \" .. remaining)\n    task.wait(1)\nend\n\nprint(\"Round ended!\")","values":"ROUND_LENGTH sets the round duration in seconds. This starter example prints the timer; connect it to a RemoteEvent and GUI to display it to players."},
{"name":"Random Item Selector","category":"Game Systems","type":"Script","where":"ServerScriptService","code":"local items = {\"Speed\", \"Jump\", \"Shield\", \"Coins\"}\n\nlocal selected = items[math.random(1, #items)]\nprint(\"Selected item: \" .. selected)","values":"Add or remove strings in the items table. math.random selects one available entry."},
{"name":"Simple Quest Attribute","category":"Game Systems","type":"Script","where":"ServerScriptService","code":"local Players = game:GetService(\"Players\")\n\nPlayers.PlayerAdded:Connect(function(player)\n    player:SetAttribute(\"QuestCompleted\", false)\nend)\n\nlocal function completeQuest(player)\n    player:SetAttribute(\"QuestCompleted\", true)\nend","values":"Attributes store simple values on Instances. Call completeQuest(player) from your own server-validated quest logic."},
{"name":"NPC Proximity Dialogue","category":"NPC","type":"Script","where":"Inside an NPC Part with a ProximityPrompt","code":"local prompt = script.Parent:WaitForChild(\"ProximityPrompt\")\n\nprompt.ActionText = \"Talk\"\nprompt.ObjectText = \"Guide\"\n\nprompt.Triggered:Connect(function(player)\n    print(\"Welcome, \" .. player.Name .. \"! Talk to me for your next quest.\")\nend)","values":"Change ActionText and ObjectText to customize the prompt. This example writes dialogue to the server output; add a RemoteEvent and GUI for player-visible dialogue."},
{"name":"NPC Look at Player","category":"NPC","type":"Script","where":"Inside an NPC Model that has a HumanoidRootPart","code":"local Players = game:GetService(\"Players\")\nlocal npc = script.Parent\nlocal root = npc:WaitForChild(\"HumanoidRootPart\")\n\nwhile true do\n    local nearestRoot\n    local nearestDistance = 30\n    for _, player in ipairs(Players:GetPlayers()) do\n        local character = player.Character\n        local target = character and character:FindFirstChild(\"HumanoidRootPart\")\n        if target then\n            local distance = (target.Position - root.Position).Magnitude\n            if distance < nearestDistance then\n                nearestDistance = distance\n                nearestRoot = target\n            end\n        end\n    end\n    if nearestRoot then\n        local targetPosition = Vector3.new(nearestRoot.Position.X, root.Position.Y, nearestRoot.Position.Z)\n        root.CFrame = CFrame.lookAt(root.Position, targetPosition)\n    end\n    task.wait(0.2)\nend","values":"nearestDistance sets the maximum detection range. Ensure the NPC model has a HumanoidRootPart and is not anchored."},
{"name":"Save Player Coins (Basic)","category":"Data","type":"Script","where":"ServerScriptService; publish the experience and enable Studio API access for Studio tests","code":"local Players = game:GetService(\"Players\")\nlocal DataStoreService = game:GetService(\"DataStoreService\")\nlocal store = DataStoreService:GetDataStore(\"Coins_v1\")\n\nPlayers.PlayerAdded:Connect(function(player)\n    local success, data = pcall(function()\n        return store:GetAsync(\"Player_\" .. player.UserId)\n    end)\n    if not success then\n        warn(\"Could not load coins:\", data)\n        data = 0\n    end\n    player:SetAttribute(\"Coins\", typeof(data) == \"number\" and data or 0)\nend)\n\nPlayers.PlayerRemoving:Connect(function(player)\n    local coins = player:GetAttribute(\"Coins\") or 0\n    local success, err = pcall(function()\n        store:SetAsync(\"Player_\" .. player.UserId, coins)\n    end)\n    if not success then warn(\"Could not save coins:\", err) end\nend)","values":"Use a unique DataStore name and test with a separate test experience. Production systems should use retries, UpdateAsync where appropriate, and BindToClose handling."},
{"name":"ModuleScript Example","category":"Code Basics","type":"ModuleScript","where":"Create a ModuleScript named MathTools in ReplicatedStorage","code":"local MathTools = {}\n\nfunction MathTools.Add(a, b)\n    return a + b\nend\n\nfunction MathTools.Double(number)\n    return number * 2\nend\n\nreturn MathTools","values":"A ModuleScript returns a value, usually a table. Require it from another Script or LocalScript using require()."},
{"name":"Use a ModuleScript","category":"Code Basics","type":"Script","where":"ServerScriptService; create MathTools ModuleScript in ReplicatedStorage","code":"local ReplicatedStorage = game:GetService(\"ReplicatedStorage\")\nlocal MathTools = require(ReplicatedStorage:WaitForChild(\"MathTools\"))\n\nprint(MathTools.Add(5, 3))\nprint(MathTools.Double(10))","values":"The ModuleScript name and location must match the require path. This example expects the previous MathTools module."},
{"name":"RemoteEvent Client to Server","category":"Networking","type":"Script + LocalScript","where":"Create RemoteEvent named NotifyEvent in ReplicatedStorage; use the server and client scripts below","code":"-- Server Script in ServerScriptService\nlocal ReplicatedStorage = game:GetService(\"ReplicatedStorage\")\nlocal event = ReplicatedStorage:WaitForChild(\"NotifyEvent\")\n\nevent.OnServerEvent:Connect(function(player, message)\n    if typeof(message) ~= \"string\" then return end\n    if #message > 80 then return end\n    print(player.Name .. \": \" .. message)\nend)\n\n-- LocalScript in StarterPlayerScripts\nlocal event = game:GetService(\"ReplicatedStorage\"):WaitForChild(\"NotifyEvent\")\nevent:FireServer(\"Hello from the client!\")","values":"The client sends a request; the server validates the data. Never trust client-sent currency, damage, permissions or purchase results."},
{"name":"ProximityPrompt Door (Animated)","category":"Interaction","type":"Script","where":"Inside a door Part in Workspace; add a ProximityPrompt under the same Part","code":"local TweenService = game:GetService(\"TweenService\")\nlocal door = script.Parent\nlocal prompt = door:WaitForChild(\"ProximityPrompt\")\nlocal closed = door.CFrame\nlocal open = closed * CFrame.new(0, 8, 0)\nlocal opened = false\nlocal busy = false\n\nprompt.Triggered:Connect(function()\n    if busy then return end\n    busy = true\n    opened = not opened\n    local tween = TweenService:Create(door, TweenInfo.new(0.6), {CFrame = opened and open or closed})\n    tween:Play()\n    tween.Completed:Wait()\n    busy = false\nend)","values":"Change CFrame.new(0,8,0) to set the door movement. Anchor the door Part. This is a simple vertical door animation."},
{"name":"Billboard Player Name","category":"GUI","type":"Script","where":"ServerScriptService","code":"local Players = game:GetService(\"Players\")\n\nPlayers.PlayerAdded:Connect(function(player)\n    player.CharacterAdded:Connect(function(character)\n        local head = character:WaitForChild(\"Head\")\n        local gui = Instance.new(\"BillboardGui\")\n        gui.Name = \"NameTag\"\n        gui.Size = UDim2.fromOffset(180, 40)\n        gui.StudsOffset = Vector3.new(0, 2.5, 0)\n        gui.AlwaysOnTop = true\n        gui.Parent = head\n\n        local label = Instance.new(\"TextLabel\")\n        label.Size = UDim2.fromScale(1, 1)\n        label.BackgroundTransparency = 1\n        label.Text = player.DisplayName\n        label.TextScaled = true\n        label.TextColor3 = Color3.new(1, 1, 1)\n        label.Parent = gui\n    end)\nend)","values":"Change gui.Size and gui.StudsOffset to adjust the name tag. The script creates a BillboardGui above each character."},
{"name":"Create Part with Script","category":"Building","type":"Script","where":"ServerScriptService","code":"local part = Instance.new(\"Part\")\npart.Name = \"GeneratedPart\"\npart.Size = Vector3.new(6, 1, 6)\npart.Position = Vector3.new(0, 5, 0)\npart.Anchored = true\npart.Color = Color3.fromRGB(80, 140, 255)\npart.Parent = workspace","values":"Size controls dimensions, Position controls world location, and RGB sets the color."},
{"name":"Highlight Character","category":"Effects","type":"Script","where":"ServerScriptService","code":"local Players = game:GetService(\"Players\")\n\nPlayers.PlayerAdded:Connect(function(player)\n    player.CharacterAdded:Connect(function(character)\n        local highlight = Instance.new(\"Highlight\")\n        highlight.FillColor = Color3.fromRGB(80, 160, 255)\n        highlight.OutlineColor = Color3.new(1, 1, 1)\n        highlight.Parent = character\n    end)\nend)","values":"FillColor changes the inside color and OutlineColor changes the outline. Set FillTransparency to control opacity."},
{"name":"Simple Leaderboard Rank","category":"Player","type":"Script","where":"ServerScriptService","code":"local Players = game:GetService(\"Players\")\n\nPlayers.PlayerAdded:Connect(function(player)\n    local stats = Instance.new(\"Folder\")\n    stats.Name = \"leaderstats\"\n    stats.Parent = player\n\n    local rank = Instance.new(\"StringValue\")\n    rank.Name = \"Rank\"\n    rank.Value = \"Beginner\"\n    rank.Parent = stats\nend)","values":"Change rank.Value to set the starting rank. StringValue stores text; IntValue stores whole numbers."},
{"name":"Anti-Fall Reset Zone","category":"World","type":"Script","where":"Inside a large Part below the map in Workspace","code":"local zone = script.Parent\n\nzone.Touched:Connect(function(hit)\n    local character = hit.Parent\n    local humanoid = character:FindFirstChildOfClass(\"Humanoid\")\n    if humanoid then\n        humanoid.Health = 0\n    end\nend)","values":"Place the invisible Part below the playable map. Set CanCollide to false and Transparency to 1 in Properties."},
{"name":"Random Spawn Position","category":"Player","type":"Script","where":"ServerScriptService; create several SpawnLocation objects in Workspace","code":"local Players = game:GetService(\"Players\")\nlocal spawns = {}\n\nfor _, object in ipairs(workspace:GetChildren()) do\n    if object:IsA(\"SpawnLocation\") then\n        table.insert(spawns, object)\n    end\nend\n\nPlayers.PlayerAdded:Connect(function(player)\n    player.CharacterAdded:Connect(function(character)\n        if #spawns == 0 then return end\n        local spawnPoint = spawns[math.random(1, #spawns)]\n        character:PivotTo(spawnPoint.CFrame + Vector3.new(0, 4, 0))\n    end)\nend)","values":"Create at least one SpawnLocation in Workspace. Add more to increase the variety of spawn points."}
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
let activeLibraryCategory="All";
function renderExamples(query=""){
 const host=document.getElementById("scriptItems");host.innerHTML="";
 const categories=["All",...new Set(examples.map(s=>s.category||"Basics"))];
 const bar=document.getElementById("libraryCategories");
 if(bar){
  bar.innerHTML="";
  categories.forEach(category=>{
   const b=document.createElement("button");b.type="button";b.className="category-chip"+(activeLibraryCategory===category?" active":"");b.textContent=category==="All"?(language==="en"?"All":"Vše"):category;
   b.addEventListener("click",()=>{activeLibraryCategory=category;renderExamples(document.getElementById("scriptSearch").value)});bar.appendChild(b);
  });
 }
 const q=query.toLowerCase();
 const found=examples.filter(s=>(activeLibraryCategory==="All"||activeLibraryCategory===(s.category||"Basics"))&&(s.name+" "+(s.category||"")+" "+s.code).toLowerCase().includes(q));
 const count=document.getElementById("libraryCount");
 if(count)count.textContent=language==="en"?found.length+" of "+examples.length+" examples":found.length+" z "+examples.length+" ukázek";
 if(!found.length){host.textContent=t("noResults");return}
 found.forEach(s=>{const b=document.createElement("button");b.className="script-item";b.dataset.name=s.name;b.innerHTML='<span class="script-item-name"></span><span class="script-item-meta"></span>';b.querySelector(".script-item-name").textContent=s.name;b.querySelector(".script-item-meta").textContent=(s.category||"Basics")+" · "+(s.type||"Script");b.addEventListener("click",()=>selectExample(s));host.appendChild(b)});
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
 const d=(language==="en"?exampleGuidesEN:exampleGuides)[s.name]||{
 title:language==="en"?"Where to put the script and how to set it up":"Kam skript vložit a jak ho nastavit",
 type:s.type||"Script",
 where:s.where||"ServerScriptService",
 steps:language==="en"?["Create the objects listed in the Explorer location.","Insert the script using the exact script type shown above.","Paste the code and press Play to test it."]:["Vytvoř objekty uvedené v umístění v Exploreru.","Vlož skript přesně uvedeného typu.","Vlož kód a spusť Play."],
 values:s.values||""
};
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


// ROBLOX TOOLKIT ONE-CLICK ONLINE UPDATER
(() => {
  const CURRENT_VERSION = "0.6.0";
  const VERSION_URL = "./version.json";
  const button = document.getElementById("updateButton");
  const label = document.getElementById("updateLabel");
  if (!button || !label) return;

  let checking = false;
  let updating = false;
  let updateAvailable = false;
  button.hidden = true;

  const newer = (remote, current) => {
    const a = String(remote).split(".").map(Number);
    const b = String(current).split(".").map(Number);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const x = a[i] || 0, y = b[i] || 0;
      if (x > y) return true;
      if (x < y) return false;
    }
    return false;
  };
  const setLabel = value => { label.textContent = value; };

  async function checkForUpdates() {
    if (checking || updating) return;
    checking = true;
    try {
      const response = await fetch(VERSION_URL + "?t=" + Date.now(), {cache:"no-store"});
      if (!response.ok) throw new Error("Version check failed");
      const data = await response.json();
      updateAvailable = !!data.version && newer(data.version, CURRENT_VERSION);
      if (updateAvailable) {
        button.hidden = false;
        button.classList.add("update-available");
        setLabel(language === "en" ? "Update available · " + data.version : "Je dostupná aktualizace · " + data.version);
        button.title = data.notes || "";
      } else {
        button.hidden = true;
        button.classList.remove("update-available");
      }
    } catch (error) {
      console.warn("Roblox Toolkit update check:", error);
    } finally {
      checking = false;
    }
  }

  function waitForState(worker, targetState) {
    return new Promise(resolve => {
      if (!worker || worker.state === targetState) return resolve(true);
      const timeout = setTimeout(() => resolve(false), 20000);
      const listener = () => {
        if (worker.state === targetState || worker.state === "redundant") {
          clearTimeout(timeout);
          worker.removeEventListener("statechange", listener);
          resolve(worker.state === targetState);
        }
      };
      worker.addEventListener("statechange", listener);
    });
  }

  async function installUpdate() {
    if (!updateAvailable || updating) return;
    updating = true;
    button.disabled = true;
    setLabel(language === "en" ? "Downloading update…" : "Stahuji aktualizaci…");
    try {
      if (!("serviceWorker" in navigator)) {
        location.reload();
        return;
      }

      const registration = await navigator.serviceWorker.getRegistration("./") ||
        await navigator.serviceWorker.register("./sw.js");

      await registration.update();

      let worker = registration.installing;
      if (worker) {
        setLabel(language === "en" ? "Installing update…" : "Instaluji aktualizaci…");
        await waitForState(worker, "installed");
      }

      if (registration.waiting) {
        registration.waiting.postMessage({type:"SKIP_WAITING"});
      } else if (registration.installing) {
        await waitForState(registration.installing, "installed");
        if (registration.waiting) registration.waiting.postMessage({type:"SKIP_WAITING"});
      }

      setLabel(language === "en" ? "Reloading…" : "Obnovuji stránku…");
      const controllerChanged = new Promise(resolve => {
        const timeout = setTimeout(resolve, 12000);
        navigator.serviceWorker.addEventListener("controllerchange", () => {
          clearTimeout(timeout);
          resolve();
        }, {once:true});
      });
      await controllerChanged;
      location.reload();
    } catch (error) {
      console.error("Update installation failed:", error);
      setLabel(language === "en" ? "Reloading latest version…" : "Načítám nejnovější verzi…");
      location.reload();
    }
  }

  button.addEventListener("click", installUpdate);
  checkForUpdates();
  setInterval(checkForUpdates, 30000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) checkForUpdates();
  });
  window.addEventListener("focus", checkForUpdates);
})();
