/* =========================================================================
   ICPP 2026 — Program data
   Source: ICPP2026ProgramOverview.pdf + icpp2026.iitd.ac.in/program
   Reconstructed from the official program overview (Dec 6–11, 2026).
   ========================================================================= */

const TRACKS = {
  NF:   { code: 'NF',   name: 'Nuclear Fusion',                  color: '#ff3d6e', glyph: '✦' },
  FP:   { code: 'FP',   name: 'Fundamental Plasma',              color: '#b18cff', glyph: '◈' },
  SAP:  { code: 'SAP',  name: 'Space & Astrophysical Plasmas',   color: '#ffd23d', glyph: '✧' },
  LPI:  { code: 'LPI',  name: 'Laser Plasma Interaction',        color: '#ff2bd6', glyph: '❖' },
  PBPA: { code: 'PBPA', name: 'Plasma Based Particle Acc.',      color: '#00e5ff', glyph: '➤' },
  LAP:  { code: 'LAP',  name: 'Low Temp. & Applied Plasmas',     color: '#c6ff3d', glyph: '❋' },
  CSCP: { code: 'CSCP', name: 'Complex & Strongly Coupled',      color: '#3da5ff', glyph: '❂' },
  PDD:  { code: 'PDD',  name: 'Plasma Diagnostics & Devices',    color: '#b06bff', glyph: '◎' }
};

