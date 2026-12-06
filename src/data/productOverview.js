/**
 * Long-form product overview copy.
 *
 * These blocks add crawlable, keyword-targeted text below the visual product
 * sections so each product page can rank for long-tail queries, and they
 * reinforce the specifications already published on the page.
 */
export const productOverviews = {
  mw100: {
    heading: 'A Pet-Friendly Air Purifier Built for Everyday Cat and Dog Homes',
    paragraphs: [
      'Cats and dogs shed continuously, and the fur, dander and fine particles that carry odour do not stay where they land. They settle into carpets, bedding, rugs and soft furniture, then get lifted back into the air every time someone walks through the room, sits down or makes the bed. The Meower MW100 is designed around that everyday reality rather than around a laboratory ideal.',
      'Three-stage composite filtration pairs a pre-filter, H13 HEPA media and an activated carbon stage. The pre-filter captures larger material such as hair and dust, the HEPA stage captures fine airborne particles including pet dander and pollen, and the carbon stage helps reduce common household odours. A 200 m³/h (118 CFM) particle CADR is sized for rooms of roughly 20–30 m² (215–323 sq ft), which covers most bedrooms, living rooms and pet rooms.',
      'Because a purifier in a pet household tends to run around the clock, quiet operation matters as much as filtration. The MW100 runs at 36–45 dB(A) across three fan speeds, so it can stay on overnight in a bedroom without becoming the thing you notice. Smart app control and a 3-colour air quality indicator let you check the air and adjust settings without getting up.',
    ],
    bestFor: [
      'Bedrooms and living rooms in cat or dog households',
      'Pet rooms and the areas around cat furniture or litter trays',
      'Home offices, apartments and smaller living spaces',
      'Anyone looking to reduce everyday pet dander, fur and odours',
    ],
    specs: [
      ['Model', 'MW100'],
      ['Filtration', '3-stage composite: pre-filter + H13 HEPA + activated carbon'],
      ['Particle CADR', '200 m³/h (118 CFM)'],
      ['Recommended room size', '20–30 m² (215–323 sq ft)'],
      ['Rated power', '36 W'],
      ['Noise level', '36–45 dB(A)'],
      ['Fan speeds', '3 levels'],
      ['Controls', 'Smart app control, 3-colour air quality indicator'],
    ],
  },

  mw200: {
    heading: 'Meower 200: 360° Air Purification for Larger Pet Households',
    paragraphs: [
      'The Meower MW200 is built for homes where cats and dogs share the living space and the air needs to be cleaned continuously. Its 360° air intake draws air in from every direction rather than from a single face, so particles that are already circulating are captured instead of being left to settle again on the surfaces underneath.',
      'Three-stage composite filtration with H13 HEPA media handles fine airborne particles including pet dander, dust and pollen, while the activated carbon stage helps reduce everyday household odours. A 400 m³/h (235 CFM) particle CADR suits rooms of roughly 20–40 m² (215–431 sq ft), which covers most bedrooms and living areas without leaving the unit running at maximum speed to keep up.',
      'Where the MW200 differs from the MW100 is intelligence and scale. It offers four fan speeds, auto mode that adjusts to the air quality it detects, real-time air quality monitoring and a timer shut-off, all at a rated 38 W. That combination suits a main living space or an open-plan room where the air changes constantly through the day.',
    ],
    bestFor: [
      'Open-plan living rooms and larger bedrooms',
      'Multi-pet households with continuous shedding',
      'Homes where the purifier runs all day rather than in bursts',
      'Anyone wanting automatic fan adjustment and real-time air quality readout',
    ],
    // Illustration shown beside this block on the page.
    image: '/images/products/mw200/scene-cat-corner.webp',
    imageAlt: 'MW200 air purifier beside a cat tree and litter tray with a Bengal cat',
    specs: [
      ['Model', 'MW200'],
      ['Filtration', '3-stage composite with H13 HEPA media'],
      ['Air intake', '360° surrounding intake'],
      ['Particle CADR', '400 m³/h (235 CFM)'],
      ['Recommended room size', '20–40 m² (215–431 sq ft)'],
      ['Rated power', '38 W'],
      ['Noise level', '36–50 dB(A)'],
      ['Fan speeds', '4 levels, with auto mode'],
      ['Features', 'Real-time air quality monitoring, timer shut-off'],
    ],
  },

  'desktop-air-purifier': {
    // Figures mirror the manufacturer data sheet (see also `specs` in
    // DesktopAirPurifierPage.vue and the answers in productFaqs.js).
    heading: 'A Desktop Air Purifier for the Space One Person Sits In',
    paragraphs: [
      'Most air purifiers are sized for a room and sold on room coverage. A desktop purifier starts from the other end: the air that matters is the air someone is actually sitting in. On a work desk, at a bedside table or in a reading chair that is a small, well-defined pocket of air — and it is exactly the pocket a floor-standing unit has to clean indirectly, by turning over the whole room around it.',
      'The Meower desktop air purifier is built around that. It stands 190 mm (7.5 in) tall on a 114 × 114 mm (4.5 in) base and weighs 300 g (10.6 oz) with its EPA11 filter and VOC pad fitted, so it sits on the desk itself rather than beside it. Air is drawn in through a perforated band around the lower half and returned through concentric rings on the top face, upward and away from the surface; because the intake runs the whole way round, the unit does not have to be turned towards the person using it.',
      'Its airflow of 51–150 m³/h (30–88 CFM) is rated for rooms of 11–20 m² (118–215 sq ft), which is the scale of a desk, a bedside table or a study corner rather than an open-plan floor, and it runs at ≤ 37 dB(A) — quiet enough to stay on beside you while you work or sleep. It runs at a single fan setting rather than offering a speed selector — on or off, with no speed to choose — so what you hear is what the page quotes. Power arrives over USB-C at 5 V 2 A, drawing 10 W (12 W at peak), so one cable to a laptop, a wall charger or a power bank is enough and the unit can move between rooms without being tied to a socket.',
      'Because it weighs 300 g (10.6 oz) and nothing about it is fixed in place, the purifier is portable in the ordinary sense of the word: it lifts off the desk in one hand, goes into a bag with its USB-C cable, and is set down again on a bedside table, an office desk, a hotel shelf or a café table. There is no built-in battery and no app to re-pair, so "moving it" means moving it — wherever there is a USB-C port, a charger or a power bank, it has power.',
      'Servicing is a lift, not a disassembly. The top section comes off the body in one piece, which is how the EPA11 filter and VOC pad are reached for cleaning or replacement — no clips and no tools. Packed for shipping the unit is 490 g (17.3 oz), and the packing carton measures 119 × 119 × 199 mm (4.7 × 4.7 × 7.8 in).',
    ],
    bestFor: [
      'Work desks, home-office setups and study corners of 11–20 m² (118–215 sq ft)',
      'A bedside table, for the air around one sleeper',
      'Reading nooks and sofa-side tables where one person settles in',
      'Small flats and shared rooms where a floor unit would be in the way',
      'People who want cleaner air close at hand, powered by the cable they already own',
      'Anyone who wants one purifier that travels between home, the office and a hotel room',
    ],
    // Illustration shown beside this block, matching the MW200 layout. The
    // shared 4:3 `cover` figure keeps the rounded corner the site uses here.
    image: '/images/products/desktop-air-purifier/overview-cafe.webp',
    imageAlt:
      'Meower desktop air purifier on a café table beside a dessert, a salad and a vase of flowers',
    specs: [
      ['Filter', 'EPA11 filter with VOC pad'],
      ['Airflow', '51–150 m³/h (30–88 CFM)'],
      ['Recommended room size', '11–20 m² (118–215 sq ft)'],
      ['Noise level', '≤ 37 dB(A)'],
      ['Power input', 'USB-C, 5 V 2 A'],
      ['Frequency', '50 Hz'],
      ['Rated power', '10 W'],
      ['Peak power', '12 W'],
      ['Product size', '114 × 114 × 190 mm (4.5 × 4.5 × 7.5 in)'],
      ['Packing size', '119 × 119 × 199 mm (4.7 × 4.7 × 7.8 in)'],
      ['Net weight', '300 g (10.6 oz, with filter and VOC pad)'],
      ['Gross weight', '490 g (17.3 oz)'],
      ['Air intake', '360° perforated intake'],
    ],
  },

  md001: {
    heading: 'The MD001 Home Dehumidifier for Everyday Indoor Living',
    paragraphs: [
      'Excess humidity is rarely dramatic. It shows up as fogged windows, a faint damp smell in a closet, cold floors in the morning or mould that keeps returning to the same corner of a bathroom. The Meower MD001 is a compact home dehumidifier built to deal with that everyday moisture before it becomes a repair bill.',
      'The MD001 removes up to 12 L/day (25.4 pints/day) at high temperature, with a maximum dehumidification capacity of 15 L/day (31.7 pints/day), and moves 103 m³/h (61 CFM) of air through the room. Its 1.6 L (3.4 pt) water tank includes an overflow alarm, so the unit stops rather than spilling when the tank fills. At 7.3 kg (16.1 lb) with easy-move casters, it can be rolled between the rooms that need it most.',
      'Practical controls matter for a unit that runs for hours at a time. The MD001 includes WiFi control, a digital humidity display, an ion generator and a child safety lock, so it can be left running in a family home without supervision. For bedrooms, bathrooms, closets and living rooms, that is usually all a household needs.',
    ],
    bestFor: [
      'Bedrooms and living rooms that feel damp or clammy',
      'Bathrooms and closets with recurring mould or musty odour',
      'Small apartments and rental homes without built-in ventilation',
      'Households wanting simple daily humidity control',
    ],
    specs: [
      ['Model', 'MD001'],
      ['Nominal dehumidification capacity', '0.28 kg/h (0.62 lb/h)'],
      ['High-temperature capacity', '12 L/day (25.4 pints/day)'],
      ['Maximum capacity', '15 L/day (31.7 pints/day)'],
      ['Airflow', '103 m³/h (61 CFM)'],
      ['Rated power', '223 W'],
      ['Water tank', '1.6 L (3.4 pt), with overflow alarm'],
      ['Net weight', '7.3 kg (16.1 lb)'],
      ['Voltage / frequency', '220 V / 50 Hz'],
      ['Features', 'WiFi control, digital humidity display, ion generator, child safety lock'],
    ],
  },

  md002: {
    heading: 'The MD002 Home Dehumidifier with a Dedicated Clothes-Drying Function',
    paragraphs: [
      'Damp air does two jobs in a home: it leaves rooms feeling cold and clammy, and it keeps laundry hanging on the airer for days. The Meower MD002 is a home dehumidifier built for both. It removes 0.48 kg/h (1.06 lb/h) at nominal conditions, reaches 20 L/day (42.3 pints/day) at high temperature and peaks at 25 L/day (52.8 pints/day), which is a step up from a compact room unit without moving into commercial equipment.',
      'A 190 m³/h (112 CFM) fan draws moist air across the cooling coils and pushes drier air back into the room. That airflow is what makes the clothes-drying function practical: run the unit beside a drying rack or an indoor line and the washing dries in moving, dehumidified air instead of slowly releasing its moisture into the room.',
      'The 4.0 L (8.5 pt) water tank holds roughly two and a half times the tank of the compact MD001, so the MD002 runs longer between empties — useful when it is working on a laundry load as well as everyday humidity. At 13 kg (28.7 lb) and 300 × 200 × 490 mm (11.8 × 7.9 × 19.3 in) it stays easy to position in a bathroom, laundry room, bedroom or storage area, and the front display gives a live readout of conditions. Rated at 295 W on 220 V~50 Hz with a maximum current of 2.3 A, it is sized for household use.',
    ],
    bestFor: [
      'Laundry rooms and drying racks that need help in wet weather',
      'Bathrooms, bedrooms and closets that stay damp or clammy',
      'Small apartments and rental homes without built-in ventilation',
      'Households wanting more daily capacity than a compact unit offers',
    ],
    specs: [
      ['Model', 'MD002'],
      ['Nominal dehumidification capacity', '0.48 kg/h (1.06 lb/h)'],
      ['High-temperature capacity', '20 L/day (42.3 pints/day)'],
      ['Maximum capacity', '25 L/day (52.8 pints/day)'],
      ['Airflow', '190 m³/h (112 CFM)'],
      ['Rated power', '295 W'],
      ['Max. current', '2.3 A'],
      ['Water tank', '4.0 L (8.5 pt)'],
      ['Voltage / frequency', '220 V~50 Hz'],
      ['Dimensions', '300 × 200 × 490 mm (11.8 × 7.9 × 19.3 in)'],
      ['Net weight', '13 kg (28.7 lb)'],
      ['Features', 'Clothes-drying function, digital display'],
    ],
  },

  'woven-sisal-cat-scratcher': {
    heading: 'A Woven Cat Scratcher That Hangs Like Wall Art',
    paragraphs: [
      'Cats scratch to stretch, to mark territory and to shed the outer layer of their claws. Because the instinct is strongest near the spots the household already uses, a scratcher put up at the door or beside the sofa gets used far more than one hidden in a corner. Two problems usually follow: most scratchers look like cat furniture, and the ones meant to be mounted leave screws or glue in the wall.',
      'This board is wall art first and a scratcher second. Each mat carries one of four cat-themed artworks — Starry Night, Sunflowers, Meow with a Pearl Earring and Cypress Field — across a woven sisal face, finished with a colour-matched woven border. It hangs at eye level like a small wall hanging on a hallway wall, the side of a sofa or a cabinet door, and the sisal face is what the cat actually touches.',
      'It mounts with four pairs of velcro pads, one side on the back of the mat and one on the surface, so no drill or glue is needed and nothing is left behind when it moves to another room. At 210 g (7.4 oz) it stays on four small pads, and the woven surface is firm enough for a full stretch.',
    ],
    bestFor: [
      'Cat households that have run out of floor space for a scratcher',
      'Renters who cannot drill into walls',
      'Hallways, sofa sides and cabinet doors the cat already scratches',
      'Anyone who would rather not look at a carpet-covered post',
    ],
    image: '/images/products/woven-sisal-cat-scratcher/hero.webp',
    imageAlt: 'A Bengal cat scratching the woven Starry Night sisal board on a wall',
    imageFit: 'contain',
    specs: [
      ['Type', 'Woven sisal wall-mounted cat scratching board'],
      ['Size', '38 × 30 × 0.5 cm (15.0 × 11.8 × 0.2 in)'],
      ['Weight', '210 g (7.4 oz)'],
      ['Material', 'Woven sisal face'],
      ['Mounting', '4 pairs of velcro pads, no drilling or glue'],
      ['Designs', 'Starry Night, Sunflowers, Meow with a Pearl Earring, Cypress Field'],
    ],
  },

  'sisal-cat-scratcher': {
    heading: 'A Cat Scratcher That Doubles as Somewhere to Sleep',
    paragraphs: [
      'Cats scratch to stretch the shoulders and back, to leave a mark on the things they consider theirs, and to work the old outer layer off their claws. The behaviour is concentrated where the household already spends its time, which is why a board that sits in the middle of the room gets used far more than a post tucked out of sight. Cats also sleep where they scratch, so a scratcher that doubles as a sleeping spot fits the way they actually use a room.',
      'The surface is the part that decides how long a scratcher lasts. Pressed-cardboard boards work, but they break down under claws and leave a drift of flakes on the floor around them. This board is wrapped sisal rope instead: the fibres are bound into a surface that holds its shape under repeated scratching, so the cat keeps the same reliable surface instead of one that softens in the middle.',
      'At 60 × 40 cm (23.6 × 15.7 in) the flat area is roughly the length of a cat from chest to hind leg — long enough to stretch out on and wide enough to turn around — while the board stands 8 cm (3.1 in) tall in total, so its raised edge gives the cat something to brace against mid-stretch and turns the whole thing into a shallow bed afterwards. It weighs 600 g (21.2 oz), so it can be carried from the living room to the bedroom with one hand when the cat changes favourite spot. A sisal ball on a cord sits at the edge for batting at.',
    ],
    bestFor: [
      'Cats that scratch and sleep in the same corner of the room',
      'Households that are tired of cardboard flakes on the floor',
      'Living rooms and bedrooms where the scratcher is also the bed',
      'Anyone who wants one piece of cat furniture instead of two',
    ],
    image: '/images/products/sisal-cat-scratcher/hero.webp',
    imageAlt: 'A Bengal cat stretching forward to scratch the sisal rope cat scratcher in a sunlit living room',
    // Portrait photo: show it whole instead of cropping it to 4:3.
    imageFit: 'contain',
    specs: [
      ['Type', 'Sisal rope cat scratcher and lounger'],
      ['Size', '60 × 40 × 8 cm (23.6 × 15.7 × 3.1 in)'],
      ['Weight', '600 g (21.2 oz)'],
      ['Surface', 'Wrapped sisal rope'],
      ['Shape', 'Oval, with a raised rim and a sisal ball on a cord'],
      ['Suits', 'Cats that would rather scratch and sleep in the same spot'],
      ['Care', 'Vacuum the surface; trim loose strands rather than pulling them'],
    ],
  },

  'triangle-cat-bed': {
    heading: 'A Waffle-Weave Cat Bed That Folds Three Ways for Winter',
    paragraphs: [
      'Cats choose where to sleep by temperature and by cover. In winter they look for the warmest enclosed spot in the room — a pile of blankets, an open wardrobe, the space behind a sofa cushion — and in summer they want to be out in the open. A bed fixed in one shape can only answer one of those, which is why so many winter beds end up unused by March.',
      'This bed answers both. Its two padded sides are buttoned rather than sewn shut: stood up together they make a triangle cave with a fleece floor, opened at the back they make a small sofa with a backrest, and folded flat they become a sleeping mat with both fleece cushions side by side. The shape changes in a moment, with nothing to unzip and no loose parts to store.',
      'Three materials make it work. The outer surface is a waffle weave, a textured grid that holds whatever shape it is folded into and lets loose hair brush off instead of gripping it — the practical reason a bed in a pet home stays looking the way it did in the first week. Inside is white sherpa fleece, the surface a cat can work its paws into. And between them, a PP cotton fill gives the sides and the cushions enough body to stand up on their own, so the triangle keeps its shape instead of collapsing. At 58 × 50 × 40 cm (22.8 × 19.7 × 15.7 in) it suits cats and small dogs up to about 7.5 kg (16.5 lb) — animals that curl up in a bed rather than stretch out across one.',
    ],
    bestFor: [
      'Cats that look for the warmest enclosed spot in winter',
      'Households that want one bed instead of a cave, a sofa and a mat',
      'Bedrooms, living rooms and any room that stays cold',
      'Cats and small dogs up to about 7.5 kg (16.5 lb)',
    ],
    image: '/images/products/triangle-cat-bed/overview.webp',
    imageAlt:
      'A Bengal cat standing beside the cat bed opened into its sofa shape, with a yellow sofa behind',
    specs: [
      ['Type', '3-in-1 cat bed: triangle cave, sofa and sleeping mat'],
      ['Size', '58 × 50 × 40 cm (22.8 × 19.7 × 15.7 in)'],
      ['Suits', 'Cats and small dogs up to about 7.5 kg (16.5 lb)'],
      ['Outer', 'Waffle-weave fabric; loose hair brushes off'],
      ['Lining', 'White sherpa fleece'],
      ['Filling', 'PP cotton, so the sides and cushions keep their shape'],
      ['Fastening', 'Buttoned sides, so the shape can be changed without unzipping'],
      ['Best season', 'Winter; opened out for spring and autumn'],
      ['Care', 'Brush or vacuum loose hair off; spot clean and air dry'],
    ],
  },

  'pet-stroller': {
    heading: 'A Pet Stroller That Comes Apart for the Car',
    paragraphs: [
      'Getting a cat out of the house usually means a carrier in one hand and everything else wherever it fits. A stroller changes the shape of that trip: the pet stays in the carrycot at hip height, with a hood over it and a basket underneath for the shopping, and the walk carries on at your pace instead of at the pace of a nervous animal in a bag.',
      'What separates this one from a fixed-frame stroller is that the two halves come apart with one click. Lift the carrycot off and the frame folds down into the boot of a car; the carrycot then rides on the back seat with the pet still inside it. Nothing has to be transferred from one carrier to another, which is what makes a long drive practical rather than something the animal has to be talked through.',
      'The frame is aluminium tube in a matte black powder coat, with a stitched leather grip on the push handle and a height range of 95–105 cm (37.4–41.3 in). The carrycot is 69 × 36 × 64 cm (27.2 × 14.2 × 25.2 in) inside with a 35 cm (13.8 in) base — flat to lie down in and wide enough to turn around — and the six-panel 600D Oxford canopy adjusts from closed to opened into mesh, so the cat can be shut away from the wind or given a view and some air. Folded, the frame measures 72 × 59 × 28.5 cm (28.3 × 23.2 × 11.2 in) and the carrycot 42.5 × 22 × 76 cm (16.7 × 8.7 × 29.9 in). Maximum load is 25 kg (55.1 lb), and the 8 in and 12 in ETPU wheels are quick-release.',
    ],
    bestFor: [
      'Cats and small dogs that go out with you regularly',
      'Long drives, where the pet stays in the same bed it walked in',
      'Senior or recovering pets that tire on a walk',
      'Anyone who would rather push than carry a carrier',
    ],
    image: '/images/products/pet-stroller/hero-sunset.webp',
    imageAlt: 'A corgi sitting in the cream travel pet stroller beside a lake at sunset',
    specs: [
      ['Type', 'Pet stroller with click-off carrycot and six-panel canopy'],
      ['Carrycot release', 'Lifts off the frame with one click'],
      ['In the car', 'Frame folds into the boot; carrycot rides on the back seat'],
      ['Open size', '82 × 59 × 95–105 cm (32.3 × 23.2 × 37.4–41.3 in, adjustable push handle)'],
      ['Frame folded', '72 × 59 × 28.5 cm (28.3 × 23.2 × 11.2 in)'],
      ['Carrycot folded', '42.5 × 22 × 76 cm (16.7 × 8.7 × 29.9 in)'],
      ['Carrycot inside', '69 × 36 × 64 cm (27.2 × 14.2 × 25.2 in), 35 cm (13.8 in) across the base'],
      ['Maximum load', '25 kg (55.1 lb)'],
      ['Basket weight', '3.8 kg (8.4 lb)'],
      ['Frame', 'Aluminium tube, matte black powder-coated finish'],
      ['Push handle', 'Stitched leather grip'],
      ['Fabric', 'Single-layer 600D Oxford; six-panel canopy; one shopping basket'],
      ['Wheels', '8 in and 12 in ETPU wheels, quick-release'],
      ['Functions', 'Adjustable canopy, frame brake, quick-release wheels'],
    ],
  },

  'loofah-cat-toy': {
    heading: 'A Chew Toy Set That Looks Like Breakfast',
    paragraphs: [
      'Most cat toys are fabric, foam or plastic. This set is compressed loofah sponge — the same ridged fibre sold as a bath sponge — cut and stitched into three bakery shapes and packed in a bag printed like a bakery order. It is a chew toy first and a chase toy second, which is the order cats tend to use it in.',
      'Loofah is springy and slightly abrasive, so a cat chewing on it gets the resistance it is looking for without the toy collapsing after a week the way soft fabric does. The surface is ridged rather than smooth, and those ridges are where the silvervine sits: a pinch is packed into the pads on the bread loaf and into the stuffing, so the pieces smell interesting before they feel interesting. The set is unscented apart from the silvervine — no added perfume and no plastic parts to chew loose.',
      'The set weighs 210 g (7.4 oz), which is light enough for a cat to carry the donut around and heavy enough that the loaf stays put while it is being chewed. Three pieces cover three kinds of play. The bread loaf (11.5 × 5.5 cm / 4.5 × 2.2 in) is the one cats hold between their front paws and gnaw; the donut (7.5 × 7.5 cm / 3.0 × 3.0 in) is light enough to bat along a hallway and chase; the star cookie (10.5 × 9 cm / 4.1 × 3.5 in) has vent holes that give teeth something to catch at any angle and is big enough to bunny-kick. All three go in the washing-up bowl: rinse or hand-wash in warm water, squeeze it out and air-dry. Washing rinses away some of the silvervine scent, so rub a little back into the ridges afterwards.',
    ],
    bestFor: [
      'Kittens that are teething and chewing everything',
      'Adult cats that gnaw cables, cardboard and furniture corners',
      'Indoor cats that need a short, intense play session',
      'A ready-to-give present for a new kitten or a friend’s cat',
    ],
    // No figure here: the measurement artwork already appears in the page's
    // "gift ready" section, so the overview stays text-only instead of repeating it.
    specs: [
      ['Type', 'Loofah chew toy set in a printed bakery bag'],
      ['Set includes', '1 bread loaf, 1 donut, 1 star cookie'],
      ['Bread loaf', '11.5 × 5.5 cm (4.5 × 2.2 in)'],
      ['Donut', '7.5 × 7.5 cm (3.0 × 3.0 in)'],
      ['Star cookie', '10.5 × 9 cm (4.1 × 3.5 in)'],
      ['Materials', 'Compressed loofah sponge with silvervine'],
      ['Scent', 'Silvervine only — no added perfume'],
      ['Care', 'Rinse or hand-wash in warm water, squeeze out, air-dry'],
      ['Best for', 'Kittens and adult cats'],
      ['Weight', '210 g (7.4 oz) for the set of three'],
    ],
  },
  'plush-squeaky-chew-toys': {
    heading: 'Plush Chew Toys With a Squeaker and a Rope',
    paragraphs: [
      'A puppy or a kitten that is teething will chew whatever is nearest: a chair leg, a cable, the corner of a rug. A chew toy works because it is more interesting than the furniture — plush that gives way under the teeth, plus a squeaker that answers back every time it is bitten.',
      'These toys put those two things together. The body is plush, with a squeaker sealed inside, and a cotton rope loop or tail is sewn through it. The rope is the firm part: it resists when a pet chews, which is the resistance teeth are looking for, and it is also what a person can grab during a game of tug. Four of the nine designs — the three seahorses and the manta ray — have the rope; the puppies, green onion and banana are plush alone.',
      'The scale is deliberately small and light: about 21 cm (8.3 in) tall, 12 cm (4.7 in) wide and 74 g (2.6 oz), so a puppy can carry one around and shake it without dragging it along the floor, and a cat can hook it with a claw and kick it. The range runs across two puppies, a donkey, a green onion, a banana, three seahorses and a manta ray, all built the same way.',
      'Washing is the whole toy rather than a removable cover. A cold machine cycle inside a mesh bag, then air-drying, is enough — the squeaker is sealed inside the body, so it keeps working afterwards. Seams and the squeaker are worth checking now and then, and a toy with an open seam should be replaced rather than left with the pet.',
    ],
    bestFor: [
      'Puppies that are teething and chewing furniture',
      'Small dogs that carry and shake their toys',
      'Cats and kittens that grab, bite and bunny-kick',
      'Households that want a toy they can wash rather than throw away',
    ],
    specs: [
      ['Type', 'Plush squeaky chew toy with a rope loop or tail'],
      ['Designs', 'Two puppies, a donkey, green onion, banana, three seahorses, manta ray'],
      ['Size', 'About 21 cm (8.3 in) tall × 12 cm (4.7 in) wide'],
      ['Weight', '74 g (2.6 oz)'],
      ['Materials', 'Plush fabric with a cotton rope part'],
      ['Squeaker', 'Sealed inside the body'],
      ['Care', 'Machine wash cold in a mesh bag, air-dry'],
      ['Best for', 'Puppies, small dogs and cats'],
    ],
  },
  'car-pet-seat': {
    heading: 'A Car Seat That Keeps Working Once You Park',
    paragraphs: [
      'A pet that travels in the car needs somewhere that stays put, and a pet that arrives somewhere needs somewhere to lie down. Most products solve one of those problems. This one is a padded bed with webbing straps and metal clips: the straps run behind the headrest so the bed is anchored to the seat and cannot slide on the drive, lifted out by its handles it becomes a carrier, and unzipped at the front it folds out flat as a mat.',
      'The cover is waterproof faux leather rather than fabric. Wet paws, spilled water and accidents stay on the surface instead of soaking in, so a wipe with a damp cloth is usually the whole clean-up. The same smooth surface means hair does not weave into it the way it does with woven upholstery — it lifts off with a hand or a lint roller.',
      'Inside the bed there is also a short clip strap for the pet’s harness. Fastened before setting off, it keeps the animal anchored to the bed itself, so a hard stop does not throw it out of the seat.',
      'At 60 × 50 × 32 cm (23.6 × 19.7 × 12.6 in) it sits within a normal passenger seat, with raised bolsters on all four sides so a pet has something to lean against on the corners. It is sized for cats and small dogs up to about 10 kg (22 lb), which covers most cats and breeds such as a corgi or a beagle.',
    ],
    bestFor: [
      'Cats and small dogs that travel regularly by car',
      'Trips that end somewhere the pet needs to settle — the vet, a café, a friend’s floor',
      'Owners who are tired of washing fabric travel beds',
      'Pets that like to lean against a raised edge',
    ],
    image: '/images/products/car-pet-seat/flat-bed.webp',
    imageAlt: 'The car seat bed unzipped flat on the grass with a corgi asleep on it',
    imageFit: 'contain',
    specs: [
      ['Type', 'Car seat bed, carrier and flat bed in one'],
      ['Size', '60 × 50 × 32 cm (23.6 × 19.7 × 12.6 in)'],
      ['Material', 'Waterproof faux leather'],
      ['Colours', 'Camel & cream, or grey & cream'],
      ['Fixing', 'Headrest straps with metal clips, plus an internal harness tether'],
      ['Care', 'Wipe with a damp cloth; air dry'],
      ['Suits', 'Cats and small dogs up to about 10 kg (22 lb)'],
    ],
  },

  'pom-pom-cat-toy': {
    heading: 'A Pom-Pom Toy That Comes Back to You',
    paragraphs: [
      'Cats play in short bursts. The moment the toy stops moving, most of them walk away — and the usual result is a person crawling under the sofa to retrieve a ball so the game can restart. This toy is built around that one annoyance: the pom-pom stays on a cord that reels in and out of the handle, driven by two buttons.',
      'One button launches the ball out across the floor or into the air; a second button winds the cord back in, bringing the pom-pom with it. The cat gets the chase, and you keep the toy in your hand without kneeling down to fetch it. The cord runs on two AAA batteries, which are not included.',
      'Every toy ships with two rabbit-fur pom-poms, and they clip on and off the cord, so a tired or lost ball can be swapped in seconds. The rabbit fur is the part that matters: its texture and the way it moves read as small prey, which is what brings out a cat’s hunting instinct. A small bell sits on top of each pom-pom, next to the clip — a sound cue that helps a cat follow the ball when it is moving quickly or is out of sight.',
    ],
    bestFor: [
      'Kittens and adult cats that chase and pounce',
      'Indoor play in flats and smaller rooms',
      'Households where play sessions are short and frequent',
      'Anyone who is tired of retrieving toys from under furniture',
    ],
    image: '/images/products/cat-toy/hero.webp',
    imageAlt: 'A ragdoll kitten reaching for the pink pom-pom of the push-button cat toy',
    // Portrait artwork: show it whole instead of cropping it to 4:3.
    imageFit: 'contain',
    specs: [
      ['Type', 'Battery-powered launcher with a launch button and a retract button'],
      ['Power', '2 × AAA batteries, not included'],
      ['In the box', '1 handle + 2 replaceable rabbit-fur pom-poms + a screwdriver'],
      ['Ball', 'Rabbit-fur pom-pom with a small bell on top'],
      ['Material', 'ABS handle'],
      ['Best for', 'Kittens and adult cats'],
      ['Play notes', 'Supervise play; keep the cord away from chewing'],
    ],
  },

  'christmas-pet-bed': {
    heading: 'A Festive Plaid Bed for Cats and Dogs',
    paragraphs: [
      'Cats and dogs spend most of the day asleep, and they choose the same spot every time. A bed gives them somewhere of their own — a place with a little height around the edge that feels sheltered rather than exposed, and a warm surface to curl up on when the heating is off.',
      'This festive plaid bed pairs a red-and-cream check outer with a short plush surface, raised bolsters on every side and a row of red pom-poms along the rim. Inside, a PP cotton fill gives it the height and give a sleeping pet needs. The plaid and the trim are what make it read as a festive bed, while the construction underneath is the same as any good everyday bed: a padded base that sits flat on the floor and a bolster tall enough to lean a chin against.',
      'It comes in three sizes so the bed can be matched to the animal rather than the room. The small bed (40 × 30 × 20 cm / 15.7 × 11.8 × 7.9 in) suits cats and small pets, the medium (50 × 40 × 25 cm / 19.7 × 15.7 × 9.8 in) suits medium dogs such as a beagle, and the large (60 × 50 × 30 cm / 23.6 × 19.7 × 11.8 in) suits larger dogs such as a labrador.',
    ],
    bestFor: [
      'Cats and dogs that like to sleep against a raised edge',
      'Winter months, when pets look for the warmest spot in the room — and the rest of the year, since the fill stays comfortable in any season',
      'Living rooms, bedrooms and beside the sofa',
      'Gifting a pet-friendly home over the festive season',
    ],
    image: '/images/products/christmas-pet-bed/hero-sizes.webp',
    imageAlt: 'The festive plaid pet bed in three sizes, with a cat, a beagle and a labrador',
    // The three-panel artwork must be shown whole rather than cropped.
    imageFit: 'contain',
    specs: [
      ['Small', '40 × 30 × 20 cm (15.7 × 11.8 × 7.9 in)'],
      ['Medium', '50 × 40 × 25 cm (19.7 × 15.7 × 9.8 in)'],
      ['Large', '60 × 50 × 30 cm (23.6 × 19.7 × 11.8 in)'],
      ['Outer', 'Red-and-cream plaid fabric with green piping'],
      ['Surface', 'Short plush fabric'],
      ['Filling', 'PP cotton'],
      ['Season', 'All seasons; warm enough for winter'],
      ['Shape', 'Oval with raised bolsters and pom-pom trim'],
      ['Care', 'Spot clean with a damp cloth and mild soap; air dry'],
    ],
  },

  'commercial-air-purifier': {
    heading: 'An H13 Commercial Air Purifier for Large, Shared Spaces',
    paragraphs: [
      'Gyms, offices and classrooms have a problem that a domestic purifier is not built for: a lot of people, a lot of air volume, and particles that keep being stirred back up. Equipment, foot traffic, soft furnishings and simply breathing all add to the load, and in a large room that load spreads through the whole space rather than staying near one seat.',
      'The Meower MW1000 is sized for that job. An H13 filter grade is paired with an 877 m³/h (516 CFM) particle CADR, which is roughly twice the airflow of a large home unit, and the recommended usable area reaches up to 105 m² (1,130 sq ft). Turning over that much air is what lets the unit actually clear a shared space instead of only the metres around it.',
      'It is a floor-standing tower: 390 × 390 mm (15.4 × 15.4 in) on the floor and 760 mm (29.9 in) tall, rated at 105 W with three fan speeds and a noise level of no more than 69 dB(A) at full speed. That combination suits rooms used for long stretches where the unit needs to keep running while people work, train or study.',
    ],
    bestFor: [
      'Gyms, studios and other spaces where activity keeps dust airborne',
      'Open-plan offices and meeting floors',
      'Classrooms and training rooms',
      'Other large commercial rooms of up to 105 m² (1,130 sq ft)',
    ],
    specs: [
      ['Model', 'MW1000'],
      ['Filter grade', 'H13'],
      ['Particle CADR', '877 m³/h (516 CFM)'],
      ['Recommended room size', 'Up to 105 m² (1,130 sq ft)'],
      ['Noise level', '≤ 69 dB(A)'],
      ['Fan speeds', '3'],
      ['Rated power', '105 W'],
      ['Gross weight', '20 kg (44.1 lb)'],
      ['Product size', '390 × 390 × 760 mm (15.4 × 15.4 × 29.9 in)'],
      ['Packing size', '480 × 480 × 880 mm (18.9 × 18.9 × 34.6 in)'],
    ],
  },

  'commercial-dehumidifier': {
    heading: 'Commercial Dehumidifiers for Warehouses, Basements and Projects',
    paragraphs: [
      'In commercial spaces, moisture is an asset risk rather than a comfort issue. Damp air corrodes stored equipment, softens packaging, encourages mould on building fabric and makes a space unpleasant to work in. The Meower MD0001 commercial dehumidifier is built for that scale of problem.',
      'The unit has a rated dehumidification capacity of 1.25 kg/h (2.76 lb/h) and removes up to 50 L/day (105.7 pints/day) at high temperature, with a maximum capacity of 60 L/day (126.8 pints/day). Its 320 m³/h (188 CFM) airflow keeps treated air moving through larger rooms rather than only drying the immediate area around the unit, which is what separates commercial equipment from a domestic unit pushed beyond its design.',
      'At 375×295×625 mm (14.8 × 11.6 × 24.6 in) and 28 kg (61.7 lb), the MD0001 is mobile enough to reposition between zones while remaining substantial enough for sustained operation. It runs on 220V~50Hz and is rated at 650 W with a maximum current of 4.5 A, making it practical for warehouses, basements, garages and similar project environments.',
    ],
    bestFor: [
      'Warehouses and storage rooms holding moisture-sensitive goods',
      'Basements, garages and below-grade spaces',
      'Construction and restoration projects needing temporary drying',
      'Distributors, contractors and project buyers specifying equipment',
    ],
    specs: [
      ['Model', 'MD0001'],
      ['Rated dehumidification capacity', '1.25 kg/h (2.76 lb/h)'],
      ['High-temperature capacity', '50 L/day (105.7 pints/day)'],
      ['Maximum capacity', '60 L/day (126.8 pints/day)'],
      ['Airflow', '320 m³/h (188 CFM)'],
      ['Rated power', '650 W'],
      ['Max. current', '4.5 A'],
      ['Voltage / frequency', '220 V~50 Hz'],
      ['Dimensions', '375 × 295 × 625 mm (14.8 × 11.6 × 24.6 in)'],
      ['Net weight', '28 kg (61.7 lb)'],
    ],
  },

  'ceiling-mounted-dehumidifier': {
    heading: 'Ceiling-Mounted Dehumidifiers for Factories and Facilities',
    paragraphs: [
      'Floor space in a factory or processing facility is expensive, and a portable dehumidifier competes for it with people, equipment and traffic. The Meower MD0002 is mounted overhead instead, so moisture control happens without taking up working area or creating an obstruction.',
      'The unit has a rated dehumidification capacity of 3.3 kg/h (7.28 lb/h) and reaches 4.0 kg/h (8.82 lb/h) at high temperature, with a maximum capacity of 7.0 kg/h (15.4 lb/h). Its 800 m³/h (471 CFM) airflow is sized to move treated air through large industrial volumes rather than only the space directly beneath the unit, which is what makes ceiling installation effective at this scale.',
      'At 600×520×450 mm (23.6 × 20.5 × 17.7 in) and 45 kg (99.2 lb), the MD0002 is designed for planned installation rather than being moved between rooms. It runs on 220V~50Hz and is rated at 1400 W with a maximum current of 9.2 A. This is typically specified as part of a build or refit, where capacity and installation are planned together with the rest of the facility.',
    ],
    bestFor: [
      'Factories, workshops and processing facilities',
      'Commercial rooms where floor space cannot be given up',
      'Facilities with year-round humidity control requirements',
      'Project buyers planning installation as part of a build or refit',
    ],
    specs: [
      ['Model', 'MD0002'],
      ['Rated dehumidification capacity', '3.3 kg/h (7.28 lb/h)'],
      ['High-temperature capacity', '4.0 kg/h (8.82 lb/h)'],
      ['Maximum capacity', '7.0 kg/h (15.4 lb/h)'],
      ['Airflow', '800 m³/h (471 CFM)'],
      ['Rated power', '1400 W'],
      ['Max. current', '9.2 A'],
      ['Voltage / frequency', '220 V~50 Hz'],
      ['Dimensions', '600 × 520 × 450 mm (23.6 × 20.5 × 17.7 in)'],
      ['Net weight', '45 kg (99.2 lb)'],
    ],
  },
};

export function getProductOverview(productId) {
  return productOverviews[productId] ?? null;
}
