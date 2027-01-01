# Changelog – Your Influence Command

Newest first. Version = the number in the site footer (it rises by one with every commit). Each change was tried on ?beta=1 first, then made live.

## 1 Jan 2027 – 🗒️ Sticky notes on lots (needs extension 0.8.3, coming soon): click any lot, building or construction site in the game and pin a note to it. It goes on Skippys Sticky Wall, and a small yellow note marks the lot in the game. Hover to read it, click to open it on the wall. Help page updated.

## 1 Jan 2027 – 📦 Production: a process now starts only as many runs as will fit in the store they go to, and says so, instead of the whole approval failing ("inventory volume exceeded"). The rest stays in the plan to start when there's room. Help page updated.

## 1 Jan 2027 – ♻ Every Hub tool now reads the game again just before your wallet opens when you collect or start something. Anything already collected is left out instead of failing the whole approval ("processor not running"), and if a building is already working it tells you which one. Help page updated.

## 1 Jan 2027 – Fixed: the steps table in a production plan ran off the side of the screen and hid the Status column. It now fits.

## 31 Dec 2026 – 🗒️ Production: when a plan needs things that aren't on the asteroid, a new button puts them on Skippys Sticky Wall as a fly-in list. Tick each one off once it's on its way. Help page updated.

## 31 Dec 2026 – ⚖ Mining › Supply chain: new Compare buttons. Pick the asteroids you want to see side by side, or just one to see what it's missing. Help page updated.

## 28 Dec 2026 – 🗺 A clear map when planning a flight (needs extension 0.8.2): your asteroids with names, your ships, and tick boxes for orbits, Favorites, marketplaces and more. The switches show in Deck controls once your extension has them. Help page updated.

## 28 Dec 2026 – ⛏ The "No, I'll mine it" button is gone from Production: it only ever showed for resources that asteroid can't mine. What it can mine already goes on the mine list by itself.

## 28 Dec 2026 – ← Back to all plans is easier to find: it's beside Core samples with a green border when a production plan is open, and that bar stays in view while you scroll.

## 27 Dec 2026 – 📡 After you approve something in Production, Storage or Cargo bay, the Hub now shows it's been sent, stops offering it again, keeps checking the game by itself, and tells you when it shows and what's next. Long status lines in a plan now wrap.

## 27 Dec 2026 – ✅ Finish all also collects ships finished in your shipyards (into your own spaceport on that asteroid) and finished asteroid scans.

## 27 Dec 2026 – ✅ Finish all now lists goods moved from one ship to another when the receiving ship has no crew.

## 27 Dec 2026 – 🧪 Core samples: the first time you open it no longer freezes the page for several seconds while it works out what each lot holds.

## 27 Dec 2026 – 🗄 Picking a store now works the same in every Hub tool: each one shows how full it is, how full it would be afterwards where that's known, and says if the goods won't all fit. ⛏ Mining's table now fits the screen, and "All go into" lists the stores under their asteroids.

## 27 Dec 2026 – Fixed: a production plan with a delivery waiting to be finished could stop its page from opening. ⟳ Refresh Game Data on the decks redraws the page you're on again. Behind the scenes, every Hub tool now builds its moves and feeding with the same shared code, and the original Hub page (no longer reachable) was removed.

## 27 Dec 2026 – 🔁 Use every refinery now gives each job to the crew that gets it done soonest, and its times count each crew's skills, habitat, food and queue. Also fixed across Production: a crew without the right skills works at half speed, so the game allows it a shorter job – a very long job is now cut to what that crew can take, instead of the whole approval being refused. When there's nothing to start, a box now says why, and when the next building is free.

## 27 Dec 2026 – 🔁 Use every refinery (Hub › Production › Make on this rock): save the processes you always run on a rock, then start them in every free building with one approval – as much as your stock, the store's room and the game allow. What your production plans still need is left alone.

## 27 Dec 2026 – 🚀 Launch a fleet, Send a fleet, Fuel a ship and Load a ship now send the same way as the other Hub tools: the same thing can't be sent twice in 15 minutes, even after a reload. Fuel a ship also counts propellant already on its way to the ship.

## 27 Dec 2026 – ⛽ Fuel a fleet: a ship with propellant already on its way isn't offered again, and it sends the same way as the other Hub tools. ✅ Finish all now also finishes deliveries to your ships (propellant and cargo).

## 27 Dec 2026 – 🗄 Storage tidy now leaves what your production plans still need in the store they work from (untick the box in step 3 to move it anyway). It also sends the same way as the other Hub tools: it won't send the same rename, move or feed twice in 15 minutes, and it stops if the game data is over 10 minutes old.

## 26 Dec 2026 – 🤝 Fixed: two plans that both leave the other's share alone could each wait for the other. A plan now only holds back for plans you approved before it, and a step it's holding back counts as waiting, not ready.

## 26 Dec 2026 – 🔢 Production plans: "ready" now only counts steps you can start in full. A step that could only start some of its runs was being counted as ready and as waiting.

## 26 Dec 2026 – 🧪 Your production plans now point out when you already have a core sample that covers what they're short of: which lot, how much it holds, a link to it in the game, and a ⛏ Mine it button when the extractor is free.

## 26 Dec 2026 – 🤝 Production now checks what your other saved plans on the rock still need before you approve a new one. If there isn't enough for both, it leaves their share alone and works out what to mine, make or fly in instead – or you can choose to use it anyway.

## 26 Dec 2026 – 🗄 Production › Where things go is down to two choices: where the finished goods go, and where the materials gather. Stores are no longer guessed from their names (only Hydrogen Propellant still looks for your fuel store), in Simple Make too, and the finished store shows again right above Approve. Switching between Simple and Advanced no longer jumps to the top of the page.

## 25 Dec 2026 – 🧪 Core samples now sends through the same shared Approve as the rest of the Hub: it won't send on game data over 10 minutes old, or take or finish the same sample twice within 15 minutes. Core samples and Mining: if an approval never shows up in the game, you can try again after 5 minutes.

## 25 Dec 2026 – ✅ Finish all: an extractor's or refinery's next finished job now shows up without reloading the page. It also sends through the same shared Approve as the rest of the Hub, and leaves out anything you've already finished in the last 15 minutes.

## 25 Dec 2026 – 🛠 Fixed parts of the site sometimes going missing until you reloaded, such as the Logistics Hub opening blank. If your data arrived while the page was still loading, one of its scripts could be dropped.

## 25 Dec 2026 – ⛏ Mining now sends through the same shared Approve as the rest of the Hub: it won't send on game data over 10 minutes old, start the same mining job twice within 15 minutes, or feed a crew another tool has just fed.

## 25 Dec 2026 – 📤 Galley, Production, Storage and Cargo bay now all send through one shared Approve with the same safety checks. The Galley gains two: it won't send on game data over 10 minutes old, and won't feed the same crew twice within 15 minutes.

## 25 Dec 2026 – 🛰 Send a fleet: fixed the propellant figure, which was too low. It now shows what the flight really burns and what's left on arrival, with a warning when there isn't much.

## 24 Dec 2026 – 🏭 Production: fixed the search box losing your typing after every letter.

## 23 Dec 2026 – 📋 Plan tracker: deliveries that have arrived for a step get a ticked “accept it in this approval” line, so there's no trip to Finish all. The step can start in the same approval. Ones still travelling show when they land, and that stock is no longer offered as a move again.

## 23 Dec 2026 – 📋 Plan tracker: collecting a finished job and starting the next step now goes in one approval even when the output store is on another lot.

## 23 Dec 2026 – 📋 Plan tracker: a job only counts for the plan that started it, so two plans on the same rock no longer share one.

## 21 Dec 2026 – 📋 Plan tracker: ⛏ when a plan is short of something you can mine, a yellow box shows your better planned extractor site for it, even if it's not built yet.

## 21 Dec 2026 – 📋 Plan tracker: a job you started in the game now counts only the runs it's really doing, so the rest of the step is still offered.

## 21 Dec 2026 – ⛏ Mining: the Asteroid list now shows rocks where every extractor is busy, greyed out with why.