const THEMES = [
  { code: 'NF',   title: 'Nuclear Fusion', sub: 'Magnetic & inertial confinement, alternative concepts', color: '#ff3d6e', icon: 'M12 2c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10Z' },
  { code: 'FP',   title: 'Fundamental Plasma', sub: 'Waves, instabilities, turbulence, transport, kinetic theory', color: '#b18cff', icon: 'M2 12c3-6 5 6 8 0s5 6 8 0' },
  { code: 'SAP',  title: 'Space & Astrophysical', sub: 'Solar, heliosphere, magnetosphere & astrophysical systems', color: '#ffd23d', icon: 'M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z' },
  { code: 'LPI',  title: 'Laser Plasma Interaction', sub: 'Ultra-intense lasers, HEDP, laboratory astrophysics', color: '#ff2bd6', icon: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z' },
  { code: 'PBPA', title: 'Plasma Based Acceleration', sub: 'Wakefield & beam-driven acceleration, radiation sources', color: '#00e5ff', icon: 'M3 12h13m-5-5 5 5-5 5M17 5v14' },
  { code: 'LAP',  title: 'Low Temp. & Applied', sub: 'Industrial, atmospheric, medical & environmental plasmas', color: '#c6ff3d', icon: 'M12 3v6m0 6v6M3 12h6m6 0h6M5.6 5.6l4.2 4.2m4.4 4.4 4.2 4.2m0-12.8-4.2 4.2m-4.4 4.4-4.2 4.2' },
  { code: 'CSCP', title: 'Complex & Strongly Coupled', sub: 'Dusty plasmas, Coulomb systems, quantum & QCD plasmas', color: '#3da5ff', icon: 'M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5' },
  { code: 'PDD',  title: 'Plasma Diagnostics & Devices', sub: 'Diagnostics, space propulsion, MHD, photonics', color: '#b06bff', icon: 'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 11l5-5' }
];

/* Plenary list synced to the ICPP 2026 program draft of 28 Nov 2026
   (ICPP_2026_Program_Draft_28 Nov.xlsx - ICPP_2026_Program.pdf).
   columns: name, affiliation, theme, photo, country, research focus */
const PLENARY = [
  ['Paul M. Bellan', 'Caltech Division of Engineering and Applied Science', 'Fundamental Plasma', 'img/speakers/paul-bellan.jpg', 'USA', 'Laboratory astrophysics, plasma jets & magnetic reconnection'],
  ['Gianluca Gregori', 'University of Oxford', 'Laser Plasma Interaction', 'img/speakers/gianluca-gregori.jpg', 'UK', 'Laser–plasma interaction & laboratory astrophysics'],
  ['Chandrashekhar Joshi', 'University of California', 'Plasma Based Particle Accelerators', 'img/speakers/chandrashekhar-joshi.jpg', 'USA', 'Plasma wakefield acceleration of electrons'],
  ['Mahendra Verma', 'Indian Institute of Technology, Kanpur', 'Complex and Strongly Coupled Plasmas', 'img/speakers/mahendra-verma.jpg', 'India', 'Turbulence, dynamos & complex plasma flows'],
  ['Abhijit Sen', 'Institute for Plasma Research', 'Fundamental Plasma', 'img/speakers/abhijit-sen.jpg', 'India', 'Nonlinear plasma dynamics & wave–particle interaction'],
  ['Victor Malka', 'Extreme Light Infrastructure - Nuclear Physics (ELI-NP)', 'Plasma Based Particle Acceleration', 'img/speakers/victor-malka.jpg', 'Romania', 'Laser wakefield accelerators & compact radiation sources'],
  ['Edward Thomas Jr.', 'College of Science and Mathematics (COSAM)', 'Complex and Strongly Coupled Plasmas', 'img/speakers/edward-thomas.jpg', 'USA', 'Dusty plasmas, waves & strongly coupled systems'],
  ['Takeshi Matsumoto', 'Division of Physics and Astronomy, Kyoto University', 'Fundamental Plasma', 'img/speakers/takeshi-matsumoto.jpg', 'Japan', 'Plasma turbulence & transport theory'],
  ['Tomo-Hiko Watanabe', 'Department of Physics, Nagoya University', 'Nuclear Fusion', 'img/speakers/tomo-hiko-watanabe.jpg', 'Japan', 'Gyrokinetic simulation of fusion plasmas'],
  ['Carolyn Kuranz', 'University of Michigan', 'Fundamental Plasma', 'img/speakers/carolyn-kuranz.jpg', 'USA', 'High-energy-density plasmas & laboratory astrophysics'],
  ['Chang Hee Nam', 'Gwangju Institute of Science and Technology', 'Laser Plasma Interaction', 'img/speakers/nam-chang-hee.jpg', 'South Korea', 'Relativistic laser–plasma physics & attosecond science'],
  ['Troy A. Carter', 'Oak Ridge National Laboratory', 'Nuclear Fusion', 'img/speakers/troy-carter.jpg', 'USA', 'Magnetic reconnection & basic plasma experiments'],
  ['Dominique Escande', 'Aix-Marseille Université', 'Fundamental Plasma', 'img/speakers/dominique-escande.jpg', 'France', 'Hamiltonian chaos & self-organisation in plasmas'],
  ['Cary Forest', 'University of Wisconsin', 'Nuclear Fusion', 'img/speakers/cary-forest.jpg', 'USA', 'Magnetic confinement, dynamo & plasma propulsion'],
  ['Amitava Bhattacharjee', 'Princeton University', 'Fundamental Plasma', 'img/speakers/amitava-bhattacharjee.jpg', 'USA', 'Magnetic reconnection & MHD theory'],
  ['Kohnosuke Sato', 'Kyushu University', 'Nuclear Fusion', 'img/speakers/kohnosuke-sato.jpg', 'Japan', 'Spherical tokamaks & steady-state fusion operation'],
  ['Swadesh Mahajan', 'University of Texas', 'Nuclear Fusion', 'img/speakers/swadesh-mahajan.jpg', 'USA', 'Plasma theory, relaxation & fusion concepts'],
  ['Cameron G. R. Geddes', 'Lawrence Berkeley National Laboratory', 'Plasma Based Particle Acceleration', 'img/speakers/cameron-geddes.jpg', 'USA', 'Laser-plasma accelerators, BELLA Center & compact photon sources'],
  ['Subir Sarkar', 'University of Oxford', 'Space & Astrophysical Plasmas', 'img/speakers/subir-sarkar.jpg', 'UK', 'Astroparticle physics, cosmic rays & laboratory astrophysics'],
  ['Jochen Schein', 'Universität der Bundeswehr München', 'Low Temp. & Applied Plasmas', 'img/speakers/jochen-schein.jpg', 'Germany', 'Electric propulsion, thermal plasmas & plasma technology'],
];

/* Official invited list: https://icpp2026.iitd.ac.in/program (retrieved 30 Nov 2026) */
const INVITED = [
  ['Alika Khare', 'IIT Guwahati'],
  ['Allard Jan van Marle', 'Racah Institute of Physics, Hebrew University of Jerusalem'],
  ['Animesh Kuley', 'Indian Institute of Science Bangalore'],
  ['Arnab Rai Choudhuri', 'Indian Institute of Science'],
  ['Bhooshan Paradkar', 'UM-DAE CEBS, Mumbai'],
  ['Christian Hopf', 'Max Planck Institute for Plasma Physics'],
  ['Chuang Ren', 'University of Rochester'],
  ['Daniele Margarone', 'Extreme Light Infrastructure'],
  ['Elizabeth Kautz', 'North Carolina State University'],
  ['Emmanuel d\'Humieres', 'Univ. Bordeaux'],
  ['Eric Robert', 'CNRS'],
  ['Fulvio Militello', 'UKAEA'],
  ['Gabriele Cristoforetti', 'Istituto Nazionale di Ottica - CNR'],
  ['Geert Verdoolaege', 'Ghent University'],
  ['Hideaki Habara', 'Graduate School of Engineering, The University of Osaka'],
  ['Hiroshi Sawada', 'University of Nevada Reno'],
  ['Hiroshi Tanabe', 'University of Tokyo'],
  ['Hyyong Suk', 'Gwangju Institute of Science and Technology'],
  ['Ishay Pomerantz', 'Tel-Aviv University'],
  ['John Goree', 'University of Iowa, USA'],
  ['Jonathan Graves', 'Swiss Plasma Centre, EPFL'],
  ['Julio J Martinell', 'Institute of Nuclear Sciences, Universidad Nacional Autonoma de Mexico'],
  ['Kai Huang', 'National Institutes for Quantum Science and Technology'],
  ['Ken McClements', 'UKAEA'],
  ['Kieran Joseph McCarthy', 'Ciemat'],
  ['Marie-Christine Firpo', 'CNRS'],
  ['Mark Eric Dieckmann', 'Linkoping University'],
  ['Matthew Hole', 'Australian National University'],
  ['Maya Padivattathumana', 'IRFM, CEA'],
  ['MinSup Hur', 'UNIST'],
  ['Murthy Gudipati', 'California Institute of Technology'],
  ['Naveen Kumar', 'Heidelberg University'],
  ['Neeraj Jain', 'He3Lumina/TU Berlin'],
  ['Nilakshi Das', 'Tezpur University'],
  ['Nishant Sirse', 'Centre for Scientific and Applied Research, IPS Academy'],
  ['Paul Terry', 'University of Wisconsin-Madison'],
  ['Prakriti Pal Choudhury', 'University of Oxford'],
  ['Rameswar Singh', 'UCSD'],
  ['Richard Sydora', 'University of Alberta, Canada'],
  ['Rodion Stepanov', 'Russian Academy of Sciences'],
  ['Sadayoshi Murakami', 'Kyoto University'],
  ['Saikat Chakraborty Thakur', 'Auburn University'],
  ['Santanu Banerjee', 'Princeton Plasma Physics Laboratory'],
  ['Sarveshwar Sharma', 'Institute for Plasma Research'],
  ['Sharad Yadav', 'Sardar Vallabhbhai National Institute of Technology Surat'],
  ['Amar Kakad', 'Indian Institute of Geomagnetism, Navi Mumbai'],
  ['Subrata Pradhan', 'SPiZ NFusE Pvt Ltd'],
  ['Sudip Sengupta', 'Institute For Plasma Research'],
  ['Suraj Kumar Sinha', 'Pondicherry University'],
  ['Sushil Kumar Singh', 'Institute of Plasma Physics, Prague, Czech Republic'],
  ['Takayuki Ohta', 'Meijo University'],
  ['Tito Mendonca', 'Instituto Superior Tecnico, Universidade de Lisboa'],
  ['Tomohiro Morisaki', 'National Institute for Fusion Science'],
  ['Vikrant Saxena', 'IIT Delhi'],
  ['Vladimir Kocharovsky', 'IAP RAS'],
  ['Vladimir Lipp', 'European XFEL'],
  ['Hogun Jhang', 'Korea Institute of Fusion Energy'],
  ['Sayak Bose', 'Princeton Plasma Physics Laboratory'],
  ['Jean-Paul Booth', 'LPP-CNRS'],
  ['HyungTaek KIM', 'Gwangju Institute of Science and Technology'],
  ['Akanksha Gupta', 'Maulana Azad National Institute of Technology'],
  ['Tony Murphy', 'CSIRO'],
  ['Sebastien Le Pape', 'Ecole Polytechnique'],
  ['Pankaj Attri', 'Kyushu University'],
  ['Sudeep Bhattacharjee', 'IIT Kanpur'],
  ['Biswajit Bora', 'CCHEN'],
  ['Youichi Sakawa', 'University of Osaka'],
  ['Paul Gibbon', 'Forschungszentrum Juelich'],
  ['Petru Ghenuche', 'ELI-NP / IFIN-HH'],
  ['Dimitri Batani', 'University of Bordeaux'],
  ['Tsuneyuki Ozaki', 'INRS-EMT'],
  ['Noah Hurst', 'University of Wisconsin'],
  ['Evan Aguirre', 'Plasma Unlimited'],
  ['Ioannis Kourakis', 'Khalifa University'],
  ['Soumen Ghosh', 'Ahmedabad University'],
];

/* Social program — timings taken from the official program overview PDF */
const SOCIAL = [
  { date: 'Sun, 06 Dec', time: '19:00', title: 'Welcome Reception', desc: 'Sunday, December 6, 2026, 19:00 – 21:00', icon: 'toast', accent: '#ff2bd6' },
  { date: 'Wed, 09 Dec', time: '13:30 – 19:00', title: 'Excursion', desc: 'Wednesday, December 9, 2026, 13:30 – 19:00', icon: 'compass', accent: '#00e5ff' },
  { date: 'Wed, 09 Dec', time: '19:00', title: 'Banquet', desc: 'Wednesday, December 9, 2026, 19:00 – 22:00', icon: 'banquet', accent: '#b18cff' }
];

/* Helper builders ------------------------------------------------------- */
const br = (time, title, note = '', kind = 'break') => ({ type: 'single', time, title, note, kind });
const pl = (time, title, people, chair = '', room = '') => ({ type: 'plenary', time, title, people, chair, room });
const ss = (time, title, tracks) => ({ type: 'sessions', time, title, tracks });
/* Session track shape: [code, [speaker, ...], room, chair] — room/chair optional. */

/* Each entry in `tracks` is [trackCode, [speaker, ...], room, chair] */
const DAYS = [
  {
    id: 'dec6', dow: 'SUN', num: '06', date: 'Sunday, December 6, 2026',
    label: 'Arrival Day', title: 'Registration & Welcome',
    blurb: 'Check in, collect your badge and ease into the congress with our welcome reception.',
    items: [
      br('14:00 – 19:00', 'Check-In & Registration', 'Registration desk · Leonia Holistic Destination', 'info'),
      br('19:00 – 21:00', 'Welcome Reception', 'Join us for an evening of food, drinks and conversation', 'social')
    ]
  },
  {
    id: 'dec7', dow: 'MON', num: '07', date: 'Monday, December 7, 2026',
    label: 'Day 01', title: 'Opening & First Sessions',
    blurb: 'Opening ceremony, inaugural plenaries and the first parallel scientific sessions.',
    items: [
      br('08:15 – 09:30', 'Registration', 'Badge collection and on-site registration', 'info'),
      br('09:30 – 10:40', 'Opening Ceremony', 'Group photo, followed by tea / coffee · Venue: CS-II', 'highlight'),
      pl('10:40 – 12:40', 'Plenary Session I', [
        ['10:40 – 11:20', 'Chan Joshi', 'University of California · Plasma Based Particle Accelerators'],
        ['11:20 – 12:00', 'Cary Forest', 'University of Wisconsin · Nuclear Fusion'],
        ['12:00 – 12:40', 'Takeshi Matsumoto', 'Kyoto University · Fundamental Plasma']
      ], 'Bob Bingham', 'CS-II'),
      br('12:40 – 14:00', 'Lunch', '', 'meal'),
      ss('14:00 – 15:30', 'Parallel Sessions · A', [
        ['NF',  ['Jonathan Graves', 'Subrata Pradhan', 'Paul Gibbon'], 'CS-II', 'Shantanu Karkari'],
        ['LPI', ['Petru Ghenuche', 'MinSup Hur', 'Gabriele Cristoforetti'], 'MR-4', 'Dimitri Batani'],
        ['FP',  ['Richard Sydora', 'Rahul Pandit', 'Vladimir Lipp'], 'MR-5', 'John Goree'],
        ['SAP', ['Arnab Rai Choudhuri', 'Allard Jan van Marle', 'Olga Tsareva (Oral)', 'David Shklyar (Oral)'], 'MR-6', 'Rodion Stepanov'],
        ['LAP', ['Jean-Paul Booth', 'Tony Murphy', 'Eric Robert'], 'MR-7', 'Sarveshwar Sharma']
      ]),
      br('15:30 – 16:00', 'Tea / Coffee Break', 'CS-I', 'break'),
      pl('16:00 – 17:20', 'Plenary Session II', [
        ['16:00 – 16:40', 'Tomo-Hiko Watanabe', 'Nagoya University · Nuclear Fusion'],
        ['16:40 – 17:20', 'Troy Carter', 'Oak Ridge National Laboratory · Nuclear Fusion']
      ], 'M. Krishnamurthy', 'CS-II'),
      br('17:20 – 17:30', 'Short Break', '', 'break'),
      ss('17:30 – 19:00', 'Parallel Sessions · B', [
        ['NF',   ['Geert Verdoolaege', 'Tomohiro Morisaki', 'Kieran Joseph McCarthy'], 'CS-II', 'Jonathan Graves'],
        ['PBPA', ['Ishay Pomerantz', 'Kai Huang', 'Rakesh Kumar Yembadi (Oral)'], 'MR-4', 'Victor Malka'],
        ['CSCP', ['John Goree', 'V. Ravishankar', 'Saikat Chakraborty Thakur'], 'MR-5', 'Sudeep Bhattacharjee'],
        ['SAP',  ['Mark Eric Dieckmann', 'Rodion Stepanov', 'Chuang Ren', 'Pallavi Priyadarshini (Oral)'], 'MR-6', 'Arnab Rai Choudhuri']
      ]),
      br('19:00 – 20:30', 'High Tea with Poster Session', 'CS-I', 'social')
    ]
  },
  {
    id: 'dec8', dow: 'TUE', num: '08', date: 'Tuesday, December 8, 2026',
    label: 'Day 02', title: 'Kaw Session & Industry',
    blurb: 'A plenary session honouring Prof. P.K. Kaw, industrial talks and an afternoon of parallel sessions.',
    items: [
      br('08:30 – 10:00', 'Kaw Session', 'Plenary 3 in honour of Prof. P.K. Kaw · CS-II — Abhijit Sen, Bob Bingham, Chan Joshi, Amita Das, G. Ravindra Kumar, Amitava Bhattacharjee, Avinash Khare, Sudip Sengupta', 'highlight'),
      br('10:00 – 10:10', 'Short Break', '', 'break'),
      br('10:10 – 11:00', 'Industrial Talks with Tea / Coffee', 'Anubal Fusion (10 min) · Atos, Nu RF Systems, Muegge Group, D&S Electric Works, Manastu, Amplitude (5 min each) · CS-II', 'info'),
      ss('11:00 – 12:30', 'Parallel Sessions · C', [
        ['FP',   ['Hogun Jhang', 'Sebastien Le Pape', 'Sudip Sengupta', 'Chanho Moon (Oral)'], 'MR-5', 'Paul Gibbon'],
        ['PDD',  ['Elizabeth Kautz', 'Alika Khare', 'Chun Sung Jao (Oral)'], 'MR-7', 'Ramesh Narayanan'],
        ['NF',   ['Ken McClements', 'Fulvio Militello', "Emmanuel d'Humieres"], 'CS-II', 'Bhooshan Paradkar'],
        ['LPI',  ['Dimitri Batani', 'Hideaki Habara', 'Hyyong Suk'], 'MR-4', 'Min Sup Hur'],
        ['CSCP', ['Evan Aguirre', 'Sudeep Bhattacharjee', 'Akanksha Gupta'], 'MR-6', 'V. Ravishankar']
      ]),
      br('12:30 – 14:00', 'Lunch', '', 'meal'),
      pl('14:00 – 15:20', 'Plenary Session IV', [
        ['14:00 – 14:40', 'Swadesh Mahajan', 'University of Texas · Nuclear Fusion'],
        ['14:40 – 15:20', 'Edward Thomas Jr.', 'COSAM · Complex & Strongly Coupled Plasmas']
      ], 'Abhijit Sen', 'CS-II'),
      br('15:20 – 15:30', 'Short Break', '', 'break'),
      ss('15:30 – 17:00', 'Parallel Sessions · D', [
        ['NF',  ['Sadayoshi Murakami', 'Santanu Banerjee', 'Maya Padivattathumana'], 'CS-II', 'Christian Hopf'],
        ['LPI', ['Youichi Sakawa', 'G Ravindra Kumar', 'Shakti Kushwaha (Oral)'], 'MR-4', 'Sudip Sengupta'],
        ['FP',  ['Soumen Ghosh', 'Uddipan', 'Abhishek Jha (Oral)'], 'MR-5', 'Rahul Pandit'],
        ['LAP', ['Sarveshwar Sharma', 'Bhooshan Paradkar', 'Swati Swagatika Mishra (Oral)', 'Niladri Dan (Oral)', 'Subramanya Bhat K N (Oral)', 'Rishabh Singh (Oral)'], 'MR-7', 'Jean-Paul Booth']
      ]),
      br('17:00 – 18:30', 'High Tea with Poster Session', 'CS-I', 'social'),
      br('18:30 – 20:00', 'Cultural Program', 'Kuchipudi by Padma Shri Dr. Deepika Reddy & disciples · CS-II', 'social')
    ]
  },
  {
    id: 'dec9', dow: 'WED', num: '09', date: 'Wednesday, December 9, 2026',
    label: 'Day 03', title: 'Excursion & Banquet',
    blurb: 'Morning plenaries, parallel sessions, an afternoon excursion and the congress banquet.',
    items: [
      pl('08:30 – 10:30', 'Plenary Session V', [
        ['08:30 – 09:10', 'Paul M. Bellan', 'Caltech · Fundamental Plasma'],
        ['09:10 – 09:50', 'Abhijit Sen', 'Institute for Plasma Research · Fundamental Plasma'],
        ['09:50 – 10:30', 'Amitava Bhattacharjee', 'Princeton University · Fundamental Plasma']
      ], 'Chan Joshi', 'CS-II'),
      br('10:30 – 11:00', 'Tea / Coffee Break', 'CS-I', 'break'),
      ss('11:00 – 12:30', 'Parallel Sessions · E', [
        ['LAP',  ['Pankaj Attri', 'Nishant Sirse', 'Kalyani Barman (Oral)', 'Anshu Verma (Oral)'], 'MR-7', 'Tony Murphy'],
        ['LPI',  ['Raoul Trines', 'Vladimir Kocharovsky', 'Naveen Kumar', 'Ardhendu Sekhar Mishra (Oral)'], 'MR-4', 'Hideaki Habara'],
        ['PBPA', ['Daniele Margarone', 'D N Gupta', 'VishwaBandhu Pathak'], 'CS-II', 'Vikrant Saxena'],
        ['FP',   ['Matthew Hole', 'Julio J Martinell', 'Subhasish Bag (Oral)'], 'MR-5', 'Vladimir Lipp'],
        ['SAP',  ['Neeraj Jain', 'Ioannis Kourakis', 'Aysha Nihidha Pulakkal (Oral-CSCP)'], 'MR-6', 'Mark Eric Dieckmann']
      ]),
      br('12:30 – 13:30', 'Lunch', '', 'meal'),
      br('13:30 – 19:00', 'Excursion', '', 'social'),
      br('19:00 – 22:00', 'Conference Banquet', '', 'social')
    ]
  },
  {
    id: 'dec10', dow: 'THU', num: '10', date: 'Thursday, December 10, 2026',
    label: 'Day 04', title: 'Research Highlights',
    blurb: 'A full day of plenary lectures and parallel sessions across all major plasma themes.',
    items: [
      pl('08:30 – 10:30', 'Plenary Session VI', [
        ['08:30 – 09:10', 'Victor Malka', 'ELI-NP · Plasma Based Particle Acceleration'],
        ['09:10 – 09:50', 'Jochen Schein', 'Universität der Bundeswehr München · Low Temp. & Applied Plasmas'],
        ['09:50 – 10:30', 'Dominique Escande', 'Aix-Marseille Université · Fundamental Plasma']
      ], 'G. Ravindra Kumar', 'CS-II'),
      br('10:30 – 11:00', 'Tea / Coffee Break', 'CS-I', 'break'),
      ss('11:00 – 12:30', 'Parallel Sessions · F', [
        ['NF',   ['Christian Hopf', 'Animesh Kuley', 'Sayak Bose', 'Raj Laxmi Singh (Oral)'], 'CS-II', 'Santanu Banerjee'],
        ['LAP',  ['Shantanu Karkari', 'Reetesh Kumar Gangwar', 'Bibhuti Bhusan Sahu'], 'MR-7', 'Nishant Sirse'],
        ['SAP',  ['Murthy Gudipati', 'Kirit Makwana', 'Sharad Yadav'], 'MR-6', 'Chuang Ren'],
        ['LPI',  ['Hiroshi Sawada', 'Nilakshi Das', 'SV Rahul (Oral)'], 'MR-4', 'Raoul Trines']
      ]),
      br('12:30 – 14:00', 'Lunch', '', 'meal'),
      pl('14:00 – 15:20', 'Plenary Session VII', [
        ['14:00 – 14:40', 'Chang Hee Nam', 'Gwangju Institute of Science and Technology · Laser Plasma Interaction'],
        ['14:40 – 15:20', 'Subir Sarkar', 'University of Oxford · Space & Astrophysical Plasmas']
      ], 'Mahendra Verma', 'CS-II'),
      br('15:20 – 15:30', 'Short Break', '', 'break'),
      ss('15:30 – 17:00', 'Parallel Sessions · G', [
        ['LPI', ['HyungTaek KIM', 'Tsuneyuki Ozaki', 'Hyungyu Yu (Oral)', 'Updesh Verma (Oral)'], 'MR-4', 'Prashant Singh'],
        ['PDD', ['Sushil Kumar Singh', 'Ramesh Narayanan', 'Satyananda Kar', 'Swarniv Chandra (Oral)'], 'MR-7', 'Alika Khare'],
        ['SAP', ['Prakriti Pal Choudhury', 'Amar Kakad', 'Harihar Pradhan (Oral)'], 'MR-6', 'Kirit Makwana'],
        ['NF',  ['Amita Das', 'Sambaran Pahari', 'Shrut Silakari (Oral)', 'Tanmay Karmakar (Oral)'], 'CS-II', 'Sadayoshi Murakami'],
        ['FP',  ['Noah Hurst', 'Vikrant Saxena', 'Kunal Singha (Oral)'], 'MR-5', 'Julio Javier Martinell Benito']
      ]),
      br('17:00 – 18:30', 'High Tea with Poster Session', 'CS-I', 'social')
    ]
  },
  {
    id: 'dec11', dow: 'FRI', num: '11', date: 'Friday, December 11, 2026',
    label: 'Day 05', title: 'Final Sessions & Closing',
    blurb: 'The final plenaries and parallel sessions, followed by awards and the closing ceremony.',
    items: [
      pl('08:30 – 10:30', 'Plenary Session VIII', [
        ['08:30 – 09:10', 'Gianluca Gregori', 'University of Oxford · Laser Plasma Interaction'],
        ['09:10 – 09:50', 'Cameron G. R. Geddes', 'Lawrence Berkeley National Laboratory · Plasma Based Particle Acceleration'],
        ['09:50 – 10:30', 'Kohnosuke Sato', 'Kyushu University · Nuclear Fusion']
      ], 'Paul Bellan', 'CS-II'),
      br('10:30 – 11:00', 'Tea / Coffee Break', 'CS-I', 'break'),
      ss('11:00 – 12:30', 'Parallel Sessions · H', [
        ['FP',  ['Julio Javier Martinell Benito', 'Suraj Kumar Sinha', 'Prasanta Amat (Oral)', 'Jyotsna Sharma (Oral)'], 'MR-5', 'Noah Hurst'],
        ['LAP', ['Biswajit Bora', 'Takayuki Ohta', 'Bahram Mahdavipour (Oral)', 'Abhay Kumar (Oral)'], 'MR-7', 'Takayuki Ohta / Ravi'],
        ['LPI', ['Shahina', 'Prashant Kumar Singh', 'Sourabh Singh (Oral)', 'Ameya Parab (Oral)'], 'MR-4', 'HyungTaek KIM'],
        ['NF',  ['Hiroshi Tanabe', 'Rameswar Singh', 'Egor Gospodchikov (Oral)'], 'CS-II', 'Animesh Kuley']
      ]),
      br('12:30 – 14:00', 'Lunch', '', 'meal'),
      pl('14:00 – 15:20', 'Plenary Session IX', [
        ['14:00 – 14:40', 'Mahendra Verma', 'IIT Kanpur · Complex & Strongly Coupled Plasmas'],
        ['14:40 – 15:20', 'Carolyn Kuranz', 'University of Michigan · Fundamental Plasma']
      ], 'Amita Das', 'CS-II'),
      br('15:20 – 15:40', 'Tea / Coffee Break', 'CS-I', 'break'),
      br('15:40 – 17:00', 'Awards & Closing Ceremony', 'Venue: CS-II · Thank you for joining us at ICPP 2026', 'highlight')
    ]
  }
];
