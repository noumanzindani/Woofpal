export interface KnowledgeItem {
  id: string;
  title: string;
  title_hr: string;
  description: string;
  description_hr: string;
  image: string;
  lessons: Lesson[];
  completed: boolean;
  inProgress: boolean;
  favorite: boolean;
  category: 'programs' | 'commands' | 'games' | 'solving-problems';
}

export interface Lesson {
  id: string;
  title: string;
  title_hr: string;
  content: string;
  content_hr: string;
  image?: string;
  type: 'text' | 'timer' | 'rating';
  duration?: number; // for timer lessons in minutes
}

export interface GameItem extends Omit<KnowledgeItem, 'category'> {
  category: 'games';
  howToPlay: string;
  howToPlay_hr: string;
}

// Programs Data
export const PROGRAMS_DATA: KnowledgeItem[] = [
  {
    id: 'removing-bad-habits',
    title: 'Removing Bad Habits',
    title_hr: 'Uklanjanje Loših Navika',
    description: 'Learn effective techniques to eliminate unwanted behaviors',
    description_hr: 'Naučite učinkovite tehnike za uklanjanje neželjenih ponašanja',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    category: 'programs',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      {
        id: 'lesson-1',
        title: 'Understanding Bad Habits',
        title_hr: 'Razumijevanje Loših Navika',
        content: 'Bad habits in dogs often stem from boredom, anxiety, or lack of proper training. Understanding the root cause is the first step to correction.',
        content_hr: 'Loše navike kod pasa često proizlaze iz dosade, anksioznosti ili nedostatka pravilnog treninga. Razumijevanje uzroka je prvi korak prema ispravci.',
        type: 'text'
      },
      {
        id: 'lesson-2',
        title: 'Positive Reinforcement Techniques',
        title_hr: 'Tehnike Pozitivnog Potkrepljenja',
        content: 'Use rewards and positive reinforcement to encourage good behavior while redirecting bad habits.',
        content_hr: 'Koristite nagrade i pozitivno potkrepljenje za poticanje dobrog ponašanja dok preusmjeravate loše navike.',
        type: 'text'
      }
    ]
  },
  {
    id: 'understanding-body-language',
    title: 'Understanding Your Pet\'s Body Language',
    title_hr: 'Razumijevanje Govora Tijela Vašeg Ljubimca',
    description: 'Learn to read and interpret your pet\'s body language signals',
    description_hr: 'Naučite čitati i tumačiti signale govora tijela vašeg ljubimca',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    category: 'programs',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      {
        id: 'lesson-1',
        title: 'Tail Signals',
        title_hr: 'Signali Repa',
        content: 'A wagging tail doesn\'t always mean happiness. Learn to read different tail positions and movements.',
        content_hr: 'Mahanje repom ne znači uvijek sreću. Naučite čitati različite položaje i pokrete repa.',
        type: 'text'
      }
    ]
  },
  {
    id: 'home-alone',
    title: 'Home Alone',
    title_hr: 'Sam Kod Kuće',
    description: 'Prepare your pet for being alone and reduce separation anxiety',
    description_hr: 'Pripremite svog ljubimca za boravak sam i smanjite anksioznost zbog razdvajanja',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    category: 'programs',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  },
  {
    id: 'hand-signals',
    title: 'Hand Signals',
    title_hr: 'Signali Rukama',
    description: 'Teach your pet to respond to visual hand commands',
    description_hr: 'Naučite svog ljubimca odgovarati na vizualne signale rukama',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    category: 'programs',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  },
  {
    id: 'long-transportation',
    title: 'Dealing with Long Transportation',
    title_hr: 'Nošenje s Dugim Transportom',
    description: 'Tips for comfortable and safe long-distance travel with your pet',
    description_hr: 'Savjeti za udobno i sigurno putovanje na duge udaljenosti s vašim ljubimcem',
    image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&h=300&fit=crop',
    category: 'programs',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  }
];