## 21 Dec 2026 – ⛏ Mining: "All go into" and "All use crew" set Into and Crew on every row at once.

## 21 Dec 2026 – 🧪 Core samples: ⭐ High abundance button ticks only lots at or above the % you set (50% to start).

## 21 Dec 2026 – 📋 Plan tracker: ⚠ warns when another plan on the same rock needs the same input, and whether there's enough for both. Collected output going to another lot is treated as a delivery.

## 21 Dec 2026 – ⚡ Faster: opening Production and Core samples no longer freezes the page for several seconds.

## 20 Dec 2026 – ⏭ Production plans: a finished step can now be collected and the next step started in ONE wallet approval – look for the ticked “collect it in this approval” line on the plan.

## 20 Dec 2026 – 🔎 Search everything: each resource found now has 🏭 Make more and 🚚 Load a ship buttons that open the Logistics Hub ready to go.

## 20 Dec 2026 – 🆕 Captain's log › Log: a "Since you were last here" button shows only what's happened since your last visit, with a quick count by kind; new entries get a green dot.

## 20 Dec 2026 – 🧪 Captain's log › Today: "Ready to collect" now counts your finished core samples too (one line per rock).

## 20 Dec 2026 – 🍽 Feeding crews: every crew drop-down in the Logistics Hub now has a small "Feed first" tick box beside it (plan tracker, Drag & drop, Unload/Fuel a fleet, Fuel/Load a ship too), and Mining, Core samples and the plan builder use the same tidy tick box. Just before your wallet opens the page asks the game exactly how much each crew can take, so they're filled to full and a feed can't go over the limit (no more "E6030 food limit reached").

## 17 Dec 2026 – ✖ Production › Simple Make: a CLEAR button next to FILL starts step 2 again (what to make, amount and search cleared; the rock stays).

## 16 Dec 2026 – ⚡ Production: Simple Make is live for everyone (pick the rock, what and how much, and where to put it – the rest is done for you), with a new 🛢 FILL button: the most that fits in the store you put it in, and every input it needs.

## 16 Dec 2026 – ✅ Finish all: construction lines now say what's being built, e.g. "Refinery site #42,981" instead of "Building #42981".

## 15 Dec 2026 – 🚚 Products: open a product's row and each rock that holds it has a "Load a ship on <rock>" link (with how many cargo ships are parked there) – it opens the Logistics Hub's Cargo bay › Drag & drop on that rock.

## 15 Dec 2026 – 🖐 Cargo bay › Drag & drop: choose how much to move. Click the amount on a resource in the card, type e.g. 2kt or 500t and press Enter – the next drop moves just that much (or what fits).

## 14 Dec 2026 – ⛔ Production plans: a plan that needs something not on the rock now says so plainly – "You don't have Fluorine on TRCS CMS – fly it in or buy it", with the later steps marked stuck and a note in the plans list. A red warning before you approve lists anything you'll need to bring in.

## 14 Dec 2026 – 📤 Cargo bay › Unload a fleet: the reverse of Load a fleet. Tick the ships parked on a rock, pick one warehouse or tank farm, and unload all their cargo in one approval. Click a ship's amount to untick anything you want to keep on board; what doesn't fit stays on the ship. (Thanks for the player idea.)

## 14 Dec 2026 – 🖐 Cargo bay › Drag & drop: with lots of ships parked, the buildings stay in view – the ships sit in their own scroll box, and an opened ship shows beside them instead of underneath. (Thanks for the player feedback.)

## 13 Dec 2026 – 🖐 Cargo bay › Drag & drop: a store that's already over-full in the game no longer blocks your moves – "Too much for …" now only checks the places you're moving things into.

## 11 Dec 2026 – 🧬 The SkippyChain: the cards now follow the rock in its own "Use my stock on" box – they were using the site's rock box, so stock and "can't mine" lines could name the wrong rock. Leave it on "please select" to see stock across all your rocks.

## 11 Dec 2026 – 🪨 Status pages (Extractor, Bioreactor, Marketplace, Spaceport, Habitat): picking a rock now shows just that rock – they were still showing every rock.

## 10 Dec 2026 – 🔄 Logistics Hub: ↻ Check the game again (and the automatic checks after an approval) no longer reload the whole page – the Hub updates in place, stays where you'd scrolled to, and finished deliveries drop off straight away.

## 10 Dec 2026 – ✅ Finish all: buildings ready to complete their construction are now listed – they were being missed.

## 9 Dec 2026 – 🖐 Logistics Hub: scrolling sideways on a Mac trackpad no longer swipes you back a page – it looked like the page reloading.

## 9 Dec 2026 – 🧪 Core samples: your 🏗 planned and being-built extractors are listed too, so you can sample their lots before they're built (new 🏗 Planned only button). Each Core Drill now comes from the nearest storage with one – no drop-down. Up to 100 new samples per approval; the rest wait for the next one.

## 9 Dec 2026 – ⚙ Production plan alerts (needs extension 0.8.1, coming soon): the Command Deck tells the extension when your plan steps finish, so it can pop up an alert and put a number on its icon. Click either to open that plan.

## 9 Dec 2026 – 🖐 Drag & drop moved to the Cargo bay and now does ships too: your parked ships along the top, storage underneath. Load ships (propellant into the tank, the rest into the hold), unload them, or swap between ships parked together – each drop adds only what fits. One approval for the lot. (The Storage › Drag & drop tab is gone – it's all here now.)

## 9 Dec 2026 – Production plans: when an earlier step is done but only part of what it made is in the storage, you can start the runs it covers now ("option: start now with the 1,125 t here"), unticked until you choose it.

## 9 Dec 2026 – Weights read the same everywhere: kg under 1 t, t under 1,000 t, kt above (e.g. 585 kg · 81 t · 3.93 kt). The Logistics Hub tools used to show tonnes only.

## 8 Dec 2026 – Storage: new 🖐 Drag & drop tab. Drag resources between the warehouses and tank farms on one rock, or into your cargo ships landed or docked there, then approve all the moves in one go. Level bars show how full everything will be.

## 8 Dec 2026 – Crew drop-downs: a crew with more than 24 hours of jobs already queued is greyed out with "🚫 queue full until …" and can't be picked – the game would refuse the job. Production never picks one for you.

## 8 Dec 2026 – Production plans: a waiting step now says how much of a missing input is in the rock's other warehouses and tank farms (the two biggest, then "+N more"), with an option to move what's still needed into the materials warehouse in the same approval.

## 7 Dec 2026 – Production plans: the Runs column now shows the weight of each input needed, and a waiting step says how much is there and how much more is needed. If there's enough for some runs, you can choose to start those now (tick it or click the green option text).

## 6 Dec 2026 – Fix: after a tab was left idle for a long time, the top bar filled up with repeated Refresh Game Data, Search and Help buttons.

## 5 Dec 2026 – New: Construction planner › 🏗️ My planned sites – adds up what all your planned sites on a rock still need (less what's already delivered), with a folded list of each site, its delivery % and reservation time left.

## 5 Dec 2026 – New: 🚀 Supply Run on the Bridge (gold button, top left of the viewscreen) – everything your Production plans, Sticky Wall, Construction planner and planned sites still need that you don't have, with every way to get each item: mine, make, fly in from your other rocks, or buy. By rock or all rocks. Read only.

## 5 Dec 2026 – Faster: the 600 belt orbits (background and belt map) are downloaded once instead of twice, and your browser keeps them for next time.

## 5 Dec 2026 – Load one ship and Storage Management: click an item's name to pick all of it (same as ALL). Storage Management › Move it: untick a building to leave it out of the moves.

## 5 Dec 2026 – Logistics Hub › Finish all: if your last approval still isn't all showing in the game after 5 minutes, the amber warning (with a link to the transaction) now shows – it never did before. Also a code tidy: old switches and code that never ran removed (no visible change).

## 4 Dec 2026 – One shared "what has to be flown in?" check (vendor/flyin.js), counting stock on the rock all the way down the chain. Construction planner: the ⛽ propellant line says what to fly in to make propellant on the build rock (TRCS CMS no longer wrongly said it can't). Travel: rocks that could refuel name what to fly in. SkippyChain: pick a rock and a line says it can make the product, or what to fly in.

