/**
 * Detailed copy for each service page. Keys = slugs in services.ts.
 * Durations are indicative only and are confirmed after the free site inspection.
 * Materials and systems are examples; the final choice is made on site.
 */
export type Detail = {
  intro: string;
  signsTitle: string;
  signs: string[];
  suited: string[];
  /** System build-up, from the top (exposed) layer down to the structure: [name, note] */
  layers: [string, string][];
  /** [title, description] */
  steps: [string, string][];
  test: string;
  time: string;
  cost: string[];
  /** Extra questions, added after the short FAQ in serviceContent.ts */
  faq: [string, string][];
};

const d = (
  intro: string,
  signs: string[],
  suited: string[],
  layers: [string, string][],
  steps: [string, string][],
  test: string,
  time: string,
  cost: string[],
  faq: [string, string][],
  signsTitle = 'Signs you need this',
): Detail => ({ intro, signsTitle, signs, suited, layers, steps, test, time, cost, faq });

export const details: Record<string, Detail> = {
  'terrace-roof-waterproofing': d(
    'The terrace is the most exposed part of any building. It takes direct sun, monsoon rain and a daily swing in temperature. Over the years the slab expands and contracts, the screed cracks and the junction with the parapet opens up. A proper terrace job treats the whole roof as one system (slab, junctions, drains and finish) instead of patching the one crack you can see.',
    ['Damp patches or peeling paint on the top-floor ceiling', 'Water stains that grow after every heavy shower', 'Ponding water that stays for days after rain', 'Cracks in the screed or tiles, especially along the parapet', 'Green algae or moss on the roof surface'],
    ['Independent houses and builder floors', 'Apartment-society terraces', 'Schools, offices and showrooms', 'Old buildings with brick-bat coba'],
    [['Protective finish', 'Screed or tiles that shield the membrane from sun and foot traffic'], ['Waterproofing membrane', 'A continuous layer carried up the parapet wall'], ['Primer', 'Helps the membrane bond to the cleaned slab'], ['Repaired slab and junctions', 'Cracks sealed and wall-slab corners rounded with a cove'], ['RCC slab', 'The structure being protected']],
    [['Inspection and levels check', 'We walk the roof, note cracks, drains, parapet joints and spots where water ponds, then explain what we found.'], ['Surface preparation', 'Loose screed, moss and dust are removed so the coating can bond to a clean, sound surface.'], ['Crack and junction repair', 'Cracks are routed and sealed. The wall-slab corner is rounded with repair mortar so the membrane can turn the corner without a sharp bend.'], ['Primer and membrane', 'Primer goes on first, then the chosen membrane is applied in coats, reinforced at joints and around drain outlets.'], ['Flood test and finish', 'The roof is flooded and watched for around 48 hours. Only after it holds do we lay the protective screed or tiles.']],
    'We flood-test the finished membrane before any screed or tile goes on, so a defect shows up while it is still easy to fix.',
    '3 to 6 working days, including curing and the flood test',
    ['Total roof area', 'Condition of the existing screed or coba', 'Number of parapet, drain and pipe details', 'The membrane system chosen'],
    [['Do you remove the old terrace tiles or coba?', 'If the old coba is loose, waterlogged or very thick, removing it is better. If it is sound, we can often treat over it. This is decided during inspection.'], ['When is the best time to waterproof a terrace?', 'The dry months before the monsoon, because surfaces are dry and curing is quicker. Active leaks can still be handled during the rains with injection work.'], ['Can I use the terrace after the work?', 'Light foot traffic is usually fine once the coating has cured. We give you the exact wait for the system used.']],
  ),

  'roof-leakage-repair': d(
    'A leak is rarely where the stain is. Water can enter at a crack, a failed pipe collar or a parapet joint, then run along the slab before it drips from the ceiling. Leak repair is detective work first and repair second. We confirm the entry point so you pay for the right fix instead of a full re-do you may not need.',
    ['A damp patch that returns after repainting', 'Dripping or wet ceilings during or after rain', 'Stains that move or spread along the ceiling', 'Dampness near a pipe, wire or light fitting on the ceiling', 'Peeling paint with a salty, powdery residue'],
    ['Roofs with one or two known leak spots', 'Buildings where a full waterproofing is not yet budgeted', 'Roofs treated earlier that now leak at a few points', 'Urgent leaks before or during the monsoon'],
    [['Local protective coat', 'Matched to the surrounding roof finish'], ['Sealing layer', 'Elastomeric or polymer-modified patch over the opened area'], ['Injected resin or repair mortar', 'Fills the crack or void along the water path'], ['Prepared entry point', 'Opened and cleaned so the repair can bond'], ['Existing slab', 'Left undisturbed wherever it is sound']],
    [['Moisture mapping', 'We check the ceiling from below and the roof from above to see how the damp travels.'], ['Trace the entry point', 'Cracks, joints, pipe collars, drains and parapet junctions are checked one by one. A water test narrows down the source when needed.'], ['Open and clean', 'Only the affected area is opened. Loose material is removed and the crack is cleaned of dust and water.'], ['Seal the path', 'Injection grout or repair mortar fills the crack, then a flexible local membrane is applied over it and beyond its edges.'], ['Water test and report', 'The repaired spot is water-tested. We then explain what we found and whether other areas need attention.']],
    'We pond or spray-test the repaired area and watch the ceiling below before closing the job.',
    'Often 1 to 2 working days for a localised repair, plus curing',
    ['Number of leak points', 'Access to the roof and the ceiling below', 'Whether injection or surface sealing is used', 'Size of the area to be re-finished'],
    [['Why does my ceiling leak only in heavy rain?', 'Hairline cracks and joints often open only when a lot of water sits on the roof for a long time. The leak is real even if it looks occasional.'], ['Is painting over the stain enough?', 'No. Paint hides the stain but not the moisture, so the stain returns unless the entry point is sealed.'], ['How do I know if I need full waterproofing instead?', 'If the slab shows widespread cracking, ponding everywhere or many leak points, a complete system usually costs less than repeated patches. We tell you plainly after inspection.']],
  ),

  'basement-waterproofing': d(
    'Below ground, water presses on walls and floors all year, not only in the monsoon. It enters through construction joints, cracks and porous concrete and brings damp, salt deposits and a musty smell. Basement waterproofing combines crack sealing, a coating that blocks the pores of the concrete and, where pressure is high, drainage that relieves it.',
    ['Damp patches or white salt crust on walls', 'A musty smell and mould on stored items', 'Water seeping at the wall-floor joint after rain', 'Peeling paint or hollow-sounding plaster', 'Damp floors or standing water in parking areas'],
    ['Residential basements and stilt-plus-basement parking', 'Commercial and office basements', 'Godowns and stores below ground level', 'Society parking areas'],
    [['Finish or plaster', 'Applied only after the coating has cured'], ['Crystalline or cementitious coating', 'Blocks pores and fine cracks in the concrete'], ['Injected joints and cracks', 'Active leaks stopped with PU or epoxy grout'], ['Drainage layer or sump (where needed)', 'Relieves water pressure and carries water away'], ['Basement wall and raft', 'The structure being protected']],
    [['Survey and source check', 'We map wet patches, note where water enters and check whether it is groundwater, a leaking line or surface runoff.'], ['Surface preparation', 'Salts, loose plaster and paint are removed down to sound concrete.'], ['Stop active leaks', 'Ports are drilled along leaking cracks and joints, and resin is injected to stop flowing water.'], ['Apply the coating', 'A crystalline or cementitious coating is applied in coats and cured properly.'], ['Drainage and finishing', 'Where pressure is high we add drainage or sump support, then re-plaster and finish.']],
    'We check the treated walls after curing and again after rain or normal water use, so a weak spot is caught before finishing.',
    'Several working days depending on size and number of leaks, plus curing',
    ['Wall and floor area', 'Number of active leaks to inject', 'Need for drainage or a sump', 'Access and working height'],
    [['Is inside treatment as good as outside treatment?', 'Outside treatment is best during construction. In an existing building, inside systems such as injection and crystalline coating work well, though they manage water rather than redirect it.'], ['Will the smell and damp go away?', 'Once water entry is stopped and the walls dry out, the musty smell usually fades. Good ventilation helps.'], ['Can you work while the basement is in use?', 'Parking areas and stores can often be treated in sections. We plan the work with the owner or society.']],
  ),

  'bathroom-toilet-waterproofing': d(
    'Bathroom leaks are among the most common and the most disruptive. Water from showers and floor washing finds gaps at pipe collars, the floor-wall junction and old tile joints, then appears as a damp ceiling in the flat below. A proper job waterproofs the floor, the lower walls and every pipe penetration, and is tested before new tiles are laid.',
    ['Ceiling dampness or peeling paint in the room below', 'Damp patches on the wall beside the bathroom', 'Loose, hollow or cracked tiles near the drain', 'Dark, crumbling grout lines', 'A musty smell that stays after cleaning'],
    ['Apartments and builder floors', 'Independent houses', 'Hotels, hostels and guest houses', 'Commercial washrooms'],
    [['Tiles and adhesive', 'New tiles set with waterproof-grade adhesive'], ['Flexible membrane', 'Carried up the walls, higher in shower zones'], ['Sealed pipe collars and drain', 'Gaps filled with sealant or repair mortar'], ['Screed with a slope to the drain', 'Sends water to the outlet and away from the joints'], ['RCC slab', 'The structure below']],
    [['Inspect and plan', 'We look at pipe collars, floor-wall joints, the drain and any concealed plumbing, and agree which tiles need to come off.'], ['Open the affected zone', 'Tiles and loose screed are removed where needed and the surface is cleaned.'], ['Seal pipes and joints', 'Pipe collars, drain edges and corners are sealed so the membrane has a continuous base.'], ['Apply flexible membrane', 'Two or more coats of flexible coating go on the floor and up the walls, reinforced at corners.'], ['Ponding test and re-tile', 'Water is held on the floor for 24 to 48 hours. If the ceiling below stays dry, screed and tiles are laid back.']],
    'A ponding test of 24 to 48 hours. We check the ceiling or wall below before any new tile is fixed.',
    'Typically 3 to 5 working days including curing, the ponding test and re-tiling',
    ['Bathroom size and number of bathrooms', 'Whether tiles must be removed and re-laid', 'Plumbing leaks that must be fixed first', 'Choice of tile and adhesive'],
    [['Do I need to break the whole bathroom?', 'Not always. For small leaks, coating-over-tile or injection can work. A lasting fix for a failed floor usually means lifting the tiles.'], ['What if the leak is from a concealed pipe?', 'Plumbing leaks must be fixed first or waterproofing will not hold. We check for this during inspection.'], ['How soon can I use the bathroom again?', 'After tiling and curing, usually within a few days. We confirm the wait for the adhesive and grout used.']],
  ),

  'kitchen-waterproofing': d(
    'Kitchens look dry, but sink areas, wet counters and floor washing push moisture into walls and cabinet bases day after day. Because the leak is small and hidden, it can run for months before swollen wood, loose tiles or mould give it away. Kitchen waterproofing seals the wet zones and the plumbing entries that let water escape.',
    ['Swollen or discoloured cabinet bases', 'Tiles loosening behind the sink or along the wall base', 'Damp or mould on the wall behind appliances', 'Dampness on the far side of the wall or in the ceiling below', 'A stale smell under the sink'],
    ['Apartment and house kitchens', 'Pantry and utility areas', 'Restaurant and canteen kitchens', 'Wash areas on raised floors'],
    [['Tiles or finish', 'Restored after the coating has cured'], ['Flexible coating on the wet zones', 'Floor and lower wall around the sink and wash area'], ['Sealed pipe entries and joints', 'Silicone or PU sealant at pipes and floor-wall edges'], ['Repaired plaster or screed', 'A sound base for the coating'], ['Slab or wall', 'The structure below']],
    [['Moisture check', 'Readings near the sink, wall base and floor show how far the damp has travelled.'], ['Fix the water source', 'Leaking joints or pipes are repaired first, because a coating cannot hold against a live leak.'], ['Prepare and seal', 'The wet zones are cleaned and dried, and pipe entries and floor-wall edges are sealed.'], ['Coat the wet zones', 'A flexible waterproof coating is applied in coats over the floor and the lower wall.'], ['Test and refinish', 'The area is checked for dampness and the tiles and finish are restored.']],
    'We check the wall and floor for moisture after curing and after normal water use.',
    'Usually 2 to 4 working days, depending on how much finish is removed',
    ['Size of the wet zone', 'Tile removal and re-fixing', 'Plumbing repair needed first', 'Fixtures that must be refitted'],
    [['Can it be done without removing the kitchen platform?', 'Often yes for small areas. We inspect first and tell you whether the platform has to be touched.'], ['Does it help with mould?', 'It stops the moisture that feeds mould. Existing mould is cleaned off before the coating goes on.'], ['Should I do it before a renovation?', 'Yes. Doing it while tiles are already open costs less than opening finished work later.']],
  ),

  'water-tank-waterproofing': d(
    'A leaking tank wastes water, weakens the structure and can let contaminants in. Overhead tanks suffer from hairline cracks and weak joints, while underground tanks face groundwater pressure from outside. Tank waterproofing repairs the structure, applies a coating chosen for water storage, and lets it cure fully before the tank is filled.',
    ['Wet patches or dripping on outer faces and the underside', 'A water level that drops faster than usage explains', 'Rust stains from reinforcement or exposed steel', 'Crumbling or honeycombed concrete', 'Dampness on the ceiling or wall below an overhead tank'],
    ['Overhead RCC tanks', 'Underground sumps and cisterns', 'Society and apartment tanks', 'Industrial and process tanks'],
    [['Water-contact coating', 'A system suited to stored water, chosen after checking the datasheet'], ['Repaired concrete', 'Cracks and honeycombs filled with repair mortar or grout'], ['Cleaned, sound surface', 'Algae, contaminants and loose material removed'], ['Tank wall and floor', 'The structure being protected']],
    [['Drain, clean and inspect', 'The tank is emptied and cleaned so cracks, joints and weak spots become visible.'], ['Repair the structure', 'Cracks are sealed and honeycomb areas are repaired with a suitable mortar or grout.'], ['Treat joints and corners', 'Wall-floor corners and pipe sleeves are sealed and rounded.'], ['Apply the coating', 'A coating suitable for water storage is applied in coats as the product datasheet requires.'], ['Cure, rinse and fill', 'After the full curing time the tank is rinsed and filled slowly while we watch for leaks.']],
    'A fill test. The tank is filled and the water level and outer faces are watched over a set period.',
    'Several working days, mostly curing time before the tank can be filled',
    ['Capacity and shape of the tank', 'Condition of the concrete', 'Coating grade needed (drinking or non-drinking use)', 'Access and how long the tank can be out of service'],
    [['How long is the tank out of use?', 'It depends on the coating and its curing time. We give an estimate after inspection so you can arrange another water supply.'], ['Do you treat underground tanks too?', 'Yes. Underground tanks often need crack injection and an inside coating, and sometimes drainage on the outside.'], ['What about leaks at pipe connections?', 'Pipe sleeves and connection points are sealed during the repair, as they are a common leak point.']],
  ),

  'wall-damp-proofing': d(
    'Damp on walls has several different causes, and each needs a different cure. Rising damp climbs from the ground through the wall, lateral damp enters from outside through cracks or a failed external finish, and plumbing leaks soak walls from within. Repainting hides all three for a short while, so the first job is to diagnose the source.',
    ['Peeling paint and blistered plaster', 'White salt deposits that return after cleaning', 'Damp patches rising from floor level', 'A musty smell and mould in corners', 'Tide-line marks on the wall'],
    ['Ground-floor and older house walls', 'External walls exposed to rain', 'Walls next to bathrooms and shared walls', 'Compound and boundary walls'],
    [['Paint finish', 'Applied only after the wall has dried'], ['Waterproof plaster', 'Cement plaster mixed with a waterproofing additive'], ['Anti-salt primer or slurry', 'Seals what remains in the masonry'], ['Damp-proof injection (for rising damp)', 'Forms a barrier near the base of the wall'], ['Masonry wall', 'The original wall once the salts are removed']],
    [['Diagnose the source', 'Moisture readings and a check of plumbing, drainage and ground levels show whether the damp is rising, lateral or a leak.'], ['Remove damaged plaster', 'Plaster and salt-laden areas are removed so the wall can dry.'], ['Treat the cause', 'Rising damp gets an injected damp-proof course, lateral damp gets external sealing and crack repair, and plumbing leaks are fixed.'], ['Re-plaster', 'A waterproof plaster mix or slurry is applied once the wall has dried.'], ['Prime and paint', 'Primer and paint go on after the wall is confirmed dry.']],
    'We recheck moisture readings after drying and before the final paint.',
    'Often 4 to 7 days, since drying time matters; depends on wall area',
    ['Length and height of the affected wall', 'Depth of plaster to be removed', 'Type of treatment (injection or external sealing)', 'Repainting and finishing'],
    [['How do I tell rising damp from a leak?', 'Rising damp usually shows a tide mark close to the floor and salt deposits. A leak tends to be patchy and linked to a pipe, roof or window. Moisture readings help tell them apart.'], ['How long before I can repaint?', 'The wall has to dry first, which can take days to weeks depending on how wet it was. We advise after rechecking moisture.'], ['Will the salt marks come back?', 'Salts are removed and a primer is applied. If the moisture source is treated, they should not return.']],
  ),

  'swimming-pool-waterproofing': d(
    'A pool is a large water tank that is also exposed to sun, chemicals and movement. Small cracks and failing joints lose water slowly, and the escaped water can wash soil from under the shell. Waterproofing starts by finding the leak, repairs the shell and then adds a pool-suitable system before tiling or finishing.',
    ['Water level drops more than evaporation explains', 'Cracks or hollow-sounding tiles', 'Wet or soft ground around the pool', 'Rising water top-up and chemical costs', 'Damp walls in the plant room or nearby areas'],
    ['Residential and villa pools', 'Society and club pools', 'Hotel and resort pools', 'Kids pools and splash pools'],
    [['Tiles or pool finish', 'Fixed with pool-grade adhesive and grout'], ['Waterproofing system', 'Crystalline or flexible cementitious coating'], ['Sealed joints and fittings', 'Skimmer, inlet and outlet details'], ['Repaired shell', 'Cracks and joints filled'], ['Pool shell', 'The RCC structure']],
    [['Leak location', 'Pressure, dye or level-drop checks show whether the leak is in the shell, the pipes or a fitting.'], ['Empty and prepare', 'The pool is emptied and the surface cleaned back to sound concrete.'], ['Repair cracks and joints', 'Cracks are opened and sealed, and joints around fittings are treated.'], ['Apply waterproofing', 'The chosen system goes on in coats and is allowed to cure.'], ['Fill test and finish', 'The pool is filled to check for leaks, then tiled or finished.']],
    'A fill and level-drop test before the tiles are fixed.',
    'Several days to a couple of weeks depending on size, repairs and curing',
    ['Pool size and depth', 'Extent of cracks and leaks', 'Tile removal and re-laying', 'Fittings and pipework to be fixed'],
    [['Do the pool tiles need to be removed?', 'If tiles are hollow or leaking, yes. Sound tiles can sometimes stay and be treated at the joints.'], ['What about the plant room and pipes?', 'Leaks there can look like shell leaks, so we check pipes and fittings during inspection.'], ['Can you find the leak before quoting?', 'We inspect and discuss the likely leak points. A proper test needs the pool in working condition, and we explain the plan after the visit.']],
  ),

  'industrial-warehouse-shed-waterproofing': d(
    'Industrial roofs are large and varied. RCC slabs, metal sheets, cement sheets and fibre roofs all leak in different ways: laps open, fasteners loosen and rust, gutters clog and joints move with temperature. A leak can damage stock, machinery and electrical systems, so the repair is matched to the roof type rather than one system for everything.',
    ['Drips at sheet laps or screw points', 'Rust and flaking on metal sheets', 'Ponding in gutters and valleys', 'Stained or damaged stock below', 'Cracked cement or fibre sheets'],
    ['Factories and workshops', 'Warehouses and godowns', 'Cement-sheet and fibre-sheet sheds', 'Mills and agricultural sheds'],
    [['Reflective or elastomeric topcoat', 'Protects the sealing layer from UV'], ['Sealed laps, fasteners and gutters', 'Mastic or sealant at the weak points'], ['Primed, de-rusted surface', 'Rust converter and primer for metal'], ['Roof sheets or slab', 'Metal, cement, fibre or RCC']],
    [['Roof survey', 'We check roof type, slope, laps, fasteners, gutters and drains, and where water collects.'], ['Clean and de-rust', 'Dust, moss and loose rust are removed and rusted areas are treated.'], ['Seal weak points', 'Laps, fasteners, joints and gutter outlets are sealed with suitable sealants or mastics.'], ['Prime and coat', 'Primer and an elastomeric or reflective coating are applied across the roof.'], ['Inspection and handover', 'Seams and edges are checked, and the roof is reviewed in rain or by water test where possible.']],
    'A walk-over and, where possible, a water test, with spot checks at laps and fasteners.',
    'Depends on roof area. Large roofs are done in sections so the unit can keep running',
    ['Total roof area and height', 'Roof material and condition', 'Amount of rust treatment', 'Access and safety arrangements'],
    [['Is a reflective coating useful?', 'It can lower heat gain on metal and cement roofs, which helps indoor temperature.'], ['What if the sheets are badly corroded?', 'Badly corroded sheets may need replacing in sections. We tell you honestly after inspection.'], ['Do you follow height-safety practice?', 'Yes, we follow safe practice for roof work. Please share your site access rules and any permits needed.']],
  ),

  'new-construction-waterproofing': d(
    'Waterproofing is easiest and most effective during construction, before finishes hide the surfaces. Planned early, it protects the foundation, basement, bathrooms, terrace and tanks from the first monsoon. We work alongside your builder so each area is treated at the right stage and tested before it is closed.',
    ['Before the foundation or raft is cast', 'Before bathroom and sunk-slab filling', 'Before roof screed or tiling', 'Before tank and sump plastering', 'While planning podium and garden areas'],
    ['Independent houses and villas', 'Apartment projects', 'Commercial buildings', 'Factories and warehouses'],
    [['Finishes', 'Tiles, screed or plaster, laid after testing'], ['Waterproofing treatment', 'Membrane or coating suited to each area'], ['Waterstops and integral admixture', 'Built into joints and concrete where specified'], ['Structure', 'Foundation, slabs and walls']],
    [['Review drawings', 'We study drawings and wet-area plans so details can be planned in advance.'], ['Foundation and basement', 'Raft, retaining walls and joints are treated before backfilling.'], ['Wet areas and sunk slabs', 'Bathrooms, kitchens and balconies are treated and tested before filling.'], ['Roof and tanks', 'Terrace and water tanks are waterproofed and tested before screed or finish.'], ['Stage-wise testing', 'Each area is tested and recorded before the next trade closes it.']],
    'Area-by-area ponding or flood tests before finishes go on.',
    'Scheduled around your construction programme, area by area',
    ['Built-up area and number of floors', 'Basement and tank requirements', 'Number of wet areas', 'The system and brand specified'],
    [['Can you work with my existing contractor?', 'Yes. We coordinate with your builder and schedule around the other trades.'], ['What is integral waterproofing?', 'It means adding a waterproofing admixture to concrete or mortar so the material itself resists water. It is often used along with surface systems.'], ['Is it worth it for a small house?', 'Yes. Fixing leaks later usually costs more than waterproofing while walls and floors are still open.']],
    'When to plan it',
  ),

  'injection-grouting': d(
    'When water is flowing through a crack or joint, a coating cannot stop it because it will not stick to a wet surface. Injection grouting works from inside the crack. Resin is pumped in under pressure, fills the water path and either expands or hardens to shut it off. It is quick, needs little demolition and is the usual method for active leaks.',
    ['Water dripping or flowing from a crack or joint', 'Wet streaks at cold joints in basements or retaining walls', 'Leaks at pipe penetrations through walls', 'Cracks that seep after rain', 'Leaks that a coating failed to stop'],
    ['Basements, lift pits and sumps', 'Retaining walls and tunnels', 'Slab cracks and cold joints', 'Tanks and pump rooms'],
    [['Surface seal', 'Port holes trimmed and the surface made good'], ['Injected resin', 'PU foam or epoxy filling the crack'], ['Packers in drilled ports', 'Spaced along the crack to guide the resin'], ['Concrete member', 'The crack running through the structure']],
    [['Mark the crack', 'The crack is marked and port positions are planned along its length.'], ['Drill ports', 'Holes are drilled at an angle so they cross the crack inside the concrete.'], ['Fit packers and flush', 'Packers are fitted and the crack is flushed to clear dust and open the path.'], ['Inject resin', 'PU or epoxy grout is injected under pressure, working from the lowest port up, until the crack is filled.'], ['Trim and seal', 'Packers are removed or cut, ports are filled and the surface is made good.']],
    'We check the crack after injection and watch for seepage. A follow-up injection is done if any path remains.',
    'Often a few hours to a day for a typical set of cracks',
    ['Total length of cracks', 'Type of resin required', 'Depth and thickness of the member', 'Access and working conditions'],
    [['Does injection work on moving cracks?', 'Flexible PU grouts can take up small movement. Epoxy suits stable structural cracks. We choose after seeing the crack.'], ['Will the crack show on the surface afterwards?', 'Ports are filled and trimmed. A thin line may remain, and it can be painted over.'], ['Can you inject while water is flowing?', 'Yes. This is where PU foam grouts are most useful, because they react with water.']],
  ),

  'app-bituminous-membrane': d(
    'APP-modified bituminous membrane comes as a factory-made roll with a controlled thickness, which makes it dependable for large flat roofs and heavily exposed terraces. The rolls are heat-fused to a primed slab with overlapped seams, forming a continuous waterproof layer that is then protected from the sun by a finish or screed.',
    ['Large terraces with repeated leaks', 'Roofs that need long-life protection', 'Roofs where a thin liquid coating has failed', 'Podiums or roofs with heavy foot traffic', 'Projects where a factory-controlled thickness is specified'],
    ['Large flat RCC roofs', 'Commercial and institutional buildings', 'Factories and warehouses with RCC roofs', 'Podium and parking decks'],
    [['Protective screed or reflective finish', 'Shields the membrane from sun and traffic'], ['APP or bituminous sheets', 'Heat-fused with overlapped seams'], ['Bituminous primer', 'Bonds the sheet to the slab'], ['Smooth, repaired slab', 'Cracks sealed and the surface levelled'], ['RCC slab', 'The structure']],
    [['Prepare the slab', 'The surface is cleaned, cracks are repaired and corners are rounded.'], ['Prime', 'Bituminous primer is applied and allowed to dry.'], ['Lay and fuse the sheets', 'Rolls are laid with proper overlaps and fused with a torch, starting from the lowest point.'], ['Treat seams and upstands', 'Seams are sealed and the sheet is carried up walls and around drains.'], ['Test and protect', 'A flood test comes first, then a screed or reflective finish goes on.']],
    'A flood test before the protective finish is applied.',
    'Several working days depending on roof area and weather',
    ['Roof area', 'Sheet thickness and type', 'Number of upstands and details', 'The protective finish chosen'],
    [['How long do these sheets last?', 'Service life depends on thickness, quality of installation and protection. A protective finish extends it.'], ['APP or SBS?', 'APP is commonly chosen for hot climates such as Delhi NCR, while SBS is more flexible in cold conditions. The final choice is made after inspection.'], ['Can it go over old waterproofing?', 'Sometimes. The old layer must be sound and well bonded. If it is not, it is removed first.']],
  ),

  'pu-coating': d(
    'Polyurethane (PU) liquid membrane is applied as a coating and cures into a seamless, rubber-like skin. Because it stretches, it copes with the small movements of a roof or balcony better than a rigid cement coating, and it can be formulated for UV exposure. It suits terraces, balconies, parapets and details with many corners where sheets are hard to fit.',
    ['Cracks that open and close with heat', 'Terraces with strong sun exposure', 'Surfaces where a cement coating has cracked', 'Roofs with many corners and projections', 'Terraces that need a coloured finish'],
    ['Terraces and balconies', 'Parapets and sunshades', 'Complex roof details', 'Industrial roofs'],
    [['UV-resistant topcoat (optional)', 'Adds colour and sun protection'], ['PU membrane coats', 'Two or three coats forming a seamless layer'], ['Reinforcement at joints', 'Mesh or fabric at corners and cracks'], ['Primer', 'Matched to concrete or metal'], ['Prepared surface', 'Cleaned and repaired']],
    [['Clean and repair', 'The surface is cleaned, cracks are sealed and weak areas are repaired.'], ['Prime', 'A primer matched to the surface is applied.'], ['Reinforce the details', 'Joints, corners and cracks are reinforced before the main coats.'], ['Apply PU coats', 'Two or three coats are applied, following the recoat interval for the product.'], ['Cure and inspect', 'The coating is cured and checked for even thickness and pinholes.']],
    'Visual and thickness checks, plus a flood test where the surface allows.',
    'Typically 2 to 4 working days, depending on area and drying time',
    ['Area', 'Surface condition', 'Number of coats and product grade', 'Colour or UV-topcoat requirement'],
    [['Does PU need a dry surface?', 'Most PU systems need a dry, primed surface and suitable weather. Moisture-cure types differ, so we check the datasheet.'], ['Can PU be walked on?', 'Light foot traffic is fine once cured. For regular traffic a protective topcoat or tiles are recommended.'], ['Is it suitable for drinking water tanks?', 'Only products rated for potable water are suitable there. We choose by datasheet.']],
  ),

  'epoxy-flooring-crack-repair': d(
    'Concrete floors in factories, warehouses and workshops wear down fast. They dust, crack and soak up oil. An epoxy floor seals the surface into a seamless, easy-to-clean layer that resists abrasion and many chemicals. Crack repair comes first, because an untreated crack will reflect through the coating.',
    ['Dusty, crumbling or stained concrete floors', 'Cracks in warehouse or workshop floors', 'Oil and chemical stains that will not clean', 'Floors that need a hygienic, seamless finish', 'Damaged joints along forklift paths'],
    ['Factories and workshops', 'Warehouses and parking areas', 'Labs, kitchens and clean areas', 'Showrooms and retail floors'],
    [['Epoxy topcoat', 'Sealed, gloss or matt, easy to clean'], ['Epoxy body coat or self-levelling layer', 'Builds thickness for the intended use'], ['Epoxy primer', 'Seals the pores and promotes bond'], ['Repaired and ground concrete', 'Cracks routed and filled, loose surface removed']],
    [['Floor assessment', 'Moisture, strength and cracks are checked and the use of the floor is discussed.'], ['Grind and clean', 'The floor is ground and vacuumed to remove the weak surface layer and open the pores.'], ['Repair cracks and joints', 'Cracks are routed and filled with epoxy filler.'], ['Prime and body coat', 'Primer is applied, followed by the body coat or self-levelling layer.'], ['Topcoat and cure', 'The topcoat goes on and the floor is cured before traffic is allowed.']],
    'Moisture is checked before coating, and coverage and finish are inspected afterwards.',
    'A few days to a week, with curing before traffic',
    ['Floor area', 'Type of system (thin coat, self-levelling, anti-static)', 'Condition of the concrete', 'Colours and floor markings'],
    [['Can epoxy be applied over damp concrete?', 'Excess moisture causes failures, so we measure it first and may use a moisture-tolerant primer or wait.'], ['How soon can traffic use the floor?', 'It depends on the system. Light foot traffic can often start after a day or two and heavy loads later. We confirm for the product used.'], ['Is an epoxy floor slippery?', 'Gloss finishes can be slippery when wet. Anti-slip additives are available where needed.']],
  ),

  'expansion-joint-sealing': d(
    'Buildings are built in sections with gaps between them so the structure can expand and contract with heat and load. Those gaps need a flexible seal. When the old filler dries out, tears or falls away, water goes straight through. Re-sealing the joint with the right backer rod and sealant is a small job that prevents repeated leaks along the joint line.',
    ['Hardened, cracked or missing joint filler', 'Water or dirt sitting in the joint', 'Leaks along a building joint line', 'Cracks on either side of the joint', 'Gaps where the sealant has pulled away'],
    ['Terraces and parking decks', 'Podiums and ramps', 'Industrial floors', 'Building separation joints'],
    [['Flexible sealant', 'PU or polysulphide, tooled smooth'], ['Backer rod', 'Controls depth and stops three-sided bonding'], ['Primer on the joint faces', 'Helps the sealant bond'], ['Cleaned joint', 'Old filler and dust removed']],
    [['Open and clean the joint', 'Old filler, dirt and loose edges are removed.'], ['Prime the joint faces', 'A suitable primer is applied to the sides for bonding.'], ['Fit the backer rod', 'A backer rod is pushed in to the right depth so the sealant has the correct shape.'], ['Apply sealant', 'Flexible sealant is gunned in and tooled smooth.'], ['Cure and check', 'The sealant cures and the edges are checked for gaps.']],
    'Visual and pull checks of the sealant bond, plus a water test where possible.',
    'Usually a day or two, depending on joint length',
    ['Joint length and width', 'Type of sealant', 'Access', 'Joint cover, if required'],
    [['Why does the backer rod matter?', 'It sets the sealant depth and lets the sealant stretch properly. Without it the sealant tears early.'], ['Can I fill the joint with cement?', 'No. Joints are meant to move, and rigid cement cracks and lets water in.'], ['What about vehicle traffic?', 'Heavy-traffic areas use trafficable sealants or joint covers. We choose based on use.']],
  ),

  'roof-heat-proofing-cool-roof': d(
    'A bare concrete or metal roof absorbs sunlight and passes the heat into the rooms below. A cool-roof system uses reflective coatings or insulating layers to send much of that sunlight back out, so the top floor is more comfortable and the cooling load can drop. It is a comfort measure that also protects the surface from UV and weather.',
    ['Top-floor rooms much hotter than the rest of the building', 'High air-conditioning use in summer', 'Dark, bare or bitumen-covered roofs', 'Metal or cement-sheet roofs that radiate heat', 'Old terrace paint that has faded'],
    ['Top-floor flats and houses', 'Factories and warehouses', 'Schools, offices and showrooms', 'Cold stores and sheds'],
    [['Reflective coating', 'A white or light cool-roof coat that reflects sunlight'], ['Base coat or primer', 'Prepares and seals the surface'], ['Repaired surface', 'Cracks and joints sealed'], ['Roof slab or sheet', 'The surface being protected from heat']],
    [['Inspect and test', 'We check the surface and slope, and a small patch can be done first to confirm colour and finish.'], ['Clean and repair', 'Dust, moss and loose coatings are removed and cracks are sealed.'], ['Prime if needed', 'A primer is applied where the product calls for it.'], ['Apply reflective coats', 'Two coats of reflective coating are applied evenly.'], ['Check coverage', 'Coverage and edges are checked and the roof is left to cure.']],
    'Coverage and thickness are checked after curing.',
    'Usually 1 to 3 working days',
    ['Roof area', 'Surface type (RCC, metal, cement sheet)', 'The coating system chosen', 'Repairs needed first'],
    [['How much cooler will it get?', 'Results vary with roof type, colour and building. Reflective coatings reduce heat gain, but we do not promise a fixed number of degrees.'], ['Does the white coat get dirty?', 'It can collect dust and fade over time. Washing it now and then keeps it reflective.'], ['Can it be combined with waterproofing?', 'Yes. A membrane for leaks with a reflective topcoat is a common combination.']],
  ),

  'lift-pit-sump-waterproofing': d(
    'A lift pit is the lowest point in many buildings, so it often sits at or below the water table and takes constant pressure. Small defects at joints and cracks become standing water, which can corrode lift equipment and create safety problems. Treatment combines injection for active leaks with a pressure-rated coating, followed by a hold test.',
    ['Water standing at the bottom of the lift pit', 'Damp walls or salt deposits in the pit', 'Rust on guide rails or lift equipment', 'Wet patches after rain', 'A musty smell in the lift lobby'],
    ['Residential towers', 'Commercial buildings', 'Hospitals and hotels', 'Sump pits and pump rooms'],
    [['Pressure-rated coating', 'Crystalline or cementitious coat on walls and base'], ['Injected joints', 'Cold joints and cracks sealed with grout'], ['Waterstop or sealed joint', 'The wall-floor junction detail'], ['Cleaned concrete', 'Prepared pit surfaces'], ['Pit walls and base', 'Sitting below the water table']],
    [['Survey and shutdown planning', 'The pit is inspected and lift downtime is planned with the building manager.'], ['Clean and open the leaks', 'The pit is cleaned and leaking cracks and joints are opened up.'], ['Inject active leaks', 'PU or epoxy grout is injected to stop flowing water.'], ['Coat the pit', 'A pressure-rated coating is applied to the walls and base.'], ['Test and monitor', 'We check the pit after curing and again after rain.']],
    'We watch the pit for dampness after curing and after rain, since it sits at the lowest point.',
    'Usually a few days, with lift downtime planned in advance',
    ['Pit size and number of pits', 'Number of active leaks', 'Sump or drainage work', 'Lift downtime and access'],
    [['Does the lift have to be shut down?', 'The lift serving the pit must be out of service while we work. We plan it to keep the inconvenience small.'], ['Will the pit stay completely dry?', 'The aim is to stop water entry. Where groundwater is high, a sump and pump may still be needed to handle any residual water.'], ['Why does the pit leak more than the rest of the basement?', 'It sits lowest, so it takes the highest water pressure.']],
  ),

  'garden-podium-waterproofing': d(
    'Planter beds and podium gardens keep soil permanently wet against the slab, and plant roots search for weak spots. This area has to be waterproofed before the landscaping goes in, because repairs afterwards mean digging everything up. The system layers a root-resistant membrane, protection, drainage and a filter, designed together with the landscape plan.',
    ['Leaks in the parking or lobby below the garden', 'Damp ceilings under planter beds', 'Standing water in landscaped areas', 'Cracks in podium slabs', 'Roots reaching the slab'],
    ['Residential podiums and clubhouse gardens', 'Roof gardens and terraces', 'Planter boxes and raised beds', 'Water features and decks'],
    [['Soil and plants', 'The landscape layer on top'], ['Filter fabric and drainage mat', 'Lets water out and holds soil in'], ['Protection board or screed', 'Shields the membrane from tools and roots'], ['Root-resistant membrane', 'A waterproof layer designed for planted areas'], ['Podium slab', 'The structure']],
    [['Plan with the landscape design', 'Layer thickness, slopes and drains are planned with the designer.'], ['Prepare the slab', 'The surface is cleaned, repaired and sloped to the drains.'], ['Apply the membrane', 'A root-resistant membrane is applied or fused, with upstands at the edges.'], ['Protect and drain', 'Protection board and a drainage layer are placed over the membrane.'], ['Flood test', 'The area is flood-tested before any soil goes on.']],
    'A flood test before soil and plants go on.',
    'Planned with the landscape schedule; a few days per area',
    ['Area and number of planters', 'Membrane type', 'Drainage and protection layers', 'Access and phasing'],
    [['Can leaks be fixed under an existing garden?', 'It is harder, because soil and plants may need to come out. Targeted injection from below can sometimes fix a local leak.'], ['Why use a root-resistant membrane?', 'Roots can push through ordinary membranes at weak spots. Root-resistant products are designed to resist that.'], ['Who coordinates with the landscaper?', 'We coordinate with the landscape contractor so the layers go in the right order.']],
  ),
};