// Commands Data (30 commands)
export const COMMANDS_DATA: KnowledgeItem[] = [
  // 1
  {
    id: 'sit',
    title: 'Sit',
    title_hr: 'Sjedni',
    description: 'Teach your dog the basic sit command',
    description_hr: 'Naučite svog psa osnovnu naredbu “Sjedni”.',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'How to Teach Sit', title_hr: 'Kako Naučiti Sjedni', content: 'Hold a treat at nose level, move it up and back so the hips drop. Say “Sit”, then reward within 1–2 seconds.', content_hr: 'Držite poslasticu na razini nosa, pomaknite je gore i unatrag kako bi stražnjica sjela. Recite “Sjedni”, pa nagradite u 1–2 sekunde.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: 'Practice “Sit” for 3 minutes in different spots.', content_hr: 'Vježbajte “Sjedni” 3 minute na različitim mjestima.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'How did your dog perform?', content_hr: 'Kako se pas snašao?', type: 'rating' }
    ]
  },
  // 2
  {
    id: 'stay',
    title: 'Stay',
    title_hr: 'Ostani',
    description: 'Build duration, distance, and distraction control',
    description_hr: 'Izgradite kontrolu trajanja, udaljenosti i distrakcija.',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'How to Teach Stay', title_hr: 'Kako Naučiti Ostani', content: 'Ask for Sit/Down. Show stop-hand, say “Stay”. Step back, return, release, then reward.', content_hr: 'Zatražite Sjedni/Lezi. Pokažite znak “stop”, recite “Ostani”. Uzmite korak unatrag, vratite se, otpustite pa nagradite.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: 'Practice short stays for 4 minutes.', content_hr: 'Vježbajte kratke ostanke 4 minute.', type: 'timer', duration: 4 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'How solid was the stay?', content_hr: 'Koliko je “Ostani” bio čvrst?', type: 'rating' }
    ]
  },
  // 3
  {
    id: 'come',
    title: 'Come',
    title_hr: 'Dođi',
    description: 'Reliable recall under distractions',
    description_hr: 'Pouzdani povratak i pod ometanjima.',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Recall Basics', title_hr: 'Osnove Poziva', content: 'Say name → “Come!” in happy tone, back up, reward big, then release.', content_hr: 'Recite ime → “Dođi!” veselim tonom, uzmaknite, bogato nagradite pa otpustite.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes of short-distance recalls.', content_hr: '3 minute kratkih poziva na maloj udaljenosti.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'How fast was the recall?', content_hr: 'Koliko je brz bio povratak?', type: 'rating' }
    ]
  },
  // 4
  {
    id: 'down',
    title: 'Down',
    title_hr: 'Lezi',
    description: 'Teach a relaxed down on cue',
    description_hr: 'Naučite opušten “Lezi” na naredbu.',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Luring to Down', title_hr: 'Vođenje u Lezi', content: 'From Sit, lure to floor and forward till elbows touch, then mark and reward.', content_hr: 'Iz “Sjedni” vodite do poda i naprijed dok laktovi ne legnu, zatim označite i nagradite.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '4 minutes of calm downs.', content_hr: '4 minute mirnih “Lezi”.', type: 'timer', duration: 4 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Was the down smooth?', content_hr: 'Je li “Lezi” bio gladak?', type: 'rating' }
    ]
  },
  // 5
  {
    id: 'heel',
    title: 'Heel',
    title_hr: 'Uz Nogu',
    description: 'Loose-leash focus by your side',
    description_hr: 'Hod uz nogu s opuštenim povodcem.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Position & Reward', title_hr: 'Pozicija i Nagrada', content: 'Mark and treat at your thigh when dog is beside you. Add cue “Heel”.', content_hr: 'Označite i nagradite uz vaše bedro kada je pas pokraj vas. Dodajte naredbu “Uz nogu”.', type: 'text' },
      { id: 'practice', title: 'Practice Walk', title_hr: 'Vježbaj Hod', content: '5 minutes of short heel reps indoors.', content_hr: '5 minuta kratkih “Uz nogu” serija u kući.', type: 'timer', duration: 5 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'How steady was the heel?', content_hr: 'Koliko je stabilan bio hod uz nogu?', type: 'rating' }
    ]
  },
  // 6
  {
    id: 'leave-it',
    title: 'Leave It',
    title_hr: 'Pusti',
    description: 'Ignore items and disengage on cue',
    description_hr: 'Ignoriranje predmeta i odvajanje na naredbu.',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Closed Fist Game', title_hr: 'Igra Zatvorene Šake', content: 'Present closed fist with treat, wait disengage, mark, reward from other hand. Add “Leave it”.', content_hr: 'Pružite zatvorenu šaku s poslasticom, pričekajte odustajanje, označite i nagradite drugom rukom. Dodajte “Pusti”.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes of leave-it reps with low distractions.', content_hr: '3 minute “Pusti” ponavljanja uz male distrakcije.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'How clean was the disengage?', content_hr: 'Koliko je čisto bio odustanak?', type: 'rating' }
    ]
  },
  // 7
  {
    id: 'drop-it',
    title: 'Drop It',
    title_hr: 'Pusti To',
    description: 'Release items from the mouth',
    description_hr: 'Otpuštanje predmeta iz usta.',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Swap Game', title_hr: 'Igra Zamjene', content: 'Say “Drop it”, present better treat at nose, mark release, give treat, then return item.', content_hr: 'Recite “Pusti to”, ponudite bolju poslasticu kod nosa, označite puštanje, dajte nagradu pa vratite predmet.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '4 minutes of drop-it swaps.', content_hr: '4 minute zamjena na “Pusti to”.', type: 'timer', duration: 4 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Did your dog release quickly?', content_hr: 'Je li pas brzo otpuštao?', type: 'rating' }
    ]
  },
  // 8
  {
    id: 'off',
    title: 'Off',
    title_hr: 'Dole',
    description: 'Get off furniture/people calmly',
    description_hr: 'Silazak s namještaja/ljudi mirno.',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Clear Criteria', title_hr: 'Jasni Kriteriji', content: 'Guide off surface, say “Off”, reward four paws on floor. Reinforce calm re-approach.', content_hr: 'Vodiča s površine, recite “Dole”, nagradite kad su četiri šape na podu. Potkrepljujte miran povratak.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes of “Off” reps from couch/chair.', content_hr: '3 minute “Dole” ponavljanja s kauča/stolca.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'How consistent was the response?', content_hr: 'Koliko je odgovor bio konzistentan?', type: 'rating' }
    ]
  },
  // 9
  {
    id: 'wait',
    title: 'Wait',
    title_hr: 'Čekaj',
    description: 'Short pause until released',
    description_hr: 'Kratka pauza do otpusta.',
    image: 'https://images.unsplash.com/photo-1507149833265-60c372daea22?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Doorway Routine', title_hr: 'Rutina na Vratima', content: 'Hand signal at threshold, say “Wait”, open a bit, close if moving, release when calm.', content_hr: 'Signal rukom na pragu, recite “Čekaj”, malo otvorite, zatvorite ako kreće, otpustite kad je miran.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '4 minutes of doorway waits.', content_hr: '4 minute “Čekaj” vježbi na vratima.', type: 'timer', duration: 4 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Could your dog pause reliably?', content_hr: 'Je li pas pouzdano pauzirao?', type: 'rating' }
    ]
  },
  // 10
  {
    id: 'quiet',
    title: 'Quiet',
    title_hr: 'Tiho',
    description: 'Stop barking on cue',
    description_hr: 'Zaustavite lajanje na naredbu.',
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Reinforce Silence', title_hr: 'Potkrijepite Tišinu', content: 'Mark brief quiet, say “Quiet”, reward. Build longer silence gradually.', content_hr: 'Označite kratku tišinu, recite “Tiho”, nagradite. Produžujte tišinu postupno.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes reinforcing silence after a trigger.', content_hr: '3 minute potkrepljivanja tišine nakon okidača.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'How quickly did barking stop?', content_hr: 'Koliko brzo je lajanje prestalo?', type: 'rating' }
    ]
  },
  // 11
  {
    id: 'watch-me',
    title: 'Watch Me',
    title_hr: 'Gledaj Me',
    description: 'Build eye contact for focus',
    description_hr: 'Izgradite kontakt očima za fokus.',
    image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Name Game', title_hr: 'Igra Imena', content: 'Say name, when eyes meet mark and reward. Add “Watch me”.', content_hr: 'Recite ime, kad se pogledi sretnu označite i nagradite. Dodajte “Gledaj me”.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '4 minutes of look-at-me reps.', content_hr: '4 minute ponavljanja “Gledaj me”.', type: 'timer', duration: 4 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Did focus improve?', content_hr: 'Je li se fokus poboljšao?', type: 'rating' }
    ]
  },
  // 12
  {
    id: 'release',
    title: 'Release/Free',
    title_hr: 'Slobodno',
    description: 'Release word to end a behavior',
    description_hr: 'Riječ otpusta za završetak ponašanja.',
    image: 'https://images.unsplash.com/photo-1525253013412-55c1a69a5738?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Build Value', title_hr: 'Izgradite Vrijednost', content: 'Hold position, then say “Free!”, toss treat to release. Repeat.', content_hr: 'Zadržite položaj, zatim recite “Slobodno!” i bacite poslasticu za otpust. Ponavljajte.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes pairing release after stays.', content_hr: '3 minute uparivanja otpusta nakon “Ostani”.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Is the release clear?', content_hr: 'Je li otpust jasan?', type: 'rating' }
    ]
  },
  // 13
  {
    id: 'no',
    title: 'No',
    title_hr: 'Ne',
    description: 'Clear marker to stop a behavior',
    description_hr: 'Jasan marker za prekid ponašanja.',
    image: 'https://images.unsplash.com/photo-1546975490-a79abdd54533?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Marker Strategy', title_hr: 'Strategija Markera', content: 'Say “No”, remove access, then guide to an alternate behavior and reward.', content_hr: 'Recite “Ne”, uklonite pristup, zatim usmjerite na alternativno ponašanje i nagradite.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes in low-stakes scenarios.', content_hr: '3 minute u situacijama s malim rizikom.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Did redirection work?', content_hr: 'Je li preusmjeravanje uspjelo?', type: 'rating' }
    ]
  },
  // 14
  {
    id: 'take-it',
    title: 'Take It',
    title_hr: 'Uzmi',
    description: 'Permission to take an item',
    description_hr: 'Dozvola da uzme predmet.',
    image: 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Impulse Control', title_hr: 'Kontrola Impulsa', content: 'Hold item, dog waits. Say “Take it” then deliver. Alternate with “Leave it”.', content_hr: 'Držite predmet dok pas čeka. Recite “Uzmi” pa dajte. Naizmjenično s “Pusti”.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '4 minutes of take/leave alternations.', content_hr: '4 minute izmjena “Uzmi/Pusti”.', type: 'timer', duration: 4 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Was there patience before taking?', content_hr: 'Je li postojao strpljiv čekanje?', type: 'rating' }
    ]
  },
  // 15
  {
    id: 'find-it',
    title: 'Find It',
    title_hr: 'Pronađi',
    description: 'Search game for treats or toys',
    description_hr: 'Igra traženja poslastica ili igračaka.',
    image: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Scatter & Sniff', title_hr: 'Rasprši i Njuši', content: 'Say “Find it” as you scatter a few treats. Mark sniffing success.', content_hr: 'Recite “Pronađi” dok raspršujete poslastice. Označite uspješno pronalaženje.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes of easy searches.', content_hr: '3 minute lakih pretraga.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Did the dog engage nose-first?', content_hr: 'Je li pas koristio njušku?', type: 'rating' }
    ]
  },
  // 16
  {
    id: 'place',
    title: 'Spot/Place',
    title_hr: 'Mjesto',
    description: 'Go to mat/bed and relax there',
    description_hr: 'Odlazak na prostirku/krevet i opuštanje.',
    image: 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Mat Targeting', title_hr: 'Ciljanje Prostirke', content: 'Toss treat to mat, add “Place”, then Ask Down and reward calm.', content_hr: 'Bacite poslasticu na prostirku, dodajte “Mjesto”, zatim tražite “Lezi” i nagradite mirnoću.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '5 minutes of mat reps.', content_hr: '5 minuta ponavljanja na prostirci.', type: 'timer', duration: 5 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Did the dog settle?', content_hr: 'Je li se pas smirio?', type: 'rating' }
    ]
  },
  // 17
  {
    id: 'touch',
    title: 'Touch',
    title_hr: 'Dodir',
    description: 'Target nose to hand',
    description_hr: 'Ciljanje njuškom na ruku.',
    image: 'https://images.unsplash.com/photo-1525253013412-55c1a69a5738?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Hand Target', title_hr: 'Meta Ruka', content: 'Present hand, when nose boops mark “Yes”, add “Touch”.', content_hr: 'Pružite ruku, kad njuška dotakne, označite “Da”, dodajte “Dodir”.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes hand-targeting.', content_hr: '3 minute ciljanje ruke.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Is targeting snappy?', content_hr: 'Je li ciljanje brzo?', type: 'rating' }
    ]
  },
  // 18
  {
    id: 'roll-over',
    title: 'Roll Over',
    title_hr: 'Prevrni Se',
    description: 'Full body roll for confidence and flexibility',
    description_hr: 'Cijeli okret za samopouzdanje i fleksibilnost.',
    image: 'https://images.unsplash.com/photo-1601758124092-0c4f9f7b3cde?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Lure the Roll', title_hr: 'Vodi u Okret', content: 'From Down, lure nose to shoulder and over the back. Mark stages.', content_hr: 'Iz “Lezi”, vodite njušku prema ramenu i preko leđa. Označavajte faze.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '4 minutes of partial to full rolls.', content_hr: '4 minute djelomičnih do punih okreta.', type: 'timer', duration: 4 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Comfortable with movement?', content_hr: 'Udobno s pokretom?', type: 'rating' }
    ]
  },
  // 19
  {
    id: 'paw-shake',
    title: 'Paw/Shake',
    title_hr: 'Šapa',
    description: 'Offer paw for greeting/handling',
    description_hr: 'Pružanje šape za pozdrav/njegu.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Capture the Paw', title_hr: 'Uhvatite Šapu', content: 'Wait for paw lift, mark and reward, add “Shake”.', content_hr: 'Pričekajte podizanje šape, označite i nagradite, dodajte “Šapa”.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes of gentle shakes.', content_hr: '3 minute nježnih “Šapa”.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Is the offer reliable?', content_hr: 'Je li ponuda šape pouzdana?', type: 'rating' }
    ]
  },
  // 20
  {
    id: 'spin',
    title: 'Spin',
    title_hr: 'Okret',
    description: 'Turn in a circle on cue',
    description_hr: 'Okret u krug na naredbu.',
    image: 'https://images.unsplash.com/photo-1548191265-cc70d3d45ba1?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Lure the Circle', title_hr: 'Vodi Krug', content: 'Lure nose in a circle, add “Spin”, fade the lure.', content_hr: 'Vodite njušku u krug, dodajte “Okret”, postupno uklonite vođenje.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes clockwise and counter.', content_hr: '3 minute udesno i ulijevo.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Smooth and balanced turns?', content_hr: 'Glatki i uravnoteženi okreti?', type: 'rating' }
    ]
  },
  // 21
  {
    id: 'up',
    title: 'Up',
    title_hr: 'Gore',
    description: 'Jump or put paws up on cue (per rules)',
    description_hr: 'Skok ili stavljanje šapa gore na naredbu (po pravilima).',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Controlled Up', title_hr: 'Kontrolirano Gore', content: 'Cue “Up” onto a platform, reward, then cue “Off”.', content_hr: 'Naredite “Gore” na platformu, nagradite, zatim “Dole”.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes on a low platform.', content_hr: '3 minute na niskoj platformi.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Under control and safe?', content_hr: 'Pod kontrolom i sigurno?', type: 'rating' }
    ]
  },
  // 22
  {
    id: 'speak',
    title: 'Speak',
    title_hr: 'Glas',
    description: 'Bark on cue',
    description_hr: 'Lajanje na naredbu.',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Capture a Bark', title_hr: 'Uhvatite Laj', content: 'Elicit a single bark, mark, add “Speak”, reward once.', content_hr: 'Potaknite jedan lajav, označite, dodajte “Glas”, nagradite jednom.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: 'Short, single barks for 3 minutes.', content_hr: 'Kratki, pojedinačni lajevi 3 minute.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Controlled and single?', content_hr: 'Kontrolirano i pojedinačno?', type: 'rating' }
    ]
  },
  // 23
  {
    id: 'back-up',
    title: 'Back Up',
    title_hr: 'Natrag',
    description: 'Step backwards on cue',
    description_hr: 'Kretanje unatrag na naredbu.',
    image: 'https://images.unsplash.com/photo-1558944351-c0e68809f5b4?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Pressure-Release', title_hr: 'Pritisak-Otpust', content: 'Walk toward lightly, cue “Back up”, mark first backward step.', content_hr: 'Lagano zakoračite prema psu, recite “Natrag”, označite prvi korak unatrag.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: 'Hallway practice for 4 minutes.', content_hr: 'Vježba u hodniku 4 minute.', type: 'timer', duration: 4 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Multiple steps achieved?', content_hr: 'Više koraka postignuto?', type: 'rating' }
    ]
  },
  // 24
  {
    id: 'hush',
    title: 'Hush',
    title_hr: 'Smiri Se',
    description: 'Calm down and settle',
    description_hr: 'Smirivanje i opuštanje.',
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Relax Cue', title_hr: 'Naredba za Smirenje', content: 'Pair “Hush” with calm petting when dog chooses stillness.', content_hr: 'Uparite “Smiri se” s mirnim maženjem kad pas izabere mirovanje.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes reinforcing calm on mat.', content_hr: '3 minute potkrepljivanja mira na prostirci.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Did arousal drop?', content_hr: 'Je li se pobuđenost smanjila?', type: 'rating' }
    ]
  },
  // 25
  {
    id: 'stand',
    title: 'Stand',
    title_hr: 'Stani',
    description: 'Stand on cue for grooming/vet',
    description_hr: 'Stajanje na naredbu za njegu/vet.',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'From Sit to Stand', title_hr: 'Iz Sjedni u Stani', content: 'Lure forward from sit to stand, add “Stand”, reward steady posture.', content_hr: 'Vodite naprijed iz “Sjedni” u “Stani”, dodajte naredbu, nagradite stabilan stav.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes of stand-and-hold.', content_hr: '3 minute stajanja i zadržavanja.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Steady and calm?', content_hr: 'Stabilno i mirno?', type: 'rating' }
    ]
  },
  // 26
  {
    id: 'bed-crate',
    title: 'Bed/Crate',
    title_hr: 'U Boks',
    description: 'Enter bed or crate calmly on cue',
    description_hr: 'Ulazak u krevet ili boks na naredbu, mirno.',
    image: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Create a Den', title_hr: 'Stvorite Brlog', content: 'Toss treat in crate/bed, add cue, reward calm duration.', content_hr: 'Bacite poslasticu u boks/krevet, dodajte naredbu, nagradite mirno trajanje.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '4 minutes of crate/bed reps.', content_hr: '4 minute ulazaka u boks/krevet.', type: 'timer', duration: 4 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Calm and willing entry?', content_hr: 'Mirni i voljni ulazak?', type: 'rating' }
    ]
  },
  // 27
  {
    id: 'easy',
    title: 'Easy',
    title_hr: 'Polako',
    description: 'Slow down movement/arousal',
    description_hr: 'Usporavanje kretanja/pobuđenosti.',
    image: 'https://images.unsplash.com/photo-1548191265-cc70d3d45ba1?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Calm Pattern', title_hr: 'Uzorak Smirenja', content: 'Say “Easy” while slowing pace, reward relaxed body language.', content_hr: 'Recite “Polako” dok usporavate tempo, nagradite opušten govor tijela.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes during walks indoors.', content_hr: '3 minute tijekom hodanja u kući.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Did speed/arousal reduce?', content_hr: 'Je li se brzina/pobuđenost smanjila?', type: 'rating' }
    ]
  },
  // 28
  {
    id: 'crawl',
    title: 'Crawl',
    title_hr: 'Puži',
    description: 'Low, slow forward movement',
    description_hr: 'Nisko, sporo kretanje naprijed.',
    image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'From Down to Crawl', title_hr: 'Iz Lezi u Puži', content: 'From Down, lure forward low, mark tiny crawls, build distance.', content_hr: 'Iz “Lezi”, vodite nisko naprijed, označite male puzaje, povećavajte udaljenost.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes of short crawls.', content_hr: '3 minute kratkih puzanja.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Comfortable and controlled?', content_hr: 'Udobno i kontrolirano?', type: 'rating' }
    ]
  },
  // 29
  {
    id: 'bow',
    title: 'Bow',
    title_hr: 'Naklon',
    description: 'Front down, rear up play bow',
    description_hr: 'Prednji dio dolje, stražnji gore – poziv na igru.',
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'Shape the Bow', title_hr: 'Oblikujte Naklon', content: 'Capture natural bows, add cue, then put on signal.', content_hr: 'Uhvatite prirodne naklone, dodajte naredbu, zatim uvedite znak.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes capturing bows.', content_hr: '3 minute hvatanja naklona.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Is the posture clear?', content_hr: 'Je li držanje jasno?', type: 'rating' }
    ]
  },
  // 30
  {
    id: 'high-five',
    title: 'High Five',
    title_hr: 'Petica',
    description: 'Tap your palm with paw',
    description_hr: 'Dodir dlana šapom.',
    image: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=400&h=300&fit=crop',
    category: 'commands',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: [
      { id: 'tutorial', title: 'From Shake to Five', title_hr: 'Od Šape do Petice', content: 'Raise hand higher from Shake, mark palm taps, add “High five”.', content_hr: 'Podignite ruku više iz “Šape”, označite dodire dlana, dodajte “Petica”.', type: 'text' },
      { id: 'practice', title: 'Practice Time', title_hr: 'Vrijeme Vježbanja', content: '3 minutes of confident fives.', content_hr: '3 minute sigurnih “Petica”.', type: 'timer', duration: 3 },
      { id: 'rating', title: 'Rate Performance', title_hr: 'Ocijeni Izvedbu', content: 'Accurate palm targeting?', content_hr: 'Precizno ciljanje dlana?', type: 'rating' }
    ]
  }
];