## 4 Dec 2026 – Logistics Hub › Mining: an extractor that has finished but not been collected now has an "in game ↗" link to open it in the game and finish it.

## 2 Dec 2026 – Crew Quarters: new Crewmates console – every crewmate as a card, with class buttons and an Arvad button (class counts then show Arvad only). Click one for their class, collection, title, traits, personality and what they add to each job.

## 2 Dec 2026 – Logistics Hub › Mining, Core samples and the Cargo bay tools: after you approve, the 📡 Sent list stays and the button waits (⏳ Waiting for the game to show your last approval) until the game shows them all. The game is checked from 10 seconds (was 20).

## 2 Dec 2026 – Logistics Hub › Finish all: after you approve, the button waits (⏳ Waiting for the game to show your last approval) until the game shows them all, checking from 10 seconds – then it's free again.

## 2 Dec 2026 – Logistics Hub: one shared Feed the crews box, Approve button, Saved sets and crew / rock drop-downs across the Hub tools – the same everywhere. Feed boxes are ticked for you only at 60% fed or less, and never for a busy crew. Cargo bay tools get the big orange Approve button and the 📡 "Sent – waiting for the game" box (Load, Fuel, Launch and Send).

## 2 Dec 2026 – Logistics Hub › Production: new 💾 Saved sets in ⛏ Mining (save the ticked extractors under a name) and in Make on this rock (save the rock, product and amount) – pick one next time and it's all filled in.

## 30 Nov 2026 – Logistics Hub › Core samples: fixed – a crew aboard a ship in orbit was offered for samples and feeding, so the game refused the whole approval (E4003 in orbit). Those crews now show as in orbit and are left out.

## 30 Nov 2026 – Logistics Hub › Core samples: new 💾 Saved sets – save the ticked extractors and their resources under a name (say, "Water on TRCS CMS") and pick it next time.

## 30 Nov 2026 – Construction planner: fixed – the rock's own stock was counted twice, so Make it here? could say No and Fly in say Nothing when something was still needed. A ✓ Yes now has a 🏭 Make it in the Hub › link that opens Production filled in.

## 30 Nov 2026 – Logistics Hub › Cargo bay › Load one ship: new 🛰 Send it – once the ship is loaded and launched, it opens Send a fleet with the ship ticked and the destination filled in.

## 30 Nov 2026 – Logistics Hub: one 🧭 Tour button instead of two – on What needs doing it tours the whole Hub, on any other console it tours that console.

## 30 Nov 2026 – Logistics Hub › Finish all: arrivals at the top – crews with an arrival come first, and the arrival first in each crew.

## 30 Nov 2026 – Extension 0.7.6 is out: a 🧭 game tour for new players – a guided look round the game screen, from the belt to an asteroid, onto a lot and back. Offered once; take it again from the extension's Options.

## 29 Nov 2026 – Captain's log › Skippys Sticky Wall (now 🗒️ – 📌 stays for the start page): new 🗒️ Sticky buttons send things to the wall from the Construction planner, The SkippyChain, the Hub's Production and Cargo bay, Galley, Mining, Core samples, Fuel a ship, Send a fleet, Where to buy, Storage tidy, Materials at risk and the Bridge map's rock card; new 🧹 Clear board; note icons fit inside the note.

## 29 Nov 2026 – New 🧭 tours: a guided tour of the Command Deck (🧭 Tour beside Help, offered once to new visitors), a Logistics Hub tour (🧭 Hub tour), and one for each Hub console – Storage, Galley, What needs doing, Production and Cargo bay (🧭 Tour this console on the viewscreen).

## 29 Nov 2026 – Logistics Hub › Cargo bay: new 🛰 Send a fleet – fly ships in orbit to one asteroid in one approval, each as soon as it can or all arriving at a time you pick (in your own time). Uses the game's own flight maths.

## 29 Nov 2026 – Logistics Hub › Cargo bay: new 🚀 Launch a fleet – tick ships docked on a rock (each with its commanding crew on board) and send them all up into orbit in one approval, by spaceport launch or powered launch.

## 29 Nov 2026 – Captain's log › Skippys Sticky Wall: 📦 can add several of the same building at once; boxes on the same rock now share its stock in order (each shows e.g. "2 of 6" and only counts what the boxes before it left); new 🧮 Total box adds up everything the rock's boxes still need, with make ›.

## 29 Nov 2026 – Captain's log › Today: a small ✅ Finish all link in the Ready to collect card opens the Logistics Hub's Finish all.

## 29 Nov 2026 – Logistics Hub: new ✅ Finish all – the game's Finish All Ready Items for every crew at once, in one approval (processes, extractions, construction, deliveries, core samples, arrivals). From the What needs doing tile, a button in Production on finished processes and ready moves, and a link on the extension's Logistics Hub card (0.7.5). Afterwards it lists what was just finished.

## 29 Nov 2026 – Logistics Hub › Core samples: a crew with a full schedule can now finish its samples (the game allows it – only new samples need room in the 24-hour queue). And just before the wallet opens, the page checks for samples you've already finished in the game; if there are any, nothing is sent, the list is updated and you press Approve again (before, one already-finished sample made the whole approval fail with "incorrect status").

## 28 Nov 2026 – Logistics Hub › Production: plans now pick the recipes that fill the least storage over the whole chain (1 kt of Fused Quartz went from 1013% of the warehouse to about 1% – Silica now comes from Olivine Enhanced Weathering, not the Pidgeon Process). Every step has a drop-down to swap its recipe (★ = least storage), and a plan that won't fit offers ✂ Make it in rounds.

## 28 Nov 2026 – Crew Quarters: new ↕ Order drop-down beside 🍽 Feed crews – ready first then soonest ready, crew number, crew name, asteroid (a heading per rock), ship (crews aboard first, a heading per ship), hungriest first, most crewmates. Remembered in your browser.

## 28 Nov 2026 – Logistics Hub › Storage: new 🧹 Empty a storage – pick a warehouse or tank farm and everything in it goes to the other storage on the rock that already holds the same resource (the one with the most first), or to the nearest storage with room. Nothing is filled past 95%; anything that won't fit stays and is listed.

## 28 Nov 2026 – Logistics Hub › Production › Where things go: the fuel processing store now shows how full it is and "not used in this plan" when the plan makes no Hydrogen Propellant, instead of a blank space.

## 28 Nov 2026 – Logistics Hub › Storage: 📦 Storage Management is now the first button (and opens first), then 🚚 Deliveries, then 🗄 Storage tidy.

## 28 Nov 2026 – Logistics Hub › Production plans: a step you started in the game yourself now shows as ⚙ running ("started in the game") instead of waiting. Also: Crew Quarters has an ⬇ Export crews button on its screen, and status pages for spaceports, habitats, marketplaces and storage no longer show empty Output / Finishes / Time left columns.

## 28 Nov 2026 – Fristy's requests, now live for everyone: Belt flights show other players' crew names · Crew Quarters › Crews: ⬇ Export crews (CSV) · Habitat status shows how full each habitat is and when the crew bonus starts to drop · Spaceport status shows how full each spaceport is and when launches get delayed · Trade Deck: new Trade deliveries page (only deliveries with other players). Also live: Production's ⛏ "No, I'll mine it" for raw resources the plan would make. Help page updated.

## 28 Nov 2026 – Tidy-up: the old Flight Deck map drawing and other unused code removed; every test switch folded away (nothing should look different).

## 28 Nov 2026 – The viewscreen map (Bridge, Asteroids page, Flight Deck): asteroids now go round the Adalia star anticlockwise, the right way, like the game. The map was drawn as a mirror image before, so everything turned clockwise and your rocks sat on the wrong side of the star.

## 28 Nov 2026 – Extension 0.7.4 is on the Chrome Web Store: a new Asteroids card at the top of the game, right of the Buildings card. It lists your asteroids, Adalia Prime and any you add – pick one and the game's camera flies to it. Camera only, no game actions.

