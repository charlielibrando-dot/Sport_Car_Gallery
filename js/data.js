/* ==========================================================================
   VELOCITY — collection data
   Photographs are served from Wikimedia Commons (Special:FilePath), so each
   image is a real photograph of the actual model. Each file page carries its
   own Creative Commons licence and author credit; the lightbox links to it.
   Figures are manufacturer-claimed values, rounded.
   ========================================================================== */

const COMMONS_FILE = (name, width) =>
  'https://commons.wikimedia.org/wiki/Special:FilePath/' +
  encodeURIComponent(name) + '?width=' + width;

const COMMONS_PAGE = (name) =>
  'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(name);

const imgUrl = (file, w) => COMMONS_FILE(file, w);
const imgSet = (file, widths) =>
  widths.map((w) => COMMONS_FILE(file, w) + ' ' + w + 'w').join(', ');

const CARS = [
  {
    id: 'lamborghini-aventador',
    make: 'Lamborghini',
    name: 'Aventador LP 700-4',
    year: 2011,
    category: 'Supercars',
    origin: 'Sant’Agata Bolognese, Italy',
    engine: '6.5L Naturally Aspirated V12',
    engineLong:
      'A 6.5-litre V12 mounted behind the cabin, built from scratch for the Aventador. It makes its power high in the rev range, and the sound arrives at full volume near the limiter.',
    hp: 690, torque: '509 lb-ft (690 Nm)', mph: 217, zeroTo60: 2.9,
    transmission: '7-speed ISR single-clutch', drivetrain: 'All-wheel drive',
    description:
      'The Aventador replaced the Murciélago with a carbon-fibre monocoque, pushrod suspension and a V12 that still breathes without turbochargers. It looks like a stealth fighter and drives like one, with a cabin built around the driver.',
    images: [
      'Lamborghini_Aventador_LP700-4_Orange.jpg',
      'Aventador_LP700-4_Rear_View.jpg',
      '2015_Lamborghini_Aventador_LP700-4_Pirelli_Edition_6.5_Front.jpg'
    ]
  },
  {
    id: 'ferrari-sf90-stradale',
    make: 'Ferrari',
    name: 'SF90 Stradale',
    year: 2019,
    category: 'Hypercars',
    origin: 'Maranello, Italy',
    engine: '4.0L Twin-Turbo V8 + 3 Electric Motors',
    engineLong:
      'A 4.0-litre twin-turbo V8 working with three electric motors: one between engine and gearbox, and one on each front wheel. The result is all-wheel drive, torque vectoring and a short electric-only range.',
    hp: 986, torque: '590 lb-ft (800 Nm)', mph: 211, zeroTo60: 2.5,
    transmission: '8-speed dual-clutch', drivetrain: 'All-wheel drive (plug-in hybrid)',
    description:
      'Ferrari’s first series-production plug-in hybrid and its most powerful road car at launch. The SF90 turns hybrid hardware into pure acceleration, with sharp, immediate steering and a digital cockpit built around a single curved display.',
    images: [
      '2019_Ferrari_SF90_Stradale.jpg',
      'Red_2019_Ferrari_SF90_Stradale_(48264238897).jpg',
      '2022_Ferrari_SF90_Stradale,_red_-_front_left.jpg'
    ]
  },
  {
    id: 'mclaren-720s',
    make: 'McLaren',
    name: '720S',
    year: 2017,
    category: 'Supercars',
    origin: 'Woking, England',
    engine: '4.0L Twin-Turbo V8',
    engineLong:
      'The M840T is a 4.0-litre twin-turbo V8, a heavily reworked evolution of the 3.8-litre engine in the 650S. It is quick to respond, with very little turbo lag.',
    hp: 710, torque: '568 lb-ft (770 Nm)', mph: 212, zeroTo60: 2.8,
    transmission: '7-speed Seamless Shift dual-clutch', drivetrain: 'Rear-wheel drive',
    description:
      'The 720S is built around a carbon-fibre Monocage II tub, with doors that swing up and forward and thin glass pillars for outstanding visibility. It is known for a supple ride that still delivers track-level grip.',
    images: [
      'McLaren_720S_(38069201136).jpg',
      'McLaren_720S_rear_view.jpg',
      '2018_McLaren_720S_in_Azores_Orange,_front_right.jpg'
    ]
  },
  {
    id: 'porsche-911-gt3-rs',
    make: 'Porsche',
    name: '911 GT3 RS',
    year: 2022,
    category: 'Sports Cars',
    origin: 'Stuttgart, Germany',
    engine: '4.0L Naturally Aspirated Flat-Six',
    engineLong:
      'A 4.0-litre flat-six that revs to 9,000 rpm. It is naturally aspirated, closely related to the engine in Porsche’s GT race cars, and tuned for response over peak numbers.',
    hp: 518, torque: '342 lb-ft (465 Nm)', mph: 184, zeroTo60: 3.0,
    transmission: '7-speed PDK dual-clutch', drivetrain: 'Rear-wheel drive',
    description:
      'The 992 GT3 RS is about downforce. A huge swan-neck wing with a drag-reduction system, front-mounted radiators and active aero make it one of the most track-focused cars you can register for the road.',
    images: [
      'Porsche_911_GT3_RS_(992.1).jpg',
      'Porsche_911_GT3_RS_at_Porsche_992_Launch_(47387969482).jpg',
      'Porsche_992_GT3_RS_DSC_9055.jpg'
    ]
  },
  {
    id: 'bugatti-chiron',
    make: 'Bugatti',
    name: 'Chiron',
    year: 2016,
    category: 'Hypercars',
    origin: 'Molsheim, France',
    engine: '8.0L Quad-Turbo W16',
    engineLong:
      'An 8.0-litre W16 with four turbochargers, developed from the Veyron’s engine. Sixteen cylinders sit in a compact W layout and are cooled by a vast network of radiators.',
    hp: 1479, torque: '1,180 lb-ft (1,600 Nm)', mph: 261, zeroTo60: 2.4,
    transmission: '7-speed dual-clutch', drivetrain: 'All-wheel drive',
    description:
      'The Chiron is the Veyron’s successor and the car that made 1,500 PS feel like a daily-usable number. Its sculpted C-shaped flanks and horseshoe grille have been Bugatti signatures for over a century.',
    images: [
      'Bugatti_Chiron_(8162).jpg',
      'Bugatti_Chiron_2017.jpg',
      'Bugatti_Chiron_Black_White.jpg'
    ]
  },
  {
    id: 'nissan-gt-r-r35',
    make: 'Nissan',
    name: 'GT-R (R35)',
    year: 2017,
    category: 'Sports Cars',
    origin: 'Tochigi, Japan',
    engine: '3.8L Twin-Turbo V6',
    engineLong:
      'The hand-assembled VR38DETT is a 3.8-litre twin-turbo V6 that has been refined since 2007. Every engine carries a plaque with the name of the technician who built it.',
    hp: 565, torque: '467 lb-ft (633 Nm)', mph: 196, zeroTo60: 2.9,
    transmission: '6-speed dual-clutch', drivetrain: 'All-wheel drive (ATTESA E-TS)',
    description:
      'Nicknamed Godzilla, the R35 GT-R launched in 2007 and spent over a decade embarrassing cars costing twice as much. Figures shown are for the 2017 Premium. Its rear-mounted dual-clutch gearbox and intelligent all-wheel drive give it a launch that still feels unreal.',
    images: [
      'NISSAN_GT-R_R35_2011.JPG',
      'Nissan_GT-R_Nismo_(R35),_2022,_front.jpg',
      'NISSAN_GT-R_R35_2011_R.JPG'
    ]
  },
  {
    id: 'toyota-gr-supra',
    make: 'Toyota',
    name: 'GR Supra (A90)',
    year: 2021,
    category: 'Sports Cars',
    origin: 'Graz, Austria',
    engine: '3.0L Turbocharged Inline-Six',
    engineLong:
      'A 3.0-litre turbocharged inline-six in the long tradition of the Supra badge. The engine is shared with BMW and tuned by Toyota for the chassis.',
    hp: 382, torque: '368 lb-ft (500 Nm)', mph: 155, zeroTo60: 3.9,
    transmission: '8-speed automatic', drivetrain: 'Rear-wheel drive',
    description:
      'The fifth-generation Supra, known to enthusiasts as the MK5 or A90, brought the nameplate back after 17 years. It has a short wheelbase, a low centre of gravity and the proportions of a classic front-engine coupe.',
    images: [
      '2021_Toyota_Supra_A90_Fuji_Speedway_Auto.jpg',
      'Toyota_GR_Supra_--_2021.jpg',
      '2020_Toyota_GR_Supra_09-08-2019_1.jpg'
    ]
  },
  {
    id: 'chevrolet-corvette-c8',
    make: 'Chevrolet',
    name: 'Corvette Stingray (C8)',
    year: 2020,
    category: 'Sports Cars',
    origin: 'Bowling Green, Kentucky, USA',
    engine: '6.2L Naturally Aspirated V8',
    engineLong:
      'The LT2 is a 6.2-litre pushrod V8, now mounted behind the driver for the first time in Corvette history. Figures shown are for the Z51 performance package.',
    hp: 495, torque: '470 lb-ft (637 Nm)', mph: 194, zeroTo60: 2.8,
    transmission: '8-speed dual-clutch', drivetrain: 'Rear-wheel drive',
    description:
      'Moving the engine to the middle changed everything. The C8 has supercar proportions, a cockpit wrapped around the driver and the traction to put its power down, at a price that undercuts almost everything else in this collection.',
    images: [
      'Chevrolet_Corvette_C8_Stingray_blue.jpg',
      'Chevrolet_Corvette_Stingray_Coupé_(C8,_2021)_(52569267972).jpg'
    ]
  },
  {
    id: 'mercedes-amg-gt',
    make: 'Mercedes-AMG',
    name: 'AMG GT S',
    year: 2015,
    category: 'Sports Cars',
    origin: 'Affalterbach, Germany',
    engine: '4.0L Twin-Turbo V8',
    engineLong:
      'A 4.0-litre twin-turbo V8 with the turbochargers placed in the V of the engine (a hot-inside-V layout). It is built by hand in Affalterbach by a single technician.',
    hp: 503, torque: '479 lb-ft (650 Nm)', mph: 193, zeroTo60: 3.7,
    transmission: '7-speed AMG SPEEDSHIFT dual-clutch', drivetrain: 'Rear-wheel drive',
    description:
      'Designed around a very long bonnet and a set-back cabin, the AMG GT was the second sports car AMG developed entirely in-house, after the SLS AMG. Its transaxle layout gives it excellent balance, and the V8 sounds like a muscle car with a better education.',
    images: [
      '2015-2017_Mercedes-AMG_GT_(C_190)_S_coupe_(2017-07-15)_01.jpg',
      '2021_Mercedes-AMG_GT_Black_Series.jpg',
      '2024_Mercedes-Benz_AMG_GT_back.jpg'
    ]
  },
  {
    id: 'ford-mustang-gt',
    make: 'Ford',
    name: 'Mustang GT',
    year: 2015,
    category: 'Muscle Cars',
    origin: 'Flat Rock, Michigan, USA',
    engine: '5.0L Naturally Aspirated V8',
    engineLong:
      'The 5.0-litre Coyote V8 uses dual overhead cams and variable cam timing, so it revs more freely than any classic big-block while keeping the V8 character.',
    hp: 435, torque: '400 lb-ft (542 Nm)', mph: 155, zeroTo60: 4.3,
    transmission: '6-speed manual or automatic', drivetrain: 'Rear-wheel drive',
    description:
      'The S550 generation was the first Mustang developed for global sale, with independent rear suspension and a sharper, lower profile. It keeps the long hood and short deck that made the original a legend.',
    images: [
      'Ford_MUSTANG_GT_50_Year_Limited_Edition_(S550).jpg',
      'Green_S550_Mustang_GT.jpg',
      'Ford_S550_Mustang_GT_50_Years_Limited_Edition_(22121112563).jpg'
    ]
  },
  {
    id: 'dodge-challenger-hellcat',
    make: 'Dodge',
    name: 'Challenger SRT Hellcat',
    year: 2015,
    category: 'Muscle Cars',
    origin: 'Brampton, Ontario, Canada',
    engine: '6.2L Supercharged HEMI V8',
    engineLong:
      'A 6.2-litre supercharged HEMI V8 with an enormous roots-type blower, producing 707 horsepower from a car you could buy at a dealership.',
    hp: 707, torque: '650 lb-ft (881 Nm)', mph: 199, zeroTo60: 3.6,
    transmission: '6-speed manual or 8-speed automatic', drivetrain: 'Rear-wheel drive',
    description:
      'The Hellcat made 700-plus horsepower a showroom item. It is a big, loud, unapologetic two-door built on retro lines, and still one of the best arguments for supercharged displacement.',
    images: [
      'Dodge_Challenger_SRT_Hellcat_(16321035395).jpg',
      'Dodge_Challenger_SRT_Hellcat_front_(20418607854).jpg',
      '2016_Dodge_Challenger_Hellcat_(28456827004).jpg'
    ]
  },
  {
    id: 'chevrolet-camaro-zl1',
    make: 'Chevrolet',
    name: 'Camaro ZL1',
    year: 2017,
    category: 'Muscle Cars',
    origin: 'Lansing, Michigan, USA',
    engine: '6.2L Supercharged V8',
    engineLong:
      'The LT4 is a 6.2-litre supercharged V8 derived from the one in the Corvette Z06, matched with magnetic dampers and a heavy-duty cooling package.',
    hp: 650, torque: '650 lb-ft (881 Nm)', mph: 198, zeroTo60: 3.5,
    transmission: '6-speed manual or 10-speed automatic', drivetrain: 'Rear-wheel drive',
    description:
      'The sixth-generation Camaro rides on the lightweight Alpha platform, and the ZL1 turns it into a genuine track car. It posts lap times that rival European sports cars costing far more.',
    images: [
      'Chevrolet_Camaro_ZL1_1X7A7989.jpg',
      '2018_Chevrolet_Camaro_ZL1_1LE_(53776084528).jpg'
    ]
  }
];

const CATEGORIES = ['Supercars', 'Hypercars', 'Sports Cars', 'Muscle Cars'];

/* The first three cars shown in the hero slideshow. */
const HERO_IDS = ['lamborghini-aventador', 'ferrari-sf90-stradale', 'bugatti-chiron'];
