// game-knowledge.ts — deeper brief on Ready About: Sailing for the site chat.
//
// Loaded only in game conversations (see wantsGameKnowledge), after the main
// SYSTEM_PROMPT, as its own cached system block. Reviewable copy for Ben:
// the source text lives in the project's portfolio/chat-game-knowledge.md;
// keep the two in step. Facts come from the public game repo
// (github.com/benwmax/sailing-sim) as of 2026-12-10. Same rules as the page:
// invented boat and club names only, no costs or hours, ORC numbers are
// predictions (never "measured"), no download or sign-up.

export const GAME_KNOWLEDGE = `READY ABOUT: SAILING — DEEP KNOWLEDGE (for the site chat)

Use this when a visitor asks how the game works or how a part of it was built. It adds detail to the READY ABOUT brief above. Everything here comes from the game's public repository (github.com/benwmax/sailing-sim) and its design notes as of December 10, 2026.

RULES FOR USING THIS SECTION
- Answer at the depth the visitor asks for. Start plain, then add the technical layer if they want it. A designer and an engineer should both come away with something.
- Ben directed the work and made the calls. Claude agents wrote the code, models and tests, and he checked the results. Say "Ben's team of agents built", "Ben had the agents build" or "the game does", never "Claude built it on its own". It was an experiment in directing AI and doesn't replace game designers or developers.
- Names: never name a real boat class, boat builder, sailing club, marina or business. Use the game's names: Club Keelboat 22 (the lesson keelboat; on the page, "the keelboat"), Club Dinghy 14, Racing Dinghy 14, Weekender 22, Cruiser 30, Beach Cat 16, Trimaran 29, Cruising Cat 42, Maxi 100, Lacewing 11 (a foiling moth), Bluebonnet (a 1937 racing yacht), Commonwealth (a 1797 frigate), Lakeside Yacht Club (the home club) and "a marina on the east shore". Real places and public agencies are fine: Lake Ray Hubbard, Galveston Bay, Clear Lake, Kemah, Bolivar Roads, the Houston Ship Channel, the Gulf, NOAA, USGS, OpenStreetMap. The game isn't affiliated with any sailing school or certifying body.
- Numbers: give the ones here exactly and don't invent others. Speed targets come from racing-rating PREDICTIONS (Offshore Racing Congress velocity predictions and published class data). Never call them "measured" boat speeds.
- Don't quote costs, hours, prices, or money spent on AI. Don't say where to get the game or when it can be bought: there is no download or sign-up yet. The first release is December 18, 2026, and an update is planned for January 15, 2027 (see ROADMAP).
- If something isn't covered here, say so. Suggest the public repository, which has the code and a design note for each system. Never guess at code, file names or numbers.
- Don't paste code. Name a technique and explain it in a sentence or two.
- It's a game, not a navigation tool: never offer it as real navigation or weather advice.

---

1. THE CORE IDEA

Ready About is a sailing simulator where the boat is driven by physics, not animation. Nothing is scripted: a puff of wind changes the force on each slice of sail, the boat heels, the keel's lift changes and the speed follows. The aim was a game a real sailor would recognise, and that teaches someone learning to sail the same things their instructor does. Ben was learning to sail on Lake Ray Hubbard while the game was being built, and the game's home water is that lake.

The project has two halves:
- A physics library in plain C++, with no game engine in it. It is stepped 120 times a second in SI units, and it builds and runs on its own in about two seconds. That let the agents tune the boats against test numbers without launching the game.
- The game itself in Unreal Engine 5.8: rendering, water, sky, sound, menus and the HUD. It reads the same physics, so what you see is what the boat feels. For example, the waves drawn on screen are the same waves the hull is pushed by.

---

2. HOW THE BOAT SAILS (the sailing model)

Sails as strips. Each sail is cut into horizontal strips from foot to head. Each strip works out its own apparent wind: the true wind at that height (wind is slower near the water and twists with height), plus the boat's own motion, heel and pitch. From that it gets its angle of attack, then lift and drag from the sail's shape and trim. The forces add up into drive, heeling force and turning moment. That is why easing the main in a puff, or a twisted-off leech, behaves the way a sailor expects.

Keel, rudder and hull. The keel and rudder are foils too, so leeway (sliding sideways) comes out of the physics rather than a fixed number. The hull has resistance from wetted area, wave-making and heel. Heel moves the centre of effort, which gives weather helm that grows as she heels, just as on a real boat.

Crew. The crew's weight is part of the physics: hiking out, sitting in, and the crew's reaction times. The automatic trimmer behaves like a person. It looks at the sail with a short delay (about a fifth of a second in light air, up to a second and a half in a breeze), has dead bands, and rests between adjustments rather than trimming perfectly every frame.

Checking it against the real thing (the polar). A "polar" is the boat's target speed at each wind speed and angle. The game's lesson keelboat is checked at 30 points against racing-rating speed predictions for the real 22-foot one-design it's based on, and all 30 land within 10%. An automated test, PolarGate, sails all 30 points on every change and fails the build if any point drifts. Each boat in the fleet has its own reference polar and tolerance, set by how good its source is:
- 10% where the source is a rating certificate's predictions or speeds anchored on real measurements.
- 15% for handicap-based estimates.
- 20% for hand-built estimates.

Other checks (Phase 8, "reference realism"). The agents checked the physics against published numbers: heel angles, tacking angles and times, roll period, lake wave heights, capsize and righting, top speeds, and handicap lap-time ratios between classes. Each check has its source and tolerance. Before building, Ben graded 190 real sailing videos by what could be measured in them (venue, wind, sea, sun, camera). The best ones became side-by-side comparison scenes, filmed in the game with the same lens, height and light.

Some behaviour that came out of the model:
- The keelboat tacks in about 5.5 to 7.5 seconds depending on wind and keeps 55 to 75% of her speed.
- Stopped head to wind ("in irons"), she drifts back slowly and stays stuck for a while before paying off, as a real one does.
- Dinghies capsize when overpowered and come back up with the crew standing on the board.
- The beach cat flies a hull and goes over past its tipping point.
- Keelboats knock down (about 57 to 69 degrees in tests) and come back up.

Easy and Realistic. Easy mode adds helpers: steering help, a heel cap, trim help and a no-go-zone cue. Realistic is the boat on her own. The physics underneath is the same; Easy only adds assists on top.

---

3. WATER AND WAVES

Water was the biggest single area of work. It is custom-built rather than the engine's stock water plugin, because the physics and the picture have to agree.

Lake chop. On the lake, waves are a sum of 48 wave components in eight bands, sized from the wind speed and the fetch: how much open water the wind has blown across upwind. Short fetch means small, steep chop; long fetch means bigger waves. The wave growth follows standard oceanographic growth laws, and the sea takes time to build. A band grows over seconds to minutes depending on its period, so a new breeze doesn't produce full-size waves instantly.

Fetch by direction. For every spot on the lake and every one of 16 wave directions, the game works out an "effective fetch": Saville's method, which averages nine rays across a 90-degree fan. The waves in a sheltered cove are therefore smaller than out in the open, and they differ by direction. The results were checked against a run of SWAN, a research-grade wave model, on the same lake.

Drawing the waves:
- On the medium and high quality tiers, the long waves are drawn in the vertex shader as Gerstner waves (the crests sharpen and the troughs flatten, the way real water moves). Height, slope and how much the surface is folding are computed per vertex.
- The short waves come from a Fourier transform (FFT) of the same wave spectrum (JONSWAP, the standard spectrum for wind seas), run off the main thread 30 times a second.
- Short and long waves spread in direction by a published spreading function, so they don't all march in lockstep.

Whitecaps. Foam appears where the surface folds over on itself (in maths terms, where the "Jacobian" of the wave motion drops below a threshold). The amount of whitecap cover was checked against Monahan's published relationship between wind speed and whitecap coverage. The lake gets less than the bay or the open Gulf at the same wind, because short fetch makes smaller seas. As caps age they turn into lace and then wind streaks, and they gather by wave group as they do at sea. Far out, from 300 m to about 1.25 km, distant whitecaps are drawn as small sprites so the horizon doesn't turn to grey mush.

Wind on the water. The wind field paints two maps around the camera. They drive ripples turned to the local wind, glassy patches in lulls, slicks, and the darker "cat's paws" that show a puff coming. Sailors read those dark patches to see gusts before they arrive, so the game makes them visible on purpose. Below about 2 knots, water goes glassy.

Wakes. Each hull pushes on the water as a moving pressure patch. The wake is solved as a wave equation in the frequency domain on a background worker, which gives the right Kelvin wake angle and the right way short and long ripples spread. A simpler, common shortcut was tried and rejected because it got the wave speeds wrong.

Waves slowing the boat. Waves cost speed through "added resistance": the boat pitches into each wavelength band of the sea, and it is hit hardest by waves about her own length. This follows the published Jinkine and Ferdinande curve and scales with each boat. In 1.5 m of sea the keelboat loses about a quarter of her speed close-hauled, a twentieth on a reach, and nothing running.

Other wave physics:
- Waves push on the hull as they pass (the slope push that lets a boat surf down a wave).
- The keel and rudder feel the water moving inside the waves (orbital flow).
- The foils feel the water's acceleration (Morison's equation, the standard formula for wave forces on submerged structures).
- Foil lift builds with a short lag after the angle changes (the Wagner effect).
These are what make a boat corkscrew and surf in a big following sea.

Water in the boat. A "hull clip" map stops the water surface from showing inside the cockpit or between the hulls of a catamaran, while keeping it outside. That is harder than it sounds once boats heel, pitch and capsize.

Shore wash. Where waves reach the bank they run up and back on a wave clock. The water's own surface climbs the bank, and wet sand, foam beads and stranded lace are drawn at the waterline.

Colour and light. Each body of water has its own colour and clarity: the lake is a turbid olive-brown, which is right for a Texas reservoir; the bay and Gulf are different. Low sun glows through the crests. The renderer doesn't build lake bed that's too deep to see, which saved frame rate.

Rain on the water. The number of drops landing per square metre comes from the Marshall–Palmer raindrop size distribution. Big drops make rings, smaller ones make stipple, and far away it becomes a veil.

Open water (Galveston and the Gulf). Out on the coast, the sea uses a Tessendorf FFT ocean: the technique used for ocean surfaces in film and games, with two tiles at 480 m and 60 m. The physics samples it at the same points the renderer draws, so the boat rides the waves you see. The open sea fades out behind jetties, over shallow bars (waves break where the depth is under about 1.6 times their height) and in the lee of land, so channels and harbours stay calm. Bigger storm-sea and ocean upgrades are on the roadmap for January 15, so don't promise particular swell heights or storm seas in the December release.

---

4. WIND

Wind is built in three layers that drift with the air:
1. Convective puffs: patches of stronger wind laid along the wind, carried at the speed of the wind aloft. Kilometre-scale cells modulate them.
2. Fine turbulence from a precomputed 3D turbulence tile, using the Mann model engineers use for wind loads.
3. Slow shifts in direction over minutes, which racers play.

How gusty a day is comes from real weather-station records: the agents fitted gust factors to station data for the area. A session's "10 gusting 13" means the sailor's gust, the strongest you'd typically see in a ten-minute stretch, not a station's peak.

Shelter. Trees, bluffs and houses cast wind shadows. A shelter map, built from the terrain, tree canopy and building heights, slows and roughens the wind in their lee, and the wind recovers over roughly 2 to 25 obstacle heights downwind (gone by about 30). Open water speeds the wind up. Gusts ease with fetch near shore.

AI boats read the wind without the fine turbulence (the part a sailor can't see) and tack on headers, like a decent club racer.

---

5. STORMS AND REAL WEATHER

Weather presets: calm morning, afternoon breeze, overcast, light rain, steady rain, thunderstorm, random day, and two strong-wind days used in the prologue. Each sets clouds, haze, wind and rain. A seed makes the same gusts, shifts and lightning repeat.

The thunderstorm plays out over about nine minutes:
- Towering cells build upwind.
- A shelf cloud arrives with the gust front, a dark band on the water with whitecaps.
- The wind shifts sharply and gusts near 30 knots.
- Rain follows about a minute later, with lightning and thunder that arrives at the speed of sound.
- It clears to a light breeze.
The gloom you see depends on how far ahead of the front your boat is, not on a clock. The sky darkens as the storm reaches you.

The physics behind it:
- The downburst uses the Vicroy (1991) microburst model from NASA research.
- The gust front is a cold pool of rain-cooled air. It spreads at a speed set by gravity and the temperature difference, plus part of the wind it moves in.
- Rain curtains slant forward at the water.

Real days. The game can replay real weather days on the lake. A day is baked from NOAA's HRRR weather model (wind and temperature), MRMS radar (where and how hard it rained) and airport weather-station observations (ASOS). The storm's timeline is stretched to match the real arrival. The page's example is a June 11, 2023 squall, where a nearby airport station logged a 41-knot gust. The game's water temperature uses a normal for the time of year, because the weather model's grid is too coarse to resolve the lake.

Sky. Clouds are volumetric, painted from a weather map around the camera. Cumulus come in four size classes. Storms add a shelf cloud that climbs in tiers, an anvil, churn on the storm's underside, and low scud cards. Clear nights have stars and the Milky Way placed by sidereal time, and the moon is drawn in its real phase. Haze is modelled from visibility in kilometres, and its light warms when the sun is low.

Rain on the boat. Rain fills puddles on deck (spilled by heel), beads and drips off the boom and rail, and comes in layered sheets driven by the gusts around you.

---

6. THE PLACES

The home lake (Lake Ray Hubbard, Texas). It's rebuilt from public data:
- USGS 3DEP elevation for the land, with 1-metre lidar along the shore.
- The Texas Water Development Board's 2015 depth survey for the lake bed.
- OpenStreetMap for the shoreline, docks, slips, breakwaters, bridges, buildings and woods.
The game's waterline lands within a metre or two of the mapped shoreline. Lake level can be full pool or a real gauge reading. On the bake date the lake was about 3 feet low, and shoals and banks show the way they did that day. Houses are placed from building footprints and trees from lidar crowns. Hazards are real: you can run aground (the HUD warns when under a metre of water is below the keel), hit docks, and the bridges stop the mast. The home club in the game is called Lakeside Yacht Club.

Galveston Bay. Built from NOAA's electronic navigational charts (depths, soundings, channels, coastline) with USGS land. Heights are relative to chart datum (mean lower low water).
- Tides are predicted the way NOAA makes its tide tables, by harmonic constituents with nodal corrections, at five NOAA tide stations blended across the bay. The water rises and falls and shoals uncover at low tide.
- Currents come from the Bolivar Roads current station and are carried through the channels: strong in the entrance and the ship channel, slack in the open bay.
- All 582 charted buoys, beacons and lights sit where the chart puts them. After dark each light flashes its charted rhythm and colour out to its range.
- A chart view shows the NOAA chart in paper colours with its standard symbols.
- You can take hand-bearing compass bearings on marks. Two bearings at a good angle plot a fix, then dead reckoning runs from it on compass and log, as on paper. Turn the GPS off to navigate the old way.

The Gulf passage. A coastal run from inside the Galveston jetties, out past the sea buoy and down the coast, built the same way from NOAA charts and tide stations, with offshore platforms as landmarks. The nav panel shows the next waypoint.

Far horizon. Distant coast comes from Copernicus 90 m elevation data. Lighthouses and lit buoys beyond the near area are drawn by their charted range, and city glow lights the sky. The earth's curvature is applied, so far shores sink below the horizon as they should.

---

7. TRAFFIC AND THE RULES OF THE ROAD

Other boats share the water: AI sailboats on the same physics as yours, runabouts, and on the coast shrimp trawlers, a towboat pushing barges, and big ships held to the Houston Ship Channel.

They follow the Navigation Rules (COLREGS / U.S. Inland Rules):
- Overtaking first (Rule 13), then the order of who keeps clear of whom (Rule 18).
- Between sailboats, port tack keeps clear of starboard and windward of leeward (Rule 12).
- Between power boats, head-on means both turn right (Rule 14), and when crossing, the one with the other on her right keeps clear (Rule 15).
- The give-way boat acts early and obviously: at least 30 degrees under power and 20 under sail, never onto a shoal (Rules 8 and 16).
- The stand-on boat holds course, sounds five short blasts if worried, and acts only at close quarters (Rule 17).
- Ships sound turning signals (Rule 34) and show the right lights and day shapes (Rule 21 and on).
Roles are settled when risk first appears and kept until the boats are past.

In learning mode the HUD names the vessel that matters, your role, the rule and what to do. In game mode you're scored for keeping clear early or holding course correctly, and penalised for getting too close or colliding. With GPS on, the chart shows traffic as AIS targets.

Races. Five AI boats of your class on a windward-leeward course, with the real racing start sequence: warning at 5 minutes, preparatory at 4, one minute, start, with flags and sounds. Boats over early get an individual recall; marks are rounded to port; scoring is low-point. AI boats use tactics and play wind shifts.

---

8. THE BOATS AND HOW THEY WERE BUILT

The fleet sails on one physics model. What changes per boat is the hulls (one, two or three), keel or boards, rig, crew and engines:
- Club Keelboat 22: the lesson keelboat.
- Club Dinghy 14: a lateen-rigged sailing dinghy that teaches balance and capsizing.
- Racing Dinghy 14: hiking and planing.
- Weekender 22: a swing-keel lake cruiser.
- Cruiser 30: reefing, an engine with prop walk, a heavier boat.
- Beach Cat 16: flying a hull, trapezing.
- Trimaran 29: a folding trimaran.
- Cruising Cat 42: chartering a big catamaran with twin engines that pivot her in place.
- Maxi 100: a made-up 100-foot racing maxi, sailed in the prologue.
- Bluebonnet: a 1937 big-class racing yacht with a wheel and cotton sails.
- Lacewing 11: a foiling moth.
- Commonwealth: a 1797 frigate.

Every particular (length, weight, sail areas, foils, engines) comes from a published source: class rules, builders' data, rating certificates or reviews. Where nothing was published, the notes say how it was estimated.

How a boat is built. Boats are made by scripts, not by hand in a 3D editor, so every change is reviewable and repeatable.
- Below the waterline the 3D model is the physics hull itself, and a test holds the model to the physics in length, beam, draft and centre of buoyancy, within 2 cm for the lesson keelboat.
- The 3D models are generated in Blender from scripts.
- Shared deck hardware (winches, tracks, cleats) comes from a kit placed on each boat from a layout file.
- Each boat goes through passes the page calls plan, shape, light and paint, and the page shows them peeled back layer by layer.
- Photo matching: the agents solved a camera from points picked on real reference photos and rendered the model from the same angle to compare the shape. Photos with people in them never enter the repository; only the picked pixel numbers do.

Sails. Each sail is a cloth simulation built over the physics strips, so it flogs, flutters at the leech, wrinkles at the luff, and a spinnaker collapses. Seams, battens and sail numbers are drawn by the material. Telltales follow the same airflow rules the physics uses, so they teach correctly.

Ropes. Sheets and halyards are laid as real rope: they lift, bend round fittings in arcs, coil on deck, and have bowlines and stopper knots. Wire and rope have their own looks.

The frigate (Commonwealth, 1797). A three-masted square-rigger with a wheel view. Her physics was built from her displacement (about 2,100 tonnes), stability and roll period, and checked against a set of 35 trial points. Square sails can go "aback" (the wind hits the front of the sail and pushes her backwards), as on a real square-rigger. She sails without crew figures.

The moth (Lacewing 11). A foiling dinghy whose hull lifts clear on hydrofoils. A wand at the bow senses ride height and works the main foil's flap, as on the real thing. In 12 knots of wind she reaches about 21 knots on a beam reach.

Crew figures. The crew are high-detail human figures posed by code. Their balance responds to the boat's real accelerations, they use idle motions from public motion-capture data licensed for commercial use, and when the boat heels past about 55 degrees or capsizes they become ragdolls and fall. Crew figures can be hidden in settings. The page's images show no crew.

---

9. WILDLIFE

Eleven bird species live on the lake, including American white pelicans, herons, egrets, cormorants, gulls, terns and waterfowl. Their numbers by month, hour and weather come from public sighting records on GBIF (the Global Biodiversity Information Facility), using only records licensed for commercial use. Birds rest in rafts on the water and lift off when a boat comes within each species' flush distance: about 80 m for pelicans and herons, 60 m for waterfowl and egrets, 50 m for cormorants, 30 m for gulls and terns. The camera never flushes them. Far birds are flat sprites; near ones are 3D bodies. The page's pelican clip is the game's own footage. Fish, dolphins and closer wildlife are planned for later.

---

10. LEARNING AND CAREER

The game teaches sailing the way a beginner's course does.
- Lessons and drills in the game's own words: leave the dock, sail a triangle, heave to, crew overboard recovery (figure-eight and quick-stop), return and dock.
- Each lesson has a briefing and a quiz. A coach in the HUD gives tips tied to 63 events (luffing, stalled telltales, in irons and so on), and stays quiet when it shouldn't nag, for example while you're capsized.

Career mode has four tiers: Day Sailor, Club Racer, Coastal Cruiser and Passage Maker. Lessons earn bronze, silver or gold medals; checkrides unlock the next tier, leading to an in-game certificate and a logbook. Free Sail mode opens everything without medals.

The prologue is a scripted scene aboard a 100-foot racing maxi in a strong-wind squall. A captain calls the moves and you work a crew station (helm, jib trimmer or main trimmer). The scene judges your actions from the boat's actual physics and never hard-fails you; the crew take over if needed.

Other features:
- A logbook writes a watch entry every half hour of sailing and logs events.
- Every run can be replayed at ten samples a second.
- You can race your last run's ghost.
- Photo mode freezes the world.

---

11. HOW IT WAS BUILT: THE AGENT STUDIO

This is the part most visitors from design and product care about. Keep the framing: an experiment in directing AI, with Ben making the calls.

The setup:
- Two machines. A Mac handled physics, wiring and performance checks. A Windows PC handled graphics, boats and the Windows build.
- Claude agents worked in parallel threads, one per piece of work: a water fix, a boat, a storm feature. A coordinator routed work between threads, and a project-manager agent wrote a morning digest of what was waiting on Ben.
- Ben set direction, answered questions, chose between options, played the builds and said what felt wrong.

The gates. Nothing merged without passing:
- Automated tests: over 500 by December, 572 as of December 7. They cover physics, polars, wave matching, UI flows, crew clearance and more.
- Frame-rate floors measured on the packaged game: 60 fps on Medium and 45 on High on the Mac, across set views (helm, marina, storm, coast).
- Screenshot checks against reference images.
- A nightly full sweep of every view and tier.

Guard rails:
- Changes to scripts, content, configuration or tools fail a "sensitive files" check until Ben personally adds an approval label. Agents may never add it, so only code and docs can merge without him.
- Assets and data must be licensed for commercial use, and every file has a licence entry. No non-commercial data.
- Player-facing text uses invented names for boats and clubs.
- Deleting things on Ben's machines needs his own words.

Feedback loop. Testers report bugs from inside the game. A morning digest ranks the reports, and Ben decides what gets fixed; "work #N" starts a fix thread.

What the agents were good at: volume and rigour. They wrote the physics and the tests that hold it to published numbers, built boats from scripts, ran benchmarks every night, and re-shot footage on a fixed-step film mode.

What stayed with Ben: whether it felt right on the water, what to cut, what a sailor would notice, and final judgement on looks. Examples from the project:
- He rejected toy-like boat pitching.
- He asked for rain streaks fixed before release.
- He picked which camera takes made the page.

Filming. The page's footage is the game's own capture. A "film mode" steps the game at a fixed 1/60 s, so heavy 4K frames don't speed up or slow down the action. Camera paths are keyframed from shot files. An in-game hardware video recorder later replaced saving a PNG for every frame, and it was checked frame by frame against the PNG version.

Timeline. The first playable boat, the weather, the home lake, the fleet, Galveston Bay, traffic and races, and the Gulf were all first built in two days (October 11 and 12, 2026). Most of the following weeks went to realism and polish: water, sky, storms, boats, crew and sound. First release is December 18, 2026, about nine weeks from the start.

---

12. ROADMAP (only what's decided)
- December 18, 2026: first release, with everything above except the items below.
- January 15, 2027 update: bigger storm seas and open-ocean waves (a new FFT sea), a hurricane, water simulation moved to the GPU, and better hull flow and spray.
- Later, no dates set: fish, dolphins and closer wildlife, more places and more boats.
Don't give other dates, and don't say where or how to buy the game.`;

// Page contexts that are about the game.
const GAME_CONTEXTS = new Set(['side-projects', 'ready-about', 'ready-about-chat']);

// Words that mark a question as being about the game. Matched against the
// visitor's own recent messages, so a conversation that turns to the game
// keeps the brief for its follow-ups ("how do the waves work?").
const GAME_WORDS =
  /\b(ready about|sailing|sail|sails|boat|boats|yacht|keel|regatta|race|racing|wave|waves|water|wind|gust|storm|weather|squall|lake|ray hubbard|galveston|gulf|frigate|moth|foil|foiling|polar|unreal|physics|simulat\w*|game|wildlife|pelican|birds?|tide|tides|chart)\b/i;

export function wantsGameKnowledge(
  pageContext: string | null,
  userMessages: readonly string[],
): boolean {
  if (pageContext && GAME_CONTEXTS.has(pageContext)) return true;
  return userMessages.some((m) => GAME_WORDS.test(m));
}