## 28 Nov 2026 – Logistics Hub › Production › ⛏ Mining: Auto now picks crews with at least one Miner (a crew with no Miner mines at half speed and filled its 24-hour queue too soon – this caused a "crew resting" failure when starting lots of extractors at once). Extractors with no Miner crew free start unticked – tick one to use another crew at half speed, or pick it in the Crew column (marked "no Miner – half speed"). Crew time also allows for each crew's mining bonus, station and food. The Time column now shows the real time for the crew picked.

## 28 Nov 2026 – Logistics Hub › Cargo bay: new ⛽ Fuel a fleet – fill the tanks of several ships parked on the same rock from the propellant in storage there, in one approval. All ships ticked to start with; pick which stores and in what order (nearest first); not enough for them all? share it out evenly or fill them in order; best ready crew picked (can be changed). No propellant there? a button opens Production with enough to fill them. Help page updated. (A community request from Fristy.)

## 27 Nov 2026 – Logistics Hub › Production: when an input is used both by the propellant step and an earlier step (e.g. Hydrogen for Hydrogen Propellant and for Tungsten Powder), each store now gets only its own share – the fuel processing store gets what the propellant needs, the materials warehouse the rest. Before, it all went to the materials warehouse and wouldn't fit.

## 27 Nov 2026 – Logistics Hub › Fuel a ship: the message after sending now says the right thing – after moving the inputs it tells you to finish the moves and come back to start the refinery; after starting the refinery it says the propellant goes in the tank when it's done.

## 27 Nov 2026 – Science Lab › Spectral type raws: new "Your rocks compared" table – every scanned rock side by side, a tube and % per raw material, richest rock lit up.

## 27 Nov 2026 – Science Lab › Spectral type raws: pick a type you own a scanned rock of and the tubes fill to that rock's abundance, with the % under each raw material.

## 27 Nov 2026 – Logistics Hub › Production: new 🧪 Core samples tab – finish ready samples and take new ones on your extractors' lots in one approval. Each lot shows its richest resource (the sample is set to it); pick an asteroid and a resource to sample it everywhere it's found. Uses a Core Drill from the nearest storage on the rock, spreads the work over your crews (allowing for their core-sampling bonus and food), feeds free crews first, and checks the game again by itself after approving.

## 27 Nov 2026 – Logistics Hub › Mining: Feed the crews only offers crews that are free right now – the game won't feed a working crew (E6009 crew resting); a busy crew shows when it's free.

## 27 Nov 2026 – Logistics Hub › Mining: the Crews list shows when each crew is busy until as a date and time (e.g. Sat 28 Nov, 21:40).

## 27 Nov 2026 – Logistics Hub › Mining: new "Feed the crews" step – crews doing the mining that aren't full are fed first in the same approval, from the biggest Food stock on their rock (ticked by default). Help page updated.

## 27 Nov 2026 – Logistics Hub › Production: new ⛏ Mining tab – restart your idle extractors from core samples with yield left on the same lot, in one approval. Pick an asteroid and a resource (e.g. Pyroxene) to tick every extractor with a sample of it. Mines everything left in the sample by default, into a storage that takes it all, with the starts spread over your crews (24 h queue each). The ⛏ tile on What needs doing opens it. Help page updated.

## 26 Nov 2026 – Logistics Hub › Cargo bay: new ⛽ Fuel a ship – pick a ship, fill its tank (or set an amount) from storage or by making Hydrogen Propellant at a refinery straight into the tank; moves the inputs first if needed, says what's short and what's already being made. Export for production and Load one ship are now one tool: Load one ship has an optional "Fill it for something to make" (products, buildings or ships) that fills in what the build rock is missing, with "Make in Production" buttons for anything short. Production can make propellant straight into a parked ship's tank. Help page updated.

## 25 Nov 2026 – Extension 0.7.3 is on the Chrome Web Store: a new amber Logistics Hub card at the far right of the deck strip in the game. Click it to open the Logistics Hub on your Command Deck tab (through the airlock as usual).

## 24 Nov 2026 – The SkippyChain: new ways to fit long chains on screen. A View drop-down picks Wide tree, Small cards, One level or List (remembered in the browser), and every view has zoom (− / + / Fit to screen, drag to move). Help page updated.

## 24 Nov 2026 – Logistics Hub › Production plans: waiting steps link to the building they're waiting on (also from the waiting box). If a finished step's output landed in another building, the plan says where and offers the move in the same approval; if only some is there it says how much. Help page updated.

## 23 Nov 2026 – Logistics Hub › Cargo bay: fuel gauge for each ship you can pick (propellant against a full tank, green / yellow / red). Help page updated.

## 23 Nov 2026 – Logistics Hub › Production plans: "waiting for" no longer lists steps that are already done; if a done step's output hasn't reached the materials store yet, it says so. Help page updated.

## 23 Nov 2026 – Logistics Hub › Production plans: colour coding – each process's status (done, ready, running, to collect, waiting) has its own colour, with a coloured bar on each row and matching boxes at the top. Help page updated.

## 22 Nov 2026 – Extension 0.7.2 is on the Chrome Web Store: much lighter status dots (big rocks no longer slow the game when zoomed out), Buildings card moved top right with a Hide planned sites tick box, deck strip and Buildings card tucked away until you hover, map tags and markets switched in Options, tidier Options page, and the food bar now shows on full crews.

## 21 Nov 2026 – Logistics Hub: four consoles (Storage · Galley · chair · Production · Cargo bay), opens on Storage. New Storage Management – gather what you want to make into one warehouse or tank farm, with how many to make (units or weight), and feed the moving crew in the same approval. Help page updated.

## 21 Nov 2026 – The SkippyChain: the amount can be given in units or by weight (kg / t / kt) – a weight on a module shows how many units it makes. Help page updated.

## 21 Nov 2026 – One viewscreen: the Flight Deck's navigation window is now the same map as the Bridge (buttons at the top, Rocks list, orbit colours), with your ships switched on, a taller window and a Ships tick box. Help page updated.

## 21 Nov 2026 – Travel refuel check: a rock now only counts as able to refuel from storage or its markets with at least half a tank for the chosen ship (was 1 t). Help page updated.

## 21 Nov 2026 – Logistics Hub › Cargo bay › Export for production: "Spread it over N ships here instead" in step 4 hands the load to Load a fleet, so several ships share it evenly. Help page updated. From a community request.

## 21 Nov 2026 – Flight Deck › Belt flights: new Departures and Arrivals tab – who left and who landed across the belt in the last 7 days. Also fixed Belt flights sometimes staying on "Loading…". Help page updated. Asked for by a community player.

## 21 Nov 2026 – Number format: choose 1,234.5, 1.234,5 or 1 234,5 in Deck controls; the whole site follows, Logistics Hub included. Help page updated. Asked for by a community player.

## 21 Nov 2026 – Flight Deck › Travel: distances coloured by how far away each rock is right now (green under 1 AU, lime 1–2, yellow 2–3, red 3+). Help page updated. Asked for by a community player.

## 21 Nov 2026 – System map (the Bridge viewscreen and the Asteroids page): each of your rocks has its own orbit colour, and a Rocks ▾ list shows or hides each one. Adalia Prime moved from the top bar into that list. Help page updated. Asked for by a community player.

## 21 Nov 2026 – Watch list fix: each tick box now sits right beside its own product (they were stretched wide, so a click could land on the next product), and ticking no longer jumps the list back to the top. Reported by Mark.

## 21 Nov 2026 – Engineering › Products › Control panel: a watch list. Choose which products to watch for each rock; each dial shows what's in storage plus what's being made right now. Raw materials listed first, "Show all products" for the rest. Help page updated. Asked for by a community player.

## 20 Nov 2026 – ⟳ Refresh Game Data now works on every page: it redraws the page you're on (Travel and planners too) and fetches the belt-wide market, belt flights and recent trades again. Help page updated. Reported by a player.

## 20 Nov 2026 – Crew planner: new Rock drop-down to show just the crews on one rock (also for Best crew for each job). The "Find a crew" box is gone. Help page updated. Asked for by Mark.

