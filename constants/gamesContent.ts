export interface GameScreen {
  id: number;
  title: string;
  titleHr: string;
  content: string;
  contentHr: string;
}

export interface GamesContent {
  id: string;
  title: string;
  titleHr: string;
  screens: GameScreen[];
}

export const GAMES_CONTENT: Record<string, GamesContent> = {
  'game-1': {
    id: 'game-1',
    title: 'Pick the Toy',
    titleHr: 'Odaberi igračku',
    screens: [
      { id: 1, title: 'What This Game Builds', titleHr: 'Što ova igra razvija', content: 'Object discrimination, impulse control, focus, clean retrieves, and tidy-up routines.\n\nGreat for rainy days and mental fatigue.\n\nSession length: 3–5 minutes, 1–3×/day.', contentHr: 'Razlikovanje predmeta, samokontrola, fokus, čisto donošenje te rutine pospremanja.\n\nOdlično za kišne dane i mentalni umor.\n\nTrajanje sesije: 3–5 minuta, 1–3× dnevno.' },
      { id: 2, title: 'Equipment & Setup', titleHr: 'Oprema i priprema', content: '• 2–5 različitih igračaka (teksture/oblici)\n• Poslastice ili kratka igra kao nagrada\n• Po želji košara za igračke\n\nName a single toy first (e.g., “Fox”).', contentHr: '• 2–5 različitih igračaka (različite teksture/oblici)\n• Poslastice ili kratka igra kao nagrada\n• Po želji košara za igračke\n\nPrvo imenujte jednu igračku (npr. “Lija”).' },
      { id: 3, title: 'Phase 1 — Single Choice', titleHr: 'Faza 1 — Jedan izbor', content: 'Show Toy A → play 5–10 s → end (“All done”).\nPlace Toy A on floor among neutral items. Cue: “Get Fox!”.\nMark (“Yes!”) when dog touches/picks it → pay big.\nRepeat 5–7 reps.', contentHr: 'Pokažite Igračku A → igrajte 5–10 s → završite (“Dosta”).\nStavite Igračku A na pod među neutralne predmete. Znak: “Uzmi Liju!”.\nOznačite (“Da!”) kad pas dotakne/uzme → velika nagrada.\nPonovite 5–7 puta.' },
      { id: 4, title: 'Phase 2 — Add a Decoy', titleHr: 'Faza 2 — Dodajte mamac', content: 'Add Toy B 1–2 m od A. Cue: “Get Fox!”.\nCorrect choice → party. Wrong → neutral reset, make it easier.\nShuffle positions each rep. Progress to 3–5 toys.', contentHr: 'Dodajte Igračku B 1–2 m od A. Znak: “Uzmi Liju!”.\nIspravno → slavlje. Pogrešno → miran reset, olakšajte.\nMijenjajte položaje svaku ponovnu. Napredujte na 3–5 igračaka.' },
      { id: 5, title: 'Delivery & Distance', titleHr: 'Donošenje i udaljenost', content: 'Add “Bring it” → “Drop/Give”. Pay generously for clean hand-offs.\nIncrease send distance to 2–3 m, then from another room.\nGoal: quick commit, clean delivery.', contentHr: 'Dodajte “Donesi” → “Pusti/Daj”. Velikodušno nagradite čistu predaju.\nPovećajte udaljenost slanja na 2–3 m, zatim iz druge prostorije.\nCilj: brz odabir, čista predaja.' },
      { id: 6, title: 'Make It Easier / Harder', titleHr: 'Olakšajte / Otežajte', content: 'Easier: use favorite toy as target; use dull decoys.\nHarder: more toys; category cues (“ball”, “rope”); send to basket; add time pressure (3–2–1).', contentHr: 'Lakše: koristite omiljenu igračku kao cilj; dosadne mamce.\nTeže: više igračaka; kategorije (“lopta”, “užad”); slanje u košaru; vremenski pritisak (3–2–1).' },
      { id: 7, title: 'Safety & Troubleshooting', titleHr: 'Sigurnost i rješavanje problema', content: 'Guarding? Use trade-up and short reps.\nRandom picking? Return to single-toy sessions.\nOver-arousal? Cap play at 5–10 s; insert calm breaks.', contentHr: 'Čuvanje resursa? Koristite zamjenu za bolju nagradu i kratke serije.\nNasumičan odabir? Vratite se na sesije s jednom igračkom.\nPreuzbuđenost? Ograničite igru na 5–10 s; ubacite mirne pauze.' },
      { id: 8, title: 'Progress & Goals', titleHr: 'Napredak i ciljevi', content: 'Targets:\n• ≥80% točan odabir s 3 igračake u 3 prostorije\n• Latencija ≤2 s do odabira\n• “Drop” u 1 s na znak\nLog wins daily.', contentHr: 'Ciljevi:\n• ≥80% točnih odabira s 3 igračke u 3 prostorije\n• Latencija ≤2 s do odabira\n• “Pusti” u 1 s na znak\nBilježite uspjehe dnevno.' }
    ]
  },
  'game-2': {
    id: 'game-2',
    title: 'Cup Game (Shell Game)',
    titleHr: 'Igra s čašama (Školjke)',
    screens: [
      { id: 1, title: 'What This Game Builds', titleHr: 'Što ova igra razvija', content: 'Nosework, problem-solving, persistence, calm focus, impulse control.\n\nPerfect “quiet brain” game.\n\nSession: 2–4 minutes.', contentHr: 'Rad s nosom, rješavanje problema, upornost, miran fokus, samokontrola.\n\nSavršena “tiha” mentalna igra.\n\nSesija: 2–4 minute.' },
      { id: 2, title: 'Equipment', titleHr: 'Oprema', content: '• 2–3 neprozirne čaše (papir/silikon)\n• Male mirisne poslastice ili sitna igračka\n• Ravan stol ili podloga', contentHr: '• 2–3 neprozirne čaše (papir/silikon)\n• Male mirisne poslastice ili sitna igračka\n• Ravan stol ili podloga' },
      { id: 3, title: 'Phase 1 — One Cup', titleHr: 'Faza 1 — Jedna čaša', content: 'Pokažite poslasticu → stavite ispod Čaše A dok pas gleda.\nZnak: “Nađi!”.\nIndikacija nosom/poljubac čaše → podignite čašu → uzme nagradu.\n5–6 ponavljanja.', contentHr: 'Pokažite poslasticu → stavite ispod Čaše A dok pas gleda.\nZnak: “Nađi!”.\nDodir nosom/indikacija → podignite čašu → pas uzme nagradu.\n5–6 ponavljanja.' },
      { id: 4, title: 'Phase 2 — Two Cups', titleHr: 'Faza 2 — Dvije čaše', content: 'Postavite A (s poslasticom) i B (prazno). Minimalno miješajte (polako).\nIspravno → nagrada. Pogrešno → pokažite praznu, reset.\nPostupno ubrzajte miješanje.', contentHr: 'Postavite A (s poslasticom) i B (prazno). Minimalno miješajte (polako).\nIspravno → nagrada. Pogrešno → pokažite praznu, reset.\nPostupno ubrzajte miješanje.' },
      { id: 5, title: 'Phase 3 — Three Cups & Scent', titleHr: 'Faza 3 — Tri čaše i miris', content: 'Dodajte treću čašu. Povremeno započnite s psom okrenutim leđima da nos vodi odluku.\nFormalizirajte indikaciju: nos → kratko sjedi.', contentHr: 'Dodajte treću čašu. Povremeno počnite s psom okrenutim leđima da nos vodi odluku.\nFormalizirajte indikaciju: dodir nosom → kratko sjedi.' },
      { id: 6, title: 'Make It Easier / Harder', titleHr: 'Olakšajte / Otežajte', content: 'Easier: malo odignite ispravnu čašu (vent mirisa), smrdljivija nagrada.\nHarder: veća udaljenost; brže miješanje; “prazna runda” (nema poslastice — platite pravilnu indikaciju).', contentHr: 'Lakše: malo odignite ispravnu čašu (više mirisa), intenzivnija poslastica.\nTeže: veća udaljenost; brže miješanje; “prazna runda” (nema poslastice — nagradite pravilnu indikaciju).' },
      { id: 7, title: 'Safety & Troubleshooting', titleHr: 'Sigurnost i rješavanje problema', content: 'Ne dopuštajte žvakanje čaša; plaćajte dodir nosom, ne šapom.\nAko pas nagađa, usporite i dopustite gledanje postavljanja, pa kasnije sakrijte.\nKod čuvanja resursa: više malih zalogaja, brzi reset.', contentHr: 'Ne dopustite žvakanje čaša; nagrađujte dodir nosom, ne šapom.\nAko pas nagađa, usporite i dopustite promatranje postavljanja, pa kasnije sakrijte.\nAko čuva resurse: više malih zalogaja, brzi reset.' },
      { id: 8, title: 'Progress & Goals', titleHr: 'Napredak i ciljevi', content: 'Cilj:\n• ≥80% točno s 3 čaše bez ruku iznad\n• Mirna indikacija (nos + sjedi) u 3 s od otpuštanja\nVodite kratki dnevnik uspješnosti.', contentHr: 'Cilj:\n• ≥80% točno s 3 čaše bez ruku iznad\n• Mirna indikacija (nos + sjedi) u 3 s od otpuštanja\nVodite kratki dnevnik uspješnosti.' }
    ]
  },
  'game-3': {
    id: 'game-3',
    title: 'Find the Treats',
    titleHr: 'Pronađi poslastice',
    screens: [
      { id: 1, title: 'What This Game Builds', titleHr: 'Što ova igra razvija', content: 'Sniffing skills, decompression, independence, problem-solving, and confidence.\n\nGreat daily brain break for anxious or high-energy dogs.', contentHr: 'Vještine njuškanja, opuštanje, samostalnost, rješavanje problema i samopouzdanje.\n\nOdlična dnevna “mentalna pauza” za anksiozne ili energične pse.' },
      { id: 2, title: 'Equipment & Space', titleHr: 'Oprema i prostor', content: '• 10–30 sitnih komadića hrane/kibble\n• Snuffle mat, kalup za muffine + loptice, kutije, ručnik (po želji)\n• Sigurna zona bez opasnih predmeta', contentHr: '• 10–30 sitnih komadića hrane/kuglica\n• Njuškalo (snuffle mat), kalup za muffine + loptice, kutije, ručnik (po želji)\n• Siguran prostor bez opasnih predmeta' },
      { id: 3, title: 'Indoors — Start Easy', titleHr: 'U zatvorenom — lako za početak', content: 'Cue “Search!” i raspršite 5–10 komada po vidljivom području.\nZatim skrivajte iza nogu stolice, ispod krpice, uz rub tepiha.\nPas može gledati postavljanje prvih nekoliko rundi.', contentHr: 'Znak “Traži!” i raspršite 5–10 komada po vidljivom području.\nZatim skrivajte iza nogu stolice, ispod krpice, uz rub tepiha.\nPas može gledati prvih nekoliko postavljanja.' },
      { id: 4, title: 'Indoors — Build Complexity', titleHr: 'U zatvorenom — povećajte složenost', content: 'Držite psa u drugoj sobi dok postavljate.\nViše prostorija, 60–90 s po sobi.\nDodajte “vertical” skrivanja na stabilne, niske površine (bez kablova).', contentHr: 'Držite psa u drugoj sobi dok postavljate.\nViše prostorija, 60–90 s po sobi.\nDodajte “vertikalna” skrivanja na stabilne, niske površine (bez kablova).' },
      { id: 5, title: 'Outdoors — Simple to Smart', titleHr: 'Na otvorenom — od jednostavnog do pametnog', content: 'Kratka trava ili čisti patio: raspršite 10–15 komada.\nTrag: svaka 1–2 stope do male “jackpot” hrpice.\nPrirodne prepreke: posude, panjevi, kamenje (provjerite insekte).', contentHr: 'Kratka trava ili čisti pod: raspršite 10–15 komada.\nTrag: svakih 1–2 koraka do male “jackpot” hrpice.\nPrirodne prepreke: posude, panjevi, kamenje (provjerite insekte).' },
      { id: 6, title: 'Make It Easier / Harder', titleHr: 'Olakšajte / Otežajte', content: 'Easier: mirisnije poslastice, očite lokacije, pas gleda postavljanje.\nHarder: pas čeka izvan vidokruga; koristite perforirane posudice sa slabim izvorom mirisa; odgoda otpuštanja 10 s.', contentHr: 'Lakše: mirisnije poslastice, očita mjesta, pas promatra postavljanje.\nTeže: pas čeka izvan vidokruga; koristite perforirane posudice sa slabim mirisom; odgodite otpuštanje 10 s.' },
      { id: 7, title: 'Safety & Troubleshooting', titleHr: 'Sigurnost i rješavanje problema', content: 'Izbjegavajte opasne namirnice i rizična mjesta.\nGuta prebrzo? Manje, veće komade ili nagradu dajte iz ruke na mjestu pronalaska.\nPreuzbuđen? Umetnite 20–30 s pauze na prostirci između rundi.', contentHr: 'Izbjegavajte opasne namirnice i rizična mjesta.\nPrebrzo guta? Dajte manje, veće komade ili nagradu iz ruke na mjestu pronalaska.\nPreuzbuđenost? Umetnite 20–30 s pauze na prostirci između rundi.' },
      { id: 8, title: 'Progress & Goals', titleHr: 'Napredak i ciljevi', content: 'Mjerite:\n• Stalnu angažiranost bez frustracije\n• Brz povrat u mirno stanje u 60–90 s nakon igre\n• Teža skrivanja uz održan fokus\nNapredujte kad su uspjesi stabilni 2–3 dana.', contentHr: 'Mjerite:\n• Stalnu angažiranost bez frustracije\n• Povrat u mir u 60–90 s nakon igre\n• Teža skrivanja uz održan fokus\nNapredujte kada je uspjeh stabilan 2–3 dana.' }
    ]
  },
  'game-4': {
    id: 'game-4',
    title: 'Choose the Right Hand',
    titleHr: 'Odaberi pravu ruku',
    screens: [
      { id: 1, title: 'What This Game Builds', titleHr: 'Što ova igra razvija', content: 'Scent targeting, impulse control, gentle manners with hands, optional left/right labels.\n\nPerfect café-wait game.\n\nSession: 1–3 minutes.', contentHr: 'Ciljano traženje mirisa, samokontrola, nježno ponašanje oko ruku, po želji učenje lijevo/desno.\n\nSavršena igra dok čekate u kafiću.\n\nSesija: 1–3 minute.' },
      { id: 2, title: 'Setup', titleHr: 'Priprema', content: '• Mala mirisna poslastica ili sitna igračka\n• Dvije zatvorene šake na visini prsa, 20–30 cm razmak\n• Jasna pravila: vrijedi samo dodir nosom', contentHr: '• Mala mirisna poslastica ili sitna igračka\n• Dvije zatvorene šake u visini prsa, 20–30 cm razmak\n• Jasno pravilo: vrijedi samo dodir nosom' },
      { id: 3, title: 'Phase 1 — Loaded Hands', titleHr: 'Faza 1 — Napunjene ruke', content: 'Sakrijte poslasticu u jednu šaku (skriveno).\nPrikažite obje šake. Znak: “Koja?”.\nIspravan dodir nosom → označite → otvorite ruku → nagrada.\nPogrešno? Otvorite praznu ruku (bez drame), reset.', contentHr: 'Sakrijte poslasticu u jednu šaku (skriveno).\nPrikažite obje šake. Znak: “Koja?”.\nIspravan dodir nosom → označite → otvorite ruku → nagrada.\nPogrešno? Otvorite praznu ruku (bez drame), reset.' },
      { id: 4, title: 'Manners Rule', titleHr: 'Pravilo pristojnosti', content: 'Samo nos vrijedi. Ako šapa/ustima → zamrznite ruke 2 s, bez komentara.\nKad dođe nježan nosni dodir → označite i nagradite.\nU 3–4 runde većina pasa prelazi na nježan “boop”.', contentHr: 'Vrijedi samo nos. Ako šapa/usta → zamrznite ruke 2 s, bez komentara.\nKad dođe nježan dodir nosom → označite i nagradite.\nU 3–4 runde većina pasa pređe na nježan “boop”.' },
      { id: 5, title: 'Add Labels (Optional)', titleHr: 'Dodajte oznake (po želji)', content: 'Počnite govoriti “Lijevo?” ili “Desno?” djelić sekunde prije predstavljanja ruku.\nKasnije prezentirajte ruke istovremeno i mjerite točnost.', contentHr: 'Počnite govoriti “Lijevo?” ili “Desno?” djelić sekunde prije predstavljanja ruku.\nKasnije prezentirajte ruke istovremeno i mjerite točnost.' },
      { id: 6, title: 'Make It Easier / Harder', titleHr: 'Olakšajte / Otežajte', content: 'Easier: približite ispravnu ruku; lagano odškrinite (više mirisa).\nHarder: veći razmak; ruke iza leđa pa naprijed; dodajte “Čekaj” dok ne kažete “Izaberi!”.', contentHr: 'Lakše: približite ispravnu ruku; lagano odškrinite (više mirisa).\nTeže: veći razmak; ruke iza leđa pa naprijed; dodajte “Čekaj” dok ne kažete “Biraj!”.' },
      { id: 7, title: 'Variations & Troubleshooting', titleHr: 'Varijacije i rješavanje problema', content: 'Partner igra s više osoba; igračka umjesto poslastice (nagrada = 3–5 s igre).\nPaw-slappers: naučite “target” nosom na dlan, zatim se vratite igri.\nFrustracija? Povećajte postotak lakih pobjeda 1 min.', contentHr: 'Igra s partnerom (više osoba); igračka umjesto poslastice (nagrada = 3–5 s igre).\nAko pas udara šapom: naučite “target” nosom na dlan, pa se vratite igri.\nFrustracija? Povećajte udio lakih pobjeda 1 min.' },
      { id: 8, title: 'Progress & Goals', titleHr: 'Napredak i ciljevi', content: 'Ciljevi:\n• 8/10 točnih izbora u 3 kratke serije\n• Bez šapama/grickanja u zadnjih 10 pon.\n• (Opcionalno) ≥70% točnosti na “Lijevo/Desno”.\nZavršite 30–60 s smirivanja na prostirci.', contentHr: 'Ciljevi:\n• 8/10 točnih izbora u 3 kratke serije\n• Bez šapa/grickanja u zadnjih 10 ponavljanja\n• (Opcionalno) ≥70% točnosti na “Lijevo/Desno”.\nZavršite s 30–60 s smirivanja na prostirci.' }
    ]
  }
};