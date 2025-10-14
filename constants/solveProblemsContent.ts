export interface ProblemSolvingScreen {
  id: number;
  title: string;
  titleHr: string;
  content: string;
  contentHr: string;
}

export interface ProblemSolvingContent {
  id: string;
  title: string;
  titleHr: string;
  screens: ProblemSolvingScreen[];
}

export const PROBLEMSOLVING_CONTENT: Record<string, ProblemSolvingContent> = {
  'prog-pulling': {
    id: 'prog-pulling',
    title: 'Stop Your Dog from Pulling',
    titleHr: 'Zaustavite povlačenje na povodniku',
    screens: [
      { id: 1, title: 'Why Dogs Pull', titleHr: 'Zašto psi vuku', content: 'Dogs walk faster than we do and pulling has worked before — so they repeat it.\nOverarousal, rehearsed habits, and exciting environments fuel the problem.\nGoal: teach “loose leash = progress”, “tension = stop”.', contentHr: 'Psi hodaju brže od nas i povlačenje je prije “radilo” — zato ga ponavljaju.\nPretjerano uzbuđenje, uvježbane navike i uzbudljivo okruženje hrane problem.\nCilj: naučiti “labav povodnik = idemo”, “zategnuto = stajemo”.' },
      { id: 2, title: 'Gear That Helps (Not Hurts)', titleHr: 'Oprema koja pomaže (ne šteti)', content: 'Front-clip harness or head halter can give leverage.\nStandard 1.8–2 m leash; avoid retractables while training.\nRewards in a pouch; mark fast re-alignments.\nNever rely on gear alone — training does the change.', contentHr: 'Prednje orme (front-clip) ili oglavnik daju vam polugu.\nStandardni povodnik 1,8–2 m; izbjegavajte flexi u treningu.\nPoslastice pri ruci; označite brza poravnanja.\nSama oprema ne mijenja ponašanje — mijenja ga trening.' },
      { id: 3, title: 'Core Rule: Stop on Tension', titleHr: 'Temeljno pravilo: stani na zatezanju', content: 'Hold leash in a “J”.\nDog forges → you stop, silent and still.\nLeash goes slack → “Yes!” → move forward 2–3 steps.\nRepeat every time; pulling must stop working.', contentHr: 'Držite povodnik u obliku “J”.\nPas povuče → stanete, mirno i tiho.\nPovodnik se opusti → “Da!” → 2–3 koraka naprijed.\nPonavljajte uvijek; povlačenje mora prestati “raditi”.' },
      { id: 4, title: 'Build the Reward Zone', titleHr: 'Izgradite zonu nagrade', content: 'Pay at your thigh to create a “magnet zone”.\nMark check-ins and 2–3 consecutive loose steps.\nLayer in sits at stops and before crossings to reset arousal.', contentHr: 'Nagrađujte uz bedro da stvorite “magnet zonu”.\nOznačite provjere pogleda i 2–3 uzastopna labava koraka.\nDodajte “sjedi” na zaustavljanjima i prije prijelaza za reset pobuđenosti.' },
      { id: 5, title: 'Turns, Patterns, Surprises', titleHr: 'Okreti, obrasci, iznenađenja', content: 'Random 90°/180° turns recapture attention without yanking.\nUse “Let’s go!” before you turn; pay the quick follow.\nPattern games: 3 steps forward → sit → treat → release.', contentHr: 'Nasumični okreti 90°/180° vraćaju pažnju bez trzanja.\nKoristite “Idemo!” prije okreta; platite brzo praćenje.\nObrasci: 3 koraka naprijed → sjedi → poslastica → otpust.' },
      { id: 6, title: 'Proof in Real Environments', titleHr: 'Učvršćivanje u stvarnom okruženju', content: 'Progression: quiet street → busier park → near dogs.\nChange one variable at a time (distance, duration, distractions).\nIf the dog “redlines”, step away, do a few focus reps, re-approach.', contentHr: 'Napredovanje: mirna ulica → življi park → blizu pasa.\nMijenjajte jednu varijablu odjednom (udaljenost, trajanje, distrakcije).\nAko “pregori”, odmaknite se, napravite nekoliko vježbi fokusa, ponovno priđite.' },
      { id: 7, title: 'Troubleshooting', titleHr: 'Rješavanje problema', content: 'Sniffing stops the walk? Trade: “Find it!” scatter.\nReactivity? Increase distance, use “Watch me” + food.\nOwner speed too slow? Take shorter, more frequent sessions.', contentHr: 'Njuškanje prekida hod? Zamijenite: “Traži!” rasipne poslastice.\nReaktivnost? Povećajte udaljenost, “Gledaj me” + hrana.\nVaša brzina spora? Kraće i češće sesije.' },
      { id: 8, title: 'Benchmarks & Maintenance', titleHr: 'Pokazatelji i održavanje', content: 'Goal: 20–30 loose-leash steps in 3 places, 8/10 trials.\nLatency: re-align within 2 s after cue.\nMaintain by paying random check-ins and calm sits at crossings.', contentHr: 'Cilj: 20–30 koraka s labavim povodnikom na 3 mjesta, 8/10.\nLatencija: poravnanje u 2 s nakon znaka.\nOdržavajte nasumičnim nagradama za provjere pogleda i mirna “sjedi” na prijelazima.' }
    ]
  },

  'prog-chewing': {
    id: 'prog-chewing',
    title: 'End Destructive Chewing',
    titleHr: 'Zaustavite destruktivno žvakanje',
    screens: [
      { id: 1, title: 'Why Dogs Chew', titleHr: 'Zašto psi žvaču', content: 'Chewing soothes, relieves stress, and cures boredom.\nPuppies teethe; adolescents seek novelty.\nGoal: meet the need, protect the home, teach choices.', contentHr: 'Žvakanje umiruje, smanjuje stres i dosadu.\nŠtenci mijenjaju zube; adolescenti traže novost.\nCilj: zadovoljiti potrebu, zaštititi dom, naučiti odabire.' },
      { id: 2, title: 'Management First', titleHr: 'Prvo upravljanje', content: 'Puppy-proof rooms; pick up shoes/remotes.\nUse crates, pens, baby gates for downtime.\nClose doors; block access during “zoomies”.', contentHr: 'Osigurajte prostor; sklonite cipele/daljince.\nBoks, ogradice, dječja vrata za mirna razdoblja.\nZatvorite vrata; blokirajte pristup za vrijeme “ludovanja”.' },
      { id: 3, title: 'Provide Legal Chews', titleHr: 'Ponudite “legalne” žvakalice', content: 'Match textures: plush, rope, rubber, nylon (supervise), frozen Kongs/Toppls.\nRotate toys every 2–3 days for novelty.\nSchedule daily chew time after walks/meals.', contentHr: 'Uskladite teksture: pliš, uže, guma, najlon (uz nadzor), zamrznuti Kong/Toppl.\nRotirajte igračke svaka 2–3 dana radi novosti.\nUvedite dnevno “vrijeme žvakanja” nakon šetnje/obroka.' },
      { id: 4, title: 'Interrupt & Redirect', titleHr: 'Prekinite i preusmjerite', content: 'Catch in the act → calm “Ah-ah/Leave it” → remove item → immediately offer chew → mark when they engage.\nPay choices, not scold mistakes.', contentHr: 'Uočite u trenutku → mirno “Ah-ah/Ne diraj” → maknite predmet → odmah ponudite žvakalicu → označite kad je prihvati.\nNagrađujte odabir, ne grditi pogrešku.' },
      { id: 5, title: 'Make Furniture Unattractive', titleHr: 'Učinite namještaj neprivlačnim', content: 'Use safe deterrents: bitter apple/citrus spray, diluted vinegar on legs/edges.\nProtect cords with covers; tidy laundry and bins.', contentHr: 'Koristite sigurna sredstva: gorki sprej/citrus, razrijeđeni ocat na nogama/rubovima.\nZaštitite kabele, pospremite rublje i kante.' },
      { id: 6, title: 'Satisfy the Brain', titleHr: 'Zadovoljite mozak', content: 'Add sniff walks, puzzle feeders, training games.\nA tired mind chews less; short sessions beat marathons.', contentHr: 'Dodajte njuškajuće šetnje, puzzle, trening igre.\nUmoran um manje žvače; kratke sesije su bolje od maratona.' },
      { id: 7, title: 'Special Cases', titleHr: 'Posebni slučajevi', content: 'Teething pups: freeze wet cloth in twists.\nSeparation-related chewing: film alone-time; address anxiety first.\nRule out pain/dental issues with vet if sudden onset.', contentHr: 'Štenci: zamrznite mokru krpu u zavojima.\nŽvakanje pri samoći: snimite odsutnost; prvo rješavajte anksioznost.\nAko je iznenadno, provjerite zube/bol kod veterinara.' },
      { id: 8, title: 'Benchmarks', titleHr: 'Pokazatelji', content: '1–2 weeks: 80% of chewing on legal items.\nZero access to high-value furniture for 30 days.\nChew routine: 20–40 min/day split into 2–3 blocks.', contentHr: '1–2 tjedna: 80% žvakanja na dopuštenim stvarima.\nNulti pristup vrijednom namještaju 30 dana.\nRutina žvakanja: 20–40 min/dan u 2–3 bloka.' }
    ]
  },

  'prog-biteplay': {
    id: 'prog-biteplay',
    title: 'Stop Your Dog from Biting While Playing',
    titleHr: 'Zaustavite grickanje tijekom igre',
    screens: [
      { id: 1, title: 'Mouthing vs. Biting', titleHr: 'Grickanje vs. ugriz', content: 'Exploratory mouthing is common; hard bites are unsafe.\nTeach bite inhibition: gentle mouth only.\nPlan: rules of play + outlets + calm breaks.', contentHr: 'Istraživačko grickanje je uobičajeno; jaki ugrizi su nesigurni.\nUčite inhibiciju ugriza: samo nježna usta.\nPlan: pravila igre + ventili + mirne pauze.' },
      { id: 2, title: 'Set Play Rules', titleHr: 'Postavite pravila igre', content: 'No teeth on skin/clothes.\nHands deliver toys, not targets.\nUse long tug toys; avoid small items near fingers.', contentHr: 'Nema zubi na koži/odjeći.\nRuke daju igračke, nisu meta.\nKoristite dugačke igračke za potezanje; izbjegavajte male uz prste.' },
      { id: 3, title: 'Teach “Take it/Drop it”', titleHr: 'Učite “Uzmi/Pusti”', content: 'Start every game with “Take it”.\nEnd/restart with “Drop it” → reward → game resumes.\nGames become training, not chaos.', contentHr: 'Svaku igru započnite s “Uzmi”.\nZavršite/ponovno pokrenite s “Pusti” → nagrada → igra se nastavlja.\nIgre postaju trening, ne kaos.' },
      { id: 4, title: 'Yelp/Stop/Reset', titleHr: 'Signal/Stop/Reset', content: 'Teeth touch skin → short “Ouch!” → immediately drop toy and turn away 5–10 s.\nResume when calm. Consistency teaches softness.', contentHr: 'Zubi dotaknu kožu → kratko “Au!” → odmah spustite igračku i okrenite se 5–10 s.\nNastavite kad je smiren. Dosljednost uči nježnosti.' },
      { id: 5, title: 'Arousal Breaks', titleHr: 'Pauze za smirenje', content: 'Insert “Sit/Down” and 10–20 s breaks.\nIf zoomy/biting escalates, end session and provide chew.', contentHr: 'Ubacite “Sjedi/Lezi” i pauze 10–20 s.\nAko se uzbuđenje/ugrizi pojačaju, završite i dajte žvakalicu.' },
      { id: 6, title: 'Kids & Guests', titleHr: 'Djeca i gosti', content: 'Supervise always; use gates.\nTeach kids: stand still, hands to chest, offer toys not fingers.', contentHr: 'Uvijek nadzirite; koristite prepreke.\nNaučite djecu: mirno stoj, ruke na prsa, nudi igračku, ne prste.' },
      { id: 7, title: 'Enrichment Matters', titleHr: 'Obogaćivanje je ključno', content: 'Sniff walks and puzzle feeders reduce grabby energy.\nPractice calm greetings; reward four-on-the-floor.', contentHr: 'Njuškajuće šetnje i puzzle smanjuju “hvatljivu” energiju.\nVježbajte mirne pozdrave; nagradite sve četiri šape na podu.' },
      { id: 8, title: 'Benchmarks', titleHr: 'Pokazatelji', content: 'Within 2 weeks: mouth pressure < gentle, <1 incident per day.\nDog pauses play on cue and resumes softly 8/10 times.', contentHr: 'U 2 tjedna: pritisak usta = blag, <1 incident dnevno.\nPas pauzira igru na znak i nastavlja nježno 8/10 puta.' }
    ]
  },

  'prog-barking-constant': {
    id: 'prog-barking-constant',
    title: 'Stop Your Dog from Constant Barking',
    titleHr: 'Zaustavite stalno lajanje',
    screens: [
      { id: 1, title: 'Know the Why', titleHr: 'Shvatite zašto', content: 'Alert, demand, boredom, anxiety, attention — each needs a different fix.\nObserve time, trigger, payoff.\nRemove the reward loop, teach alternatives.', contentHr: 'Upozorenje, zahtjev, dosada, anksioznost, pažnja — svako treba drugačiji pristup.\nPromatrajte vrijeme, okidač, “isplatu”.\nUklonite nagradnu petlju, naučite alternative.' },
      { id: 2, title: 'Manage the Environment', titleHr: 'Upravljajte okruženjem', content: 'Block window perches; add white noise.\nIncrease distance from triggers; cover crates partially.\nUse calming enrichment before known trigger times.', contentHr: 'Blokirajte pogled s prozora; bijeli šum.\nPovećajte udaljenost od okidača; djelomično prekrijte boks.\nDodajte umirujuće aktivnosti prije očekivanih okidača.' },
      { id: 3, title: 'Teach “Quiet” + Reinforce Calm', titleHr: 'Učite “Tiho” + pojačajte mir', content: 'Catch a 1 s pause → mark → say “Quiet” → reward.\nBuild to 3–5 s pauses; then add mild knocks and footsteps.', contentHr: 'Uočite pauzu 1 s → označite → recite “Tiho” → nagrada.\nGradite do 3–5 s; zatim dodajte blago kucanje i korake.' },
      { id: 4, title: 'Give a Job: Place/Find It', titleHr: 'Dajte zadatak: Mjesto/Traži', content: 'On triggers, cue Place or scatter “Find it”.\nMouth busy, brain engaged = less barking.', contentHr: 'Na okidače dajte “Mjesto” ili rasipne “Traži”.\nZauzsta usta, uključen mozak = manje lajanja.' },
      { id: 5, title: 'Ignore Demand, Reward Silence', titleHr: 'Ignorirajte zahtjev, nagradite tišinu', content: 'Don’t look/talk/touch during demand barks.\nReward first quiet seconds with food/play/attention.\nConsistency beats volume.', contentHr: 'Ne gledajte/ne pričajte/ne dirajte tijekom zahtjevnog lajanja.\nNagradite prve tihe sekunde hranom/igrom/pažnjom.\nDosljednost pobjeđuje glasnoću.' },
      { id: 6, title: 'Alone-Time Barking', titleHr: 'Lajanje u samoći', content: 'Film departures; treat separation if present.\nStart tiny absences with enrichment + white noise.\nIncrease duration only when calm.', contentHr: 'Snimite odlaske; po potrebi rješavajte separacijsku tjeskobu.\nKrenite s kratkim izostancima uz obogaćivanje + bijeli šum.\nTrajanje povećavajte samo kad je miran.' },
      { id: 7, title: 'Daily Plan', titleHr: 'Dnevni plan', content: 'AM sniff walk + puzzle feeder.\nMidday training 5–10 min (Quiet/Place).\nEvening decompression and calm play; earlier bedtime.', contentHr: 'Jutarnja njuškajuća šetnja + puzzle.\nU podne 5–10 min trening (Tiho/Mjesto).\nNavečer smirujuća igra; raniji odlazak na spavanje.' },
      { id: 8, title: 'Benchmarks', titleHr: 'Pokazatelji', content: 'Target: 50% reduction in week 1; 75% by week 3.\n“Quiet” latency ≤2 s in 3 contexts, 8/10 trials.', contentHr: 'Cilj: 50% manje u 1. tjednu; 75% do 3. tjedna.\nLatencija “Tiho” ≤2 s u 3 konteksta, 8/10 pokušaja.' }
    ]
  },

  'prog-no-bark-camp': {
    id: 'prog-no-bark-camp',
    title: 'No Bark Training Camp',
    titleHr: 'Kamp bez lajanja',
    screens: [
      { id: 1, title: 'Camp Overview', titleHr: 'Pregled kampa', content: '7-day plan to reset barking habits.\nDaily: management + skill + exposure + log.\nKeep sessions short; end on success.', contentHr: '7-dnevni plan za reset navika lajanja.\nSvaki dan: upravljanje + vještina + izlaganje + bilješke.\nSesije kratke; završite uspjehom.' },
      { id: 2, title: 'Day 1–2: Foundations', titleHr: 'Dan 1–2: Temelji', content: 'Install management (windows, noise).\nTeach “Quiet” on natural pauses.\nIntroduce Place with 5–10 s relax bouts.', contentHr: 'Postavite upravljanje (prozori, šumovi).\nUčite “Tiho” na prirodnim pauzama.\nUvedite Mjesto s 5–10 s smirivanja.' },
      { id: 3, title: 'Day 3: Distance to Triggers', titleHr: 'Dan 3: Udaljenost od okidača', content: 'Work at threshold where dog can take food.\nTrigger appears → Watch me → Quiet → reward.\nLog distance where success is easy.', contentHr: 'Radite na razini gdje pas uzima hranu.\nOkidač se pojavi → Gledaj me → Tiho → nagrada.\nBilježite udaljenost uspjeha.' },
      { id: 4, title: 'Day 4: Doorbell Protocol', titleHr: 'Dan 4: Protokol zvona', content: 'Record bell on phone; start at low volume.\nBell → Place → reward calm → release.\nAdd real knocks later.', contentHr: 'Snimite zvono na mobitel; krenite s tihim volumenom.\nZvono → Mjesto → nagrada za mir → otpust.\nKasnije dodajte pravo kucanje.' },
      { id: 5, title: 'Day 5: Window & Yard', titleHr: 'Dan 5: Prozor i dvorište', content: 'Manage sightlines; practice “Find it” scatters as pedestrians pass.\nReinforce choosing disengagement.', contentHr: 'Upravljajte pogledom; vježbajte “Traži” rasipno dok prolaznici prolaze.\nPojačajte odabir odustajanja.' },
      { id: 6, title: 'Day 6: Public Proofing', titleHr: 'Dan 6: Provjera u javnosti', content: 'Short field trip: quiet street → café edge.\nCue Watch/Quiet/Place; pay generously for calm recovery.', contentHr: 'Kratki izlazak: mirna ulica → rub kafića.\nZnakovi Gledaj/Tiho/Mjesto; obilno platite smirivanje.' },
      { id: 7, title: 'Day 7: Review & Stretch', titleHr: 'Dan 7: Pregled i napredak', content: 'Test multiple triggers in a row.\nIncrease duration on Place to 60–120 s.\nPlan maintenance schedule.', contentHr: 'Testirajte više okidača zaredom.\nPovećajte trajanje na Mjestu na 60–120 s.\nIsplanirajte održavanje.' },
      { id: 8, title: 'Scorecard', titleHr: 'Tablica rezultata', content: 'Track: triggers/day, “Quiet” latency, Place duration.\nGraduation: 75% fewer barks + latency ≤2 s + Place 2 min.', contentHr: 'Pratite: okidači/dan, latencija “Tiho”, trajanje Mjesta.\nDiploma: 75% manje lajanja + latencija ≤2 s + Mjesto 2 min.' }
    ]
  },

  'prog-humping': {
    id: 'prog-humping',
    title: 'Stop Humping Behavior',
    titleHr: 'Zaustavite montiranje (penjanje)',
    screens: [
      { id: 1, title: 'Not Always Sexual', titleHr: 'Nije uvijek seksualno', content: 'Often excitement, stress, habit, social confusion.\nYour job: lower arousal, teach alternatives, manage access.', contentHr: 'Često uzbuđenje, stres, navika, socijalna zbunjenost.\nVaš zadatak: smanjiti pobuđenost, naučiti alternative, upravljati pristupom.' },
      { id: 2, title: 'Observe the Pattern', titleHr: 'Promatrajte obrazac', content: 'When, where, with whom? After play? Guests? Specific dog/object?\nPattern reveals the cause and fix.', contentHr: 'Kada, gdje, s kim? Nakon igre? Gosti? Određeni pas/predmet?\nObrazac otkriva uzrok i rješenje.' },
      { id: 3, title: 'Interrupt Early & Redirect', titleHr: 'Rano prekinite i preusmjerite', content: 'Cue “Off/Leave it”, body block gently, guide to Sit/Place.\nReward calm choices; keep tone neutral.', contentHr: 'Znak “Dole/Ne diraj”, nježno blokirajte tijelom, vodite na Sjedi/Mjesto.\nNagradite mirne odabire; ton neutralan.' },
      { id: 4, title: 'Lower Arousal Inputs', titleHr: 'Smanjite izvore pobuđenosti', content: 'Shorter, softer play; insert breaks.\nPre-guest sniff walk + enrichment.\nTeach “Hush/Easy” for energy drops.', contentHr: 'Kraća, blaža igra; ubacite pauze.\nPrije gostiju njuškajuća šetnja + obogaćivanje.\nUčite “Tiše/Polako” za spuštanje energije.' },
      { id: 5, title: 'Manage Opportunities', titleHr: 'Upravljajte prilikama', content: 'Leash or long line during high-risk moments.\nRemove target objects; supervise puppy play.\nUse gates when kids/guests are present.', contentHr: 'Povodnik ili dugi povodnik u rizičnim trenucima.\nUklonite ciljne predmete; nadzirite igru štenaca.\nKoristite prepreke kad su djeca/gosti prisutni.' },
      { id: 6, title: 'About Neutering', titleHr: 'O kastraciji/sterilizaciji', content: 'May reduce hormonally driven cases, but many hump from habit/emotion.\nTraining consistency is the lever.', contentHr: 'Može smanjiti hormonske slučajeve, ali mnogi montiraju iz navike/emocije.\nDosljedan trening je poluga promjene.' },
      { id: 7, title: 'Teach Alternatives', titleHr: 'Naučite alternative', content: 'Place for 60–120 s, fetch circuits, chew time.\nPay calm greetings and four-on-the-floor.', contentHr: 'Mjesto 60–120 s, krugovi aportiranja, vrijeme žvakanja.\nNagradite mirne pozdrave i sve četiri šape na podu.' },
      { id: 8, title: 'Benchmarks', titleHr: 'Pokazatelji', content: 'Incidents ↓ 75% in 2–3 weeks.\nDog interrupts on first cue and chooses Place 8/10 times.', contentHr: 'Incidenti ↓ 75% u 2–3 tjedna.\nPas prekida na prvi znak i bira Mjesto 8/10 puta.' }
    ]
  },

  'prog-potty-spot': {
    id: 'prog-potty-spot',
    title: 'Go Potty in One Place',
    titleHr: 'Obavljanje nužde na jednom mjestu',
    screens: [
      { id: 1, title: 'Pick the Spot & Setup', titleHr: 'Odaberite mjesto i pripremu', content: 'Choose a consistent outdoor/indoor pad area.\nKeep it quiet, accessible, same substrate (grass/gravel/pad).', contentHr: 'Odaberite stalno vanjsko/unutarnje mjesto (pelena).\nMirno, dostupno, ista podloga (trava/šljunak/pelena).' },
      { id: 2, title: 'Schedule = Success', titleHr: 'Raspored = uspjeh', content: 'Potty after wake, meals, play, before bed.\nYoung pups: every 1–2 h; adults: 3–6 h depending on routine.', contentHr: 'Nužda nakon buđenja, obroka, igre, prije spavanja.\nŠtenci: svakih 1–2 h; odrasli: 3–6 h ovisno o rutini.' },
      { id: 3, title: 'Leash to the Spot', titleHr: 'Na povodniku do mjesta', content: 'Walk calmly on leash straight to the spot.\nSay cue (“Go potty”) once; stand still.\nNo play or sniff tour until business is done.', contentHr: 'Mirno na povodniku ravno do mjesta.\nRecite znak (“Piškaj/Obavi”) jednom; stojte mirno.\nNema igre ni šetnje dok posao nije obavljen.' },
      { id: 4, title: 'Mark & Pay the Behavior', titleHr: 'Označite i nagradite ponašanje', content: 'When the dog starts, wait quietly.\nWhen finished → “Yes!” → high-value reward on the spot → short freedom walk.', contentHr: 'Kad krene, čekajte tiho.\nKad završi → “Da!” → vrijedna nagrada na mjestu → kratka slobodna šetnja.' },
      { id: 5, title: 'Handle Accidents Right', titleHr: 'Ispravno postupanje s nezgodama', content: 'No scolding; clean with enzymatic cleaner.\nInterrupt mid-accident only if caught, then calmly lead to spot.\nPrevent by tighter schedule/supervision.', contentHr: 'Bez grdnje; čistite enzimskim sredstvom.\nPrekinite samo ako uhvatite na djelu, zatim mirno odvedite na mjesto.\nSpriječite striktnijim rasporedom/nadzorom.' },
      { id: 6, title: 'Scent Cues & Weather', titleHr: 'Mirisni znakovi i vrijeme', content: 'Leave one soiled pad or a scent post at chosen spot.\nIn rain/snow, pre-clear a patch; use coat for reluctant dogs.', contentHr: 'Ostavite malo “mirisa” ili stupić mirisa na mjestu.\nPo kiši/snijegu očistite komadić; koristite kabanicu za nevoljke pse.' },
      { id: 7, title: 'Common Pitfalls', titleHr: 'Česte zamke', content: 'Too much freedom indoors too soon; long sniff walks before potty; changing spot daily.\nKeep it boring → do business → then fun.', contentHr: 'Previše slobode u kući prerano; duga njuškanja prije nužde; mijenjanje mjesta svaki dan.\nNeka bude dosadno → obavi → pa zabava.' },
      { id: 8, title: 'Benchmarks', titleHr: 'Pokazatelji', content: '7–10 days: 80–90% success at the chosen spot.\nAccidents ≤1/week by week 3.\nFading treats: keep praise; reward randomly thereafter.', contentHr: '7–10 dana: 80–90% uspjeha na odabranom mjestu.\nNezgode ≤1/tjedno do 3. tjedna.\nSmanjite poslastice: pohvala ostaje; povremeno nagrađujte.' }
    ]
  }
};