## 20 Nov 2026 – Market bug fix: opening a product with lots of listings (e.g. Core Drill, Feldspar on Whole belt) no longer keeps adding "Filter this table" boxes and blanks the table. Reported by a player.

## 19 Nov 2026 – Table headings now stay fixed at the top when you scroll a table on a deck viewscreen (e.g. Ships), joined to the NAVIGATION / page name / rock picker bar. Asked for by Mark.

## 19 Nov 2026 – Extension 0.7.1 is on the Chrome Web Store: a Buildings card at the top of the game lists your buildings on the rock you're looking at – pick one to jump to it (order set in Options, storage first). New option to hide the deck strip until you hover.

## 18 Nov 2026 – Production plans: a step that's still running but has runs left can now start the rest in another free building of the same type (it used to say "Nothing ready to start yet"). Tick boxes let you choose which ready processes go in the approval. Help page updated. Asked for by Mark.

## 18 Nov 2026 – Construction planner: "in game ↗" link next to the ship on the First send and Then send lines (shows with the extension installed).

## 16 Nov 2026 – Extension 0.7.0 is on the Chrome Web Store: the deck strip at the bottom of the game no longer jumps about when you scroll the My Crews list.

## 15 Nov 2026 – Extension 0.6.9 is on the Chrome Web Store: crews with no crewmates no longer leave a stray food bar in the game's My Crews list.