// Games Data
export const GAMES_DATA: GameItem[] = [
  {
    id: 'pick-the-toy',
    title: 'Pick the Toy',
    title_hr: 'Odaberi Igračku',
    description: 'A fun game where your dog learns to pick specific toys',
    description_hr: 'Zabavna igra gdje vaš pas uči odabirati određene igračke',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    category: 'games',
    completed: false,
    inProgress: false,
    favorite: false,
    howToPlay: 'Place 3 different toys in front of your dog. Ask them to pick a specific toy by name.',
    howToPlay_hr: 'Postavite 3 različite igračke pred vašeg psa. Zatražite od njih da odaberu određenu igračku po imenu.',
    lessons: []
  },
  {
    id: 'cup-game',
    title: 'Cup Game',
    title_hr: 'Igra Čašica',
    description: 'Hide treats under cups and let your dog find them',
    description_hr: 'Sakrijte poslastice ispod čašica i pustite psa da ih pronađe',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    category: 'games',
    completed: false,
    inProgress: false,
    favorite: false,
    howToPlay: 'Use 3 cups and hide a treat under one. Let your dog sniff and choose.',
    howToPlay_hr: 'Koristite 3 čašice i sakrijte poslasticu ispod jedne. Pustite psa da njuši i bira.',
    lessons: []
  },
  {
    id: 'find-the-treats',
    title: 'Find the Treats',
    title_hr: 'Pronađi Poslastice',
    description: 'Hide treats around the house for your dog to find',
    description_hr: 'Sakrijte poslastice po kući da ih vaš pas pronađe',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    category: 'games',
    completed: false,
    inProgress: false,
    favorite: false,
    howToPlay: 'Hide treats in various locations and encourage your dog to search for them.',
    howToPlay_hr: 'Sakrijte poslastice na različitim mjestima i potaknite psa da ih traži.',
    lessons: []
  },
  {
    id: 'choose-right-hand',
    title: 'Choose the Right Hand',
    title_hr: 'Odaberi Pravu Ruku',
    description: 'A guessing game with treats in your hands',
    description_hr: 'Igra pogađanja s poslasticama u vašim rukama',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    category: 'games',
    completed: false,
    inProgress: false,
    favorite: false,
    howToPlay: 'Hold treats in one hand behind your back, then present both closed fists to your dog.',
    howToPlay_hr: 'Držite poslastice u jednoj ruci iza leđa, zatim predstavite obje zatvorene šake vašem psu.',
    lessons: []
  }
];

