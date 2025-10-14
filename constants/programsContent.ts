export interface ProgramScreen {
  id: number;
  title: string;
  titleHr: string;
  content: string;
  contentHr: string;
}

export interface ProgramsContent {
  id: string;
  title: string;
  titleHr: string;
  screens: ProgramScreen[];
}

export const PROGRAMS_CONTENT: Record<string, ProgramsContent> = {
  'program-1': {
    id: 'program-1',
    title: 'Removing Bad Habits',
    titleHr: 'Uklanjanje loših navika',
    screens: [
      {
        id: 1,
        title: 'Foundation: Why Habits Stick',
        titleHr: 'Temelj: Zašto se navike učvršćuju',
        content: 'Dogs repeat what “works.” If a behavior delivers attention, access or relief, it strengthens.\nUse the ABC lens: Antecedent → Behavior → Consequence.\nYour job: remove payoffs for the unwanted habit and pay the better choice every time.\n\nExercise:\n• Track one problem for 48h (door dashing, barking, jumping)\n• Note triggers (A), behavior (B), and what the dog gets (C)\n• That “C” is the paycheck we will control.',
        contentHr: 'Psi ponavljaju ono što “funkcionira”. Ako ponašanje donosi pažnju, pristup ili olakšanje, jača.\nKoristite ABC pogled: Okidač → Ponašanje → Posljedica.\nVaš zadatak: ukloniti nagrade za neželjenu naviku i plaćati bolji izbor svaki put.\n\nVježba:\n• Pratite jedan problem 48 h (izlijetanje na vrata, lajanje, skakanje)\n• Zapišite okidače (A), ponašanje (B) i što pas dobije (C)\n• Taj “C” je plaća koju kontroliramo.'
      },
      {
        id: 2,
        title: 'Management: Stop the Rehearsal',
        titleHr: 'Upravljanje: Zaustavite vježbanje lošeg ponašanja',
        content: 'While you teach a replacement, prevent practice reps of the bad habit.\nTools:\n• Baby gates, indoor leash, crate/safe room\n• Covered trash, food storage, tethers\n• Lick mats, stuffed Kongs to buy calm time\n\nQuick wins:\n• Counter-surfing → clear counters + send to Place during prep\n• Door dashing → leash on before you touch the knob\n• Chewing → pick-up zone + rotate legal chews',
        contentHr: 'Dok učite zamjensko ponašanje, spriječite “probe” loše navike.\nAlati:\n• Dječje ograde, povodnik u kući, boks/sigurna soba\n• Zatvoreno smeće, pohrana hrane, privezi\n• Prostirke za lizanje, punjeni Kongovi za mirno vrijeme\n\nBrze pobjede:\n• Penjanje na kuhinju → čiste površine + “Mjesto” za vrijeme pripreme\n• Izlijetanje na vrata → povodnik prije kvake\n• Žvakanje → zona bez predmeta + rotacija dozvoljenih žvakalica'
      },
      {
        id: 3,
        title: 'Replace It: DRA & DRI',
        titleHr: 'Zamjena: DRA i DRI',
        content: 'DRA = reinforce an Alternative that serves the same function.\nDRI = reinforce an Incompatible behavior.\nExamples:\n• Jumping → Sit for greeting (DRI)\n• Demand barking → Quiet lie-down earns attention (DRA)\n• Door dash → Wait at threshold (DRI)\n• Counter-surfing → Go to mat during cooking (DRA/DRI)',
        contentHr: 'DRA = pojačajte Alternativu koja služi istoj funkciji.\nDRI = pojačajte Nespojivo ponašanje.\nPrimjeri:\n• Skakanje → Sjedi za pozdrav (DRI)\n• Lajanje iz zahtjeva → Tiho ležanje donosi pažnju (DRA)\n• Izlijetanje → Čekaj na pragu (DRI)\n• Penjanje na kuhinju → Na prostirku tijekom kuhanja (DRA/DRI)'
      },
      {
        id: 4,
        title: 'Rewards That Work',
        titleHr: 'Nagrade koje djeluju',
        content: 'Timing: mark within 1–2 s of the choice.\nValue: pay bigger for harder reps (guests, food prep).\nRate: early learning = many small wins (5–10 treats/min in short bursts).\nFade food by switching to life rewards: access, play, freedom.',
        contentHr: 'Tajming: označite u roku 1–2 s od izbora.\nVrijednost: bolja nagrada za teže pokušaje (gosti, kuhanje).\nRitam: rana faza = puno malih pobjeda (5–10 zalogaja/min u kratkim serijama).\nKasnije hranu zamijenite “životnim” nagradama: pristup, igra, sloboda.'
      },
      {
        id: 5,
        title: 'Ignore, Interrupt or Redirect?',
        titleHr: 'Ignorirati, prekinuti ili preusmjeriti?',
        content: 'Ignore only for attention-seeking (whining for petting) and pay Calm after 3–5 s of quiet.\nInterrupt neutrally (“uh-uh”) for safety (mouthing/jumping toward kids) and cue the replacement.\nRedirect when arousal is high: scatter-feed, tug-with-rules, send to Place.',
        contentHr: 'Ignorirajte samo traženje pažnje (cviljenje za maženje) i platite Mir nakon 3–5 s tišine.\nPrekinite neutralno (“eh-eh”) radi sigurnosti (grickanje/skok prema djeci) i dajte zamjenski znak.\nPreusmjerite kod visoke pobuđenosti: raspršite hranu, povuci-igra s pravilima, pošaljite na Mjesto.'
      },
      {
        id: 6,
        title: 'Two Big Habits: Pulling & Barking',
        titleHr: 'Dva velika problema: povlačenje i lajanje',
        content: 'Pulling: stop when tight, go when slack. Reward at your thigh; change direction unpredictably.\nBarking: identify function (alert, demand, boredom, anxiety). Teach Quiet by marking micro-pauses and reinforce mat/chew alternatives. Enrichment reduces the need to bark.',
        contentHr: 'Povlačenje: stati kad je zategnuto, krenuti kad je labavo. Nagrađujte uz vaše bedro; mijenjajte smjer nepredvidivo.\nLajanje: prepoznajte funkciju (uzbuna, zahtjev, dosada, tjeskoba). Učite “Tiho” označavanjem kratkih pauza i pojačajte prostirku/žvakanje kao alternativu. Obogaćivanje smanjuje potrebu za lajanjem.'
      },
      {
        id: 7,
        title: 'Consistency Map (Family Rules)',
        titleHr: 'Karta dosljednosti (obiteljska pravila)',
        content: 'Create a 1-page “House Rules”:\n• Greetings protocol\n• No table feeding\n• Door routine\n• Reward policy for calm\nPost on the fridge. One “just this once” resets progress.',
        contentHr: 'Napravite 1 stranicu “Kućnih pravila”:\n• Protokol pozdravljanja\n• Bez hrane sa stola\n• Rutina na vratima\n• Pravila nagrađivanja mira\nZalijepite na hladnjak. Jedno “samo ovaj put” vraća napredak.'
      },
      {
        id: 8,
        title: '4-Week Plan & Metrics',
        titleHr: 'Plan od 4 tjedna i mjerenja',
        content: 'Week 1: management + teach replacements (2–3× 3-min daily).\nWeek 2: use replacements in real contexts with high pay.\nWeek 3: add distractions/distance; fade food (every 2–3 reps).\nWeek 4: randomize rewards; track success ≥80%.\nMetrics: sits at door, quiet minutes at dinner, loose-leash steps. 8/10 in real life = habit change.',
        contentHr: 'Tjedan 1: upravljanje + učenje zamjena (2–3× po 3 min dnevno).\nTjedan 2: primjena u stvarnim situacijama uz visoke nagrade.\nTjedan 3: dodajte distrakcije/udaljenost; smanjujte hranu (svaka 2–3 pon.).\nTjedan 4: nasumične nagrade; pratite uspjeh ≥80%.\nMjerenja: “sjedi” na vratima, minute tišine uz večeru, koraci s labavim povodnikom. 8/10 u stvarnosti = promjena navike.'
      }
    ]
  },
  'program-2': {
    id: 'program-2',
    title: "Understanding Your Pet's Body Language",
    titleHr: 'Razumijevanje govora tijela vašeg ljubimca',
    screens: [
      {
        id: 1,
        title: 'The Whole-Picture Rule',
        titleHr: 'Pravilo “cijele slike”',
        content: 'Never read one body part alone. Scan: eyes, ears, mouth, tail, body tension, weight shift, vocalizations and context.\nInterpret signals as a package, not in isolation.',
        contentHr: 'Nikad ne čitajte jedan dio tijela odvojeno. Promatrajte: oči, uši, usta, rep, napetost tijela, raspodjelu težine, vokalizaciju i kontekst.\nTumačite signale kao cjelinu, ne izolirano.'
      },
      {
        id: 2,
        title: 'Green / Amber / Red Signals',
        titleHr: 'Zeleni / Žuti / Crveni signali',
        content: 'Green (relaxed): soft eyes, loose body, neutral tail, open mouth.\nAmber (stress whispers): yawns, lip flicks, head turns, shake-off, slow motion.\nRed (stop): hard stare, still body, pinned ears, tucked or high stiff tail, growl/snap.\nRespond by lowering intensity or adding distance.',
        contentHr: 'Zeleni (opušteno): meke oči, opušteno tijelo, neutralan rep, otvorena usta.\nŽuti (šapat stresa): zijevanje, lizanje usana, okretanje glave, otresanje, usporeni pokreti.\nCrveni (stani): tvrd pogled, ukočeno tijelo, pritisnute uši, podvijen ili visok ukočen rep, režanje/klop.\nReagirajte smanjenjem intenziteta ili dodavanjem distance.'
      },
      {
        id: 3,
        title: 'Calming & Displacement Signals',
        titleHr: 'Smirujući i zamjenski signali',
        content: 'Dogs: sniffing ground, curve approach, shake-off, looking away.\nCats: sudden grooming, slow circular movement, tail tip twitch.\nThese are self-soothing—give space and time.',
        contentHr: 'Psi: njuškanje tla, zakrivljen prilaz, otresanje, izbjegavanje pogleda.\nMačke: iznenadno dotjerivanje, spori kružni pokret, trzaj vrha repa.\nTo su samoumirujući signali—dajte prostora i vremena.'
      },
      {
        id: 4,
        title: 'Play vs. Conflict',
        titleHr: 'Igra ili sukob',
        content: 'Dogs: play bows, wiggly bodies, role reversals and pauses = play. One-sided chase, pinning, stiffness = intervene.\nCats: forward ears, loose tails, silent batting = play. Flattened ears, tail lashing, growls = stop.',
        contentHr: 'Psi: naklon za igru, valovito tijelo, izmjena uloga i pauze = igra. Jednostrana potjera, pribijanje, ukočenost = intervenirati.\nMačke: uši naprijed, opušten rep, tiho “boksanje” = igra. Prilegnute uši, mlatanje repom, režanje = zaustaviti.'
      },
      {
        id: 5,
        title: 'Pain & Illness Signs',
        titleHr: 'Znakovi boli i bolesti',
        content: 'Subtle flags: reluctance to jump, stiffness, hiding, change in grooming, squinting, new irritability.\nPain changes behavior—book a vet check if in doubt.',
        contentHr: 'Suptilni znakovi: nevoljkost pri skoku, ukočenost, skrivanje, promjena u njegovanju, škiljenje, nova razdražljivost.\nBol mijenja ponašanje—posjetite veterinara ako sumnjate.'
      },
      {
        id: 6,
        title: 'Consent-Based Handling',
        titleHr: 'Rukovanje uz pristanak',
        content: 'Do “consent checks”: touch briefly, pause, read feedback.\nLean-in = continue; move-away/tension = stop.\nTeach kids: “Ask, pet, pause.”',
        contentHr: 'Radite “provjere pristanka”: kratko dodirnite, zastanite, pročitajte reakciju.\nNagib prema vama = nastavite; udaljavanje/napetost = stanite.\nNaučite djecu: “Pitaj, pomazi, pauza.”'
      },
      {
        id: 7,
        title: 'New Environments',
        titleHr: 'Novi okoliši',
        content: 'Novel places amplify emotions. Do a 10-second scan: exits, other animals, noise, tight corners.\nReward check-ins, allow decompression breaks, and keep sessions short.',
        contentHr: 'Novi prostori pojačavaju emocije. Učinite 10-sekundni pregled: izlazi, druge životinje, buka, uski prostori.\nNagrađujte provjere kontakta, omogućite pauze za smirivanje i držite se kratkih sesija.'
      },
      {
        id: 8,
        title: 'Daily Practice Plan',
        titleHr: 'Dnevni plan vježbanja',
        content: 'Twice daily, observe for 60–90 s and label 3 signals.\nKeep a photo journal (front/side/above) to learn micro-cues.\nBuild one predictable routine (feed/play/rest) to reduce uncertainty.',
        contentHr: 'Dva puta dnevno promatrajte 60–90 s i zabilježite 3 signala.\nVodite foto-dnevnik (sprijeda/sa strane/odozgo) za učenje mikro-signala.\nUvedite jednu predvidljivu rutinu (hrana/igra/odmor) radi manjeg stresa.'
      }
    ]
  },
  'program-3': {
    id: 'program-3',
    title: 'Home Alone',
    titleHr: 'Samo kod kuće',
    screens: [
      {
        id: 1,
        title: 'Mindset & Myths',
        titleHr: 'Stav i mitovi',
        content: 'Alone time is taught, not assumed. Issues range from boredom to true separation anxiety.\nWe build calm via predictability, short absences and gradual progression.',
        contentHr: 'Biti sam se uči, ne podrazumijeva. Problemi se kreću od dosade do prave separacijske anksioznosti.\nMir gradimo predvidljivošću, kratkim izostancima i postupnim napretkom.'
      },
      {
        id: 2,
        title: 'Safe Base Setup',
        titleHr: 'Postava sigurne baze',
        content: 'Create a “home zone”: comfy bed/crate (positively introduced), water, long-lasting chew, white noise/soft music, stable temperature.\nSecurity > confinement.',
        contentHr: 'Napravite “kućnu zonu”: udoban krevet/boks (pozitivno uveden), voda, dugotrajna žvakalica, bijeli šum/tiha glazba, stabilna temperatura.\nSigurnost > ograničenje.'
      },
      {
        id: 3,
        title: 'Pre-Departure Ritual',
        titleHr: 'Ritual prije odlaska',
        content: 'Potty → short sniff walk → settle on mat with chew → calm cue (“Be right back”).\nNo drama on exit or return. Departures should be boring and predictable.',
        contentHr: 'Piškiti → kratka njuškajuća šetnja → smirivanje na prostirci uz žvakalicu → miran znak (“Odmah se vraćam”).\nBez drame pri odlasku ili povratku. Odlazak treba biti dosadan i predvidljiv.'
      },
      {
        id: 4,
        title: 'Graduated Alone-Time Plan',
        titleHr: 'Postupni plan samostalnosti',
        content: 'Close door for 10–30 s while you stay nearby → out of sight 1–3 min → 5, 8, 12, 20, 30, 45, 60 min.\nProgress only if body stays loose and chew continues.\nIf distress rises, step back two levels next session.',
        contentHr: 'Zatvorite vrata na 10–30 s dok ste blizu → izvan vidokruga 1–3 min → 5, 8, 12, 20, 30, 45, 60 min.\nNapredujte samo ako je tijelo opušteno i žvakanje nastavlja.\nAko se stres poveća, vratite se dvije razine unatrag u sljedećoj sesiji.'
      },
      {
        id: 5,
        title: 'Cameras & Data',
        titleHr: 'Kamera i podaci',
        content: 'Monitor the first 10–15 min—where anxiety appears.\nTrack: onset time, intensity (0–5), recovery time.\nProgress = later onset + faster recovery.',
        contentHr: 'Pratite prvih 10–15 min—tu se vidi anksioznost.\nBilježite: vrijeme pojave, intenzitet (0–5), vrijeme smirivanja.\nNapredak = kasniji početak + brži oporavak.'
      },
      {
        id: 6,
        title: 'Enrichment & Energy Budget',
        titleHr: 'Obogaćivanje i energetski budžet',
        content: 'Daily menu: sniff walks (10–15 min), 2–3 mini-treninga, jedna hrana-puzzle/lick mat, jedna prirodna žvakalica (nadzirano).\nAvoid high-arousal play right before leaving; keep it calm.',
        contentHr: 'Dnevni meni: njuškajuće šetnje (10–15 min), 2–3 mini treninga, jedna puzzle-hranilica/prostirka za lizanje, jedna prirodna žvakalica (uz nadzor).\nIzbjegavajte uzbudljivu igru neposredno prije odlaska; držite mirno.'
      },
      {
        id: 7,
        title: 'Crate/Room Conditioning',
        titleHr: 'Uvjetovanje boksa/sobe',
        content: 'Crate sessions separate from departures at first: open door, toss treat, release. Build duration while you’re home.\nCrate must predict relaxation, not absence.',
        contentHr: 'Seanse u boksu odvojite od odlazaka: otvorena vrata, ubacite poslasticu, otpustite. Produžujte trajanje dok ste doma.\nBoks mora predviđati opuštanje, ne odsutnost.'
      },
      {
        id: 8,
        title: 'Troubleshooting & Help',
        titleHr: 'Rješavanje problema i pomoć',
        content: 'Red flags: accidents only when alone, drool puddles, escape attempts, destructive focus on exits.\nThese suggest true separation anxiety—consult a positive trainer/behavior vet.\nBoredom signs (trash raids/general chewing) → increase enrichment and structure.',
        contentHr: 'Upozorenja: nezgode samo kad je sam, lokve sline, pokušaji bijega, destrukcija na izlazima.\nTo upućuje na pravu separacijsku anksioznost—potražite pozitivnog trenera/vet-biheviorista.\nZnakovi dosade (kopanje po smeću/opće žvakanje) → povećajte obogaćivanje i strukturu.'
      }
    ]
  },
  'program-4': {
    id: 'program-4',
    title: 'Hand Signals',
    titleHr: 'Ručni signali',
    screens: [
      {
        id: 1,
        title: 'Why Hand Signals',
        titleHr: 'Zašto ručni signali',
        content: 'Visual cues are clear at distance, in noise, and for aging/deaf pets.\nThey often become faster than words once learned.',
        contentHr: 'Vizualni znakovi su jasni na udaljenosti, u buci i za starije/gluhe ljubimce.\nČesto postaju brži od riječi nakon učenja.'
      },
      {
        id: 2,
        title: 'Teaching Formula',
        titleHr: 'Formula učenja',
        content: '1) Lure the movement\n2) Add a matching hand shape\n3) Fade the lure, keep the hand\n4) Name it (optional)\n5) Proof with distance, duration, distractions',
        contentHr: '1) Namamite pokret\n2) Dodajte odgovarajući oblik ruke\n3) Uklonite mamac, zadržite ruku\n4) Imenovanje (po želji)\n5) Učvrstite uz udaljenost, trajanje, distrakcije'
      },
      {
        id: 3,
        title: 'Core Signal Set',
        titleHr: 'Osnovni skup signala',
        content: 'Sit: palm up, slight lift.\nDown: palm down, sweep to floor.\nStay: open palm “stop”.\nCome: arm out, sweep to chest.\nHeel: pat thigh or small inward circle.\nPlace: point/tap mat.\nLeave it: two fingers to eyes → turn away.\nQuiet: flat hand down slowly.',
        contentHr: 'Sjedi: dlan gore, blago podizanje.\nLezi: dlan dolje, zamah prema podu.\nČekaj: otvoreni dlan “stop”.\nDođi: ruka van, zamah prema prsima.\nU nogu: tapšanje bedra ili mali unutarnji krug.\nMjesto: pokazivanje/dodir prostirke.\nPusti/Ne diraj: dva prsta prema očima → okret u stranu.\nTiho: ravna ruka lagano prema dolje.'
      },
      {
        id: 4,
        title: 'Build Reliability',
        titleHr: 'Izgradnja pouzdanosti',
        content: 'Start big and at nose level. When fluent, shrink motion.\nReinforce quick responses (≤2 s latency).\nTrain 3–5 short reps, several times daily.',
        contentHr: 'Počnite s većim pokretima u razini nosa. Kad je stabilno, smanjite pokret.\nNagrađujte brze reakcije (latencija ≤2 s).\nVježbajte 3–5 kratkih ponavljanja, više puta dnevno.'
      },
      {
        id: 5,
        title: 'Distance & Distraction',
        titleHr: 'Udaljenost i distrakcije',
        content: 'Step back 1–2 m; reward fast responses.\nAdd mild distractions (toy on floor, person walking by).\nUse a long line outdoors and help after a 2-count if needed.',
        contentHr: 'Uzmite 1–2 m razmaka; nagradite brze reakcije.\nDodajte blage distrakcije (igračka na podu, prolazak osobe).\nVan koristi dugi povodnik i pomozite nakon brojenja do 2 ako treba.'
      },
      {
        id: 6,
        title: 'Chains & Real Life',
        titleHr: 'Lančanja i stvarni život',
        content: 'Combine signals: Sit → Down → Stay → Release.\nPlace → Stay during meals/doorbell.\nCome → Sit before leash clip.\nChaining makes skills functional.',
        contentHr: 'Kombinirajte znakove: Sjedi → Lezi → Čekaj → Otpust.\nMjesto → Čekaj tijekom obroka/zvona.\nDođi → Sjedi prije kopčanja povodnika.\nLančanje čini vještine funkcionalnima.'
      },
      {
        id: 7,
        title: 'Common Pitfalls',
        titleHr: 'Česte pogreške',
        content: 'Different signals for the same behavior = confusion.\nTalking over your signal weakens the visual.\nJumping to distance too soon stalls progress.\nOne signal = one značenje; glas dodajte tek nakon vizuala.',
        contentHr: 'Različiti znakovi za isto ponašanje = zbunjenost.\nGovorenje preko znaka slabi vizual.\nPrebrz prelazak na udaljenost usporava napredak.\nJedan znak = jedno značenje; glas dodajte tek nakon vizuala.'
      },
      {
        id: 8,
        title: '4-Week Plan & Goals',
        titleHr: 'Plan 4 tjedna i ciljevi',
        content: 'Week 1: Sit, Down, Stay (home).\nWeek 2: Come, Place (home + yard).\nWeek 3: Leave it, Quiet; add distance; start chaining.\nWeek 4: Generalize in 3 new locations.\nGoal: ≥80% response within 2 s at 3–5 m with moderate distractions.',
        contentHr: 'Tjedan 1: Sjedi, Lezi, Čekaj (dom).\nTjedan 2: Dođi, Mjesto (dom + dvorište).\nTjedan 3: Pusti/Ne diraj, Tiho; dodajte udaljenost; krenite s lančanjima.\nTjedan 4: Generalizirajte u 3 nova okruženja.\nCilj: ≥80% reakcija u 2 s na 3–5 m uz umjerene distrakcije.'
      }
    ]
  },
  'program-5': {
    id: 'program-5',
    title: 'Dealing with Long Transportation',
    titleHr: 'Kako se nositi s dugim putovanjima',
    screens: [
      {
        id: 1,
        title: 'Pre-Trip Conditioning (2–4 Weeks Out)',
        titleHr: 'Priprema prije puta (2–4 tjedna)',
        content: 'Make the carrier/crate a lounge: feed inside, scatter treats, short naps with door open → then briefly closed.\nVehicle desensitization: parked car (treats), engine on (treats), 2–5 min drives ending in something pleasant.\nFor trains/planes: low-volume sound exposure paired with food.',
        contentHr: 'Pretvorite transporter/boks u “dnevni boravak”: hranite unutra, raspršite poslastice, kratki drijemeži s otvorenim → pa kratko zatvorenim vratima.\nDesenzitizacija na vozilo: parkiran auto (poslastice), upaljen motor (poslastice), vožnje 2–5 min završene nečim ugodnim.\nZa vlak/avion: zvučna izloženost na tihoj razini uparena s hranom.'
      },
      {
        id: 2,
        title: 'Motion Sickness & Arousal',
        titleHr: 'Mučnina i pobuđenost u vožnji',
        content: 'Feed a lighter meal 3–4 h pre-travel; water as normal.\nCool, ventilated space; avoid strong scents.\nIf drool/vomit appears in training, speak to your vet about anti-nausea options—pair meds with positive experiences.',
        contentHr: 'Dajte lakši obrok 3–4 h prije putovanja; voda normalno.\nHladan, prozračen prostor; izbjegavajte jake mirise.\nAko se u treningu jave slinjenje/povraćanje, razgovarajte s veterinarom o anti-mučninskim opcijama—lijekove sparite s pozitivnim iskustvima.'
      },
      {
        id: 3,
        title: 'Travel Kit Checklist',
        titleHr: 'Popis za putni set',
        content: 'Carrier/crate (IATA for flights), spare bedding, harness + ID, long line, collapsible bowls, water, measured food, chews, poop bags, wipes, familiar-scent cloth, meds, vaccination docs, pet photo.',
        contentHr: 'Transporter/boks (IATA za letove), rezervna prostirka, orma + identifikacija, dugi povodnik, sklopive zdjelice, voda, odmjerena hrana, žvakalice, vrećice za izmet, maramice, krpa s poznatim mirisom, lijekovi, potvrde o cijepljenju, fotografija ljubimca.'
      },
      {
        id: 4,
        title: 'Day-Of Routine',
        titleHr: 'Rutina na dan putovanja',
        content: 'Exercise + sniff walk earlier to take the edge off (avoid frenzied play).\nCalm pack-up; no last-minute chaos.\nOffer a lick mat/chew during boarding or departure to promote relaxation.',
        contentHr: 'Ranije lagana tjelovježba + njuškajuća šetnja (izbjegavajte divlju igru).\nMiran raspored; bez zadnje-minute kaosa.\nPonudite prostirku za lizanje/žvakalicu tijekom ukrcaja ili polaska radi opuštanja.'
      },
      {
        id: 5,
        title: 'Car Travel Best Practices',
        titleHr: 'Najbolje prakse za vožnju autom',
        content: 'Secure with a crash-tested harness or fixed crate in the back seat.\nShade sun side; maintain airflow.\nBreaks every 2–3 h: potty, water, brief sniff.\nNever leave pets in warm cars.',
        contentHr: 'Osigurajte ljubimca sigurnosnim pojasom s testom sudara ili fiksnim boksom na stražnjem sjedalu.\nZasjenite sunčanu stranu; osigurajte strujanje zraka.\nPauze svaka 2–3 h: wc, voda, kratko njuškanje.\nNikad ne ostavljajte ljubimce u toplom autu.'
      },
      {
        id: 6,
        title: 'Train & Plane Tips',
        titleHr: 'Savjeti za vlak i avion',
        content: 'Carrier size: stand/turn/lie comfortably.\nPractice in-carrier settle daily (5–15 min).\nCheck airline rules (age, breed, paperwork). Arrive early; keep lines calm with a chew.\nAvoid sedatives unless vet-advised; focus on conditioning and mild aids if needed.',
        contentHr: 'Veličina transportera: stajanje/okret/leži udobno.\nVježbajte smirenje u transporteru dnevno (5–15 min).\nProvjerite pravila aviokompanije (dob, pasmine, dokumenti). Dođite ranije; redove premostite žvakalicom.\nIzbjegavajte sedative osim po savjetu veterinara; fokus na uvjetovanje i blagu potporu po potrebi.'
      },
      {
        id: 7,
        title: 'Destination Decompression',
        titleHr: 'Dekompresija na odredištu',
        content: 'Start in a quiet room: bed, water, chew, litter box (cats) or potty plan (dogs).\nFirst walk = scent tour, not obedience drill.\nKeep the first evening low-stimulus.',
        contentHr: 'Počnite u mirnoj sobi: krevet, voda, žvakalica, pijesak (mačke) ili plan za nuždu (psi).\nPrva šetnja = njuškalački obilazak, ne poslušnost.\nPrvu večer držite s malo podražaja.'
      },
      {
        id: 8,
        title: 'Special Cases & Metrics',
        titleHr: 'Posebni slučajevi i mjerenja',
        content: 'Anxious travelers: micro-steps, more chew time, white noise, partial crate cover.\nMultiple pets: separate secured spaces.\nSuccess markers: settles within 10–15 min of movement, accepts treats/chew, steady breathing, minimal vocalizing on 3 of 4 legs.',
        contentHr: 'Anksiozni putnici: mikro-koraci, više vremena sa žvakalicom, bijeli šum, djelomično prekrivanje boksa.\nViše ljubimaca: odvojeni i osigurani prostori.\nPokazatelji uspjeha: smirivanje u 10–15 min od kretanja, prihvaća poslastice/žvakalicu, ujednačeno disanje, minimalno vokaliziranje u 3 od 4 dionice.'
      }
    ]
  }
};