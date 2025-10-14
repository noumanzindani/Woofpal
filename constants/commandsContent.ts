export interface CommandScreen {
  id: number;
  title: string;
  titleHr: string;
  content: string;
  contentHr: string;
}

export interface CommandsContent {
  id: string;
  title: string;
  titleHr: string;
  screens: CommandScreen[];
}

export const COMMANDS_CONTENT: Record<string, CommandsContent> = {
  'cmd-sit': {
    id: 'cmd-sit',
    title: 'Sit',
    titleHr: 'Sjedi',
    screens: [
      { id: 1, title: 'Why “Sit” Matters', titleHr: 'Zašto je “Sjedi” važno', content: '“Sit” builds impulse control and polite greetings.\nPrevents jumping, anchors focus, and sets up other skills.\nPrereqs: tiny treats, calm space, 2–3 min sessions.\nGoal: fast, crisp sits on first cue.\nUse before meals, doors, toys, and crossing streets.', contentHr: '“Sjedi” gradi samokontrolu i pristojne pozdrave.\nSprječava skakanje, usmjerava fokus i otvara put drugim vještinama.\nPreduvjeti: sitne poslastice, miran prostor, sesije 2–3 min.\nCilj: brza, jasna sjedenja na prvi znak.\nKoristite prije obroka, vrata, igračaka i prijelaza.' },
      { id: 2, title: 'Teach It Step-by-Step', titleHr: 'Učenje korak po korak', content: '1) Name → get attention.\n2) Lure up/back over the head so hips fold.\n3) Mark “Yes!” when butt hits floor.\n4) Pay immediately; repeat 3–5 reps.\n5) Add the word “Sit” right before the lure.\nFade food to a small hand signal.', contentHr: '1) Ime → tražite pažnju.\n2) Mamac gore/unatrag iznad glave da se kukovi spuste.\n3) Označite “Da!” kad stražnjica dotakne pod.\n4) Platite odmah; ponovite 3–5 puta.\n5) Dodajte riječ “Sjedi” neposredno prije mamca.\nPostupno smanjite hranu na diskretan znak rukom.' },
      { id: 3, title: 'Proofing & Real Life', titleHr: 'Učvršćivanje i praksa', content: '3Ds: Duration 1–5 s → Distance 1–3 m → Distractions (door knock).\nAsk for Sit before door opens, food bowl, leash clip, ball throw.\nReinforce the first quick sits more than slow ones.', contentHr: '3D: Trajanje 1–5 s → Udaljenost 1–3 m → Distrakcije (kucanje).\nTražite Sjedi prije otvaranja vrata, zdjelice, kopčanja povodnika, bacanja lopte.\nČešće nagradite prva brza sjedenja nego spora.' },
      { id: 4, title: 'Mistakes & Goals', titleHr: 'Pogreške i ciljevi', content: 'Avoid pushing the dog’s rear; don’t repeat the cue.\nIf the dog stands, reset position and lower criteria.\nSuccess: 8/10 first-cue sits across 3 locations.\nLatency target ≤2 s.', contentHr: 'Ne gurajte psu stražnjicu; ne ponavljajte znak.\nAko pas ustane, resetirajte i smanjite kriterije.\nUspjeh: 8/10 na prvi znak u 3 okruženja.\nCilj latencije ≤2 s.' }
    ]
  },
  'cmd-stay': {
    id: 'cmd-stay',
    title: 'Stay',
    titleHr: 'Čekaj',
    screens: [
      { id: 1, title: 'Why “Stay” Matters', titleHr: 'Zašto je “Čekaj” važno', content: 'Teaches patience and safety.\nUseful for doors, guests, vet/groomer, photos.\nPrereqs: Sit or Down, release word.\nKeep early reps short to win often.', contentHr: 'Uči strpljenju i sigurnosti.\nKorisno kod vrata, gostiju, veta/frizera, fotografiranja.\nPreduvjeti: Sjedi ili Lezi, riječ za otpust.\nRani pokušaji kratki radi čestih uspjeha.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: '1) Cue Sit/Down.\n2) Hand signal “stop” + say “Stay”.\n3) Count 1–2 s → return → mark → reward → release “Okay!”.\n4) Build to 5–10 s before adding distance.', contentHr: '1) Znak Sjedi/Lezi.\n2) Znak dlanom “stop” + recite “Čekaj”.\n3) Broj 1–2 s → vratite se → označite → nagrada → otpust “Može!”.\n4) Dođite do 5–10 s prije dodavanja udaljenosti.' },
      { id: 3, title: '3Ds & Real Life', titleHr: '3D i praksa', content: 'Duration → Distance (1–5 m) → Distractions (toy toss, doorbell).\nChange one D at a time.\nUse Stay at meals, doorbell, car exits, crosswalks.', contentHr: 'Trajanje → Udaljenost (1–5 m) → Distrakcije (bacanje igračke, zvono).\nMijenjajte samo jednu “D” odjednom.\nKoristite Čekaj uz obroke, zvono, izlazak iz auta, prijelaze.' },
      { id: 4, title: 'Mistakes & Goals', titleHr: 'Pogreške i ciljevi', content: 'Don’t repeat “Stay”; avoid rewarding mid-stay.\nIf broken, calmly reset—no scolding.\nGoal: 30–60 s with handler 5 m away, moderate distractions, 8/10 success.', contentHr: 'Ne ponavljajte “Čekaj”; ne nagrađujte usred zadržaja.\nAko se prekine, mirno resetirajte—bez grdnje.\nCilj: 30–60 s s vodičem 5 m daleko, umjerene distrakcije, 8/10 uspjeh.' }
    ]
  },
  'cmd-come': {
    id: 'cmd-come',
    title: 'Come',
    titleHr: 'Dođi',
    screens: [
      { id: 1, title: 'Why “Come” Saves Lives', titleHr: 'Zašto “Dođi” spašava život', content: 'A reliable recall prevents accidents and ends risky situations.\nKeep it 100% positive.\nNever punish after “Come”.', contentHr: 'Pouzdan poziv sprječava nezgode i prekida rizične situacije.\nOdržavajte ga 100% pozitivnim.\nNikad ne kažnjavajte nakon “Dođi”.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Indoors/fenced area: show treat/toy.\nSay name → “Come!” in happy tone → back up/crouch.\nMark on arrival; jackpot reward.\nRelease back to play so recall doesn’t end fun.', contentHr: 'U kući/ograđenom: pokažite poslasticu/igračku.\nRecite ime → “Dođi!” veselo → idite unatrag/čučnite.\nOznačite dolazak; velika nagrada.\nOtpustite natrag u igru da poziv ne završava zabavu.' },
      { id: 3, title: 'Long Line & Games', titleHr: 'Dugi povodnik i igre', content: 'Use 5–10 m long line in parks.\nIf ignored, reel gently → pay on arrival.\nPlay hide-and-seek, recall races between family members.', contentHr: 'Koristite 5–10 m dugi povodnik u parkovima.\nAko ignorira, lagano privucite → platite po dolasku.\nIgrajte skrivača, “utrke poziva” među članovima obitelji.' },
      { id: 4, title: 'Mistakes & Goals', titleHr: 'Pogreške i ciljevi', content: 'Don’t recall then end the fun every time.\nAvoid angry tone or chasing.\nGoal: 8/10 first-cue recalls around mild dogs/people, latency ≤3 s at 10 m.', contentHr: 'Ne zovite pa uvijek završite zabavu.\nIzbjegavajte ljutit ton ili ganjanje.\nCilj: 8/10 na prvi znak uz blage pse/ljude, latencija ≤3 s na 10 m.' }
    ]
  },
  'cmd-down': {
    id: 'cmd-down',
    title: 'Down',
    titleHr: 'Lezi',
    screens: [
      { id: 1, title: 'Why “Down” Calms', titleHr: 'Zašto “Lezi” smiruje', content: 'Down lowers arousal and anchors relaxation.\nGreat for cafés, guests, vet waiting rooms.\nTeach when the dog is calm, not hyper.', contentHr: 'Lezi smanjuje pobuđenost i sidri opuštanje.\nOdlično za kafiće, goste, čekaonice.\nUčite kad je pas miran, ne prenadražen.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'From Sit: lure to the floor between paws → slide away to stretch forward.\nMark when elbows touch.\nReward on the ground to keep posture.', contentHr: 'Iz Sjedi: mamac prema podu između šapa → povucite malo naprijed.\nOznačite kad laktovi dotaknu pod.\nNagradite na podu da držanje ostane.' },
      { id: 3, title: 'Generalize & Duration', titleHr: 'Generalizacija i trajanje', content: 'Add 3–10 s before reward; then add distance (1–2 m) and distractions (door knock).\nUse mats as context cues.', contentHr: 'Dodajte 3–10 s prije nagrade; zatim udaljenost (1–2 m) i distrakcije (kucanje).\nKoristite prostirke kao kontekstualni znak.' },
      { id: 4, title: 'Troubleshooting & Goals', titleHr: 'Rješavanje i ciljevi', content: 'If dog crawls forward, practice near a wall.\nIf refuses on slippery floors, use a rug.\nGoal: 60 s relaxed Down in 3 places, 8/10 success.', contentHr: 'Ako puže naprijed, vježbajte uz zid.\nAko odbija na skliskom, koristite tepih.\nCilj: 60 s opuštenog Lezi na 3 mjesta, 8/10 uspjeh.' }
    ]
  },
  'cmd-heel': {
    id: 'cmd-heel',
    title: 'Heel',
    titleHr: 'U nogu',
    screens: [
      { id: 1, title: 'Why “Heel” Helps', titleHr: 'Zašto “U nogu” pomaže', content: 'Teaches walking focus and loose leash.\nUseful at crossings, past dogs, in crowds.\nKeep sessions short and upbeat.', contentHr: 'Uči fokus u hodu i labav povodnik.\nKorisno na prijelazima, pokraj pasa, u gužvi.\nSesije kratke i vedre.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Lure dog’s nose to your thigh → step forward.\nMark “Yes!” when shoulder aligns with leg.\nFeed at thigh to build a “magnet zone”.', contentHr: 'Namamite njušku do vašeg bedra → korak naprijed.\nOznačite “Da!” kad je rame poravnano s nogom.\nDajte nagradu uz bedro za “magnet zonu”.' },
      { id: 3, title: 'Progressions', titleHr: 'Napredovanja', content: 'Add turns, halts, sits.\nRandomly change direction to recapture focus.\nReinforce first quick re-aligns.', contentHr: 'Dodajte okrete, zaustavljanja, sjedi.\nNasumično mijenjajte smjer za povrat fokusa.\nNagradite prva brza poravnanja.' },
      { id: 4, title: 'Mistakes & Goals', titleHr: 'Pogreške i ciljevi', content: 'Avoid tight leash and nagging cues.\nGoal: 20–30 consecutive steps with slack leash in 3 places, 8/10 success.', contentHr: 'Izbjegavajte zategnut povodnik i stalno ponavljanje znakova.\nCilj: 20–30 uzastopnih koraka s labavim povodnikom na 3 mjesta, 8/10 uspjeh.' }
    ]
  },
  'cmd-leaveit': {
    id: 'cmd-leaveit',
    title: 'Leave It',
    titleHr: 'Ne diraj / Pusti',
    screens: [
      { id: 1, title: 'Why “Leave It” = Safety', titleHr: 'Zašto “Ne diraj/Pusti” = sigurnost', content: 'Prevents grabbing trash, pills, bones.\nTeaches decision-making and impulse control.\nAlways pay from the other hand—never the forbidden item.', contentHr: 'Sprječava uzimanje smeća, tableta, kostiju.\nUči odabiru i samokontroli.\nUvijek nagradite iz druge ruke—nikad zabranjenim predmetom.' },
      { id: 2, title: 'Closed-Fist Game', titleHr: 'Igra sa zatvorenom šakom', content: 'Show fist with treat → say “Leave it”.\nWhen dog disengages even 0.5 s → mark → pay from other hand.\nRepeat until immediate disengage.\nOpen-hand and floor versions next.', contentHr: 'Pokažite šaku s poslasticom → recite “Ne diraj”.\nKad se pas odmakne i 0,5 s → označite → platite iz druge ruke.\nPonavljajte do brzog odustajanja.\nZatim otvoren dlan i podna verzija.' },
      { id: 3, title: 'Real-Life Proofing', titleHr: 'Stvarna provjera', content: 'Walk-bys past food, toys, wildlife.\nOn success → mark and pay high.\nIf lunge, block with foot and reset—no yanking.', contentHr: 'Prolazi pokraj hrane, igračaka, divljači.\nNa uspjeh → označite i dobro platite.\nAko krene, blokirajte stopalom i resetirajte—bez trzanja.' },
      { id: 4, title: 'Goals & Pitfalls', titleHr: 'Ciljevi i zamke', content: 'Don’t repeat cue; avoid letting dog “win” the item.\nGoal: instant head turn away from item across 3 contexts.', contentHr: 'Ne ponavljajte znak; ne dopustite da “osvoji” predmet.\nCilj: trenutačno okretanje glave od predmeta u 3 konteksta.' }
    ]
  },
  'cmd-dropit': {
    id: 'cmd-dropit',
    title: 'Drop It',
    titleHr: 'Pusti',
    screens: [
      { id: 1, title: 'Why “Drop It” Matters', titleHr: 'Zašto je “Pusti” važno', content: 'Prevents resource guarding and unsafe chewing.\nTrade teaches trust: release → better reward → toy returns.', contentHr: 'Sprječava čuvanje resursa i opasno žvakanje.\nZamjena gradi povjerenje: pusti → bolja nagrada → igračka se vraća.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Offer toy → say “Drop it” once → present treat at nose.\nWhen release happens → mark → treat → give toy back.\nRepeat until verbal alone works.', contentHr: 'Ponudite igračku → recite “Pusti” jednom → prislonite poslasticu uz nos.\nKad pusti → označite → poslastica → vratite igračku.\nPonavljajte dok ne radi samo na riječ.' },
      { id: 3, title: 'Games & Proofing', titleHr: 'Igre i učvršćivanje', content: 'Play tug-with-rules: “Take it” to start, “Drop it” to release.\nRandomly pay with toy relaunch instead of food.', contentHr: 'Igra povlačenja s pravilima: “Uzmi” za start, “Pusti” za puštanje.\nPovremeno platite novim bacanjem umjesto hranom.' },
      { id: 4, title: 'Mistakes & Goals', titleHr: 'Pogreške i ciljevi', content: 'Don’t pry open mouth; avoid angry tone.\nGoal: releases within 1 s in 3 environments, 8/10 success.', contentHr: 'Ne otvarajte silom usta; izbjegavajte ljutit ton.\nCilj: puštanje u 1 s u 3 okruženja, 8/10 uspjeh.' }
    ]
  },
  'cmd-off': {
    id: 'cmd-off',
    title: 'Off',
    titleHr: 'Dole / Siđi',
    screens: [
      { id: 1, title: 'What “Off” Means', titleHr: 'Što znači “Dole/Siđi”', content: 'Get off furniture/people/doors calmly.\nIt’s not “Down” (lie down). It’s “remove contact”.', contentHr: 'Mirno silazak s namještaja/ljudi/vrata.\nNije isto što i “Lezi”. To je “makni kontakt”.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Lure to the floor with treat → say “Off” as paws touch ground → mark → reward on floor.\nIf jumping on people, step back/turn away; reward 4-on-the-floor.', contentHr: 'Namamite na pod poslasticom → recite “Dole/Siđi” kad šape dotaknu tlo → označite → nagrada na podu.\nAko skače na ljude, odmaknite se/okrenite; nagradite sva 4 na podu.' },
      { id: 3, title: 'House Rules', titleHr: 'Kućna pravila', content: 'Decide where dogs are allowed.\nUse Place as an alternative.\nConsistency across family = fast progress.', contentHr: 'Odlučite gdje je psu dopušteno.\nKoristite Mjesto kao alternativu.\nDosljednost cijele obitelji = brz napredak.' },
      { id: 4, title: 'Goals & Pitfalls', titleHr: 'Ciljevi i zamke', content: 'Don’t push physically; avoid mixed messages.\nGoal: responds first time in doorways and at couch, 8/10.', contentHr: 'Ne gurajte fizički; izbjegavajte proturječne poruke.\nCilj: reakcija na prvi put kod vrata i kauča, 8/10.' }
    ]
  },
  'cmd-wait': {
    id: 'cmd-wait',
    title: 'Wait',
    titleHr: 'Pričekaj',
    screens: [
      { id: 1, title: 'Wait vs. Stay', titleHr: 'Pričekaj vs. Čekaj', content: '“Wait” = brief pause until released, looser than “Stay”.\nGreat for doorways, food bowls, car exits.', contentHr: '“Pričekaj” = kratka pauza do otpusta, “mekše” od “Čekaj”.\nOdlično za pragove, zdjelice, izlazak iz auta.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Approach door → say “Wait” → crack door 5 cm.\nIf dog moves, close; if holds, open a bit more → release “Okay!”.\nRepeat with bowls and car doors.', contentHr: 'Približite se vratima → recite “Pričekaj” → odškrinite 5 cm.\nAko se pomakne, zatvorite; ako drži, malo više otvorite → otpust “Može!”.\nPonovite sa zdjelicom i vratima auta.' },
      { id: 3, title: 'Progressions', titleHr: 'Napredovanja', content: 'Increase time and opening size.\nAdd mild distractions (knock, toy on floor).', contentHr: 'Povećajte vrijeme i širinu otvaranja.\nDodajte blage distrakcije (kucanje, igračka na podu).' },
      { id: 4, title: 'Goals & Pitfalls', titleHr: 'Ciljevi i zamke', content: 'Avoid repeating cue; don’t nag.\nGoal: door opens fully only after calm 2–3 s hold.', contentHr: 'Ne ponavljajte znak; bez “gnjavljenja”.\nCilj: vrata se potpuno otvore tek nakon mirnog držanja 2–3 s.' }
    ]
  },
  'cmd-quiet': {
    id: 'cmd-quiet',
    title: 'Quiet',
    titleHr: 'Tiho',
    screens: [
      { id: 1, title: 'Why “Quiet” Works', titleHr: 'Zašto “Tiho” djeluje', content: 'Teaches silence on cue and reduces demand/alert barking.\nPair silence with reward; don’t yell over barking.', contentHr: 'Uči tišini na znak i smanjuje zahtjevno/uzbuđeno lajanje.\nPovežite tišinu s nagradom; ne vičite preko lajanja.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Wait for a brief pause (0.5–1 s) → mark → say “Quiet” → reward.\nPractice with mild triggers (knock, door open).', contentHr: 'Pričekajte kratku pauzu (0,5–1 s) → označite → recite “Tiho” → nagrada.\nVježbajte uz blage okidače (kucanje, otvaranje vrata).' },
      { id: 3, title: 'Management & Enrichment', titleHr: 'Upravljanje i obogaćivanje', content: 'Reduce window access, add white noise.\nSatisfy needs: sniff walks, puzzles, training.\nReinforce mat settles during triggers.', contentHr: 'Smanjite pogled kroz prozor, dodajte bijeli šum.\nZadovoljite potrebe: njuškajuće šetnje, puzzle, trening.\nPojačajte smirivanje na prostirci tijekom okidača.' },
      { id: 4, title: 'Goals & Pitfalls', titleHr: 'Ciljevi i zamke', content: 'Don’t say “Quiet” while barking; label success only.\nGoal: silence within 2 s of cue in 3 contexts, 8/10.', contentHr: 'Ne recite “Tiho” dok laje; označite samo uspjeh.\nCilj: tišina unutar 2 s od znaka u 3 konteksta, 8/10.' }
    ]
  },
  'cmd-watchme': {
    id: 'cmd-watchme',
    title: 'Watch Me',
    titleHr: 'Gledaj me',
    screens: [
      { id: 1, title: 'Why Eye Contact', titleHr: 'Zašto kontakt očima', content: 'Eye contact powers focus under distraction.\nFoundation for heel, recall, and calm behavior.', contentHr: 'Kontakt očima osnažuje fokus pod distrakcijom.\nTemelj za “u nogu”, poziv i mirno ponašanje.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Hold treat to nose → lift to your eyes.\nWhen eyes meet 0.5–1 s → mark → reward.\nAdd cue “Watch”.', contentHr: 'Držite poslasticu uz nos → podignite prema svojim očima.\nKad se oči sretnu 0,5–1 s → označite → nagrada.\nDodajte znak “Gledaj”.' },
      { id: 3, title: 'Build Duration & Distance', titleHr: 'Trajanje i udaljenost', content: '1→3→5 s holds; step back 1–2 m.\nUse as a reset before passing triggers.', contentHr: '1→3→5 s zadržaja; odmak 1–2 m.\nKoristite kao reset prije prolaska pokraj okidača.' },
      { id: 4, title: 'Goals & Pitfalls', titleHr: 'Ciljevi i zamke', content: 'Avoid luring forever; fade the gesture.\nGoal: 3 s eye contact on first cue outdoors, 8/10.', contentHr: 'Ne mamite vječno; smanjite gestu.\nCilj: 3 s kontakta očima na prvi znak vani, 8/10.' }
    ]
  },
  'cmd-release': {
    id: 'cmd-release',
    title: 'Release / Free',
    titleHr: 'Otpust / Slobodno',
    screens: [
      { id: 1, title: 'Why Release Matters', titleHr: 'Zašto je otpust bitan', content: 'Ends behaviors like Stay/Place politely.\nGives clarity and prevents self-releasing.', contentHr: 'Pristojno završava ponašanja poput Čekaj/Mjesto.\nDaje jasnoću i sprječava samovoljno prekidanje.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'After a brief Stay, say “Okay/Free”, toss treat away from position.\nDog learns that leaving happens only on release.', contentHr: 'Nakon kratkog Čekaj recite “Može/Slobodno”, bacite poslasticu dalje od položaja.\nPas uči da napuštanje slijedi samo na otpust.' },
      { id: 3, title: 'Integrate Everywhere', titleHr: 'Integracija posvuda', content: 'Use after sits at doors, before jumping in/out of car, after photos.\nBe consistent with one word.', contentHr: 'Koristite nakon sjedenja na vratima, prije ulaska/izlaska iz auta, nakon slika.\nBudite dosljedni s jednom riječju.' },
      { id: 4, title: 'Goals & Pitfalls', titleHr: 'Ciljevi i zamke', content: 'Don’t accidentally release with chatter/body lean.\nGoal: dog holds until explicit release 8/10.', contentHr: 'Ne otpustite nesvjesno pričom/nagibom tijela.\nCilj: pas drži položaj do jasnog otpusta 8/10.' }
    ]
  },
  'cmd-no': {
    id: 'cmd-no',
    title: 'No',
    titleHr: 'Ne',
    screens: [
      { id: 1, title: 'Use “No” Wisely', titleHr: 'Koristite “Ne” pametno', content: '“No” should interrupt, not scare.\nAlways pair with a clear alternative and reinforcement.', contentHr: '“Ne” treba prekinuti, ne uplašiti.\nUvijek ga uparite s jasnom alternativom i pojačanjem.' },
      { id: 2, title: 'Protocol', titleHr: 'Protokol', content: '1) Calm “No” to interrupt.\n2) Immediately cue the desired behavior (Leave it/Off/Place).\n3) Pay the correct choice.\nManagement prevents rehearsals.', contentHr: '1) Mirno “Ne” za prekid.\n2) Odmah dajte željeni znak (Ne diraj/Dole/Mjesto).\n3) Platite ispravan izbor.\nUpravljanje sprječava ponavljanja.' },
      { id: 3, title: 'Examples', titleHr: 'Primjeri', content: 'Counter-surf → “No” + “Place”.\nMouthing → “No” + “Take chew”.\nDoor dash → “No” + “Wait”.', contentHr: 'Penjanje na kuhinju → “Ne” + “Mjesto”.\nGrickanje ruku → “Ne” + “Uzmi žvakalicu”.\nIzlijetanje → “Ne” + “Pričekaj”.' },
      { id: 4, title: 'Pitfalls & Goal', titleHr: 'Zamke i cilj', content: 'Avoid shouting or repeated “No”.\nGoal: dog switches behavior within 2 s after one calm “Ne”.', contentHr: 'Izbjegavajte vikanje ili ponavljanje “Ne”.\nCilj: pas promijeni ponašanje unutar 2 s nakon jednog mirnog “Ne”.' }
    ]
  },
  'cmd-takeit': {
    id: 'cmd-takeit',
    title: 'Take It',
    titleHr: 'Uzmi',
    screens: [
      { id: 1, title: 'Why “Take It”', titleHr: 'Zašto “Uzmi”', content: 'Teaches polite taking from hand.\nPairs well with Leave it/Drop it for impulse control.', contentHr: 'Uči pristojnom uzimanju iz ruke.\nOdlično se slaže s Ne diraj/Pusti za samokontrolu.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Present treat → if dog waits 1 s → say “Take it” → release.\nIf lunges, close fist briefly; try again.', contentHr: 'Pružite poslasticu → ako pas pričeka 1 s → recite “Uzmi” → dajte.\nAko jurne, zatvorite šaku kratko; pokušajte opet.' },
      { id: 3, title: 'Games', titleHr: 'Igre', content: 'Alternate “Leave it” and “Take it”.\nBuild to eye contact before “Take it”.', contentHr: 'Naizmjence “Ne diraj” i “Uzmi”.\nDodajte kontakt očima prije “Uzmi”.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Soft mouth, waits for the word, 8/10 success.\nHelps kids interact safely (with supervision).', contentHr: 'Nježan zahvat, čeka riječ, 8/10 uspjeh.\nPomaže djeci u sigurnoj interakciji (uz nadzor).' }
    ]
  },
  'cmd-findit': {
    id: 'cmd-findit',
    title: 'Find It',
    titleHr: 'Traži',
    screens: [
      { id: 1, title: 'Why “Find It”', titleHr: 'Zašto “Traži”', content: 'Engages nose, lowers arousal, and redirects from triggers.\nA decompression cue for anxious dogs.', contentHr: 'Uključuje nos, smanjuje pobuđenost i skreće s okidača.\nZnak za “raspakiranje” stresa kod anksioznih pasa.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Toss a treat near feet → say “Find it!”.\nIncrease distance and number of tosses.\nHide treats behind chair legs, on rugs.', contentHr: 'Bacite poslasticu blizu nogu → recite “Traži!”.\nPovećajte udaljenost i broj bacanja.\nSkrivajte iza nogu stolice, na tepihu.' },
      { id: 3, title: 'Use Cases', titleHr: 'Primjene', content: 'Break fixation on dogs/bikes.\nCar-ride calm-down at stops.\nRainy-day brain work.', contentHr: 'Prekid fiksacije na pse/bicikle.\nSmanjenje uzbuđenja u autu na stajanjima.\nMentalni rad za kišne dane.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Responds instantly and searches happily for 30–60 s on cue.', contentHr: 'Reagira odmah i rado traži 30–60 s na znak.' }
    ]
  },
  'cmd-place': {
    id: 'cmd-place',
    title: 'Spot / Place',
    titleHr: 'Mjesto',
    screens: [
      { id: 1, title: 'Why “Place”', titleHr: 'Zašto “Mjesto”', content: 'A safe parking spot for calm.\nUseful for meals, doorways, guests, cooking.', contentHr: 'Sigurno “parkiralište” za smirivanje.\nKorisno uz obroke, vrata, goste, kuhanje.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Lure onto mat → mark → pay.\nAdd cue “Place/Bed”.\nAdd Down and duration 10–60 s; release.', contentHr: 'Namamite na prostirku → označite → nagrada.\nDodajte znak “Mjesto/Krevet”.\nDodajte Lezi i trajanje 10–60 s; otpust.' },
      { id: 3, title: 'Distractions', titleHr: 'Distrakcije', content: 'Door knocks, people walking, food sounds.\nReward calm staying and smooth exits.', contentHr: 'Kucanje, prolazak ljudi, zvukovi hrane.\nNagradite mirno zadržavanje i smirene odlaske.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Dog chooses the mat during household bustle, 8/10 sessions.', contentHr: 'Pas sam bira prostirku u kućnoj gužvi, 8/10 sesija.' }
    ]
  },
  'cmd-touch': {
    id: 'cmd-touch',
    title: 'Touch',
    titleHr: 'Dodir',
    screens: [
      { id: 1, title: 'Why “Touch”', titleHr: 'Zašto “Dodir”', content: 'Nose-to-hand target guides movement kindly.\nGreat for recalls, positioning, vet handling.', contentHr: 'Meta nosom na dlan nježno vodi pokret.\nOdlično za pozive, pozicioniranje, rukovanje kod veta.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Present open palm 5–10 cm from nose.\nAny nose boop → mark → reward.\nAdd cue “Touch” and vary hand position.', contentHr: 'Pružite otvoren dlan 5–10 cm od nosa.\nSvaki dodir nosom → označite → nagrada.\nDodajte znak “Dodir” i mijenjajte položaj ruke.' },
      { id: 3, title: 'Applications', titleHr: 'Primjene', content: 'Guide past triggers, onto scale/table, into crate.\nTeach spins/heels with targets.', contentHr: 'Vodi pokraj okidača, na vagu/stol, u boks.\nUčite okrete/hod uz nogu pomoću mete.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Instant nose target to palm in busy places, 8/10.', contentHr: 'Trenutačni dodir nosa u dlan u gužvi, 8/10.' }
    ]
  },
  'cmd-rollover': {
    id: 'cmd-rollover',
    title: 'Roll Over',
    titleHr: 'Prevrni se',
    screens: [
      { id: 1, title: 'Why Roll Over', titleHr: 'Zašto “Prevrni se”', content: 'Builds body awareness, flexibility, confidence with handling.\nTeach on soft surface; avoid if back pain.', contentHr: 'Gradi osjećaj tijela, fleksibilnost, sigurnost pri rukovanju.\nUčite na mekoj podlozi; izbjegavajte kod bolova u leđima.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'From Down, lure nose to shoulder → over the spine.\nMark small rotations; chain to full roll.\nAdd cue once smooth.', contentHr: 'Iz Lezi, namamite nos prema ramenu → preko kralježnice.\nOznačite male rotacije; povežite do punog okreta.\nDodajte znak kad je pokret gladak.' },
      { id: 3, title: 'Troubleshooting', titleHr: 'Rješavanje problema', content: 'Dog pops up? Practice near a wall/couch.\nRewards too late? Mark earlier micro-movements.', contentHr: 'Pas ustaje? Vježbajte uz zid/kauč.\nKasno nagrađujete? Označite ranije mikro-pokrete.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: '3–5 smooth rolls on cue with relaxed body, 8/10.', contentHr: '3–5 glatkih prevrtanja na znak s opuštenim tijelom, 8/10.' }
    ]
  },
  'cmd-shake': {
    id: 'cmd-shake',
    title: 'Paw / Shake',
    titleHr: 'Daj šapu',
    screens: [
      { id: 1, title: 'Why “Shake”', titleHr: 'Zašto “Daj šapu”', content: 'Builds trust and handling comfort.\nHelps with nail trims and paw checks.', contentHr: 'Gradi povjerenje i ugodu pri rukovanju.\nPomaže pri šisanju noktiju i provjeri šapa.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Sit → present closed fist with treat.\nMark any paw touch → open hand, reward.\nAdd cue “Shake”; increase hold time.', contentHr: 'Sjedi → pružite zatvorenu šaku s poslasticom.\nOznačite svaki dodir šapom → otvorite, nagrada.\nDodajte znak “Daj šapu”; produljite držanje.' },
      { id: 3, title: 'Variations', titleHr: 'Varijacije', content: 'Other paw, high five, fist bump.\nAlways keep grip gentle, never force.', contentHr: 'Druga šapa, “daj pet”, “fist bump”.\nDržite nježno, nikad na silu.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Offers paw softly on first cue, 8/10.', contentHr: 'Nudi šapu nježno na prvi znak, 8/10.' }
    ]
  },
  'cmd-spin': {
    id: 'cmd-spin',
    title: 'Spin',
    titleHr: 'Okret',
    screens: [
      { id: 1, title: 'Why Spin', titleHr: 'Zašto “Okret”', content: 'Fun trick that warms up joints and improves body control.', contentHr: 'Zabavan trik koji zagrijava zglobove i poboljšava kontrolu tijela.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Lure a circle with treat by nose.\nMark completion; add cue “Spin”.\nTeach both directions (Spin/Turn).', contentHr: 'Namamite krug poslasticom kod nosa.\nOznačite dovršetak; dodajte znak “Okret”.\nUčite u oba smjera (Okret/Lijevo-Desno).' },
      { id: 3, title: 'Fade the Lure', titleHr: 'Uklanjanje mamca', content: 'Shrink hand movement to a small wrist cue.\nPay speed and accuracy.', contentHr: 'Smanjite pokret ruke na mali znak zgloba.\nNagradite brzinu i točnost.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Fast spins both ways on subtle cue, 8/10.', contentHr: 'Brzi okret u oba smjera na diskretan znak, 8/10.' }
    ]
  },
  'cmd-up': {
    id: 'cmd-up',
    title: 'Up',
    titleHr: 'Gore',
    screens: [
      { id: 1, title: 'What “Up” Means', titleHr: 'Što znači “Gore”', content: 'Jump onto a surface or into car on cue.\nUseful for vet tables, grooming, car travel.', contentHr: 'Skok na površinu ili u auto na znak.\nKorisno za veterinarski stol, njegu, putovanja.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Lure onto low platform → say “Up” → mark → reward.\nGradually raise height.\nAdd “Off” to get down.', contentHr: 'Namamite na nisku platformu → recite “Gore” → označite → nagrada.\nPostupno podižite visinu.\nDodajte “Dole/Siđi” za silazak.' },
      { id: 3, title: 'Safety', titleHr: 'Sigurnost', content: 'Avoid slippery or high surfaces early.\nCheck joints for seniors.', contentHr: 'Izbjegavajte klizave ili visoke površine u početku.\nProvjerite zglobove kod starijih pasa.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Jumps up and waits for release, 8/10.', contentHr: 'Skače gore i čeka otpust, 8/10.' }
    ]
  },
  'cmd-speak': {
    id: 'cmd-speak',
    title: 'Speak',
    titleHr: 'Glas',
    screens: [
      { id: 1, title: 'Why Teach “Speak”', titleHr: 'Zašto učiti “Glas”', content: 'Paradoxically helps control barking by putting it on cue and pairing with Quiet.', contentHr: 'Paradoksalno pomaže kontroli lajanja stavljanjem na znak i uparivanjem s “Tiho”.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Elicit a bark (door knock/play) → mark first bark → say “Speak” → reward.\nImmediately ask for “Quiet” → reward silence.', contentHr: 'Izazovite lavež (kucanje/igra) → označite prvi lavež → recite “Glas” → nagrada.\nOdmah tražite “Tiho” → nagrada za tišinu.' },
      { id: 3, title: 'Control', titleHr: 'Kontrola', content: 'Keep reps low to avoid hype.\nAlways follow Speak with Quiet.', contentHr: 'Ograničite ponavljanja da izbjegnete prenadraženost.\nUvijek nakon “Glas” ide “Tiho”.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Barks once on cue and stops on “Quiet”, 8/10.', contentHr: 'Zalaje jednom na znak i stane na “Tiho”, 8/10.' }
    ]
  },
  'cmd-backup': {
    id: 'cmd-backup',
    title: 'Back Up',
    titleHr: 'Natrag',
    screens: [
      { id: 1, title: 'Why Back Up', titleHr: 'Zašto “Natrag”', content: 'Creates space at doors, improves body awareness.\nUseful for tight hallways and loading areas.', contentHr: 'Stvara razmak kod vrata, poboljšava osjećaj tijela.\nKorisno u uskim hodnicima i pri ukrcaju.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Stand facing dog; step into space gently.\nAs dog shifts back → mark → reward.\nAdd cue “Back”. Use a hallway/wall guides.', contentHr: 'Stanite naspram psa; zakoračite blago prema njemu.\nKad se povuče unatrag → označite → nagrada.\nDodajte znak “Natrag”. Koristite hodnik/zid kao vodilje.' },
      { id: 3, title: 'Proofing', titleHr: 'Učvršćivanje', content: 'Ask for 1–3 steps back; add distance and distractions.', contentHr: 'Tražite 1–3 koraka unatrag; dodajte udaljenost i distrakcije.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Backs 2–3 steps on hand/voice cue, 8/10.', contentHr: 'Povlači se 2–3 koraka na znak rukom/glasom, 8/10.' }
    ]
  },
  'cmd-hush': {
    id: 'cmd-hush',
    title: 'Hush',
    titleHr: 'Tiše',
    screens: [
      { id: 1, title: 'Hush vs. Quiet', titleHr: '“Tiše” vs. “Tiho”', content: 'Use “Hush” as a softer, sustained calm tone after Quiet.\nGreat for lowering volume during excitement.', contentHr: 'Koristite “Tiše” kao blaži, produženi ton nakon “Tiho”.\nOdlično za spuštanje volumena kod uzbuđenja.' },
      { id: 2, title: 'Teaching', titleHr: 'Učenje', content: 'After “Quiet”, stroke calmly and say “Hush…” while rewarding relaxed breathing for 3–5 s.', contentHr: 'Nakon “Tiho”, mirno mazite i recite “Tiše…” dok nagrađujete opušteno disanje 3–5 s.' },
      { id: 3, title: 'Use Cases', titleHr: 'Primjene', content: 'Door greetings, play arousal, multi-dog environments.', contentHr: 'Pozdravi na vratima, uzbuđenje u igri, okruženja s više pasa.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Dog settles to low arousal within 10–15 s of “Hush”.', contentHr: 'Pas se smiruje na niski nivo pobuđenosti u 10–15 s nakon “Tiše”.' }
    ]
  },
  'cmd-stand': {
    id: 'cmd-stand',
    title: 'Stand',
    titleHr: 'Stoj',
    screens: [
      { id: 1, title: 'Why “Stand”', titleHr: 'Zašto “Stoj”', content: 'Useful for vet exams, grooming, wiping paws.\nBuilds stillness without sitting/lying.', contentHr: 'Korisno za preglede, njegu, brisanje šapa.\nGradi mirno stajanje bez sjedenja/ležanja.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'From Sit, lure forward slightly so dog stands.\nMark the moment all four feet are planted.\nAdd cue “Stand”.', contentHr: 'Iz Sjedi, namamite malo naprijed da pas ustane.\nOznačite trenutak kad su sve 4 šape na tlu.\nDodajte znak “Stoj”.' },
      { id: 3, title: 'Duration', titleHr: 'Trajanje', content: 'Add 2–5 s holds, gentle touch around body while rewarding calm.', contentHr: 'Dodajte zadržaj 2–5 s, nježno dodirujte tijelo dok nagrađujete mir.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Holds stand 10–20 s for handling, 8/10.', contentHr: 'Drži stajanje 10–20 s za rukovanje, 8/10.' }
    ]
  },
  'cmd-crate': {
    id: 'cmd-crate',
    title: 'Bed / Crate',
    titleHr: 'Krevet / Boks',
    screens: [
      { id: 1, title: 'Why Crate Cue', titleHr: 'Zašto znak za boks', content: 'Predictable safe space lowers stress.\nGreat for travel, guests, cleaning, rest.', contentHr: 'Predvidljivo sigurno mjesto smanjuje stres.\nOdlično za putovanja, goste, čišćenje, odmor.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Toss treat in crate → dog enters → mark → treat appears inside.\nAdd cue “Crate/Bed”.\nClose for 1–3 s → open → reward calm.', contentHr: 'Bacite poslasticu u boks → pas uđe → označite → nagrada unutra.\nDodajte znak “Boks/Krevet”.\nZatvorite 1–3 s → otvorite → nagrada za mir.' },
      { id: 3, title: 'Build Duration', titleHr: 'Gradnja trajanja', content: 'Feed meals inside; add chew/lick mat.\nIncrease door-closed time gradually.', contentHr: 'Hranite unutra; dodajte žvakalicu/prostirku za lizanje.\nPostupno povećavajte vrijeme zatvorenih vrata.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Dog enters on cue happily and relaxes 15–30 min.', contentHr: 'Pas rado ulazi na znak i opušta se 15–30 min.' }
    ]
  },
  'cmd-easy': {
    id: 'cmd-easy',
    title: 'Easy',
    titleHr: 'Polako',
    screens: [
      { id: 1, title: 'Why “Easy”', titleHr: 'Zašto “Polako”', content: 'Slows movement/energy gently.\nUseful at doors, stairs, around kids/elders.', contentHr: 'Nježno usporava pokret/energiju.\nKorisno na vratima, stepenicama, uz djecu/starije.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'Walk slowly while saying “Easy…”.\nMark any speed drop; reward.\nPair with loose leash rule (stop on tension).', contentHr: 'Hodajte sporije uz “Polako…”.\nOznačite svako usporavanje; nagrada.\nUparite s pravilom labavog povodnika (stajanje na zategnuto).' },
      { id: 3, title: 'Real-Life Use', titleHr: 'Stvarna primjena', content: 'Approaching doors/curbs; passing fragile items/people.', contentHr: 'Prilaženje vratima/rubnjacima; prolazak pokraj lomljivih stvari/ljudi.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Dog visibly reduces speed within 1–2 s of cue.', contentHr: 'Pas vidljivo smanji brzinu unutar 1–2 s od znaka.' }
    ]
  },
  'cmd-crawl': {
    id: 'cmd-crawl',
    title: 'Crawl',
    titleHr: 'Puži',
    screens: [
      { id: 1, title: 'Why Crawl', titleHr: 'Zašto “Puži”', content: 'Body control and confidence.\nFun trick for rainy days.', contentHr: 'Kontrola tijela i samopouzdanje.\nZabavan trik za kišne dane.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'From Down, lure forward low so elbows stay down.\nMark tiny crawls; chain to 1–2 m.', contentHr: 'Iz Lezi, mamac nisko naprijed da laktovi ostanu dolje.\nOznačite male pomake; povežite do 1–2 m.' },
      { id: 3, title: 'Surface & Pace', titleHr: 'Podloga i tempo', content: 'Use rugs/mats to avoid slipping.\nKeep sessions short to prevent frustration.', contentHr: 'Koristite tepihe/prostirke da ne klizi.\nSesije kratke radi izbjegavanja frustracije.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Crawls 1–2 m on cue with relaxed posture.', contentHr: 'Puže 1–2 m na znak s opuštenim držanjem.' }
    ]
  },
  'cmd-bow': {
    id: 'cmd-bow',
    title: 'Bow',
    titleHr: 'Naklon',
    screens: [
      { id: 1, title: 'Why Bow', titleHr: 'Zašto “Naklon”', content: 'Stretches shoulders and teaches play-bow on cue.', contentHr: 'Isteže ramena i uči play-bow na znak.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'From stand, lure chest down while keeping hips high.\nMark → reward; add cue “Bow”.', contentHr: 'Iz stajanja, mamac prsima prema dolje uz podignute kukove.\nOznačite → nagrada; dodajte znak “Naklon”.' },
      { id: 3, title: 'Troubleshooting', titleHr: 'Rješavanje problema', content: 'If dog lies down, lure slightly higher and reward earlier.', contentHr: 'Ako pas legne, vodite mamac nešto više i nagradite ranije.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Holds bow 1–2 s on cue, 8/10.', contentHr: 'Drži naklon 1–2 s na znak, 8/10.' }
    ]
  },
  'cmd-highfive': {
    id: 'cmd-highfive',
    title: 'High Five',
    titleHr: 'Daj pet',
    screens: [
      { id: 1, title: 'Why High Five', titleHr: 'Zašto “Daj pet”', content: 'Fun bond-builder; improves paw targeting.', contentHr: 'Zabavno jača vezu; poboljšava cilj šapom.' },
      { id: 2, title: 'Teaching Steps', titleHr: 'Koraci učenja', content: 'From “Shake”, raise your palm.\nWhen paw lifts to meet palm → mark → reward.\nAdd cue “High five!”.', contentHr: 'Iz “Daj šapu”, podignite dlan.\nKad šapa dosegne dlan → označite → nagrada.\nDodajte znak “Daj pet!”.' },
      { id: 3, title: 'Polish', titleHr: 'Dorada', content: 'Increase height and hold briefly for photos.\nKeep claws trimmed for comfort.', contentHr: 'Povećajte visinu i kratko zadržite za fotografije.\nDržite nokte podrezanima radi ugode.' },
      { id: 4, title: 'Goal', titleHr: 'Cilj', content: 'Crisp, gentle high fives on first cue, 8/10.', contentHr: 'Jasni, nježni “petovi” na prvi znak, 8/10.' }
    ]
  }

};