// Solving Problems Data
export const SOLVING_PROBLEMS_DATA: KnowledgeItem[] = [
  {
    id: 'stop-pulling',
    title: 'Stop Your Dog from Pulling',
    title_hr: 'Zaustavite Vašeg Psa od Povlačenja',
    description: 'Learn techniques to prevent leash pulling during walks',
    description_hr: 'Naučite tehnike za sprječavanje povlačenja povodca tijekom šetnji',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    category: 'solving-problems',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  },
  {
    id: 'end-destructive-chewing',
    title: 'End Destructive Chewing',
    title_hr: 'Završite Destruktivno Žvakanje',
    description: 'Stop your dog from chewing furniture and belongings',
    description_hr: 'Zaustavite svog psa od žvakanja namještaja i stvari',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    category: 'solving-problems',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  },
  {
    id: 'stop-biting-while-playing',
    title: 'Stop Your Dog from Biting While Playing',
    title_hr: 'Zaustavite Vašeg Psa od Grizenja Tijekom Igre',
    description: 'Teach appropriate play behavior without biting',
    description_hr: 'Naučite prikladno ponašanje tijekom igre bez grizenja',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    category: 'solving-problems',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  },
  {
    id: 'stop-constant-barking',
    title: 'Stop Your Dog from Constant Barking',
    title_hr: 'Zaustavite Vašeg Psa od Stalnog Lajanja',
    description: 'Reduce excessive barking behavior',
    description_hr: 'Smanjite pretjerano ponašanje lajanja',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    category: 'solving-problems',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  },
  {
    id: 'no-bark-training-camp',
    title: 'No Bark Training Camp',
    title_hr: 'Kamp Treninga Bez Lajanja',
    description: 'Intensive training program to eliminate barking',
    description_hr: 'Intenzivni program treninga za uklanjanje lajanja',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    category: 'solving-problems',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  },
  {
    id: 'stop-humping-behavior',
    title: 'Stop Humping Behavior',
    title_hr: 'Zaustavite Ponašanje Jašenja',
    description: 'Address and correct inappropriate mounting behavior',
    description_hr: 'Riješite i ispravite neprikladno ponašanje jašenja',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    category: 'solving-problems',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  },
  {
    id: 'go-potty-one-place',
    title: 'Go Potty in One Place',
    title_hr: 'Idi na Nuždu na Jedno Mjesto',
    description: 'Train your dog to use a designated bathroom area',
    description_hr: 'Trenirajte svog psa da koristi određeno mjesto za nuždu',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    category: 'solving-problems',
    completed: false,
    inProgress: false,
    favorite: false,
    lessons: []
  }
];

export type FilterType = 'all' | 'completed' | 'inProgress' | 'favorite';

export const getFilteredItems = (items: KnowledgeItem[], filter: FilterType): KnowledgeItem[] => {
  switch (filter) {
    case 'completed':
      return items.filter(item => item.completed);
    case 'inProgress':
      return items.filter(item => item.inProgress);
    case 'favorite':
      return items.filter(item => item.favorite);
    case 'all':
    default:
      return items;
  }
};