## 15 Nov 2026 – Community suggestions, all live together (asked for by a player on Discord, worked through with Mark):
- Maps (Bridge viewscreen, Asteroids page, Flight Deck navigation window): full screen, pause the turning, zoom, click a rock (or Adalia Prime) for a small card, and an Adalia Prime tick box.
- Travel: Include Adalia Prime (remembered, so it can be your default). Refuel check now counts propellant in storage and for sale on the belt (Adalia Prime always counts), and flags rocks that could make it if you bring the powders; fixed rocks like TRCS CMS wrongly showing "can't refuel" when their chain loops round (Ammonia, Sulfuric Acid). New ⛽ Fuel on the belt table.
- Flight Deck: Activity log is now Belt flights – every ship in flight across the belt. Your crews' history stays in the Captain's log.
- Logistics Hub › Cargo bay: buttons are now Export for production, Load one ship and the new Load a fleet (several ships, about the same weight each; full ships greyed out; you choose what to cut if it won't fit). CLEAR button on items with an amount.
- Construction planner: materials first, then ⚠ Missing (what none of your rocks has and this rock can't make, e.g. no Shipyard), with an option to fly in the raw materials anyway; share a pick-up load across several ships; fuel slider; new refuel rule.
- Help page updated.

## 14 Nov 2026 – Extension 0.6.8 is on the Chrome Web Store: Deck strip (your six Command Deck stations along the bottom of the game) and a gold SkippyChain button on the game's side bar. Help page updated (Extension options, settings switch straight away).

## 14 Nov 2026 – Logistics Hub Cargo bay: new step 4 "Load a ship" – put what your rock is missing to make something into a ship parked on the asteroid you pick; new "📦 Load straight from stock" – pick a rock, a ship parked there, and what to load from its storage; clearer explanations on each step. Things counted one by one now show "units" instead of ×. Help page updated. Asked for by Mark.

## 14 Nov 2026 – New: Site voice – the Logistics Hub airlock and welcome use the most natural-sounding voice your browser offers. Choose another, or no voice, in Deck controls › Site voice (with a ▶ Test button; saved in your browser, no extension needed). Help page updated.

## 14 Nov 2026 – Help page: the Logistics Hub airlock and welcome use your browser's own voice – how to change it.

## 14 Nov 2026 – Logistics Hub Production: a saved plan now shows 🚚 Moves on their way – deliveries still arriving at its materials warehouse, with when they arrive, and links to finish them in the game with the crew that sent them (or at the warehouse, where any crew can). Help page updated.

## 14 Nov 2026 – Fix: Production and Construction planners now mine a raw resource on the rock if it can be mined there, instead of flying it in because another rock has some in stock (e.g. Sulfur Dioxide on TRCS Leisure Potato). Reported by Mark.

## 13 Nov 2026 – Logistics Hub: 🗄 Storage tidy is live – rename your buildings with a naming style you choose (every name editable, nothing forced), ↩ put back your old names (saved in your browser before each rename), and gather stock into tidy storage. The rock's name shows in each step's heading. Help page updated.

## 13 Nov 2026 – Captain's log Today: "Finishing soon" jobs no longer count as needing your attention. Logistics Hub: the same-actions guard (15 minutes) now still works after a page reload – remembered in your browser only. Help page updated.

## 13 Nov 2026 – Captain's log Today: new "Finishing soon" list – jobs that finish within 3 hours, with time left. Help page updated.

## 13 Nov 2026 – Fix: table headings stay on top when you scroll – building pictures and "in game" buttons no longer show through them Today's workload jump links (e.g. Waiting to accept) scroll just the Captain's log, not the whole page, so the list shows properly.

## 13 Nov 2026 – Logistics Hub Production: 📋 your production plans are saved when you approve and listed at the top – see each process done / running / to collect / ready / waiting and start the next ones. MAX button (the most you can make from what's on the rock). Search by input or process. Cargo bay: best ship re-picked as flight times come in (with a warning), full ships marked, clear "Click to load" on rock cards. New welcome line. Help page updated.

## 13 Nov 2026 – Captain's log: ✎ edit a note's text. ⚙ Process boxes get "🚚 Plan it in the Logistics Hub" and 📦 Still needed boxes get "make ›" on each short item – both open Production with the rock, product and amount filled in; if the rock can't make it, the box says which building is missing. Help page updated.

## 13 Nov 2026 – Fix: the Logistics Hub can no longer send the exact same actions twice within 15 minutes (a ship was loaded twice because the game data hadn't caught up after the first Approve). Reported by Mark.

## 13 Nov 2026 – New top bar layout: Play Influence on the left; SWAY, Deck controls (always centred) and Refresh Game Data in the middle; search, Command Deck, wallet and Help on the right. On decks with page buttons the bar has its own line. No more jumping about while the page loads, and no stray Logistics Hub button on load. The airlock now says "Warning. Airlock cycling. Entering the Logistics Hub." Help page updated.

## 13 Nov 2026 – Fix: Logistics Hub process starts no longer fail with "E6049: max process time". Very slow processes (e.g. Natural Flavorings Growing – 2 runs) start as many runs as the game allows, and show "⏱ game limit: X of Y runs now – start the rest when it finishes". Reported by Mark.

## 13 Nov 2026 – New deck layout: one deck per crew class and the game buildings it works in. New Mining deck (Core Samples, Lot resources, Resource map, Supply chain). Engineering now holds everything used when making products (Products, planners, Storage status – was Contents –, Deliveries, Leases, Lot leases). Science Lab: Asteroids, Spectral type raws, Bioreactor status. Trade Deck is trading only. Every deck has a status page for its own buildings. Bridge: three stations each side of the chair with building-colour dots; Weapons console removed. Crew Quarters in Habitat yellow, Trade Deck tab in Marketplace green. Feed crews link in Logistics Hub orange. Flight Deck navigation drags the same way as the Bridge. Help page updated.

## 12 Nov 2026 – The SkippyChain can now be opened from the game: with extension 0.6.7, a gold "SkippyChain ↗" button in the game's process window opens that product here – same recipe, amount from the runs set in the game, on that rock.

## 11 Nov 2026 – The SkippyChain: change how something is made on one card and every card for that same product in the chain changes too (e.g. Iron from Olivine instead of Taenite). Community request. To undo: set CAS=false in vendor/chain.js. Help page updated.

## 11 Nov 2026 – SWAY balance: the top bar now shows the SWAY in your wallet, with the game's SWAY icon, just left of Deck controls (Deck controls now sits in the middle of the bar). Updates every 5 minutes; click to read it again. Help page updated.

## 11 Nov 2026 – Science Lab: new Spectral type raws page – pick an asteroid type (rock specimens under glass) and see which raw materials can be mined there, in test tubes coloured like the game's resource groups. Pick a raw material to see which types have it. Help page updated.

## 10 Nov 2026 – Browser extension 0.6.5 is on the Chrome Web Store: ships in flight on the game's system map – your ships and other players' ships (in your friend / foe tag colours), with routes and where they meet their rock, and a tick box for each group. Help page no longer says "coming in 0.6.5".

## 10 Nov 2026 – Skippys Sticky Wall: the heading and tabs sit on the top line, with adding notes and Rock colours on their own line underneath.

## 10 Nov 2026 – Captain's log: Notes are now Skippys Sticky Wall. New 📦 Still needed box (pick a building – shows what's still short on the note's rock) and ⚙ Process box (pick a process and runs – shows the building it needs, whether you have one there, and what's still short). Notes with no rock are white. Help page updated.

## 10 Nov 2026 – Captain's log fix: the Today tab has its own rock picker (starts on All rocks) – it was following the rock picked on another deck. Help page updated.

## 10 Nov 2026 – Captain's log on the Bridge: the captain's chair now opens your Captain's log with three tabs – 🗓 Today (today's workload), 📌 Notes (sticky notes you drag around, tick off, tie to a rock with your own rock colours from 10 game colours, and link together; saved in your browser only) and 📜 Log (everything your crews have done, with Adalia Stardates from the game's own clock). The Bridge consoles roll up while you work on the notes. Deck controls moved to the far left of the top bar, the SkippyChain sits above the chair, and the Weapons console is dimmed on standby. Help page updated.

## 10 Nov 2026 – Logistics Hub: a Hub tab in the main deck's top bar, a matching top bar inside the Hub, Bridge-style side walls, and a 🐞 Report a problem button in the Hub.

## 10 Nov 2026 – Bridge welcome: the doors and Skippy's welcome clip now show only on your very first visit (clicking Skippy in the chair still plays it any time).

## 10 Nov 2026 – Sign-in page: the wallet note now says the site never asks you to sign or send anything, except in the Logistics Hub for game actions you approve.

## 10 Nov 2026 – Galley fix: Feed crews now gives each crew exactly enough to reach 100% food – the same sum the game's own Feed Crew uses. Before, a crew under 50% food was offered too much and the game turned the whole feed down ("food limit reached"). Same fix in Production's crew feeding.

## 9 Nov 2026 – Logistics Hub: a small hidden extra in the airlock for players who don't want to go through it every time. (Not on the Help page – ask Skippy.)

## 9 Nov 2026 – Logistics Hub is now the Logistics Bridge: a viewscreen with consoles, like the Bridge in orange. 🏭 Production (rock, what to make and how much – weight or count, "What's it for?" from building recipes – what you need worked back through the chain, processes in order, where things go with how full afterwards, moves, two crews picked for you with the option to feed them, start processes with finish times). 🚀 Cargo bay (how many rocks to fly in from, the ship there or the nearest one, trips, flight times, and exactly what will be loaded). 🍽 Galley (feed your crews – tick the ones to feed). Crew Quarters: crew cards with crewmate pictures – click a crew to see all its members; 🍽 Feed crews opens the hub. Crew planner: new green look, top part stays put while scrolling. Help page updated.

## 9 Nov 2026 – Logistics Hub, Start processes too?: a process that makes a solid (e.g. Magnesium, Boric Acid, Nitric Acid) no longer gets stuck when its output would have gone to a tank farm – the nearest storage that can take it is used. Processes that can't start yet are listed one per line with the reason (e.g. every Refinery on the rock is busy). Help page updated.

## 9 Nov 2026 – Logistics Hub: ↻ Check the game again is now in the pinned header (no scrolling up). Already on its way only lists deliveries not yet finished (it was counting finished ones too), and each has an in game ↗ link to the building it's going to instead of a crew column. Flight deck: ship panel text is always cleaned (security check). Help page updated.

## 9 Nov 2026 – Logistics Hub fix: each step's storage must take all its inputs – no more tank farm picked when an input can't go in one (e.g. Hydrochloric Acid for Boric Acid).

## 9 Nov 2026 – New in the Logistics Hub: 🚀 Load a ship – bring what you need from your other rocks. Choose to send the inputs or what they're made from, which rock, which ships (the load is split across them) and which crew moves it; it only loads the ship, you fly and unload it. 🛒 Or buy it on the belt shows the marketplaces selling the load, with cost and in game ↗ links. Also: the full production plan's stages fold away behind Show the stages, and after sending it names the crew to finish with (with an in game ↗ link). Help page updated.

## 9 Nov 2026 – Logistics Hub: the header (LOGISTICS HUB, the wallet warning and Return to the Bridge) now stays pinned at the top of the screen when you scroll.

## 8 Nov 2026 – New: 🚚 Logistics Hub – the one page that can act in the game (button in the deck tool row, through an airlock warning every time). Pick what to make on a rock: it picks a free building near your crews and a storage with room, works out the inputs (what's there, on its way, short, or can be mined/made here), lays out the full production plan in stages using by-products, and moves the stock – nearest first, with distances and trip times. Optional: start the processes that are ready. Nothing happens unless you approve it in your own wallet; long lists go in batches and everything is re-checked just before sending. Plans are saved in your browser. Help and Safety pages updated.

## 7 Nov 2026 – Planners: Fewest flights and Fly in now count a rock that can make something with some ingredients flown in from your other rocks (no more wrong "Not available", e.g. Lead), picking the rock that needs least flown in. Everywhere a page says fly it in (SkippyChain, building tiles, Make it here?) it now says where from – in stock on, or mine it on, one of your rocks. Old Fuel check and Daily Grind files removed.

## 6 Nov 2026 – New Skippy welcome on the Bridge: he now says "Welcome to Skippy's Awesome Command Deck" (also when you click him in the captain's chair).

## 6 Nov 2026 – Bottom of the site: "Enjoying Skippy's Awesome Command Deck?" in gold, a quieter Buy me a coffee button, and PayPal moved to the middle.

## 6 Nov 2026 – Renamed to "Skippy's Awesome Command Deck" (community suggestion) – browser tab title and the full-list download. The browser extension gets the new name in its next update.

## 5 Nov 2026 – Fix: opening Lot leases from the Science Lab no longer lights up The Bridge tab – the Science Lab stays selected.

## 5 Nov 2026 – Deck controls on the Bridge: click the glowing panel above the captain's chair to change the browser extension's settings and friend / foe tags right on the Command Deck (needs extension 0.6.3, now on the Chrome Web Store).

## 5 Nov 2026 – Fix: Crews food % now counts Dietitians and Food Preparation crewmates (Arvad Specialists get their extra half tier), so it matches the game.

## 5 Nov 2026 – New Lot leases page (Science Lab, community request): type any asteroid's name or number to see its lease offer (price a day, minimum term, notice) and every lot on a globe – free to lease, leased by you or leased by someone else. Zoom in, hover a lot for the tenant, price and end date, click it to open it in the game. Colour leased lots by price where prices vary, or by your friend / foe tags (extension 0.6.3+).

## 5 Nov 2026 – Market history: other players' crews now show by name (community request). Unnamed crews still show as "Crew #number".

## 3 Nov 2026 – New Help page (help.html): how to use every deck and the browser extension. Open it with the ? Help button beside ⟳ Refresh.

## Version 621 – 2 Nov 2026 – Engineering: pick a rock and each dial lists its buildings with the time left, soonest first (hover a line for the full name and finish date). Building Status now also lists buildings under construction with their time left.

## Version 598 – 2 Nov 2026 – The SkippyChain: new "Still to produce – whole chain" box (community request). Adds up every product that has to be made anywhere in the chain, across all branches, grouped by building (Refinery, Factory, Bioreactor, Shipyard). Uses your stock first when "Use my stock on" is set. Click a product name to open the SkippyChain on that total.

## Version 596 – 31 Oct 2026 – Production planner: new Shipyard tab for ship parts such as Habitation Modules, hulls, engines and modules (whole ships stay in the Construction planner).

## Version 589 – 30 Oct 2026 – Resource Map: new "All resources" option (community request). Every lot shows the resource it is richest in, blended into a smooth heat map on the real shape. Tick "Show only the best building spots" to light up free lots that are poor in everything – good places for warehouses, refineries and the like – with a list of the best ones.

## Version 583 – 29 Oct 2026 – The Daily Grind deck and Fuel check removed for now (code kept to bring back later).

## Version 578 – 29 Oct 2026 – New Resource Map in the Science Lab: pick a scanned rock and a resource and every lot lights up by how rich it is, in the game's own resource-map colours (6 steps, one colour per resource group). Shows the rock's real shape when you add its 3D model (Add 3D model button right on the page), or a globe otherwise. Your buildings are ringed in the game's building colours; hover a lot for its level; Richest lots list turns the rock to that lot, with an "in game ↗" link on each lot (needs the Command Deck extension).

## Version 565 – 29 Oct 2026 – Refresh fixes on the decks: the ⟳ Refresh button now fetches new data quietly (no loading screen, no Bridge flash, no doubled search boxes and Refresh buttons). A browser refresh goes straight back to the page you were on, and if it was on the viewscreen it stays there; the old header no longer flashes up while it loads.

## Version 560 – 29 Oct 2026 – Filter box above long tables (type to narrow the rows). Building Contents: switch between cards and a table (remembers your choice). Background refresh: game data updates every minute without reloading the page or losing your place. Ship status colours match the game: In orbit blue, In flight orange, Docked white. Tidy: unused old ship-colour test removed.

## Version 557 – 29 Oct 2026 – Construction planner (was Asteroid planner) now plans ships too (Shuttle, Light and Heavy Transport). New Production planner on the Engineering deck: Refinery / Factory / Bioreactor tabs, make any amount (kg / t / kt) of a product on a rock. Both planners ask you to pick a rock first and use the one rock box at the top; Fly in sits beside Fewest flights with each material folded to one line, Materials underneath. The SkippyChain moved to the Bridge: gold console in front of the captain's chair. Tidy: old page banners, drawn banner artwork and header logos (hidden behind the decks) removed.

## Version 536 – 29 Oct 2026 – The Bridge: click Skippy in the captain's chair to hear his welcome again (the bottom of the chair still opens Today's workload)

## Version 532 – 29 Oct 2026 – Removed the old extension download (zip) and its by-hand install steps – everyone installs from the Chrome Web Store now. Extension checks run on GitHub on every extension change.

## Version 526 – 29 Oct 2026 – New deck The Daily Grind (duty board) with Fuel check moved in from Engineering; Fuel check lists rocks that can make fuel if Silica + Tungsten Powder are flown in; raws a rock can't mine can be made there instead (e.g. Hydrogen from Water) in Fuel check, Travel and the Asteroid planner; SkippyChain warns when a raw is on "Mine it" but the chosen rock can't mine it; decks: bottom Updated / Wallet line hidden

## Version 515 – 28 Oct 2026 – Browser extension 0.4.5 (sent to the Chrome Web Store): crowned-S button in the game's side bar back to the Command Deck; switches the game's lot colours (Building Categories highlight) on at every load; download zip + README updated

## Version 506 – 28 Oct 2026 – Where to buy: Quickest / Economy choice (Economy = the trip up to 365 h that burns the least propellant)

## Version 504 – 28 Oct 2026 – Trade Deck: new 'Where to buy' console – nearest places selling a product, flight times there and back, propellant burned and its cost in SWAY, goods and total (one way if the rock sells propellant, else round trip on ½ tank)

## Version 502 – 28 Oct 2026 – Market history: 'Only my trades' tick box lined up with its label

## Version 498 – 28 Oct 2026 – Fix: the money strip and the "Report a problem" line at the bottom kept swapping places every 0.7 s, so that area flickered. They now stay put.

## Version 495 – 27 Oct 2026 – The Bridge: the Standby console is now an orange Weapons console (Armoury station), kept ready for when conflict starts in the game – not linked yet.

## Version 491 – 27 Oct 2026 – Trade Deck: new My trading console – Orders (are you cheapest / top bid?), Watch (pin products, see best prices) and Calculator (what an amount sells for or costs right now, fees included).

## Version 489 – 27 Oct 2026 – ⟳ Refresh button beside the wallet button under the deck tabs: fetches the latest game data without reloading the page.

## Version 487 – 27 Oct 2026 – SkippyChain: sideways scroll bar now stays at the bottom of the screen, so big chains (e.g. Habitat) can be scrolled left/right without going to the bottom first.

## Version 485 – 27 Oct 2026 – Wallet button under the deck tabs shows the connected address (e.g. 0x12c8…96bf); click it to connect or change wallet.

## Version 484 – 27 Oct 2026 – Skippy's Command Deck goes live: the site is now a ship. The Bridge (landing page) and five deck rooms – Flight Deck, Crew Quarters, Science Lab, Engineering, Trade Deck – each with its own look in the game's crew-class colours. Click a console to open that page on the viewscreen; the centre piece takes you back to the deck's start. Search, Play Influence, Command Deck and Connect / change wallet sit under the deck tabs; Download is at the bottom. Phone layout tidied. Skippy's door intro plays once per visit.

## Version 466 – 27 Oct 2026 – Community Tools: added 📊 Influence Tracker (influence-tracker-six.vercel.app).

## Version 435 – 26 Oct 2026 – Supply chain: under each "✗ needs", the quickest rock to fly it from and the flight time leaving now (Light Transport, full tank, 2,000 t cargo).

## Version 433 – 26 Oct 2026 – Core Samples: arranged by rock (each rock its own heading), with a switch to By resource; your choice is remembered.

## Version 430 – 26 Oct 2026 – New page Asteroids › Supply chain: which of your rocks can mine each raw resource, and which rocks need it flown in.

## Version 423 – 26 Oct 2026 – Every table: headings stay in view under the menu, soft row stripes, sort arrows only where you can sort, and click-to-sort on simple tables (Ships, Leases, Status and more).

## Version 422 – 26 Oct 2026 – Today's Workload: Idle buildings and Storage nearly full now show one row per asteroid (click to open); counts are buildings, e.g. "Idle buildings (126 on 6 asteroids)".

## Version 417 – 26 Oct 2026 – Code tidy (nothing players see should change): removed the old page code left in app.js since Version 200 (176 KB → 97 KB), folded about 60 old always-on test switches into plain code, moved the Academy test designs out of the live site folder.

## Version 416 – 26 Oct 2026 – "Try other Community Tools" at the bottom of every page: links to Adalia Academy, Adalia Exchange, Elerium tools and the Influence Tools extension (open in a new tab).

## Version 412 – 26 Oct 2026 – Core Samples: small samples (under 2 t) hidden by default with a tick box to show them, and the choice is remembered. Crew planner: bonuses listed biggest first, with a gap before the ones that don't help.

## Version 411 – 26 Oct 2026 – New "🐞 Report a problem" button on its own line under the support strip. Players describe a bug (page filled in for them, Discord name and wallet optional); reports are saved privately on the server and posted as issues in a private GitHub repo. Limits: 5 per visitor per hour, 30 a day in total.

## Version 403 – 26 Oct 2026 – Asteroid planner: Then send has a full tank / propellant as it is now choice, and keeps half the tank when the build rock can't make propellant; raw materials your other rocks hold or mine (e.g. Taenite for iron) are flown in, and the table and Fewest flights now agree; building tiles line up. Header: title shrinks to fit narrow windows (banner label hides when there's no room); Updated/wallet and Download stay together on one row.

## Version 396 – 26 Oct 2026 – Building Contents: long product names wrap so the amounts stay inside the card.

## Version 388 – 25 Oct 2026 – "Enjoying the Command Deck?" strip above the footer: Buy me a coffee · SkipCoin · PayPal. SkipCoin removed from the top menu; its box now shows only the crypto wallets.

## Version 383 – 25 Oct 2026 – Command Deck button now installs the extension from the Chrome Web Store (one click, automatic updates) instead of the zip.

## Version 381 – 24 Oct 2026 – Search box moved from the banner onto the menu row (slim box, before the Updated lines) so the banner animation is clear.

## Version 379 – 24 Oct 2026 – Updated/wallet lines moved onto the menu row (left of Download); search box moved into the banner (top right); the empty strip is gone.

## Version 378 – 24 Oct 2026 – Landing title: "Quartermaster" and "Command Deck" blue, "Skippy's" white (matches the PDF).

## Version 374 – 24 Oct 2026 – New top layout: page banner at the very top with the page title in the middle, menu under it (banner + menu stay at the top when scrolling), then a slim strip with Updated/wallet on the left and search on the right.

## Version 369 – 24 Oct 2026 – Download button renamed "Download your Command Deck".

## Version 368 – 24 Oct 2026 – Download button opens a choice: Spreadsheet (CSV) or PDF. One file with stock (every asteroid, no filters), buildings, crews and ships. PDF in the site's dark blue style, saved from the print window.

## Version 363 – 24 Oct 2026 – Products: "in game ↗" links on each building in an opened product row (needs the Command Deck extension).

## Version 361 – 24 Oct 2026 – Today's Workload: every idle building has its own "in game ↗" link (one per line in the fold-out)

## Version 359 – 24 Oct 2026 – Page titles tidied: "Your <Page>" with no group word (no more "Your Asteroids Asteroids" or "Your Logistics Products")

## Version 357 – 24 Oct 2026 – Asteroid planner: each building tile shows what you can build on the chosen asteroid (✓ Stock for N · ⚒ Make it here ↗ opens The SkippyChain in a new tab · ⚒ Needs a facility · ✈ Fly some in)

## Version 352 – 24 Oct 2026 – Asteroid planner new layout: Materials + Fewest flights side by side, Fly in full width below, then Facilities and Mine here side by side at the bottom

## Version 347 – 24 Oct 2026 – Asteroid planner: Fewest flights "First send" also offers ships already in flight (marked ✈ landing on …), counting the wait until they land

## Version 344 – 24 Oct 2026 – Skippy's Command Deck browser extension: "in game ↗" links on every page jump your open game tab to a building, lot, ship, crew or asteroid with no reload; Command Deck install button next to Play Influence (code + safety notes in extension/ on GitHub)

## Version 332 – 24 Oct 2026 – SkippyChain: big gold Back and Forward buttons, same size, centred above the top box (Made from and Used in)

## Version 327 – 24 Oct 2026 – Asteroid planner: one building type updates instantly; with two or more, set the counts then press Calculate (no more delay on every click)

## Version 323 – 24 Oct 2026 – Travel: crewed asteroids + chosen trip outlined
- Travel shows only asteroids with a crew on them; a "Show all asteroids" button brings the rest back.
- Clicking a trip outlines it in the table (glowing blue), with the way back dashed.

## Version 319 – 24 Oct 2026 – Asteroid planner: several buildings at once + Travel: launch windows
- Asteroid planner: a tile with a count box for every building, in game build order (Extractor, Warehouse, Tank Farm, Refinery, Factory, Spaceport, Habitat, Shipyard, Bioreactor, Marketplace); the whole plan adds them all up. Clear all button. Tidier layout (fly in wraps, wider materials table).
- Travel: "Launch windows – next 30 days" chart for the clicked trip and the way back (green = best time to leave, red = slow), Show all trips button; table trip times coloured by how good leaving now is.
- Travel: rocks that can't make their own propellant only get half the tank used flying there, so the ship can get back.

## Version 307 – 24 Oct 2026 – Asteroid planner: make it on site + new layout
- Anything that can be fully made on the build asteroid (its own stock, mining and the facilities you have there) is made there instead of flown in.
- Layout: Materials, then Mine here and Facilities on the left; Fly in on the right (opened out, weights in their own column); Fewest flights below.
- Facilities box also lists missing facilities that would let you make a fly-in item on site (e.g. Bioreactor for Soil).

## Version 298 – 24 Oct 2026 – Asteroid planner: "Make it here?" column in the materials table (✓ Yes / ◐ Partly – fly in … / ✗ No, with process, facilities and what to mine)

## Version 295 – 24 Oct 2026 – Asteroid planner: Fewest flights reworked
- "First send" line at the top (no summary box), with a dropdown when more than one ship could go.
- "Then send it" line at the bottom: ship, flight time, load, propellant used or what the trip would need (full tank time, max load, refuel).
- Crew engine bonus in all flight and propellant maths; flight times in weeks / days / hours; slow routes up to ~12 weeks found (no more false "out of range").
- Softer gold, blue destination, green times.

## Version 284 – 24 Oct 2026 – Asteroid planner: Fewest flights summary in a glowing box with gold numbers; "First send" ship line in gold
## Version 282 – 24 Oct 2026 – Asteroid planner: when no ship is at a source asteroid, Fewest flights adds the flight to get your nearest ready ship there (with flight time)

## Version 279 – 24 Oct 2026 – Asteroid planner (Planners › Asteroid planner)
- Pick an asteroid, how many and which building: materials needed vs stock on that asteroid.
- Fewest flights: the fewest of your asteroids that can supply the rest (in stock, mine it or make it there), with Light / Heavy Transport trips.
- Fly in list: best source for each item, your ships on the way or parked there, and where it can be mined. Mine here and facilities you'll use.
- Ships data now carries cargo and destination (app.js).

## Version 264 – 23 Oct 2026 – SkippyChain facility badge
- Each box says which facility it needs (Factory, Refinery, Shipyard …) and whether you have one on the chosen asteroid. Stock line moved to the bottom of the box.

## Version 261 – 23 Oct 2026 – Lot resources: Hide "Planning expired" + Order by
## Version 258 – 23 Oct 2026 – Lot resources: all lots, building pictures and game category colours; quiet grey "Planning expired"

## Version 253 – 23 Oct 2026 – Ships: crew class colours match the game
## Version 250 – 23 Oct 2026 – Ships: Crew on board (cards with faces, class colours, food bar; empty crews hidden)

## Version 246 – 23 Oct 2026 – Connect wallet
- Button at the top right and on the wallet page: pick an installed Starknet wallet; reads the address only.

## Version 241 – 22 Oct 2026 – SkippyChain: process shown on single-recipe boxes (long names scroll); "None in stock" in red
## Version 235 – 20 Oct 2026 – SkippyChain: Back button + Up one level
## Version 233 – 20 Oct 2026 – Page titles tidied ("The SkippyChain", "Your Market", "Your Travel Planner" …)
## Version 231 – 20 Oct 2026 – Tab icon (crowned S)
## Version 230 – 20 Oct 2026 – Wallets with no storage can use the site
## Version 228 – 19 Oct 2026 – SkippyChain: top-down tree + "Focus on this" with a trail back (chain.js v63)
## Version 224 – 19 Oct 2026 – Ships: from / destination in their own colours

## Version 218 – 19 Oct 2026 – Own header
- "Quartermaster Skippy's Command Deck" (Rye font, glow, logos at both ends, title follows the page); Adalia Academy bar removed.

## Version 205 – 19 Oct 2026 – Menu: hovering another group switches dropdown; dropdowns slide open with group colour and glow
## Version 202 – 19 Oct 2026 – Automatic version number in the footer (deploy stamps it)

## Version 200 – 18 Oct 2026 – one file per page (the big code change)
- Every page now has its own file in `public_html/pages/` (ships, crews, products, deliveries,
  contents, status, leases, market, trade, travel, workload, samples, search, asteroids, lotres).
- `app.js` still loads your data, builds the menu and holds shared helpers; pages reach them through `window.YIC`.
- Ships page: Docked / In orbit / In flight colour tags.
- Last version before this change: app.js v160 / chain.js v59 (git commit 80cd022). To roll back,
  restore `public_html/app.js` and `public_html/index.html` from that commit and deploy.

## SkippyChain – chain.js v59 – 18 Oct 2026
- "◂ Made from" / "Used in ▸" buttons on every box; Used in opens one level by default.
