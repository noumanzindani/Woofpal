export interface CheckpointScreen {
  id: number;
  title: string;
  content: string;
  title_hr?: string;
  content_hr?: string;
}

export interface CheckpointContent {
  id: string;
  title: string;
  title_hr?: string;
  screens: CheckpointScreen[];
  hasRating?: boolean;
  backgroundImage?: any;
}

export const CHECKPOINT_CONTENT: Record<string, CheckpointContent> = {
  '1-1': {
    id: '1-1',
    title: "Understanding Your Dog's Breed and Personality",
    title_hr: 'Razumijevanje pasmine i osobnosti vašeg psa',
    backgroundImage: require('../assets/checkpointBackgrounds/1.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why This Is the Foundation of All Training',
        content: "Before teaching commands or fixing behaviors, you need one thing above all: understanding. Your dog isn't just a pet — they're a living being with instincts, triggers, and emotions. Without understanding who your dog is, your training will be inconsistent, confusing, and frustrating for both of you.\n\nUnderstanding your dog is the bridge between unwanted behavior and lasting transformation.",
        title_hr: 'Zašto je ovo temelj svakog treninga',
        content_hr: "Prije učenja naredbi ili ispravljanja ponašanja potrebna je jedna stvar iznad svega: razumijevanje. Vaš pas nije samo kućni ljubimac — to je živo biće s instinktima, okidačima i emocijama. Bez razumijevanja tko je vaš pas, trening će biti nedosljedan, zbunjujući i frustrirajući za oboje.\n\nRazumijevanje psa most je između nepoželjnog ponašanja i trajne promjene."
      },
      {
        id: 2,
        title: "Breed Influences Behavior, But Doesn't Define It",
        content: "A dog's breed gives you insight into their drives. For example:\n\n• A Border Collie may try to herd kids or other dogs.\n• A Labrador might obsess over fetching and swimming.\n• A Beagle will likely have their nose to the ground all day.\n• A Chihuahua might bark or shake out of stress or over-attachment.\n\nEven in mixed breeds, dominant traits often show up. A dog bred to protect may bark at every sound. A dog bred to hunt might chase squirrels relentlessly. These drives aren't \"bad\" — they're deeply ingrained.\n\nThe goal is not to fight your dog's instincts but to channel them. You'll never stop a Pointer from pointing, but you can train them to do it on command and refocus when needed.",
        title_hr: 'Pasmine utječu na ponašanje, ali ga ne određuju',
        content_hr: "Pasmine daju uvid u nagone psa. Primjerice:\n\n• Border collie može pokušavati „skupljati” djecu ili druge pse.\n• Labrador može biti opsjednut donošenjem i plivanjem.\n• Bigl će vjerojatno cijeli dan držati nos na tlu.\n• Čivava može lajati ili se tresti zbog stresa ili pretjerane vezanosti.\n\nČak i kod mješanaca često se ističu dominantne crte. Pas uzgojen za zaštitu može lajati na svaki zvuk. Pas uzgojen za lov može neumorno tjerati vjeverice. Ti nagoni nisu „loši” — duboko su usađeni.\n\nCilj nije boriti se protiv instinkata, nego ih usmjeriti. Pointera nećete „odučiti” od pokazivanja, ali ga možete naučiti da to radi na naredbu i da se po potrebi preusmjeri."
      },
      {
        id: 3,
        title: 'Personality Is Just as Important as Breed',
        content: "Breed explains what your dog may do — personality explains how they do it.\n\nEven two dogs of the same breed can be completely different.\n\nSome are:\n• Outgoing and bold\n• Shy and reserved\n• Independent\n• Clingy and anxious\n• Quick learners\n• Easily distracted\n\nUnderstanding your dog's unique temperament helps you adjust your approach. A nervous dog needs more patience and gentle encouragement. A stubborn dog needs structure and consistency.",
        title_hr: 'Osobnost je jednako važna kao i pasmina',
        content_hr: "Pasmina objašnjava što pas može raditi — osobnost objašnjava kako to radi.\n\nDva psa iste pasmine mogu biti potpuno različita.\n\nNeki su:\n• Otvoreni i hrabri\n• Sramežljivi i suzdržani\n• Neovisni\n• Prilijepljeni i anksiozni\n• Brzi učenici\n• Lako ometeni\n\nRazumijevanje jedinstvenog temperamenta pomaže prilagoditi pristup. Nervoznom psu trebaju strpljenje i nježno ohrabrivanje. Tvrdoglavom psu trebaju struktura i dosljednost."
      },
      {
        id: 4,
        title: 'How to Read Your Dog Like a Trainer',
        content: "Spend a few days simply observing. Ask yourself:\n\n• What makes my dog excited?\n• What scares or stresses them?\n• How do they react to other dogs, loud sounds, or unfamiliar people?\n• Do they follow me around (clingy) or prefer their own space (independent)?\n• Are they more motivated by food, toys, praise, or freedom?\n\nCarry a notebook or use a phone app to log these reactions. Patterns will start to emerge — and those patterns are your key to shaping behavior.",
        title_hr: 'Kako čitati psa kao trener',
        content_hr: "Provedite nekoliko dana samo promatrajući. Pitajte se:\n\n• Što mog psa uzbuđuje?\n• Čega se boji ili što ga stresira?\n• Kako reagira na pse, glasne zvukove ili nepoznate ljude?\n• Prati li me posvuda (prilijepljen) ili voli svoj prostor (neovisan)?\n• Više ga motiviraju hrana, igračke, pohvala ili sloboda?\n\nVodite bilješke (bilježnica ili aplikacija). Pojavit će se obrasci — a upravo su oni ključ oblikovanja ponašanja."
      },
      {
        id: 5,
        title: 'Motivators: The Secret to Quick Learning',
        content: "There are 3 main motivators in dogs:\n\n🍖 Food: Most dogs are food-driven. Use high-value treats like chicken, cheese, or liver for faster results.\n\n🎾 Play: Some dogs care more about a toy or tug than a snack.\n\n❤️ Affection: Praise or petting works best for deeply bonded dogs, especially older rescues or sensitive breeds.\n\nFind your dog's #1 motivator and make it your primary training currency.",
        title_hr: 'Motivatori: tajna brzog učenja',
        content_hr: "Postoje tri glavna motivatora kod pasa:\n\n🍖 Hrana: Većina pasa vođena je hranom. Za brže rezultate koristite vrlo vrijedne poslastice (piletina, sir, jetra).\n\n🎾 Igra: Nekim psima igračka ili povlačenje vrijede više od zalogaja.\n\n❤️ Nježnost: Pohvala i maženje odlično rade kod snažno vezanih pasa, posebno starijih udomljenih ili osjetljivih pasmina.\n\nPronađite motivator broj 1 i koristite ga kao glavnu „valutu” u treningu."
      },
      {
        id: 6,
        title: 'Confidence Spectrum: Bold vs. Sensitive Dogs',
        content: "Confident dogs explore new environments easily. They recover fast after mistakes. They're more likely to test boundaries but are also resilient in training.\n\nSensitive dogs may cower from loud sounds, shut down if corrected too harshly, or act out when overwhelmed. They need gentle structure, clear praise, and zero yelling.\n\nBoth types can learn equally well — but they require different leadership.",
        title_hr: 'Spektar samopouzdanja: hrabri vs. osjetljivi psi',
        content_hr: "Samopouzdani psi lako istražuju nova okruženja. Brzo se oporavljaju nakon pogrešaka. Češće testiraju granice, ali su izdržljivi u treningu.\n\nOsjetljivi psi mogu se prestrašiti glasnih zvukova, „zatvoriti” se nakon grube korekcije ili „eksplodirati” kad su preopterećeni. Trebaju nježnu strukturu, jasnu pohvalu i nimalo vike.\n\nObje skupine mogu jednako dobro učiti — ali traže drukčije vodstvo."
      },
      {
        id: 7,
        title: 'Real-World Case Study',
        content: "Take two dogs:\n\n🐕 Luna is hyperactive, alert to every noise, and loves chasing birds. She struggles with leash reactivity. Through observation, you realize she's not aggressive — she's overstimulated. So you begin training in calm environments, slowly adding distractions.\n\n🐕 Bear is calm, sometimes lazy, and very stubborn. Food barely motivates him. But when you pull out his rope toy, he lights up. You start using tug as a reward and see major progress in \"Come\" and \"Sit\" within days.\n\nYou can't train Luna like Bear. Or Bear like Luna. But you can train both successfully — once you adapt to their personalities.",
        title_hr: 'Studija slučaja iz stvarnog života',
        content_hr: "Uzmimo dva psa:\n\n🐕 Luna je hiperaktivna, reagira na svaki zvuk i obožava tjerati ptice. Muči je reaktivnost na povodniku. Promatranjem shvaćate da nije agresivna — već preopterećena podražajima. Zato počinjete trenirati u mirnim okruženjima i postupno dodajete ometanja.\n\n🐕 Bear je miran, ponekad lijen i vrlo tvrdoglav. Hrana ga jedva motivira. Ali kad izvadite uže za povlačenje, oživi. Počnete koristiti povlačenje kao nagradu i u nekoliko dana vidite veliki napredak u „Dođi” i „Sjedi”.\n\nLunu ne možete trenirati kao Beara, ni Beara kao Lunu. No oba možete uspješno trenirati — kad prilagodite pristup njihovim osobnostima."
      },
      {
        id: 8,
        title: 'The Takeaway: Know Your Dog, Then Train Them',
        content: "If you skip this step, you'll always be reacting to your dog's behavior.\n\nBut if you understand your dog's nature, you'll be anticipating needs, avoiding triggers, and choosing the exact right method — before the problem even begins.\n\n\"Don't train the dog you imagined. Train the dog you live with.\"\n\nThis mindset will save you months of confusion and fast-track every skill that follows.",
        title_hr: 'Zaključak: upoznajte psa — pa ga trenirajte',
        content_hr: "Preskočite li ovaj korak, stalno ćete samo reagirati na ponašanje.\n\nRazumijete li prirodu svog psa, predviđat ćete potrebe, izbjegavati okidače i birati točnu metodu — prije nego problem nastane.\n\n\"Ne trenirajte psa kojeg ste zamišljali. Trenirajte psa s kojim živite.\"\n\nOvakav način razmišljanja uštedjet će vam mjesece zbrke i ubrzati svaku sljedeću vještinu."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The information in this section is based on widely accepted practices in canine behavior and positive reinforcement training. Breed tendencies and temperament traits referenced here are general observations supported by organizations such as the American Kennel Club (AKC), VCA Hospitals, and the American Veterinary Society of Animal Behavior (AVSAB). For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Informacije u ovom odjeljku temelje se na općeprihvaćenim praksama iz područja ponašanja pasa i pozitivnog treninga. Spomenuti obrasci ponašanja prema pasminama i temperamentima temelje se na opservacijama podržanim od strane organizacija kao što su American Kennel Club (AKC), VCA bolnice i Američko društvo za veterinarsko ponašanje (AVSAB). Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }
    ]
  },
  '1-2': {
    id: '1-2',
    title: 'Sit',
    title_hr: 'Sjedi',
    hasRating: true,
    backgroundImage: require('../assets/checkpointBackgrounds/2.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why "Sit" Is More Than a Trick',
        content: "\"Sit\" seems simple, but it's one of the most important commands in your toolkit. It teaches impulse control, helps prevent jumping, anchors your dog in distractions, and is often the first thing they learn to listen for.\n\n\"Sit\" is your dog's first real act of communication. It says: \"I'm listening.\"",
        title_hr: 'Zašto je „Sjedi” više od trika',
        content_hr: "„Sjedi” je jednostavno, ali jedna od najvažnijih naredbi. Gradi kontrolu impulsa, pomaže spriječiti skakanje, usidri psa usred ometanja i često je prva naredba na koju uče obraćati pozornost.\n\n„Sjedi” je prva prava poruka vašeg psa: „Slušam.”"
      },
      {
        id: 2,
        title: 'Pre-Training Setup',
        content: "✅ Pick a quiet environment with no distractions\n✅ Choose a high-value treat (e.g. tiny chicken pieces)\n✅ Stand with your dog on leash or free beside you\n✅ Have a happy, encouraging tone\n\nNever train when your dog is overly excited or tired. Short, fun sessions work best.",
        title_hr: 'Priprema prije treninga',
        content_hr: "✅ Odaberite mirno okruženje bez ometanja\n✅ Pripremite vrlo vrijedne poslastice (npr. komadići piletine)\n✅ Pas može biti na povodniku ili slobodan uz vas\n✅ Koristite veseo, ohrabrujući ton\n\nNe trenirajte kad je pas preuzbuđen ili umoran. Najbolje rade kratke, zabavne sesije."
      },
      {
        id: 3,
        title: 'Step-by-Step Teaching Process',
        content: "1️⃣ Get their attention\nSay their name. Wait until they look at you.\n\n2️⃣ Lure\nPlace the treat right in front of their nose and slowly lift it upward toward the back of their head. Most dogs naturally drop their butt.\n\n3️⃣ Mark the behavior\nThe instant their rear touches the floor, say \"Yes!\" or use a clicker.\n\n4️⃣ Reward\nGive the treat immediately — timing is everything.\n\n5️⃣ Add the command\nOnly once your dog starts to sit consistently with the lure should you say \"Sit\" right before luring.",
        title_hr: 'Učenje korak po korak',
        content_hr: "1️⃣ Privucite pažnju\nRecite ime i pričekajte pogled.\n\n2️⃣ Mamac\nDržite poslasticu pred njuškom i polako je vodite prema gore, iznad zatiljka. Većina pasa prirodno spusti stražnjicu.\n\n3️⃣ Označite ponašanje\nTrenutak kad stražnjica dotakne pod recite „Da!” ili kliknite klikerom.\n\n4️⃣ Nagrada\nDajte poslasticu odmah — tajming je sve.\n\n5️⃣ Dodajte naredbu\nTek kad pas redovito sjeda uz mamac, izgovorite „Sjedi” neposredno prije vođenja mamcem."
      },
      {
        id: 4,
        title: 'Repetition and Timing Tips',
        content: "• Do 3–5 reps at a time.\n• Stop before your dog gets bored.\n• Always end on a win (a successful sit).\n\nSessions should be 2–5 minutes, several times per day. Practice before meals, walks, or playtime — so the reward is naturally motivating.",
        title_hr: 'Savjeti o ponavljanju i tajmingu',
        content_hr: "• Radite 3–5 ponavljanja u nizu.\n• Stanite prije nego se pas zasiti.\n• Uvijek završite uspjehom (dobro sjedenje).\n\nSesije neka traju 2–5 minuta, više puta dnevno. Vježbajte prije obroka, šetnje ili igre — tada je nagrada prirodno motivirajuća."
      },
      {
        id: 5,
        title: 'What Not to Do',
        content: "❌ Don't say \"Sit\" repeatedly\n❌ Don't push your dog's butt down\n❌ Don't bribe — fade the treat once behavior is learned\n❌ Don't reward sloppy sits (only mark full commitment)",
        title_hr: 'Što ne raditi',
        content_hr: "❌ Ne ponavljajte „Sjedi” iznova\n❌ Ne gurajte stražnjicu psa\n❌ Ne podmićujte — smanjujte poslasticu kad je ponašanje naučeno\n❌ Ne nagrađujte „polusjedenje” — označite samo potpuno sjedenje"
      },
      {
        id: 6,
        title: 'Transitioning to Verbal Only',
        content: "Once your dog sits with the hand lure, start using just the word \"Sit\" and a subtle hand signal.\n\nThen begin adding distractions:\n• Ask for \"Sit\" before going outside\n• At street corners\n• Before throwing a ball\n• Before putting down their food\n\nThis turns \"Sit\" into a habit, not a trick.",
        title_hr: 'Prijelaz na samu riječ',
        content_hr: "Kad pas pouzdano sjeda uz mamac, počnite koristiti samo riječ „Sjedi” i diskretan znak rukom.\n\nZatim postupno uvodite ometanja:\n• Tražite „Sjedi” prije izlaska van\n• Na raskrižjima\n• Prije bacanja loptice\n• Prije spuštanja zdjelice\n\nTako „Sjedi” postaje navika, a ne trik."
      },
      {
        id: 7,
        title: 'Real-Life Use Cases',
        content: "• Stops jumping before guests enter\n• Keeps dog still at vet or groomer\n• Helps during leash reactivity\n• Acts as an emergency reset in stressful situations\n\nTeaching \"Sit\" gives your dog something to do — instead of something to stop doing.",
        title_hr: 'Primjena u stvarnom životu',
        content_hr: "• Zaustavlja skakanje prije ulaska gostiju\n• Održava mirnoću kod veterinara ili groomera\n• Pomaže kod reaktivnosti na povodniku\n• Služi kao hitni „reset” u stresnim situacijama\n\n„Sjedi” daje psu zadatak — umjesto da samo nešto zabrani."
      },
      {
        id: 8,
        title: 'Your Goal This Week',
        content: "Get your dog to \"Sit\":\n• With food lure\n• With only your hand signal\n• With just your voice\n• In new locations\n• Around moderate distractions\n\nOnce your dog sits on cue 8 out of 10 times in all these scenarios, you've mastered this level.",
        title_hr: 'Cilj za ovaj tjedan',
        content_hr: "Postignite „Sjedi”:\n• Uz mamac\n• Samo na znak rukom\n• Samo na glas\n• Na novim lokacijama\n• Uz umjerena ometanja\n\nKad u svim ovim scenarijima pas sjeda 8 od 10 puta na znak, savladali ste ovu razinu."
      }
    ]
  },
  '1-3': {
    id: '1-3',
    title: 'Reduce Jumping on People',
    title_hr: 'Smanjenje skakanja na ljude',
    hasRating: true,
    backgroundImage: require('../assets/checkpointBackgrounds/3.jpg'),
    screens: [
      {
        id: 1,
        title: "Why Dogs Jump (It's Not to Annoy You)",
        content: "Jumping is an instinctive greeting behavior. In wild dog packs, puppies lick adult mouths as a form of greeting. Your dog may jump because:\n\n• They're excited\n• They want attention\n• They've been accidentally rewarded for it\n\nJumping = \"Hi! Hi! I love you! Notice me!\"",
        title_hr: 'Zašto psi skaču (nije da bi vas živcirali)',
        content_hr: "Skakanje je instinktivno pozdravno ponašanje. U čoporima štenci ližu njuške odraslima kao pozdrav. Vaš pas može skakati jer:\n\n• Uzbuđen je\n• Traži pažnju\n• Nenamjerno je nagrađivan za to\n\nSkakanje = „Bok! Bok! Volim te! Primijeti me!”"
      },
      {
        id: 2,
        title: 'Why Saying "No!" Doesn\'t Work',
        content: "When your dog jumps and you yell, push, or grab them:\n\n• They still get your attention (reward)\n• They think it's a game\n• They become more excited\n\nEven negative attention reinforces jumping.",
        title_hr: 'Zašto „Ne!” ne radi',
        content_hr: "Kad pas skoči, a vi vičete, gurate ili ga hvatate:\n\n• I dalje dobiva vašu pažnju (nagradu)\n• Misli da je to igra\n• Postaje još uzbuđeniji\n\nČak i negativna pažnja potkrepljuje skakanje."
      },
      {
        id: 3,
        title: 'The Core Principle: Withhold All Attention',
        content: "Here's the rule:\n\n🛑 No touch\n🛑 No talk\n🛑 No eye contact\n\nAs soon as your dog jumps, freeze. Turn your back. Say nothing. The moment all four paws hit the ground, then praise or reward.\n\nThis teaches: \"Jumping = I get ignored. Calm behavior = I get attention.\"",
        title_hr: 'Glavno pravilo: uskraćivanje svake pažnje',
        content_hr: "Pravilo glasi:\n\n🛑 Bez dodira\n🛑 Bez razgovora\n🛑 Bez kontakta očima\n\nČim pas skoči, ukočite se. Okrenite leđa. Ne govorite ništa. Čim sve četiri šape dotaknu tlo — pohvalite ili nagradite.\n\nPoruka je: „Skakanje = ignoriraju me. Mirno ponašanje = dobijem pažnju.”"
      },
      {
        id: 4,
        title: 'Teaching an Alternative Behavior',
        content: "The best way to stop jumping? Teach an incompatible one: \"Sit.\"\n\nIf your dog is sitting, they can't be jumping. Practice this sequence:\n\n1. Approach your dog.\n2. If they stay seated, reward.\n3. If they jump, walk away silently.\n4. Repeat. Over and over.",
        title_hr: 'Naučite alternativu',
        content_hr: "Najbolji način da zaustavite skakanje? Naučite nekompatibilno ponašanje: „Sjedi”.\n\nAko pas sjedi, ne može skakati. Vježbajte:\n\n1. Približite se psu.\n2. Ostaje li sjediti — nagradite.\n3. Ako skoči — tiho se udaljite.\n4. Ponavljajte. Iznova i iznova."
      },
      {
        id: 5,
        title: 'Practice With Visitors',
        content: "Dogs usually regress when guests arrive. Here's how to prepare:\n\n• Use a leash at first\n• Ask guests to ignore the dog until calm\n• Set up \"practice arrivals\" with friends\n• Only reward your dog once they remain calm for 5+ seconds",
        title_hr: 'Vježba s posjetiteljima',
        content_hr: "Psi često „koraknu unatrag” kad dođu gosti. Priprema:\n\n• U početku koristite povodnik\n• Zamolite goste da ignoriraju psa dok se ne smiri\n• Organizirajte „probne dolaske” s prijateljima\n• Nagradite tek kad ostane miran 5+ sekundi"
      },
      {
        id: 6,
        title: 'Use Management Tools',
        content: "During the training period:\n\n• Keep your dog on leash when guests arrive\n• Use a baby gate to prevent door-rushing\n• Provide a mat or bed to redirect them to\n• Use scatter feeding (throw treats on floor when guest enters)",
        title_hr: 'Koristite alate za upravljanje',
        content_hr: "Tijekom treninga:\n\n• Držite psa na povodniku pri dolasku gostiju\n• Koristite zaštitnu ogradu da spriječite juriš na vrata\n• Imate prostirku ili krevet kao preusmjerenje\n• Koristite „rasipnu hranidbu” (bacite poslastice po podu pri ulasku gosta)"
      },
      {
        id: 7,
        title: 'Common Mistakes',
        content: "❌ Saying \"Off\" repeatedly\n❌ Petting while they're still excited\n❌ Letting it slide \"just this once\"\n❌ Allowing kids to encourage it\n\nInconsistency = confusion. Every person your dog meets must follow the same rules — or it won't stick.",
        title_hr: 'Česte pogreške',
        content_hr: "❌ Ponavljanje „Dole/Siđi”\n❌ Maženje dok je još uzbuđen\n❌ „Samo ovaj put” popuštanje\n❌ Djeci dopušteno poticati skakanje\n\nNedosljednost = zbrka. Svi ljudi moraju slijediti ista pravila — inače navika neće nestati."
      },
      {
        id: 8,
        title: 'Success Looks Like This',
        content: "• Your dog greets you calmly at the door\n• Guests walk in without chaos\n• You can redirect jumping to a \"Sit\" or \"Go to place\"\n• Your dog waits patiently for interaction instead of demanding it\n\nYou've now established leadership — through calm consistency, not force.",
        title_hr: 'Kako izgleda uspjeh',
        content_hr: "• Pas vas mirno dočekuje na vratima\n• Gosti ulaze bez kaosa\n• Skakanje preusmjeravate na „Sjedi” ili „Mjesto”\n• Pas strpljivo čeka interakciju umjesto da je traži\n\nSada ste uspostavili vodstvo — kroz mirnu dosljednost, ne silu."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The training approach in this section is based on positive reinforcement principles and behavioral guidelines provided by trusted organizations such as the American Kennel Club (AKC), ASPCA, and the American Veterinary Society of Animal Behavior (AVSAB). These sources emphasize consistency, non-violent correction, and redirecting behavior through alternative cues. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Trening metode u ovom odjeljku temelje se na principima pozitivnog potkrepljenja i smjernicama za ponašanje koje pružaju renomirane organizacije kao što su American Kennel Club (AKC), ASPCA i Američko društvo za veterinarsko ponašanje (AVSAB). Ovi izvori naglašavaju dosljednost, nenasilnu korekciju i preusmjeravanje ponašanja kroz alternativne naredbe. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '2-1': {
    id: '2-1',
    title: 'How Dogs Learn (Positive Reinforcement Explained)',
    title_hr: 'Kako psi uče (pozitivno potkrepljenje objašnjeno)',
    backgroundImage: require('../assets/checkpointBackgrounds/4.jpg'),
    screens: [
      {
        id: 1,
        title: "Your Dog Isn't Stubborn — You're Just Speaking the Wrong Language",
        content: "Dogs aren't born understanding human words or intentions. They learn through associations. Every behavior is repeated because it gets some kind of result — a reward, a feeling, or attention.\n\nIf you want your dog to choose good behavior, you must make that choice worth it.",
        title_hr: 'Vaš pas nije tvrdoglav — govorite pogrešnim jezikom',
        content_hr: "Psi se ne rađaju razumijevajući ljudske riječi ili namjere. Uče putem povezanosti. Svako se ponašanje ponavlja jer donosi neki rezultat — nagradu, osjećaj ili pažnju.\n\nŽelite li da pas izabere dobro ponašanje, učinite taj izbor isplativim."
      },
      {
        id: 2,
        title: 'What Is Positive Reinforcement?',
        content: "Positive reinforcement means:\n➡️ If your dog does something you like, you immediately reward them to increase the chance they do it again.\n\nRewards can be:\n• Treats\n• Play\n• Praise\n• Freedom (off-leash, going outside)\n\nThe key is timing. The reward must come within 1–2 seconds of the behavior.",
        title_hr: 'Što je pozitivno potkrepljenje?',
        content_hr: "Pozitivno potkrepljenje znači:\n➡️ Kad pas učini nešto što želite, odmah ga nagradite kako bi to ponovio.\n\nNagrade mogu biti:\n• Poslastice\n• Igra\n• Pohvala\n• Sloboda (bez povodnika, izlazak van)\n\nKljuč je tajming. Nagrada mora stići unutar 1–2 sekunde nakon ponašanja."
      },
      {
        id: 3,
        title: 'Why Punishment Fails (And Hurts the Bond)',
        content: "When you punish a dog:\n• You're punishing what already happened\n• You create fear, not understanding\n• You often punish the wrong thing (e.g. they chewed because they were bored, not \"naughty\")\n\nFear-based methods lead to:\n• Broken trust\n• Confusion\n• Hiding or defensive aggression\n• \"Looking guilty\" (which is actually fear, not remorse)\n\nInstead of punishment, we use management, redirection, and reward-based teaching.",
        title_hr: 'Zašto kazna ne uspijeva (i šteti vezi)',
        content_hr: "Kad kažnjavate psa:\n• Kažnjavate već učinjeno\n• Stvarate strah, ne razumijevanje\n• Često kažnjavate krivu stvar (npr. žvakao je iz dosade, ne „zločestoće”)\n\nMetode temeljene na strahu vode do:\n• Nar ušenog povjerenja\n• Zbunjenosti\n• Skrivanja ili obrambene agresije\n• „Krivog” pogleda (zapravo strah, ne grižnja savjesti)\n\nUmjesto kazne koristimo upravljanje, preusmjeravanje i učenje uz nagradu."
      },
      {
        id: 4,
        title: "The ABC Formula (Trainer's Secret)",
        content: "Think like a trainer using the ABC model:\n\n🅰️ Antecedent – What happened right before the behavior?\n🅱️ Behavior – What did the dog do?\n🅲 Consequence – What happened right after?\n\nExample:\nA: You open the treat drawer\nB: Dog runs to you and sits\nC: You give them a treat\n\nOver time, your dog learns: \"When I see signs of food, sitting gets me paid.\"\n\nThat's learning.",
        title_hr: 'ABC formula (tajna trenera)',
        content_hr: "Razmišljajte kao trener uz ABC model:\n\n🅰️ Antecedent – Što se dogodilo neposredno prije ponašanja?\n🅱️ Behavior – Što je pas učinio?\n🅲 Consequence – Što se dogodilo odmah nakon?\n\nPrimjer:\nA: Otvorite ladicu s poslasticama\nB: Pas dotrči i sjedne\nC: Dajete mu poslasticu\n\nS vremenom pas uči: „Kad vidim znakove hrane, sjedenje me isplati.”\n\nTo je učenje."
      },
      {
        id: 5,
        title: 'How to "Capture" Good Behavior',
        content: "Don't just correct what's wrong — reward what's right.\n\nIf your dog lies quietly on their bed, reward them. If they look at you instead of barking at a dog across the street, mark it.\n\nThe more often you reinforce calm, focused, or polite behavior, the more your dog will offer it without being asked.\n\nThis is how professional trainers raise dream dogs — they reinforce the good before the bad shows up.",
        title_hr: 'Kako „uhvatiti” dobro ponašanje',
        content_hr: "Ne ispravljajte samo loše — nagrađujte dobro.\n\nLeži li pas mirno na svom mjestu, nagradite. Pogleda li vas umjesto da zalaje na psa preko ceste, označite.\n\nŠto češće potkrepljujete mirno, fokusirano i pristojno ponašanje, to će ga češće nuditi sam od sebe.\n\nTako profesionalci odgajaju „pse iz snova” — nagrađuju dobro prije nego se pojavi loše."
      },
      {
        id: 6,
        title: 'What to Do Instead of Saying "No"',
        content: "Instead of reacting to bad behavior:\n\n1. Ask yourself: \"What would I rather my dog do?\"\n2. Teach that alternate behavior clearly (e.g., sit instead of jump, chew toy instead of furniture)\n3. Reinforce the better choice consistently\n\nThis is the mindset shift that transforms reactive owners into confident leaders.",
        title_hr: 'Što raditi umjesto „Ne”',
        content_hr: "Umjesto reakcije na loše ponašanje:\n\n1. Pitajte se: „Što želim da moj pas radi umjesto toga?”\n2. Jasno naučite alternativu (npr. sjedi umjesto skakanja, žvakalica umjesto namještaja)\n3. Dosljedno potkrepljujte bolji izbor\n\nTakav zaokret u razmišljanju pretvara reaktivne vlasnike u samopouzdane vođe."
      },
      {
        id: 7,
        title: 'Success Takes Reps, Timing, and Emotion',
        content: "Dogs don't generalize well. Just because they \"sit\" in the kitchen doesn't mean they'll sit in the park. You must train:\n\n• In different rooms\n• With and without distractions\n• At various times of day\n• Around real-world triggers\n\nRepetition + consistency + immediate rewards = fluent behavior.",
        title_hr: 'Uspjeh traži ponavljanja, tajming i emociju',
        content_hr: "Psi slabo generaliziraju. To što „sjedi” u kuhinji ne znači da će sjesti u parku. Treba trenirati:\n\n• U različitim prostorijama\n• S ometanjima i bez njih\n• U različito doba dana\n• Uz stvarne okidače\n\nPonavljanje + dosljednost + brza nagrada = tečno ponašanje."
      },
      {
        id: 8,
        title: 'Summary: Your New Mindset as a Trainer',
        content: "🐶 Behavior isn't random\n🔁 Behavior that gets reinforced = repeated\n⛔ Behavior that gets ignored or redirected = fades\n💬 Clear communication is your #1 tool\n💖 Reinforcement builds trust, cooperation, and joy\n\nStart thinking like your dog: \"What's in it for me?\" Then make the right choice easy, and the wrong choice irrelevant.",
        title_hr: 'Sažetak: novi način razmišljanja trenera',
        content_hr: "🐶 Ponašanje nije nasumično\n🔁 Potkrepljeno ponašanje = ponavlja se\n⛔ Ignorirano/preusmjereno ponašanje = blijedi\n💬 Jasna komunikacija je alat broj 1\n💖 Potkrepljenje gradi povjerenje, suradnju i radost\n\nRazmišljajte kao pas: „Što se meni isplati?” Zatim učinite dobar izbor lakim, a loš — nebitnim."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The content in this section is based on modern behavioral science and the principles of positive reinforcement. Concepts such as the ABC model, reinforcement timing, and motivation are drawn from the practices of organizations like the American Veterinary Society of Animal Behavior (AVSAB), VCA Animal Hospitals, and training frameworks by the American Kennel Club (AKC). For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Sadržaj u ovom odjeljku temelji se na suvremenoj znanosti o ponašanju i principima pozitivnog potkrepljenja. Pojmovi poput ABC modela, tajminga nagrade i motivacije preuzeti su iz praksi organizacija poput Američkog društva za veterinarsko ponašanje (AVSAB), VCA bolnica i edukacijskih smjernica American Kennel Cluba (AKC). Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '2-2': {
    id: '2-2',
    title: 'Stay',
    title_hr: 'Ostani',
    hasRating: true,
    backgroundImage: require('../assets/checkpointBackgrounds/5.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why "Stay" Builds Self-Control Like Nothing Else',
        content: "\"Stay\" is the ultimate patience-builder. It teaches your dog how to:\n• Wait\n• Hold still despite distractions\n• Trust that good things come with time\n\nIt's not just obedience — it's emotional regulation. A strong \"Stay\" makes vet visits, guests, car rides, and public outings 10× easier.",
        title_hr: 'Zašto „Ostani” gradi samokontrolu kao ništa drugo',
        content_hr: "„Ostani” je ultimativni graditelj strpljenja. Uči psa kako:\n• Čekati\n• Ostati miran usprkos ometanjima\n• Vjerovati da dobre stvari dolaze s vremenom\n\nNije samo poslušnost — to je emocionalna regulacija. Snažno „Ostani” olakšava preglede, goste, vožnje i boravak u javnosti 10×."
      },
      {
        id: 2,
        title: 'Understand the 3 Ds of Stay',
        content: "Training \"Stay\" is about increasing three things gradually:\n\n⏱️ Duration – How long your dog holds position\n📏 Distance – How far you can move away\n🎯 Distraction – What's happening around them\n\nStart with low amounts of each. Don't jump ahead.",
        title_hr: 'Tri D faktora kod „Ostani”',
        content_hr: "Učenje „Ostani” znači postupno povećavati tri stvari:\n\n⏱️ Trajanje – koliko dugo drži položaj\n📏 Udaljenost – koliko se možete udaljiti\n🎯 Ometanja – što se događa oko njega\n\nKrenite s malim količinama svega. Ne preskačite korake."
      },
      {
        id: 3,
        title: 'Step-by-Step: Teaching "Stay"',
        content: "1️⃣ Ask for a \"Sit\" or \"Down\"\n\n2️⃣ Put your palm out and say \"Stay\"\n\n3️⃣ Wait 1–2 seconds\n\n4️⃣ Return to your dog, say \"Yes!\", then reward\n\n5️⃣ Use a release word (e.g., \"Okay!\" or \"Free!\")\n\n6️⃣ Repeat, gradually increasing the wait time\n\nOnly reward after you return to your dog and release them. Don't reward while they're staying — reward after they've succeeded.",
        title_hr: '„Ostani” korak po korak',
        content_hr: "1️⃣ Zatražite „Sjedi” ili „Lezi”\n\n2️⃣ Ispružite dlan i recite „Ostani”\n\n3️⃣ Pričekajte 1–2 sekunde\n\n4️⃣ Vratite se do psa, recite „Da!” i nagradite\n\n5️⃣ Koristite riječ oslobađanja (npr. „Može!”)\n\n6️⃣ Ponavljajte, postupno produljujući čekanje\n\nNagrađujte tek nakon što se vratite i oslobodite psa. Ne nagrađujte usred ostanka — već nakon uspjeha."
      },
      {
        id: 4,
        title: 'Introducing Distance and Distraction',
        content: "Once your dog can stay for 10–15 seconds, take a single step back. Wait. Step forward. Reward.\n\nAdd only one step at a time, and mix in easy reps.\n\nAdd distractions slowly:\n• Light movement\n• A tossed toy nearby\n• A person walking past\n\nIf your dog breaks the stay, no punishment — simply say \"Oops!\" and reset.",
        title_hr: 'Uvođenje udaljenosti i ometanja',
        content_hr: "Kad pas može ostati 10–15 sekundi, napravite jedan korak unatrag. Pričekajte. Vratite se. Nagradite.\n\nDodajte po jedan korak i ubacujte lakše ponavljanja.\n\nOmetanja uvodite polako:\n• Blagi pokreti\n• Bačena igračka u blizini\n• Prolaznik\n\nAko prekine ostanak, bez kazne — recite „Ups!” i resetirajte."
      },
      {
        id: 5,
        title: 'Use Real-Life Opportunities',
        content: "Don't just train \"Stay\" during drills. Practice during:\n\n• Mealtimes\n• Doorbell rings\n• Leash clipping\n• While cooking\n• Phone calls\n\nThe more you use it, the stronger it becomes.",
        title_hr: 'Koristite prilike iz svakodnevice',
        content_hr: "Ne učite „Ostani” samo u vježbama. Primjenjujte ga tijekom:\n\n• Obroka\n• Zvona na vratima\n• Stavljanja povodnika\n• Kuhanja\n• Telefonskih poziva\n\nŠto ga više koristite, to je jači."
      },
      {
        id: 6,
        title: 'Common Mistakes to Avoid',
        content: "❌ Forgetting a release word\n❌ Jumping ahead in difficulty\n❌ Saying \"Stay\" repeatedly\n❌ Punishing for mistakes\n❌ Rewarding during the stay\n\nStay should feel like a mini meditation, not a panic test.",
        title_hr: 'Pogreške koje treba izbjeći',
        content_hr: "❌ Zaboravljena riječ oslobađanja\n❌ Prebrzo podizanje težine\n❌ Ponavljanje „Ostani” iznova\n❌ Kažnjavanje pogrešaka\n❌ Nagrađivanje tijekom ostanka\n\n„Ostani” treba izgledati kao mini meditacija, ne test panike."
      },
      {
        id: 7,
        title: 'Tips to Make Stay Solid',
        content: "✅ Start close, reward often\n✅ Practice 3–5 times a day\n✅ Keep your body relaxed (don't intimidate)\n✅ Use a consistent tone and hand signal\n✅ Gradually phase out rewards\n\nThink of \"Stay\" as a muscle — build it in sets, not marathons.",
        title_hr: 'Savjeti za čvrsto „Ostani”',
        content_hr: "✅ Krenite blizu, nagrađujte često\n✅ Vježbajte 3–5 puta dnevno\n✅ Tijelo opušteno (bez zastrašivanja)\n✅ Dosljedan ton i znak rukom\n✅ Postupno smanjujte nagrade\n\nZamislite „Ostani” kao mišić — gradite ga u serijama, ne maratonima."
      },
      {
        id: 8,
        title: 'When Stay Works, Life Gets Easier',
        content: "A reliable \"Stay\" helps your dog:\n\n• Avoid running into the street\n• Stay calm during deliveries or guests\n• Remain still for grooming or photos\n• Develop trust and self-restraint\n\nThis is one of the most practical skills you can teach. Use it every single day.",
        title_hr: 'Kad „Ostani” radi, život je lakši',
        content_hr: "Pouzdano „Ostani” pomaže psu da:\n\n• Ne istrči na cestu\n• Ostane miran uz dostave ili goste\n• Bude nepomičan za grooming ili fotografije\n• Razvije povjerenje i samosuzdržavanje\n\nJedna je od najpraktičnijih vještina — koristite je svaki dan."
      }
    ]
  },
  '2-3': {
    id: '2-3',
    title: 'Curbing Excessive Barking',
    title_hr: 'Suzbijanje pretjeranog lajanja',
    hasRating: true,
    backgroundImage: require('../assets/checkpointBackgrounds/6.jpg'),
    screens: [
      {
        id: 1,
        title: 'First, Understand: Barking Is Communication',
        content: "Your dog isn't barking to annoy you. They're telling you something. Barking is a normal behavior — it only becomes a problem when it's excessive or inappropriate.\n\nThere are different types of barking:\n• Alert barking (\"Something's out there!\")\n• Demand barking (\"Play with me!\")\n• Boredom barking (\"I'm frustrated!\")\n• Anxiety barking (\"I'm scared and alone!\")\n• Attention barking (\"Look at me!\")\n\nUnderstanding why they bark is the key to solving it.",
        title_hr: 'Prvo shvatite: lajanje je komunikacija',
        content_hr: "Pas ne laje da bi vas živcirao. Nešto vam poručuje. Lajanje je normalno — problem je kad je pretjerano ili neumjesno.\n\nPostoje različite vrste lajanja:\n• Upozoravajuće (\"Nešto je vani!\")\n• Zahtjevno (\"Igraj se sa mnom!\")\n• Iz dosade (\"Frustriran sam!\")\n• Tjeskobno (\"Strah me i sam sam!\")\n• Za pažnju (\"Pogledaj me!\")\n\nRazumijevanje razloga ključ je rješenja."
      },
      {
        id: 2,
        title: 'Step 1: Identify the Trigger',
        content: "Observe your dog for 2–3 days:\n\n• What time does the barking happen?\n• What triggers it — people, noises, being alone?\n• Does the barking stop when they get something?\n\nOnce you know what fuels it, you can change the pattern.",
        title_hr: 'Korak 1: prepoznajte okidač',
        content_hr: "Promatrajte psa 2–3 dana:\n\n• U koje doba laje?\n• Što pokreće — ljudi, zvukovi, samoća?\n• Prestaje li kad nešto dobije?\n\nKad znate što ga hrani, možete promijeniti obrazac."
      },
      {
        id: 3,
        title: 'Step 2: Remove the Reward (Attention = Fuel)',
        content: "If your dog barks and gets:\n• Yelled at\n• Looked at\n• Picked up\n• Let outside\n• Thrown a toy\n\n…you've rewarded the bark.\n\nEven saying \"No!\" can reinforce it. Instead:\n\n🛑 Ignore\n✅ Wait for silence\n🎉 Then reward calm behavior\n\nThis is the heart of fixing demand or attention barking.",
        title_hr: 'Korak 2: uklonite nagradu (pažnja = gorivo)',
        content_hr: "Ako pas zalaje i dobije:\n• Viku\n• Pogled\n• Podizanje u naručje\n• Izlazak van\n• Bačenu igračku\n\n…nagradili ste lajanje.\n\nČak i „Ne!” ga može potkrijepiti. Umjesto toga:\n\n🛑 Ignorirajte\n✅ Pričekajte tišinu\n🎉 Zatim nagradite mirnoću\n\nOvo je srž rješavanja zahtjevnog/pažnjom potaknutog lajanja."
      },
      {
        id: 4,
        title: 'Step 3: Teach an Incompatible Behavior',
        content: "Replace barking with:\n\n• \"Quiet\" command (taught using treats)\n• \"Go to Place\" (mat training)\n• A sniffing game or lick mat\n• Redirect to chew or puzzle toy\n\nGive your dog something else to do instead of bark.",
        title_hr: 'Korak 3: naučite nekompatibilno ponašanje',
        content_hr: "Zamijenite lajanje s:\n\n• Naredbom „Tiho” (uz poslastice)\n• „Idi na mjesto” (trening prostirke)\n• Njuhalicom ili lick-prostirkom\n• Preusmjeravanjem na žvakalicu ili zagonetku\n\nDajte psu nešto drugo za raditi umjesto lajanja."
      },
      {
        id: 5,
        title: 'Step 4: Prevent Boredom Barking',
        content: "Dogs who bark when alone or under-stimulated need a richer environment:\n\n• Rotate chew toys\n• Use puzzle feeders\n• Give longer sniffy walks\n• Add training games throughout the day\n• Consider doggy daycare or a midday walker\n\nA tired dog is a quiet dog.",
        title_hr: 'Korak 4: spriječite lajanje iz dosade',
        content_hr: "Psi koji laju sami ili zbog manjka stimulacije trebaju bogatije okruženje:\n\n• Rotirajte žvakalice\n• Koristite hranilice-zagonetke\n• Dajte duže „njuškajuće” šetnje\n• Ubacujte trening-igre kroz dan\n• Razmislite o vrtiću ili šetaču u podne\n\nUmoran pas je tih pas."
      },
      {
        id: 6,
        title: 'When to Use "Quiet" Command',
        content: "1️⃣ Wait for a break in barking\n\n2️⃣ Say \"Yes!\" and reward\n\n3️⃣ Label it as \"Quiet\" only when your dog succeeds\n\n4️⃣ Practice daily with mild triggers (e.g., knocking)\n\nNever yell \"Quiet!\" while they're barking. That teaches nothing.",
        title_hr: 'Kada koristiti naredbu „Tiho”',
        content_hr: "1️⃣ Pričekajte kratku pauzu u lajanju\n\n2️⃣ Recite „Da!” i nagradite\n\n3️⃣ Nazovite to „Tiho” tek kad pas uspije\n\n4️⃣ Svakodnevno vježbajte na blagim okidačima (npr. kucanje)\n\nNikad ne vičite „Tiho!” dok laje — time ne učite ništa."
      },
      {
        id: 7,
        title: 'Things That Backfire',
        content: "❌ Yelling\n❌ Bark collars\n❌ Inconsistency\n❌ Reinforcing barking with attention\n❌ Thinking barking = dominance (it doesn't)\n\nYour job is to remove the reason and teach an alternative.",
        title_hr: 'Što ima suprotan učinak',
        content_hr: "❌ Vikanje\n❌ Ogrlice protiv lajanja\n❌ Nedosljednost\n❌ Potkrepljivanje pažnjom\n❌ Vjerovanje da lajanje = dominacija (nije)\n\nVaš je zadatak ukloniti razlog i naučiti alternativu."
      },
      {
        id: 8,
        title: 'Celebrate Calm',
        content: "Reward your dog not just for silence — but for choosing silence when something exciting happens.\n\nThat's true self-control.\n\nYour goal isn't to stop all barking — it's to give your dog better ways to communicate and cope.",
        title_hr: 'Slavite mir',
        content_hr: "Nagrađujte psa ne samo za tišinu — već za odabir tišine kad se dogodi nešto uzbudljivo.\n\nTo je prava samokontrola.\n\nCilj nije zaustaviti svo lajanje — već dati psu bolje načine komunikacije i nošenja sa situacijom."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The techniques in this section are based on humane and science-backed behavior modification strategies promoted by the American Veterinary Society of Animal Behavior (AVSAB), ASPCA, and VCA Animal Hospitals. These organizations recommend positive reinforcement, trigger analysis, and enrichment-based redirection over punishment or outdated dominance models. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Tehnike u ovom odjeljku temelje se na humanim i znanstveno utemeljenim strategijama modifikacije ponašanja koje preporučuju Američko društvo za veterinarsko ponašanje (AVSAB), ASPCA i VCA bolnice. Ove organizacije preporučuju pozitivno potkrepljenje, analizu okidača i preusmjeravanje putem obogaćenja okoline, umjesto kažnjavanja ili zastarjelih modela dominacije. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '3-1': {
    id: '3-1',
    title: 'Dog Body Language & Signals',
    title_hr: 'Govor tijela i signali pasa',
    backgroundImage: require('../assets/checkpointBackgrounds/7.jpg'),
    screens: [
      {
        id: 1,
        title: 'Your Dog Is Speaking — Are You Listening?',
        content: "Dogs don’t use words, but they communicate constantly. If you want to avoid confusion, aggression, or fear-based reactions, you must learn to read their body language.\n\nKnowing the difference between a \"happy wag\" and a \"warning wag\" can prevent bites, build confidence, and deepen your bond like nothing else.",
        title_hr: 'Pas “govori” — slušate li ga?',
        content_hr: "Psi ne koriste riječi, ali stalno komuniciraju. Želite li izbjeći zbrku, agresiju ili reakcije iz straha, morate naučiti čitati govor njihovog tijela.\n\nRazlikovanje „veselog mahanja” od „upozoravajućeg mahanja” može spriječiti ugrize, izgraditi samopouzdanje i produbiti vašu vezu kao ništa drugo."
      },
      {
        id: 2,
        title: 'The “Whole Picture” Rule',
        content: "Never judge a dog’s mood based on one body part. Always observe:\n\n• Tail position\n• Ear posture\n• Eye shape\n• Body tension\n• Mouth (open, tight, panting, closed)\n• Vocalizations\n\nDogs are contextual communicators. That means you need to interpret all of their signals as a complete picture — not in isolation.",
        title_hr: 'Pravilo “cijele slike”',
        content_hr: "Nikad ne procjenjujte raspoloženje psa po jednom dijelu tijela. Uvijek promatrajte:\n\n• Položaj repa\n• Položaj ušiju\n• Oblik očiju\n• Napetost tijela\n• Usta (otvorena, zategnuta, dahtanje, zatvorena)\n• Vokalizacije\n\nPsi komuniciraju u kontekstu. Signale treba tumačiti kao cjelinu, ne izolirano."
      },
      {
        id: 3,
        title: 'Signs of Relaxation and Trust',
        content: "• Loose, wiggly body\n• Soft eyes (almond-shaped)\n• Gentle wag from middle of tail\n• Tongue hanging, mouth open\n• Ears relaxed (not forward or pinned)\n• Rolling onto back (in safe, known contexts)\n\nThis is a good time to approach, reward, or begin training.",
        title_hr: 'Znakovi opuštenosti i povjerenja',
        content_hr: "• Mekano, „valovito” tijelo\n• Blage, bademaste oči\n• Nježno mahanje iz sredine repa\n• Jezik vani, usta otvorena\n• Opuštene uši (ne naprijed ni priljubljene)\n• Prevrtanje na leđa (u sigurnom, poznatom okruženju)\n\nTo je dobro vrijeme za pristup, nagradu ili početak treninga."
      },
      {
        id: 4,
        title: 'Signs of Stress or Discomfort (Subtle “Whispers”)',
        content: "• Yawning (not tired)\n• Lip licking or tongue flicks\n• Looking away or head turn\n• Freezing or moving in slow motion\n• Scratching when not itchy\n• Shaking off like they’re wet\n\nThese are early warning signs that your dog is feeling anxious or overstimulated.",
        title_hr: 'Znakovi stresa ili nelagode (suptilni „šapti”)',
        content_hr: "• Zijevanje (nije pospanost)\n• Lizanje usana ili kratki izbačaji jezika\n• Skretanje pogleda ili okret glave\n• Ukočenost ili „usporeni film” pokreti\n• Češanje bez svrbeža\n• Otresanje kao da je mokar\n\nTo su rani znakovi tjeskobe ili preopterećenosti podražajima."
      },
      {
        id: 5,
        title: 'Signs of Fear or Escalating Tension',
        content: "• Ears pinned back\n• Tail tucked or tight and low\n• Whites of eyes showing (\"whale eye\")\n• Crouching, hiding, backing away\n• Growling, snarling, showing teeth\n• Lunging or sudden barking\n\nYour dog is not being \"bad.\" They’re asking for space — loudly. Respect these signals.\n\nPunishing growls removes the warning system and can lead to \"silent\" bites.",
        title_hr: 'Znakovi straha ili rastuće napetosti',
        content_hr: "• Uši priljubljene unatrag\n• Rep podvijen ili nisko zategnut\n• Vidljivo „bjeloočje” (whale eye)\n• Čučanje, skrivanje, povlačenje\n• Režanje, keženje zubi\n• Juriš ili iznenadno lajanje\n\nPas nije „zločest” — glasno traži prostor. Poštujte te signale.\n\nKažnjavanje režanja uklanja sustav upozorenja i može dovesti do „tihih” ugriza."
      },
      {
        id: 6,
        title: 'What a Wagging Tail Really Means',
        content: "Tail wagging doesn’t always mean \"happy.\"\n\n• Low, slow wag = uncertainty\n• High, stiff wag = arousal, possibly confrontation\n• Wide, full-body wag = happy, friendly\n• Very fast, twitchy wag = overexcitement or tension\n\nWhere the tail is held and how it moves tells you everything.",
        title_hr: 'Što zapravo znači mahanje repom',
        content_hr: "Mahanje repom ne znači uvijek „sretan”.\n\n• Nisko, sporo mahanje = nesigurnost\n• Visoko, kruto mahanje = pobuđenost, moguća konfrontacija\n• Široko, cijelo tijelo = sretan, prijateljski\n• Vrlo brzo, podrhtavajuće = preuzbuđenost ili napetost\n\nVisina i način kretanja repa govore sve."
      },
      {
        id: 7,
        title: 'How to React to Signals Properly',
        content: "✅ If you see calming signals (licks, yawns, turning away), slow down.\n✅ If you see fear signals, give your dog space. Don’t reach.\n✅ If your dog is alert and stiff, don’t escalate — redirect.\n✅ If they’re relaxed and loose, it’s a great moment to reinforce.",
        title_hr: 'Kako ispravno reagirati na signale',
        content_hr: "✅ Vidite li umirujuće signale (lizanje, zijevanje, okretanje glave) — usporite.\n✅ Na znakove straha — dajte prostor. Ne posežite rukom.\n✅ Ako je pas budan i ukočen — ne eskalirajte, preusmjerite.\n✅ Ako je opušten i mekan — odličan trenutak za nagradu."
      },
      {
        id: 8,
        title: 'Reading Body Language = Real Leadership',
        content: "When you can read your dog’s emotions, you become proactive instead of reactive.\n\nYou’ll prevent leash reactivity, reduce barking, and build trust faster.\n\nYour dog will feel seen — and that’s the foundation of real control.\n\n\"Good trainers listen before they speak. Great trainers respond before they react.\"",
        title_hr: 'Čitanje govora tijela = pravo vodstvo',
        content_hr: "Kad čitate emocije psa, postajete proaktivan, a ne reaktivan.\n\nSprječavate reaktivnost na povodniku, smanjujete lajanje i brže gradite povjerenje.\n\nPas se osjeća viđenim — to je temelj stvarne kontrole.\n\n„Dobri treneri slušaju prije nego govore. Odlični odgovaraju prije nego reagiraju.”"
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The content in this section is informed by expert guidelines in canine communication and behavior from organizations such as the American Veterinary Society of Animal Behavior (AVSAB), the American Kennel Club (AKC), and VCA Animal Hospitals. Understanding stress signals, calming cues, and body posture is essential for safe and effective training. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Sadržaj u ovom odjeljku temelji se na stručnim smjernicama o psećoj komunikaciji i ponašanju koje pružaju organizacije poput Američkog društva za veterinarsko ponašanje (AVSAB), American Kennel Cluba (AKC) i VCA bolnica. Razumijevanje signala stresa, umirujućih signala i govora tijela ključno je za siguran i učinkovit trening. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '3-2': {
    id: '3-2',
    title: 'Come When Called',
    title_hr: 'Dođi na poziv',
    backgroundImage: require('../assets/checkpointBackgrounds/8.jpg'),
    screens: [
      {
        id: 1,
        title: '“Come” Is a Life-Saving Skill',
        content: "A reliable recall means your dog returns to you immediately — no matter the distractions. It can:\n\n• Save your dog’s life in traffic\n• Help avoid fights at dog parks\n• End dangerous situations instantly\n\nBut to work, \"Come\" must be unbreakably positive.",
        title_hr: '„Dođi” je vještina koja spašava život',
        content_hr: "Pouzdan povratak znači da se pas odmah vraća vama — bez obzira na ometanja. To može:\n\n• Spasiti život u prometu\n• Spriječiti sukobe u psećem parku\n• Trenutačno završiti opasne situacije\n\nDa bi funkcioniralo, „Dođi” mora uvijek značiti nešto pozitivno."
      },
      {
        id: 2,
        title: 'Why Most Recalls Fail',
        content: "• The dog was punished after coming\n• \"Come\" is used only when fun ends (park, bath, crate)\n• The dog isn’t conditioned to respond under distraction\n• \"Come\" was repeated too many times and lost meaning\n\nWe want your dog to love the word \"Come.\"",
        title_hr: 'Zašto većina povrataka ne uspije',
        content_hr: "• Pas je kažnjen nakon što je došao\n• „Dođi” se koristi samo kad zabava završava (park, kupanje, kavez)\n• Pas nije uvjetovan reagirati pod ometanjima\n• „Dođi” se prečesto ponavlja pa gubi značenje\n\nŽelimo da vaš pas zavoli riječ „Dođi”."
      },
      {
        id: 3,
        title: 'Step-by-Step Recall Foundation',
        content: "• Start indoors or in fenced yard\n• Show your dog a treat or toy\n• Say their name, then \"Come!\" in a happy, animated tone\n• Back up or crouch as they run to you\n• When they reach you, reward BIG — treats, praise, play\n• Release them (e.g., \"Go play!\") so coming doesn’t end the fun",
        title_hr: 'Temelj povratka — korak po korak',
        content_hr: "• Počnite u kući ili ograđenom dvorištu\n• Pokažite poslasticu ili igračku\n• Recite ime, zatim „Dođi!” veselim tonom\n• Koraknite unatrag ili čučnite dok vam trči\n• Kad stigne, VELIKA nagrada — hrana, pohvala, igra\n• Oslobodite („Idi se igrati!”) da povratak ne znači kraj zabave"
      },
      {
        id: 4,
        title: 'Build It Into Games',
        content: "Make recall exciting and fun:\n\n• Hide & Seek in the house\n• Chase-and-treat games\n• Recall races between family members\n• Practice during walks — call your dog back, reward, release again\n\nThe more you reinforce \"Come\" in joyful ways, the stronger it becomes.",
        title_hr: 'Ugradite u igre',
        content_hr: "Neka povratak bude uzbudljiv i zabavan:\n\n• Skrivalice u kući\n• Igra „potjera i nagrada”\n• Utrke povratka među članovima obitelji\n• Na šetnji — pozovite, nagradite, pa opet pustite\n\nŠto više veselo učvršćujete „Dođi”, to je snažniji."
      },
      {
        id: 5,
        title: 'Practice With Long Line',
        content: "Use a 20–30 ft long leash in a field or park:\n\n• Let your dog sniff and explore\n• Call them back — \"Come!\"\n• Reward like crazy\n• If they ignore, gently reel them in without anger\n• Reward when they arrive (no matter what)\n\nThis teaches that \"Come\" = good things, even if delayed.",
        title_hr: 'Vježbajte na dugom povodniku',
        content_hr: "Koristite 6–10 m dugi povodnik na livadi ili u parku:\n\n• Neka njuši i istražuje\n• Pozovite — „Dođi!”\n• Obilno nagradite\n• Ignorira li, nježno privucite bez ljutnje\n• Nagradite kad stigne (uvijek)\n\nUči da „Dođi” = dobre stvari, čak i s odgodom."
      },
      {
        id: 6,
        title: 'Use Jackpot Rewards for Breakthroughs',
        content: "When your dog comes to you from a big distraction (like another dog, or off-leash play), give a \"jackpot\":\n\n🎉 Multiple treats\n🎉 High-value snacks\n🎉 Tons of affection\n🎉 Tug or ball if they love toys\n\nBig win = Big reward. That’s how behavior sticks.",
        title_hr: '„Jackpot” nagrade za proboje',
        content_hr: "Kad vam dođe usprkos velikom ometanju (drugi pas, igra bez povodnika), dajte „jackpot”:\n\n🎉 Više poslastica\n🎉 Najvrjednije zalogaje\n🎉 Puno maženja\n🎉 Potezanje ili loptica ako voli igračke\n\nVelika pobjeda = velika nagrada. Tako se ponašanje učvršćuje."
      },
      {
        id: 7,
        title: 'Avoid These Recall Mistakes',
        content: "❌ Yelling \"Come\" in anger\n❌ Using recall only for negative things\n❌ Chasing your dog (turn and run instead — it triggers chase)\n❌ Grabbing collar too early\n❌ Giving up after one try",
        title_hr: 'Izbjegavajte ove pogreške',
        content_hr: "❌ Vikati „Dođi” iz ljutnje\n❌ Koristiti povratak samo za neugodne stvari\n❌ Juriti psa (radije okrenite leđa i potrčite — potiče potjeru)\n❌ Prebrzo hvatati za ovratnik\n❌ Odustati nakon prvog pokušaja"
      },
      {
        id: 8,
        title: 'Your Goal: Recall in Real Life',
        content: "Practice in all environments:\n\n• Indoors\n• Backyard\n• Quiet park\n• Near people\n• Near dogs\n• During play\n\nEach success builds trust. Your dog learns:\n\n\"Coming to you is always worth it.\"",
        title_hr: 'Cilj: povratak u stvarnim uvjetima',
        content_hr: "Vježbajte posvuda:\n\n• U kući\n• U dvorištu\n• U mirnom parku\n• Blizu ljudi\n• Blizu pasa\n• Tijekom igre\n\nSvaki uspjeh gradi povjerenje. Pas uči:\n\n„Doći k tebi se uvijek isplati.”"
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The training techniques in this section are based on evidence-backed recall methods recommended by organizations such as the American Kennel Club (AKC), VCA Animal Hospitals, and the American Veterinary Society of Animal Behavior (AVSAB). These approaches emphasize positive reinforcement, motivation-based engagement, and consistency across varied environments. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Tehnike treninga u ovom odjeljku temelje se na metodama pouzdanog poziva koje podržavaju organizacije poput American Kennel Cluba (AKC), VCA bolnica i Američkog društva za veterinarsko ponašanje (AVSAB). Ovi pristupi naglašavaju pozitivno potkrepljenje, angažman temeljen na motivaciji i dosljednost u različitim okruženjima. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '3-3': {
    id: '3-3',
    title: 'Preventing Leash Pulling',
    title_hr: 'Sprjecavanje povlačenja na povodniku',
    backgroundImage: require('../assets/checkpointBackgrounds/9.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why Leash Pulling Is a Learned Habit',
        content: "Dogs pull because:\n\n• They walk faster than we do\n• It gets them where they want to go\n• It’s worked in the past\n\nIf pulling = progress, they’ll keep doing it.\n\nThe leash is not just a safety tool — it’s a communication line.",
        title_hr: 'Zašto je povlačenje naučena navika',
        content_hr: "Psi vuku jer:\n\n• Hodaju brže od nas\n• Tako brže stižu gdje žele\n• Prije im je „upalilo”\n\nAko povlačenje = napredak, nastavit će.\n\nPovodnik nije samo sigurnost — to je linija komunikacije."
      },
      {
        id: 2,
        title: 'Loose Leash = Relaxed Mindset',
        content: "When your dog walks beside you on a loose leash, it signals:\n\n• Focus\n• Connection\n• Calm energy\n• Mutual awareness\n\nPulling signals overstimulation, disconnection, and zero attention on you.",
        title_hr: 'Opušten povodnik = opušten um',
        content_hr: "Kad pas hoda uz vas s opuštenim povodnikom, to znači:\n\n• Fokus\n• Povezanost\n• Mirna energija\n• Obostrana svjesnost\n\nPovlačenje znači preopterećenost, nepovezanost i nula pažnje na vas."
      },
      {
        id: 3,
        title: 'Equipment Matters — But It’s Not the Whole Fix',
        content: "Helpful tools:\n\n• Front-clip harness (e.g., Easy Walk, Freedom)\n• Head halter (e.g., Gentle Leader)\n• Standard leash (not retractable)\n\nAvoid:\n❌ Choke chains\n❌ Prong collars\n❌ Shock collars\n❌ Flexi leashes for training\n\nBut remember: Tools guide. Training changes behavior.",
        title_hr: 'Oprema pomaže — ali nije sve',
        content_hr: "Korisni alati:\n\n• Oprsnica s prednjim pričvršćenjem\n• Obruč za glavu (halti)\n• Klasičan povodnik (ne uvlačivi)\n\nIzbjegavajte:\n❌ Davilice\n❌ Bodljikave ogrlice\n❌ Električne ogrlice\n❌ Flexi povodnike za trening\n\nAlati usmjeravaju. Trening mijenja ponašanje."
      },
      {
        id: 4,
        title: 'Step-by-Step Loose Leash Training',
        content: "• Start in a distraction-free space\n• Hold leash in \"J\" shape — not tight\n• The moment your dog pulls, stop\n• Say nothing. Don’t yank. Just wait.\n• When the leash slackens, move forward again\n• Repeat, repeat, repeat\n\nYou’re teaching: \"Pulling gets you nowhere. Slack gets you moving.\"",
        title_hr: 'Trening opuštenog povodnika — korak po korak',
        content_hr: "• Počnite bez ometanja\n• Povodnik neka visi u „J” — bez zatezanja\n• Čim pas povuče, stanite\n• Ništa ne govorite. Ne trzajte. Samo čekajte.\n• Kad popusti, krenite dalje\n• Ponavljajte, ponavljajte, ponavljajte\n\nUčite: „Povlačenje ne vodi nikud. Opušteno vodi naprijed.”"
      },
      {
        id: 5,
        title: 'Reward at Your Side',
        content: "Anytime your dog walks beside you:\n\n• Mark it (\"Yes!\" or click)\n• Give a treat right at your thigh\n• Say a cue like \"Heel\" or \"Let’s go!\"\n\nThis creates a magnetic zone near your leg.",
        title_hr: 'Nagrađujte uz vašu nogu',
        content_hr: "Kad god pas hoda uz vas:\n\n• Označite („Da!” ili kliker)\n• Dajte poslasticu uz vašu natkoljenicu\n• Recite znak „K nogi/Idemo!”\n\nStvarate „magnetnu zonu” uz vašu nogu."
      },
      {
        id: 6,
        title: 'Use Direction Changes to Regain Focus',
        content: "If your dog gets distracted:\n\n• Suddenly change direction (without yanking)\n• Be unpredictable\n• Reward when they follow quickly\n\nThis teaches your dog that paying attention = smoother walks.",
        title_hr: 'Promjenama smjera vratite fokus',
        content_hr: "Ako se pas omete:\n\n• Iznenada promijenite smjer (bez trzaja)\n• Budite nepredvidivi\n• Nagradite kad vas brzo prati\n\nUči da pažnja = ugodnija šetnja."
      },
      {
        id: 7,
        title: 'Set Realistic Expectations',
        content: "You will need to:\n\n• Stop 50+ times per walk in early stages\n• Train in low-distraction areas first\n• Use high-value rewards\n• Celebrate small wins (even 3–5 seconds of loose leash)\n\nLeash manners are a muscle. Train daily.",
        title_hr: 'Postavite realna očekivanja',
        content_hr: "Trebat ćete:\n\n• Stati 50+ puta po šetnji u ranoj fazi\n• Krenuti u okruženju bez ometanja\n• Koristiti vrlo vrijedne nagrade\n• Slaviti male uspjehe (3–5 s opuštenog povodnika)\n\nManire na povodniku su „mišić”. Vježbajte svaki dan."
      },
      {
        id: 8,
        title: 'When Pulling Stops, Walks Become Joyful',
        content: "With consistent practice:\n\n• You’ll stop dreading walks\n• Your dog will start checking in naturally\n• You’ll feel connected, not dragged\n\nWalks become bonding time, not battles\n\nThis is control through cooperation, not force.",
        title_hr: 'Kad povlačenje stane, šetnje postaju užitak',
        content_hr: "Uz dosljednu praksu:\n\n• Prestat ćete se bojati šetnji\n• Pas će se spontano „provjeravati” pogledom\n• Osjećat ćete povezanost, ne povlačenje\n\nŠetnje postaju vrijeme povezivanja, ne borbe.\n\nTo je kontrola kroz suradnju, ne silu."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The leash training strategies in this section are based on humane, force-free principles recommended by trusted organizations such as the American Kennel Club (AKC), ASPCA, and the American Veterinary Society of Animal Behavior (AVSAB). These sources emphasize communication, engagement, and consistency over correction tools or aversive methods. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Strategije treninga na povodniku u ovom odjeljku temelje se na humanim, nenasilnim principima koje preporučuju ugledne organizacije kao što su American Kennel Club (AKC), ASPCA i Američko društvo za veterinarsko ponašanje (AVSAB). Ovi izvori naglašavaju komunikaciju, angažman i dosljednost umjesto korektivnih alata ili aversivnih metoda. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '4-1': {
    id: '4-1',
    title: 'Routine & Structure for a Healthy Dog Life',
    title_hr: 'Rutina i struktura za zdrav pseći život',
    backgroundImage: require('../assets/checkpointBackgrounds/10.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why Structure Creates Security',
        content: "Dogs thrive on routine. They are creatures of habit — when they know what to expect, they feel safe and confident.\n\nLack of structure leads to:\n• Anxiety and restlessness\n• Excessive barking or pacing\n• Reactivity and poor focus\n• Destructive behavior\n• Inconsistent house training\n\nA structured day gives your dog predictability, which calms the nervous system and supports good behavior.",
        title_hr: 'Zašto struktura stvara sigurnost',
        content_hr: "Psi uspijevaju u rutini. Naviknute su životinje — kad znaju što slijedi, osjećaju se sigurno i samopouzdano.\n\nManjak strukture vodi do:\n• Tjeskobe i nemira\n• Pretjeranog lajanja ili kruženja\n• Reaktivnosti i slabog fokusa\n• Destruktivnog ponašanja\n• Nedosljedne čistoće u domu\n\nStrukturiran dan daje predvidljivost, smiruje živčani sustav i podupire dobro ponašanje."
      },
      {
        id: 2,
        title: 'The Core Elements of a Dog’s Daily Routine',
        content: "Here’s what your dog needs daily:\n\n• Regular feeding schedule\n• Consistent potty times\n• Walks and sniff time\n• Mental stimulation\n• Bonding and affection\n• Rest in a quiet, safe space\n\nThese become \"anchor points\" your dog uses to navigate their day.",
        title_hr: 'Temeljni elementi dnevne rutine',
        content_hr: "Psu je svaki dan potrebno:\n\n• Redovan raspored hranjenja\n• Dosljedna vremena obavljanja nužde\n• Šetnje i vrijeme za njuškanje\n• Mentalna stimulacija\n• Povezivanje i nježnost\n• Odmor u mirnom, sigurnom prostoru\n\nTo postaju „sidrišne točke” po kojima se orijentira kroz dan."
      },
      {
        id: 3,
        title: 'Sample Daily Routine (Adult Dog)',
        content: "🕖 7:00 AM – Potty + Walk\n🕗 8:00 AM – Breakfast\n🕘 9:00 AM – Rest or crate time\n🕛 12:00 PM – Quick potty break + enrichment (puzzle, chew toy)\n🕒 3:00 PM – Play or short training session\n🕔 5:00 PM – Dinner\n🕕 6:00 PM – Walk or outdoor play\n🕗 8:00 PM – Wind-down time\n🕘 9:30 PM – Final potty + bedtime\n\nConsistency builds internal rhythms — which lowers stress and behavioral issues.",
        title_hr: 'Primjer dnevne rutine (odrasli pas)',
        content_hr: "🕖 7:00 – Nužda + šetnja\n🕗 8:00 – Doručak\n🕘 9:00 – Odmor ili vrijeme u kavezu\n🕛 12:00 – Kratka nužda + obogaćivanje (zagonetka, žvakalica)\n🕒 15:00 – Igra ili kratki trening\n🕔 17:00 – Večera\n🕕 18:00 – Šetnja ili igra vani\n🕗 20:00 – Smirivanje\n🕘 21:30 – Zadnja nužda + spavanje\n\nDosljednost gradi unutarnje ritmove — smanjuje stres i probleme u ponašanju."
      },
      {
        id: 4,
        title: 'Weekend Routines vs. Weekday Routines',
        content: "Dogs don’t understand weekends. Drastically changing their schedule every Saturday/Sunday can trigger:\n\n• Confusion\n• Regression in potty training\n• Attention-seeking\n• Nighttime restlessness\n\nTry to maintain at least core anchors (wake time, meals, bedtime) even when your own schedule changes.",
        title_hr: 'Vikend vs. radni dan — rutine',
        content_hr: "Psi ne razumiju vikende. Drastične promjene rasporeda subotom/nedjeljom mogu potaknuti:\n\n• Zbunjenost\n• Nazadovanje u čistoći\n• Traženje pažnje\n• Nemir noću\n\nZadržite barem temeljne sidrišne točke (buđenje, obroci, spavanje) i kad se vaš raspored mijenja."
      },
      {
        id: 5,
        title: 'How to Build Predictability Into Chaos',
        content: "Even if your life isn’t 100% predictable, give your dog micro-structure:\n\n• Name common activities (\"Walk,\" \"Crate,\" \"Outside,\" \"All done\")\n• Use verbal routines: \"First we potty, then breakfast\"\n• Make transitions smoother with cues: \"Last one\" before ending play\n\nDogs love knowing what’s next. It lowers their emotional resistance.",
        title_hr: 'Kako unijeti predvidljivost u kaos',
        content_hr: "Čak i kad vaš život nije predvidljiv, dajte psu mikro‑strukturu:\n\n• Imenovanje aktivnosti („Šetnja”, „Kavez”, „Vani”, „Gotovo”)\n• Verbalne rutine: „Prvo nužda, pa doručak”\n• Signalizirajte prijelaze: „Zadnji put” prije završetka igre\n\nPsi vole znati što slijedi. To smanjuje otpor."
      },
      {
        id: 6,
        title: 'The Link Between Routine and Obedience',
        content: "Dogs with routine:\n\n• Learn faster\n• Bark and whine less\n• Settle faster in new environments\n• React less intensely to changes\n\nYou’re giving them an internal \"clock\" they can rely on. That translates to better listening, even during high-stress situations.",
        title_hr: 'Veza između rutine i poslušnosti',
        content_hr: "Psi s rutinom:\n\n• Brže uče\n• Manje laju i cvile\n• Brže se smiruju u novim okruženjima\n• Manje burno reagiraju na promjene\n\nDajete im „unutarnji sat” na koji se mogu osloniti — što znači bolju poslušnost i u stresu."
      },
      {
        id: 7,
        title: 'Puppies vs. Adults vs. Seniors',
        content: "• Puppies need more frequent potty breaks, shorter activity bursts, and lots of rest\n• Adults thrive on fixed mealtimes, exercise, and enrichment\n• Seniors benefit from predictability, gentler walks, and more joint care\n\nMatch your schedule to your dog’s life stage.",
        title_hr: 'Štenci vs. odrasli vs. stariji',
        content_hr: "• Štencima trebaju češći izlazci, kraće aktivnosti i puno odmora\n• Odraslima odgovaraju fiksni obroci, kretanje i obogaćivanje\n• Starijima koriste predvidljivost, blaže šetnje i briga za zglobove\n\nUskladite raspored sa životnom fazom psa."
      },
      {
        id: 8,
        title: 'Structure Builds Freedom',
        content: "Once your dog understands daily rhythms, you’ll notice:\n\n• Fewer accidents\n• Less pushback\n• Quicker learning\n• More relaxed behavior\n\nFreedom doesn’t come from lack of rules. It comes from clarity and routine.",
        title_hr: 'Struktura gradi slobodu',
        content_hr: "Kad pas usvoji dnevne ritmove, primijetit ćete:\n\n• Manje nezgoda\n• Manje otpora\n• Brže učenje\n• Općenito opuštenije ponašanje\n\nSloboda ne dolazi iz izostanka pravila, već iz jasnoće i rutine."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The guidance in this section is informed by canine welfare principles and daily care recommendations from organizations such as the American Kennel Club (AKC), VCA Animal Hospitals, and the ASPCA. These sources emphasize the importance of structure, predictability, and routine in supporting a dog's mental and behavioral health. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Smjernice u ovom odjeljku temelje se na principima dobrobiti pasa i preporukama za svakodnevnu njegu koje pružaju organizacije poput American Kennel Cluba (AKC), VCA bolnica i ASPCA. Ovi izvori naglašavaju važnost strukture, predvidljivosti i rutine u podršci mentalnom i ponašajnom zdravlju pasa. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '4-2': {
    id: '4-2',
    title: 'Down (Lay Down)',
    title_hr: 'Lezi (Down)',
    backgroundImage: require('../assets/checkpointBackgrounds/11.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why “Down” Is a Power Move',
        content: "Teaching your dog to lie down on cue is more than obedience — it’s a calming signal. It reduces arousal, prevents unwanted behaviors, and can be used to:\n\n• Settle in public\n• Avoid jumping or reactivity\n• Build impulse control\n• Manage energy levels indoors\n\n\"Down\" is an anchor behavior for everyday life.",
        title_hr: 'Zašto je „Lezi” moćna naredba',
        content_hr: "Naučiti psa da legne na znak više je od poslušnosti — to je signal smirenja. Smanjuje pobuđenost, sprječava neželjena ponašanja i koristi se za:\n\n• Smirivanje u javnosti\n• Izbjegavanje skakanja ili reaktivnosti\n• Izgradnju kontrole impulsa\n• Upravljanje energijom u kući\n\n„Lezi” je sidrena vještina za svakodnevicu."
      },
      {
        id: 2,
        title: 'When to Teach It (Timing Matters)',
        content: "Only teach \"Down\" when:\n\n• Your dog is calm or tired (not hyper)\n• You've already taught \"Sit\" successfully\n• You're in a distraction-free environment\n• You have high-value treats ready\n\nIf your dog is too excited, success will be harder and frustration will grow.",
        title_hr: 'Kada učiti (tajming je bitan)',
        content_hr: "Učite „Lezi” kad:\n\n• Pas je miran ili umoran (ne preuzbuđen)\n• „Sjedi” je već naučen\n• Okruženje je bez ometanja\n• Imate vrlo vrijedne poslastice\n\nAko je preuzbuđen, bit će teže i rasti će frustracija."
      },
      {
        id: 3,
        title: 'Luring “Down” Step-by-Step',
        content: "• Ask for a \"Sit\"\n• Hold treat at your dog’s nose\n• Slowly lower it straight down to the floor\n• Then pull slightly toward you along the floor\n• As their body follows the treat, their elbows should drop\n\nThe moment both elbows touch the floor: say \"Yes!\" and reward\n\nPractice 3–5 reps per session.",
        title_hr: '„Lezi” uz mamac — korak po korak',
        content_hr: "• Zatražite „Sjedi”\n• Poslasticu držite uz njušku\n• Polako spustite ravno na pod\n• Zatim malo povucite prema sebi po podu\n• Kako tijelo slijedi mamac, laktovi trebaju pasti\n\nTrenutak kad oba lakta dotaknu pod: recite „Da!” i nagradite\n\nVježbajte 3–5 ponavljanja po sesiji."
      },
      {
        id: 4,
        title: 'Adding the Verbal Cue',
        content: "Once your dog follows the lure consistently, add the word:\n\n🗣️ \"Down\" → THEN use the hand signal\n\nOnly say the word once, right before the action. This helps the word gain meaning over time.\n\nDon’t repeat or raise your voice — it creates confusion.",
        title_hr: 'Dodavanje verbalne naredbe',
        content_hr: "Kad pouzdano prati mamac, dodajte riječ:\n\n🗣️ „Lezi” → TEK onda gesta rukom\n\nRecite riječ jednom, neposredno prije radnje — tako dobiva značenje.\n\nNe ponavljajte i ne povisujte ton — stvara zbrku."
      },
      {
        id: 5,
        title: 'Common Troubleshooting Tips',
        content: "❌ Dog stands up instead of lying down?\n➡️ Reset to \"Sit\" position first.\n\n❌ Dog walks forward instead of down?\n➡️ Practice near a wall or corner to prevent movement.\n\n❌ Dog refuses to lie down?\n➡️ Use a soft surface like a rug or mat — slippery floors are uncomfortable.\n\nStay patient and break down the steps if needed.",
        title_hr: 'Rješavanje problema',
        content_hr: "❌ Ustaje umjesto da legne?\n➡️ Vratite se na „Sjedi”.\n\n❌ Gmiže naprijed umjesto dolje?\n➡️ Vježbajte uz zid/kut da spriječite kretanje.\n\n❌ Odbija leći?\n➡️ Koristite mekšu podlogu (tepih/prostirka) — skliske površine smetaju.\n\nBudite strpljivi i razložite korake."
      },
      {
        id: 6,
        title: 'Reinforce “Down” Everywhere',
        content: "Once learned, start using \"Down\" in:\n\n• The living room (during meals)\n• On walks (for impulse control)\n• At cafes or dog-friendly stores\n• During overstimulation (doorbells, guests)\n\nThe more you use \"Down,\" the more automatic it becomes.",
        title_hr: 'Učvrstite „Lezi” posvuda',
        content_hr: "Kad usvoji, koristite „Lezi” u:\n\n• Dnevnom boravku (tijekom obroka)\n• Šetnji (kontrola impulsa)\n• Kafićima i trgovinama koje primaju pse\n• Preuzbuđenju (zvono, gosti)\n\nŠto češće koristite, to je automatskije."
      },
      {
        id: 7,
        title: 'Teach Extended Downs',
        content: "Once your dog lies down reliably, start increasing:\n\n• Duration (wait 5–10 seconds before rewarding)\n• Distance (take a step back and return)\n• Distractions (toys, people walking past)\n\nEnd with your release word (\"Okay!\"). This teaches control through stillness.",
        title_hr: 'Produljena „Lezi”',
        content_hr: "Kad pouzdano leži, povećavajte:\n\n• Trajanje (čekajte 5–10 s prije nagrade)\n• Udaljenost (korak unatrag i povratak)\n• Ometanja (igračke, prolaznici)\n\nZavršite riječju oslobađanja („Može!”). Uči kontrolu kroz mirovanje."
      },
      {
        id: 8,
        title: 'Down = Calm',
        content: "\"Down\" is more than a trick — it’s a reset button.\n\nUse it to:\n\n• Prevent chaos\n• Redirect hyper behavior\n• Help your dog settle in exciting situations\n\nYou’re teaching them to choose calm, and that’s one of the most valuable skills in daily life.",
        title_hr: 'Lezi = mir',
        content_hr: "„Lezi” je više od trika — to je gumb za reset.\n\nKoristite ga za:\n\n• Sprječavanje kaosa\n• Preusmjeravanje preuzbuđenosti\n• Smirivanje u uzbudljivim situacijama\n\nUčite psa da bira mir — jedna od najvrjednijih vještina u svakodnevici."
      }
    ]
  },
  '4-3': {
    id: '4-3',
    title: 'Stop Begging at the Table',
    title_hr: 'Zaustavite proseći pogled za stolom',
    backgroundImage: require('../assets/checkpointBackgrounds/12.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why Begging Happens (And Why It’s Not “Bad”)',
        content: "Begging is a learned behavior. It starts when:\n\n• A family member slips them food\n• A dropped piece becomes a habit\n• The dog receives attention (eye contact, \"No!\") during meals\n\nOnce begging works, even once, your dog stores that memory forever.",
        title_hr: 'Zašto prosjačenje nastaje (i nije „zločesto”)',
        content_hr: "Prosjačenje je naučeno ponašanje. Počinje kad:\n\n• Netko s obiteljskog stola da zalogaj\n• Pala mrvica postane navika\n• Pas dobiva pažnju (kontakt očima, „Ne!”) tijekom obroka\n\nKad jednom „upal i”, pas to pamti zauvijek."
      },
      {
        id: 2,
        title: 'Begging Is Reinforced by Mistakes',
        content: "Dogs are opportunists. If you give in 1 out of 50 times, it’s still worth trying from their point of view.\n\nIn fact, random rewards are more powerful in dog psychology than consistent ones.\n\nThat’s why begging is hard to break — unless everyone is 100% consistent.",
        title_hr: 'Greške ga učvršćuju',
        content_hr: "Psi su oportunisti. Ako popustite 1 od 50 puta, njima se i dalje isplati pokušavati.\n\nNasumične nagrade psihološki su snažnije od stalnih.\n\nZato je prosjačenje teško ugasiti — osim ako SVI nisu 100% dosljedni."
      },
      {
        id: 3,
        title: 'Management Is Step One',
        content: "✅ Feed your dog before you eat\n✅ Provide a long-lasting chew (frozen Kong, lick mat)\n✅ Use a \"Place\" cue to send them to a mat or bed\n✅ Physically separate them from the table (baby gate or tether)\n\nMake it impossible for them to beg during the re-training phase.",
        title_hr: 'Prvo upravljanje okolinom',
        content_hr: "✅ Nahranite psa prije svog obroka\n✅ Dajte dugotrajnu žvakalicu (zamrznuti Kong, lick prostirka)\n✅ Pošaljite ga na „Mjesto” (prostirka/krevet)\n✅ Fizički odvojite od stola (ograda/vez)\n\nU fazi ponovnog učenja onemogućite prosjačenje."
      },
      {
        id: 4,
        title: 'Training “Place” as a Meal-Time Routine',
        content: "• Teach \"Go to Place\" separately (we’ll cover this in Level 8)\n• Practice sending your dog to their mat before meals\n• Gradually increase the time they stay there during dinner\n• If they leave, calmly return them — no scolding\n• Reward calm behavior after dinner ends\n\nThis creates a new habit loop around your mealtimes.",
        title_hr: '„Mjesto” kao ritual uz obroke',
        content_hr: "• Odvojeno naučite „Idi na mjesto” (u razini 8 je detaljno)\n• Prije obroka slati psa na prostirku\n• Postupno produljivati ostanak tijekom večere\n• Ako ustane, mirno vratiti — bez grđenja\n• Nagraditi mir nakon završetka obroka\n\nStvara novi obrazac ponašanja oko jela."
      },
      {
        id: 5,
        title: 'What Not to Do',
        content: "❌ Don’t give even the smallest treat from your plate\n❌ Don’t say \"No\" repeatedly — it’s still attention\n❌ Don’t push or scold — it can escalate to guarding or reactivity\n❌ Don’t lock your dog away as punishment\n\nInstead, focus on redirection + calm reinforcement.",
        title_hr: 'Što ne raditi',
        content_hr: "❌ Ne davati ni najmanji zalogaj sa svog tanjura\n❌ Ne ponavljati stalno „Ne” — to je i dalje pažnja\n❌ Ne gurati niti grditi — može prerasti u čuvanje resursa/reaktivnost\n❌ Ne zatvarati psa kao kaznu\n\nUmjesto toga: preusmjeravanje + mirno nagrađivanje."
      },
      {
        id: 6,
        title: 'Replace the Habit With a Positive Routine',
        content: "Instead of begging = food, rewire their mind:\n\n• \"Dinner time = I relax on my mat with a treat.\"\n• \"Table time = I chew my frozen Kong in peace.\"\n• \"Human food = none for me, ever.\"\n\nHabits can’t be erased — they can only be replaced.",
        title_hr: 'Naviku zamijenite pozitivnom rutinom',
        content_hr: "Umjesto prosjačenje = hrana, promijenite asocijacije:\n\n• „Vrijeme večere = odmaram na prostirci s poslasticom.”\n• „Vrijeme za stolom = žvačem svoj zamrznuti Kong u miru.”\n• „Ljudska hrana = nikad za mene.”\n\nNavike se ne brišu — zamjenjuju se."
      },
      {
        id: 7,
        title: 'Include the Whole Family',
        content: "One person feeding from the table = sabotage.\n\nMake sure:\n\n• Kids know the rule\n• Guests are informed\n• Leftovers are disposed of properly\n• You set the example with 0 table feeding\n\nConsistency across the household = faster progress.",
        title_hr: 'Uključite cijelu obitelj',
        content_hr: "Jedna osoba koja daje sa stola = sabotaža.\n\nPobrinite se da:\n\n• Djeca znaju pravilo\n• Gosti su informirani\n• Ostatke bacate ispravno\n• Vi ste primjer: 0 hrane sa stola\n\nObiteljska dosljednost = brži napredak."
      },
      {
        id: 8,
        title: 'When Begging Disappears, Peace Returns',
        content: "After 2–4 weeks of consistent no-reward + structured training, begging starts to fade.\n\nYour dog learns:\n\n• Human food is off-limits\n• Mealtimes aren’t social hour\n• Calmness gets rewarded, not demands\n\nYou’ll enjoy peaceful dinners again — without those puppy eyes staring you down.",
        title_hr: 'Kad prosjačenje nestane, vraća se mir',
        content_hr: "Nakon 2–4 tjedna dosljednog ne‑nagrađivanja + strukturiranog treninga, prosjačenje blijedi.\n\nPas uči:\n\n• Ljudska hrana je zabranjena\n• Vrijeme obroka nije druženje\n• Nagrađuje se mir, ne zahtjev\n\nOpet ćete uživati u mirnim večerama — bez „štenećih” očiju."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The behavioral guidance in this section is based on positive reinforcement principles and household management techniques supported by organizations such as the American Veterinary Society of Animal Behavior (AVSAB), ASPCA, and the American Kennel Club (AKC). These sources emphasize consistency, structured routines, and replacing unwanted behaviors with alternative habits. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Preporuke za ponašanje u ovom odjeljku temelje se na principima pozitivnog potkrepljenja i tehnikama upravljanja u kućnom okruženju koje podržavaju organizacije poput Američkog društva za veterinarsko ponašanje (AVSAB), ASPCA i American Kennel Club-a (AKC). Ovi izvori naglašavaju dosljednost, strukturirane rutine i zamjenu neželjenih ponašanja pozitivnim navikama. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '5-1': {
    id: '5-1',
    title: 'Understanding Crate Training and Its Benefits',
    title_hr: 'Kavez/trening boks: razumijevanje i koristi',
    backgroundImage: require('../assets/checkpointBackgrounds/13.jpg'),
    screens: [
      {
        id: 1,
        title: 'The Crate Is Not a Prison — It’s a Den',
        content: "Many people resist crate training because they view it as \"locking up\" their dog. But to a dog, a properly introduced crate becomes:\n\n• A den\n• A safe space\n• A place to rest, regulate, and retreat from chaos\n\nDogs are den animals by nature. When introduced correctly, the crate becomes one of their favorite places.",
        title_hr: 'Kavez nije zatvor — to je brlog',
        content_hr: "Mnogi odbijaju kavez jer ga vide kao „zatvaranje” psa. No pravilno uveden kavez za psa postaje:\n\n• Brlog\n• Siguran prostor\n• Mjesto odmora, regulacije i bijega od kaosa\n\nPsi su po prirodi životinje brloga. Uveden kako treba, kavez postaje jedno od omiljenih mjesta."
      },
      {
        id: 2,
        title: 'Why Crate Training Matters',
        content: "✅ Speeds up potty training\n✅ Prevents destructive behavior when unsupervised\n✅ Provides emotional regulation during overstimulation\n✅ Helps with travel, vet visits, and recovery\n✅ Reduces separation anxiety in the long term\n\nDogs who are crate-trained properly have better impulse control and are less reactive indoors.",
        title_hr: 'Zašto je važan trening kaveza',
        content_hr: "✅ Ubrzava učenje čistoće\n✅ Sprečava štetu bez nadzora\n✅ Pomaže emocionalnoj regulaciji u preuzbuđenju\n✅ Olakšava putovanja, preglede i oporavak\n✅ Dugoročno smanjuje anksioznost od odvajanja\n\nPsi pravilno naviknuti na kavez bolje kontroliraju impulse i manje su reaktivni u kući."
      },
      {
        id: 3,
        title: 'How to Introduce the Crate Positively',
        content: "• Place the crate in a calm area of your home\n• Keep the door open\n• Toss treats or toys inside throughout the day\n• Feed meals inside the crate\n• Use a cue like \"Crate\" or \"Go Home\"\n\nNever force your dog in — let curiosity lead\n\nThe crate should feel like their idea, not your demand.",
        title_hr: 'Pozitivno uvođenje kaveza',
        content_hr: "• Postavite kavez u miran dio doma\n• Vrata ostavite otvorena\n• Tijekom dana ubacujte poslastice/igračke\n• Dajte obroke u kavezu\n• Uvedite znak „Kavez/Kući”\n\nNikad ne gurajte psa unutra — neka znatiželja vodi.\n\nKavez treba djelovati kao njegova ideja, ne vaša naredba."
      },
      {
        id: 4,
        title: 'First Training Sessions',
        content: "• Ask for \"Crate\"\n• Once inside, reward with treats or a chew toy\n• Keep the door open at first\n• Then close it for a few seconds → reopen → reward\n• Gradually build up time with door closed\n\nAlways pair the crate with calm and comfort\n\nPractice this 2–3 times daily in short sessions.",
        title_hr: 'Prve sesije',
        content_hr: "• Zatražite „Kavez”\n• Kad uđe, nagradite poslasticom ili žvakom\n• Isprva ostavite vrata otvorena\n• Zatim na par sekundi zatvorite → otvorite → nagradite\n• Postupno produljujte zatvorena vrata\n\nUvijek uparujte kavez s mirom i ugodom.\n\nVježbajte 2–3 puta dnevno u kratkim sesijama."
      },
      {
        id: 5,
        title: 'Using the Crate for Real-Life Scenarios',
        content: "• Before guests arrive (calm place to reset)\n• After intense play (helps nervous system calm down)\n• When cleaning, cooking, or unable to supervise\n• Overnight sleep (especially for puppies)\n• As a \"quiet zone\" for kids and pets alike\n\nCrate = predictable safety, not punishment.",
        title_hr: 'Primjena u stvarnom životu',
        content_hr: "• Prije dolaska gostiju (mirno mjesto za „reset”)\n• Nakon intenzivne igre (smiruje živčani sustav)\n• Kad čistite, kuhate ili ne možete nadzirati\n• Noćno spavanje (posebno štenci)\n• „Tiha zona” i za djecu i za ljubimce\n\nKavez = predvidljiva sigurnost, ne kazna."
      },
      {
        id: 6,
        title: 'Common Mistakes to Avoid',
        content: "❌ Using the crate as punishment\n❌ Leaving the dog inside for too long (limit = age in months + 1 hour, for puppies)\n❌ Only crating when leaving the house\n❌ Ignoring signs of anxiety (panting, drooling, barking)\n\nWe want your dog to choose the crate, not fear it.",
        title_hr: 'Uobičajene pogreške',
        content_hr: "❌ Korištenje kaveza kao kazne\n❌ Predugo zadržavanje (štenci: dob u mjesecima + 1 sat)\n❌ Kavez samo kad odlazite od kuće\n❌ Zanemarivanje tjeskobe (dahtanje, slinjenje, lajanje)\n\nŽelimo da pas bira kavez, a ne da ga se boji."
      },
      {
        id: 7,
        title: 'What to Put in the Crate',
        content: "✅ A soft bed or crate mat\n✅ Safe chew toy or stuffed Kong\n✅ Blanket draped over top (for cave-like feel)\n✅ Water (if used for longer periods)\n\nDo not leave:\n❌ Pee pads (sends mixed messages)\n❌ Unsupervised food bowls\n❌ Toys they could shred or choke on",
        title_hr: 'Što staviti u kavez',
        content_hr: "✅ Mekani jastuk ili prostirka\n✅ Sigurna žvakalica ili punjeni Kong\n✅ Pokrivač preko (dojam „brloga”)\n✅ Voda (za dulji boravak)\n\nNe ostavljati:\n❌ Pelene za nuždu (zbunjuju)\n❌ Zdjelice s hranom bez nadzora\n❌ Igračke koje se lako rastrgaju ili progutaju"
      },
      {
        id: 8,
        title: 'Crate = Self-Regulation',
        content: "Dogs who feel safe in a crate:\n\n• Sleep more soundly\n• React less to sounds or commotion\n• Develop deeper calm and independence\n• Learn to soothe themselves without constant attention\n\nA crate isn’t a jail. It’s a life skill.",
        title_hr: 'Kavez = samoregulacija',
        content_hr: "Psi koji se osjećaju sigurno u kavezu:\n\n• Spavaju dublje\n• Manje reagiraju na buku i metež\n• Razvijaju mir i samostalnost\n• Uče se smiriti bez stalne pažnje\n\nKavez nije zatvor. To je životna vještina."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The information in this section is supported by expert recommendations from the American Kennel Club (AKC), VCA Animal Hospitals, and the American Veterinary Society of Animal Behavior (AVSAB). These sources promote crate training as a humane and effective tool for behavior management, emotional regulation, house training, and long-term well-being. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Informacije u ovom odjeljku temelje se na stručnim preporukama organizacija kao što su American Kennel Club (AKC), VCA bolnice i Američko društvo za veterinarsko ponašanje (AVSAB). Ove organizacije promiču trening kaveza kao human i učinkovit alat za upravljanje ponašanjem, emocionalnu regulaciju, učenje čistoće i dugoročnu dobrobit psa. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '5-2': {
    id: '5-2',
    title: 'Leave It',
    title_hr: 'Pusti (Leave it)',
    backgroundImage: require('../assets/checkpointBackgrounds/14.jpg'),
    screens: [
      {
        id: 1,
        title: '“Leave It” Is the Ultimate Self-Control Cue',
        content: "Whether it’s a chicken bone on the sidewalk, your shoes, or a reactive trigger — \"Leave It\" teaches your dog to disengage from temptation and look to you for guidance.\n\nThis command builds trust, impulse control, and real-world safety.",
        title_hr: '„Pusti” je vrhunska naredba samokontrole',
        content_hr: "Bilo kokošja kost na ulici, vaše cipele ili okidač reaktivnosti — „Pusti” uči psa da se odmakne od iskušenja i pogleda vas za upute.\n\nOva naredba gradi povjerenje, kontrolu impulsa i sigurnost u praksi."
      },
      {
        id: 2,
        title: 'What “Leave It” Really Means',
        content: "It doesn’t mean: \"Drop that thing you’re already chewing.\"\n\nIt means: \"Don’t even go for that thing in the first place.\"\n\nWe use it to teach our dogs to:\n\n• Ignore trash\n• Pass by food on walks\n• Leave distractions on command\n• Check in with us for the next instruction",
        title_hr: 'Što „Pusti” zapravo znači',
        content_hr: "Ne znači: „Pusti to što već žvačeš.”\n\nZnači: „Uopće nemoj krenuti po to.”\n\nKoristimo ga da psa naučimo:\n\n• Ignorirati smeće\n• Prolaziti pokraj hrane u šetnji\n• Napustiti ometanja na naredbu\n• Provjeriti s nama što dalje"
      },
      {
        id: 3,
        title: 'Teaching Step-by-Step (Foundational Game)',
        content: "• Hold a treat in your closed fist\n• Present it to your dog\n• When they sniff, lick, or paw — say nothing\n• The moment they pull away or stop engaging → say \"Yes!\" and reward with a different treat from your other hand\n• Repeat until they no longer try to get the treat\n• Add the cue \"Leave It\" before showing your fist\n\nNever reward with the treat they were trying to steal — always pay with a separate one.",
        title_hr: 'Učenje korak po korak (temeljna igra)',
        content_hr: "• Držite poslasticu u zatvorenoj šaci\n• Pružite je psu\n• Na njuškanje, lizanje ili grebanje — ništa ne govorite\n• Trenutak kad se odmakne ili prestane — recite „Da!” i nagradite DRUGOM poslasticom iz druge ruke\n• Ponavljajte dok više ne pokušava uzeti\n• Dodajte znak „Pusti” prije pokazivanja šake\n\nNikad ne nagrađujte onom istom poslasticom — uvijek drugom."
      },
      {
        id: 4,
        title: 'Practice With Items on the Floor',
        content: "Once your dog understands the closed-hand version:\n\n• Place a treat on the ground under your foot\n• Say \"Leave it\"\n• When your dog backs off, mark and reward from your hand\n• Slowly progress to uncovered treats or toys\n• Increase difficulty by walking past high-value items\n\nGoal: Your dog looks to you when they hear \"Leave it,\" instead of lunging or grabbing.",
        title_hr: 'Vježba s predmetima na podu',
        content_hr: "Kad razumije verziju s zatvorenom šakom:\n\n• Stavite poslasticu na pod i pokrijte je stopalom\n• Recite „Pusti”\n• Kad se odmakne, označite i nagradite iz ruke\n• Postupno do otkrivenih poslastica ili igračaka\n• Težite težem: prolaz pokraj „vrednijih” stvari\n\nCilj: na „Pusti” pogleda vas, umjesto da zgrabi."
      },
      {
        id: 5,
        title: 'Real-Life Applications',
        content: "• Trash on the street\n• Dangerous objects (glass, gum, pills)\n• People food\n• Cat poop\n• Other dogs’ toys\n• Squirrels or birds\n• Reactivity triggers\n\n\"Leave it\" becomes your emergency brake.",
        title_hr: 'Primjena u stvarnom životu',
        content_hr: "• Smeće na cesti\n• Opasni predmeti (staklo, žvaka, tablete)\n• Ljudska hrana\n• Mačji izmet\n• Igračke drugih pasa\n• Vjeverice ili ptice\n• Okidači reaktivnosti\n\n„Pusti” postaje vaša ručna kočnica."
      },
      {
        id: 6,
        title: 'Make It a Reflex Through Repetition',
        content: "Practice daily:\n\n• In different locations\n• With different objects\n• With high- and low-value distractions\n• On leash and off\n• During walks, at home, in public\n\nThe more reps, the more automatic it becomes.",
        title_hr: 'Ponavljanjem do refleksa',
        content_hr: "Vježbajte svakodnevno:\n\n• Na različitim mjestima\n• S raznim predmetima\n• Uz jaka i slaba ometanja\n• Na povodniku i bez\n• U šetnji, domu i javnosti\n\nŠto više ponavljanja, to automatskije."
      },
      {
        id: 7,
        title: 'Mistakes to Avoid',
        content: "❌ Don’t repeat the cue\n❌ Don’t let your dog \"win\" the item\n❌ Don’t yank the leash — teach the skill calmly\n❌ Don’t wait for a crisis to teach this\n\nTeach \"Leave It\" before you need it — that’s what makes it powerful.",
        title_hr: 'Pogreške koje treba izbjeći',
        content_hr: "❌ Ne ponavljajte naredbu\n❌ Ne dopustite da „osvoji” predmet\n❌ Ne trzajte povodnik — učite mirno\n❌ Ne čekajte krizu da biste učili\n\nUčite „Pusti” prije nego vam zatreba — zato je moćno."
      },
      {
        id: 8,
        title: 'You’re Teaching Decision-Making',
        content: "\"Leave It\" tells your dog:\n\n➡️ \"I see it. I want it. But I choose not to.\"\n\nThat’s real maturity — and it leads to safer, more respectful behavior in every setting.",
        title_hr: 'Učite donošenje odluke',
        content_hr: "„Pusti” uči psa:\n\n➡️ „Vidim. Želim. Ali biram da ne uzmem.”\n\nTo je prava zrelost — vodi sigurnijem i uljudnijem ponašanju u svakoj situaciji."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The training guidance in this section is based on widely accepted positive reinforcement methods used by professional trainers and endorsed by the American Veterinary Society of Animal Behavior (AVSAB), the American Kennel Club (AKC), and VCA Animal Hospitals. Teaching cues like \"Leave It\" through redirection and reward-based decision-making promotes impulse control, safety, and trust. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Trening smjernice u ovom odjeljku temelje se na općeprihvaćenim metodama pozitivnog potkrepljenja koje koriste profesionalni treneri i koje podržavaju organizacije kao što su Američko društvo za veterinarsko ponašanje (AVSAB), American Kennel Club (AKC) i VCA bolnice. Učenje naredbi poput „Pusti” kroz preusmjeravanje i nagrađivanje potiče kontrolu impulsa, sigurnost i povjerenje. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '5-3': {
    id: '5-3',
    title: 'Correcting Chewing on Furniture or Items',
    title_hr: 'Ispravljanje žvakanja namještaja i predmeta',
    backgroundImage: require('../assets/checkpointBackgrounds/15.jpg'),
    screens: [
      {
        id: 1,
        title: 'Dogs Don’t Chew to Spite You',
        content: "Chewing is:\n\n• A self-soothing behavior\n• A stress-reliever\n• A boredom buster\n• A natural instinct (especially for puppies and adolescents)\n\nYour dog isn’t being \"bad\" — they’re being under-stimulated or untrained.",
        title_hr: 'Psi ne žvaču „iz inata”',
        content_hr: "Žvakanje je:\n\n• Samo‑umirujuće ponašanje\n• Smanjenje stresa\n• Rješenje dosade\n• Prirodni instinkt (osobito štenci i adolescenti)\n\nPas nije „zločest” — nego nedovoljno stimuliran ili neuvježban."
      },
      {
        id: 2,
        title: 'Why Chewing Happens',
        content: "• Teething (3 weeks – 6 months)\n• Boredom or lack of stimulation\n• Separation anxiety\n• Lack of supervision\n• No access to appropriate chew items\n\nIf your dog doesn’t have a better option, they’ll choose what’s available — your shoes, couch, or chair leg.",
        title_hr: 'Zašto se žvakanje javlja',
        content_hr: "• Izbijanje zubi (3 tjedna – 6 mjeseci)\n• Dosada ili manjak stimulacije\n• Anksioznost od odvajanja\n• Nedostatak nadzora\n• Nema odgovarajućih žvakalica\n\nAko nema bolju opciju, izabrat će dostupno — cipele, kauč ili nogu stolca."
      },
      {
        id: 3,
        title: 'Step 1: Prevent Access',
        content: "Management comes first.\n\n✅ Use baby gates or exercise pens\n✅ Crate train\n✅ Keep doors closed\n✅ Pick up shoes, remote controls, and cushions\n✅ Provide designated chew items before the dog seeks alternatives\n\nControl the environment — not just the behavior.",
        title_hr: 'Korak 1: spriječite pristup',
        content_hr: "Prvo upravljanje okolinom.\n\n✅ Sigurnosne ograde/ograđeni prostor\n✅ Trening kaveza\n✅ Držite vrata zatvorena\n✅ Sklonite cipele, daljinske i jastuke\n✅ Ponudite žvakalice prije nego potraži alternative\n\nKontrolirajte okruženje — ne samo ponašanje."
      },
      {
        id: 4,
        title: 'Step 2: Redirect in Real-Time',
        content: "If you catch your dog chewing something they shouldn’t:\n\n• Say \"Ah-ah!\" or \"Leave it\" calmly\n• Remove the forbidden item\n• Immediately offer a chew toy or treat-dispensing item\n• When they chew the right thing → reward with praise\n\nWe’re not punishing — we’re teaching a better option.",
        title_hr: 'Korak 2: preusmjerite u trenutku',
        content_hr: "Uhvatite li psa kako žvače zabranjeno:\n\n• Mirno recite „Ah‑ah!” ili „Pusti”\n• Uklonite predmet\n• Odmah ponudite žvakalicu ili igračku s hranom\n• Kad žvače ispravno → pohvalite i nagradite\n\nNe kažnjavamo — učimo bolju opciju."
      },
      {
        id: 5,
        title: 'Step 3: Make Furniture Unattractive',
        content: "Temporarily apply:\n\n• Bitter apple spray\n• Citrus spray\n• White vinegar diluted with water\n\nUse on furniture legs or cushions while training — it discourages chewing without harm.",
        title_hr: 'Korak 3: učinite namještaj neprivlačnim',
        content_hr: "Privremeno koristite:\n\n• Sprej gorke jabuke\n• Citrusni sprej\n• Razrijeđeni bijeli ocat\n\nNanijeti na noge namještaja/jastuke tijekom treninga — obeshrabruje žvakanje bez štete."
      },
      {
        id: 6,
        title: 'Step 4: Meet Their Chewing Needs',
        content: "Different dogs like different textures:\n\n• Plush toys\n• Rope toys\n• Rubber toys\n• Frozen Kongs\n• Antlers or nylon bones (supervised)\n\nRotate toys every few days to keep novelty high. Use \"chew time\" as a daily routine.",
        title_hr: 'Korak 4: zadovoljite potrebu za žvakanjem',
        content_hr: "Različitim psima odgovaraju različite teksture:\n\n• Pliš igračke\n• Užad\n• Gumene igračke\n• Zamrznuti Kongovi\n• Rogovi ili najlonske kosti (uz nadzor)\n\nRotirajte igračke svaka par dana. „Vrijeme žvakanja” neka bude dnevna rutina."
      },
      {
        id: 7,
        title: 'Catch It Early, Fix It Fast',
        content: "The longer your dog gets away with chewing household items:\n\n• The more ingrained the habit becomes\n• The more difficult it is to redirect\n• The more your furniture pays the price\n\nStart redirecting from Day 1 — even with a new rescue or foster.",
        title_hr: 'Uhvatite rano — riješite brzo',
        content_hr: "Što dulje žvakanje prolazi nekažnjeno:\n\n• Navika je dublja\n• Teže je preusmjeriti\n• Više strada namještaj\n\nPreusmjeravajte od prvog dana — i s novim udomljencem/skrbništvom."
      },
      {
        id: 8,
        title: 'Chewing Is Not a Problem — It’s a Need',
        content: "Dogs have to chew.\n\nYour job is to give them the right thing to chew on.\n\nOnce they understand the difference, and their needs are met, furniture-chewing fades — and satisfaction rises.",
        title_hr: 'Žvakanje nije problem — to je potreba',
        content_hr: "Psi moraju žvakati.\n\nVaš zadatak je dati pravu stvar za žvakanje.\n\nKad shvati razliku i potreba je zadovoljena, žvakanje namještaja blijedi — a zadovoljstvo raste."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The strategies in this section are grounded in humane behavior modification techniques promoted by the American Kennel Club (AKC), ASPCA, and the American Veterinary Society of Animal Behavior (AVSAB). These sources highlight chewing as a natural, essential behavior and recommend management, redirection, and enrichment over punishment. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Strategije u ovom odjeljku temelje se na humanim tehnikama modifikacije ponašanja koje promiču organizacije poput American Kennel Club (AKC), ASPCA i Američko društvo za veterinarsko ponašanje (AVSAB). Ovi izvori ističu žvakanje kao prirodno i nužno ponašanje te preporučuju upravljanje, preusmjeravanje i obogaćivanje umjesto kažnjavanja. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '6-1': {
    id: '6-1',
    title: 'How to Socialize Your Dog (Puppy or Adult)',
    title_hr: 'Kako socijalizirati psa (štene ili odrasli)',
    backgroundImage: require('../assets/checkpointBackgrounds/16.jpg'),
    screens: [
      {
        id: 1,
        title: 'What Is Socialization Really?',
        content: "Socialization isn’t just ‘meeting other dogs.’ It’s teaching your dog how to calmly and confidently exist in the world. It includes exposure to: People (different ages, ethnicities, clothing types)\nDogs (various sizes, energy levels)\nEnvironments (parks, streets, elevators, stores)\nSounds (bikes, cars, kids, fireworks)\nSurfaces (tile, sand, grass, stairs)\n\nThe goal: Neutral, confident behavior — not hyper, not fearful.",
        title_hr: 'Što je zapravo socijalizacija?',
        content_hr: "Socijalizacija nije samo „upoznavanje drugih pasa“. To je učenje psa kako mirno i samopouzdano funkcionirati u svijetu. Uključuje izlaganje:\n• Ljudi (različite dobi, etničke skupine, vrste odjeće)\n• Psi (različite veličine, razine energije)\n• Okruženja (parkovi, ulice, dizala, trgovine)\n• Zvukovi (bicikli, automobili, djeca, vatromet)\n• Površine (pločice, pijesak, trava, stepenice)\n\nCilj: neutralno, samopouzdano ponašanje — ni pretjerano uzbuđeno, ni prestrašeno."
      },
      {
        id: 2,
        title: 'Critical Period for Puppies (3–16 Weeks)',
        content: "During this window, a puppy’s brain is wired to absorb experiences. Positive exposure during this phase becomes part of their baseline. Negative or missed exposure can lead to fear, aggression, or reactivity. But adult dogs can still be socialized — it just takes more patience and gradual exposure.",
        title_hr: 'Kritično razdoblje za štence (3–16 tjedana)',
        content_hr: "U ovom razdoblju mozak šteneta je „programiran“ za upijanje iskustava. Pozitivna izlaganja tada postaju njihov temelj. Negativna ili propuštena izlaganja mogu dovesti do straha, agresije ili reaktivnosti. Odrasle pse i dalje je moguće socijalizirati — potrebno je samo više strpljenja i postupno izlaganje."
      },
      {
        id: 3,
        title: 'Rules of Proper Socialization',
        content: "✅ Always pair exposure with something positive (treats, praise, distance)\n✅ Never force interactions — let your dog observe from afar at first\n✅ Watch their body language (tail, ears, eyes, posture)\n✅ Use calm dogs and calm people as first exposures\n✅ Short sessions > long ones\n\nYou’re shaping associations: The world is safe. New things = good.",
        title_hr: 'Pravila pravilne socijalizacije',
        content_hr: "✅ Uvijek povežite izlaganje s nečim pozitivnim (poslastice, pohvala, veća udaljenost)\n✅ Nikada ne forsirajte interakcije — dopustite psu da najprije promatra iz daljine\n✅ Promatrajte govor tijela (rep, uši, oči, držanje)\n✅ Za početak birajte mirne pse i smirene ljude\n✅ Kraće sesije su bolje od dugih\n\nGradite asocijacije: svijet je siguran. Nove stvari = nešto dobro."
      },
      {
        id: 4,
        title: 'Signs of Good Social Progress',
        content: "Dog looks at triggers and then looks back at you\nApproaches people or dogs calmly\nRecovers quickly from startles\nChooses sniffing or sitting over barking or lunging\nShows curiosity instead of fear\n\nYour job is to notice these wins and reward them generously.",
        title_hr: 'Znakovi dobrog napretka u socijalizaciji',
        content_hr: "Pas pogleda okidač pa se vrati pogledom na vas\nSmireno prilazi ljudima ili psima\nBrzo se oporavlja nakon iznenađenja\nRadije njuši ili sjeda nego da laje ili juriša\nPokazuje znatiželju umjesto straha\n\nVaš zadatak je uočiti ove male pobjede i velikodušno ih nagraditi."
      },
      {
        id: 5,
        title: 'If You Adopted an Undersocialized Adult Dog',
        content: "It’s never too late — but you’ll need to go slow.\nStart at a distance from triggers\nReward calm observations\nUse calm, neutral dogs for demos\nDon’t flood them with stimuli\nLet your dog set the pace\n\nExpose your dog without overwhelming them. Always have an exit strategy.",
        title_hr: 'Ako ste udomili nedovoljno socijaliziranog odraslog psa',
        content_hr: "Nikada nije kasno — ali morate ići polako.\nPočnite na udaljenosti od okidača\nNagrađujte mirno promatranje\nZa demonstracije koristite mirne, neutralne pse\nNe preplavljujte ga poticajima\nNeka pas diktira tempo\n\nIzlažite psa, ali ga nemojte preopteretiti. Uvijek imajte izlaznu strategiju."
      },
      {
        id: 6,
        title: 'What NOT to Do When Socializing',
        content: "❌ Dragging your dog toward people or dogs\n❌ Yelling or scolding for barking\n❌ Throwing them into dog parks\n❌ Ignoring signs of fear (panting, freezing, shaking)\n❌ Overloading with multiple stimuli at once\n\nYou must create a learning environment — not a survival one.",
        title_hr: 'Što NE raditi tijekom socijalizacije',
        content_hr: "❌ Vuci psa prema ljudima ili psima\n❌ Vikanje ili grđenje zbog lajanja\n❌ „Bacanje“ u pseće parkove bez pripreme\n❌ Zanemarivanje znakova straha (dahtanje, ukočenost, drhtanje)\n❌ Preopterećenje s više podražaja odjednom\n\nStvorite okruženje za učenje — ne za preživljavanje."
      },
      {
        id: 7,
        title: 'Use “Look at That” Training (LAT Method)',
        content: "This technique rewires reactivity:\nLet your dog look at the trigger\nThe moment they notice it → mark (‘Yes!’) and reward\nRepeat — don’t wait for barking\nEventually, they’ll look → look back at you → get rewarded\n\nYou’re teaching: ‘Seeing that dog means I get something good!’",
        title_hr: 'Koristite trening „Pogledaj to” (LAT metoda)',
        content_hr: "Ova tehnika „prežičava” reaktivnost:\nDopustite psu da pogleda okidač\nČim ga primijeti → označite („Da!”) i nagradite\nPonavljajte — ne čekajte lajanje\nS vremenom: pogleda okidač → vrati pogled na vas → biva nagrađen\n\nUčite ga: „Kad vidim tog psa, dobijem nešto dobro!”"
      },
      {
        id: 8,
        title: 'Socialization = Freedom',
        content: "Well-socialized dogs are more relaxed in public, are welcome in more places, can travel easier, have fewer reactivity issues, and live richer, fuller lives. This is one of the most valuable investments you’ll ever make in your dog’s future.",
        title_hr: 'Socijalizacija = sloboda',
        content_hr: "Dobro socijalizirani psi opušteniji su u javnosti, dobrodošli su na više mjesta, lakše putuju, imaju manje problema s reaktivnošću i žive bogatiji, ispunjeniji život. Ovo je jedna od najvrjednijih investicija u budućnost vašeg psa."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The recommendations in this section are based on best practices in canine behavior and socialization endorsed by the American Veterinary Society of Animal Behavior (AVSAB), the American Kennel Club (AKC), and Fear Free Pets. These sources emphasize early positive exposure, body language awareness, and force-free, gradual socialization techniques. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Preporuke u ovom odjeljku temelje se na najboljim praksama iz područja ponašanja i socijalizacije pasa, koje podržavaju organizacije kao što su Američko društvo za veterinarsko ponašanje (AVSAB), American Kennel Club (AKC) i Fear Free Pets. Ovi izvori naglašavaju ranu pozitivnu izloženost, praćenje govora tijela te nenasilne i postupne tehnike socijalizacije. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '6-2': {
    id: '6-2',
    title: 'Shake Paw',
    title_hr: 'Daj šapu',
    backgroundImage: require('../assets/checkpointBackgrounds/17.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why “Shake” Is More Than Cute',
        content: "Teaching “Shake” has deeper benefits than just impressing your friends.\nIt helps with:\n-Building trust (especially with nervous dogs)\n-Handling paws for grooming or vet visits\n-Strengthening communication\n-Boosting confidence (especially in shy dogs)\n\nIt’s one of the easiest bond-building tricks.",
        title_hr: 'Zašto je „Daj šapu” više od simpatičnog trika',
        content_hr: "Učenje „Daj šapu” ima dublje koristi od pukog impresioniranja prijatelja.\nPomaže u:\n• Izgradnji povjerenja (osobito kod nervoznih pasa)\n• Rukovanju šapama za njegu i preglede\n• Jačanju komunikacije\n• Povećanju samopouzdanja (osobito kod plahih pasa)\n\nJedan je od najlakših trikova za jačanje odnosa."
      },
      {
        id: 2,
        title: 'Step-by-Step: Teaching “Shake”',
        content: "Have your dog in a sit. Hold a treat in your closed fist. Let them sniff → wait for paw contact (even accidental). As soon as paw touches your hand, mark (‘Yes!’) and reward. Repeat 4–5 times. Begin to open your hand and catch the paw deliberately. Add cue ‘Shake’ once it’s consistent.",
        title_hr: 'Korak po korak: kako naučiti „Daj šapu”',
        content_hr: "Neka pas sjedi. Držite poslasticu u zatvorenoj šaci. Dopustite da ponjuši → pričekajte dodir šapom (čak i slučajan). Čim šapa dotakne ruku, označite („Da!”) i nagradite. Ponovite 4–5 puta. Zatim otvorite dlan i namjerno „uhvatite” šapu. Dodajte naredbu „Daj šapu” kad postane konzistentno."
      },
      {
        id: 3,
        title: 'Tips for Nervous or Touch-Sensitive Dogs',
        content: "-Use soft flooring (slippery surfaces cause anxiety)\n-Start with very light touch\n-Reward heavily for any effort\n-Gradually increase paw-holding duration\n-Never force or grab — it breaks trust\n-Go slow. Confidence comes from choice, not force.",
        title_hr: 'Savjeti za nervozne ili osjetljive pse',
        content_hr: "• Koristite mekšu podlogu (skliske površine stvaraju tjeskobu)\n• Krenite s vrlo blagim dodirom\n• Izdašno nagrađujte svaki pokušaj\n• Postupno produljujte držanje šape\n• Nikada ne prisiljavajte niti grubo hvatate — to ruši povjerenje\n• Idite polako. Samopouzdanje dolazi iz izbora, ne iz prisile."
      },
      {
        id: 4,
        title: 'What If They Don’t Offer Their Paw?',
        content: "Try one of these:\n\n-Gently tap the back of the leg\n-Lift the paw slightly, then reward\n-Let your dog target a small object (like your hand or a pad)\n-Shape the behavior in micro-steps\n\nBe patient. Some dogs take longer to understand the motion.",
        title_hr: 'Što ako pas ne nudi šapu?',
        content_hr: "Isprobajte:\n• Nježno dotaknite stražnju stranu noge\n• Blago podignite šapu pa nagradite\n• Neka pas ciljano dodirne mali objekt (vaš dlan ili podložak)\n• Oblikujte ponašanje u mikro‑koracima\n\nBudite strpljivi. Nekim psima treba više vremena da shvate pokret."
      },
      {
        id: 5,
        title: 'Add Duration and Other Variations',
        content: "Once your dog consistently offers their paw:\n\n-Increase how long you hold it\n-Add second paw → teach “Other paw”\n-Add “High five” or “Fist bump”\n-Build into daily greetings and bonding rituals\n\nThis strengthens attention and body awareness.",
        title_hr: 'Dodajte trajanje i varijacije',
        content_hr: "Kad pas konzistentno nudi šapu:\n• Produžite vrijeme držanja\n• Uvedite drugu šapu → „Druga šapa”\n• Dodajte „High five” ili „Pucku”\n• Ugradite u dnevne pozdrave i rituale povezivanja\n\nTo jača pažnju i svijest o tijelu."
      },
      {
        id: 6,
        title: 'Use “Shake” for Positive Handling',
        content: "Regular paw contact helps:\n\n-Nail trims\n-Wiping muddy paws\n-Checking for injuries\n-Putting on booties or socks\n\nIt makes vet visits and grooming much easier — and less stressful.",
        title_hr: 'Koristite „Daj šapu” za pozitivno rukovanje',
        content_hr: "Redovit kontakt sa šapama pomaže pri:\n• Rezanjima noktiju\n• Brisanju blatnih šapa\n• Provjeri ozljeda\n• Stavljanju zaštitnih čarapica/cipelica\n\nVeterinarski pregledi i njega postaju lakši i manje stresni."
      },
      {
        id: 7,
        title: 'Common Mistakes',
        content: "❌ Repeating the cue before they understand\n❌ Getting frustrated\n❌ Grabbing the paw too tightly\n❌ Skipping the reward step\n\nConsistency and timing are everything.",
        title_hr: 'Učestale pogreške',
        content_hr: "❌ Ponavljanje naredbe prije razumijevanja\n❌ Frustracija i nestrpljenje\n❌ Prejak stisak šape\n❌ Preskakanje nagrade\n\nKonzistentnost i pravovremenost su ključ."
      },
      {
        id: 8,
        title: 'Shake = Partnership',
        content: "You’re not just teaching a trick. You’re saying:\n\n➡️ “Trust me.”\n➡️ “Let me help you.”\n➡️ “We do things together.”\n\nIt’s a small gesture — but a powerful symbol of connection.",
        title_hr: '„Daj šapu” = partnerstvo',
        content_hr: "Ne učite samo trik. Poručujete:\n\n➡️ „Vjeruj mi.”\n➡️ „Dopusti da ti pomognem.”\n➡️ „Radimo zajedno.”\n\nMali pokret — snažan simbol povezanosti."
      }
    ]
  },
  '6-3': {
    id: '6-3',
    title: 'Prevent Aggression or Reactivity',
    title_hr: 'Spriječite agresiju ili reaktivnost',
    backgroundImage: require('../assets/checkpointBackgrounds/18.jpg'),
    screens: [
      {
        id: 1,
        title: 'First, Understand: Reactivity ≠ Aggression',
        content: "Reactivity is when your dog overreacts to a trigger:\n\nBarking, lunging, growling at other dogs, people, bikes, etc.\n\nThis doesn’t always mean aggression. It often comes from:\n-Fear\n-Frustration\n-Lack of exposure\n-A need for space\n-Learned habits\n\nThe dog isn’t being “bad” — they’re emotionally overwhelmed.",
        title_hr: 'Prvo razumite: reaktivnost ≠ agresija',
        content_hr: "Reaktivnost je kada pas pretjerano reagira na okidač:\n\nLajanje, jurišanje, režanje na pse, ljude, bicikle itd.\n\nTo nije nužno agresija. Često proizlazi iz:\n• Straha\n• Frustracije\n• Nedostatka izlaganja\n• Potrebe za prostorom\n• Stečenih navika\n\nPas nije „zločest” — emocionalno je preopterećen."
      },
      {
        id: 2,
        title: 'Early Signs of Reactivity',
        content: "-Freezing\n-Hard staring\n-Lunging on leash\n-Growling or barking during walks\n-Raised hackles\n-Ignoring food when normally food-motivated\n\nThese are stress signals. The goal is to address them early, not wait for escalation.",
        title_hr: 'Rani znakovi reaktivnosti',
        content_hr: "• Ukočenost\n• Uporan, „tvrdi” pogled\n• Jurišanje na povodniku\n• Režanje ili lajanje u šetnji\n• Nakostriješena dlaka\n• Odbijanje hrane iako je inače motiviran hranom\n\nTo su signali stresa. Cilj je reagirati rano, ne čekati eskalaciju."
      },
      {
        id: 3,
        title: 'What Causes Aggressive Behavior Over Time',
        content: "-Lack of socialization\n-Poor breeding/genetics\n-Punishment-based training\n-Pain or health issues\n-Past trauma\n-Inconsistent leadership\n-Overstimulation\n\nMany dogs labeled “aggressive” are actually undersupported.",
        title_hr: 'Što potiče agresivno ponašanje kroz vrijeme',
        content_hr: "• Nedostatak socijalizacije\n• Loša genetika/uzgoj\n• Trening temeljen na kazni\n• Bol ili zdravstveni problemi\n• Prošla trauma\n• Nedosljedno vođenje\n• Pretjerana stimulacija\n\nMnogi „agresivni” psi zapravo su nedovoljno podržani."
      },
      {
        id: 4,
        title: 'Reducing Reactivity Through Distance + Choice',
        content: "-Increase distance from triggers\n-Let your dog observe from afar\n-Mark calm behavior (“Yes!”) and reward\n-Let them turn away — that’s success\n-Avoid face-to-face greetings\n-Use barrier-free zones like open fields or trails\n\nYou’re teaching: You have space, and good things happen when you’re calm.",
        title_hr: 'Smanjenje reaktivnosti kroz udaljenost i izbor',
        content_hr: "• Povećajte udaljenost od okidača\n• Dopustite promatranje iz daljine\n• Označite mirno ponašanje („Da!”) i nagradite\n• Dopustite da se okrene i ode — to je uspjeh\n• Izbjegavajte pozdrav „licem u lice”\n• Koristite prostore bez barijera (livade, staze)\n\nUčite ga: imaš prostor, a dobre stvari dolaze kad si miran."
      },
      {
        id: 5,
        title: 'Use Counter-Conditioning',
        content: "Teach your dog that the thing they react to = rewards.\n-Dog sees trigger\n-You mark (“Yes!”) BEFORE the reaction\n-Give a high-value reward\n-Repeat from safe distance\n\nOver time, the dog associates the trigger with good stuff, not fear or stress.",
        title_hr: 'Primijenite protu-uvjetovanje',
        content_hr: "Naučite psa da na okidač slijede nagrade.\n• Pas vidi okidač\n• Vi označite („Da!”) PRIJE reakcije\n• Dajte vrlo vrijednu nagradu\n• Ponavljajte s sigurne udaljenosti\n\nS vremenom će okidač povezivati s nečim dobrim, a ne sa strahom ili stresom."
      },
      {
        id: 6,
        title: 'Work Below Threshold',
        content: "Your dog should always be:\n\n-Focused enough to eat\n-Able to respond to cues\n-Breathing normally\n-Not pulling hard or barking\n\nIf they’re over threshold, learning stops. Move farther away and try again.",
        title_hr: 'Radite ispod praga pobuđenosti',
        content_hr: "Pas bi trebao biti:\n• Dovoljno smiren da uzme hranu\n• U stanju reagirati na naredbe\n• S normalnim disanjem\n• Bez jakog povlačenja ili lajanja\n\nAko je iznad praga, učenje staje. Udaljite se i pokušajte ponovno."
      },
      {
        id: 7,
        title: 'When to Get Help',
        content: "Seek a professional trainer if:\n\n-Your dog has a bite history\n-You feel scared or unsafe\n-The reactivity is escalating\n-You’ve tried methods and they don’t work\n-You’re getting overwhelmed\n\nLook for force-free, positive reinforcement trainers with experience in behavior modification.",
        title_hr: 'Kada potražiti pomoć',
        content_hr: "Obratite se stručnjaku ako:\n• Pas ima povijest ugriza\n• Osjećate strah ili nesigurnost\n• Reaktivnost se pojačava\n• Isprobane metode ne djeluju\n• Osjećate se preopterećeno\n\nTražite trenere bez prisile, s pozitivnim potkrepljenjem i iskustvom u modifikaciji ponašanja."
      },
      {
        id: 8,
        title: 'Prevention Is Easier Than Cure',
        content: "Socialize early. Set boundaries. Avoid scary experiences. Use structure, training, calmness, and proactive reinforcement. Don’t wait for aggression. Build emotional stability now.",
        title_hr: 'Prevencija je lakša od „lijeka”',
        content_hr: "Socijalizirajte rano. Postavite granice. Izbjegavajte zastrašujuća iskustva. Koristite strukturu, trening, smirenost i proaktivno nagrađivanje. Ne čekajte agresiju. Gradite emocionalnu stabilnost sada."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The recommendations in this section are based on widely accepted practices in canine behavior modification and reactivity prevention. Sources include the American Veterinary Society of Animal Behavior (AVSAB), Fear Free Pets, and certified behavior consultants from the International Association of Animal Behavior Consultants (IAABC). These organizations emphasize positive reinforcement, counter-conditioning, and force-free desensitization strategies. For full references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Preporuke u ovom odjeljku temelje se na općeprihvaćenim praksama iz područja modifikacije ponašanja pasa i prevencije reaktivnosti. Izvori uključuju Američko društvo za veterinarsko ponašanje (AVSAB), Fear Free Pets te certificirane stručnjake za ponašanje iz Međunarodne udruge savjetnika za ponašanje životinja (IAABC). Ove organizacije naglašavaju pozitivno potkrepljenje, protu-uvjetovanje i nenasilne strategije desenzibilizacije. Za potpuni popis izvora posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '7-1': {
    id: '7-1',
    title: 'Mental Stimulation: Why Bored Dogs Misbehave',
    title_hr: 'Mentalna stimulacija: zašto se dosadni psi loše ponašaju',
    backgroundImage: require('../assets/checkpointBackgrounds/19.jpg'),
    screens: [
      {
        id: 1,
        title: 'Tired Doesn’t Always Mean Calm',
        content: "Many owners believe physical exercise is enough — but dogs, especially intelligent or working breeds, need mental stimulation to be truly fulfilled.\nWithout it, even well-exercised dogs may:\n\n-Bark excessively\n-Dig or chew destructively\n-Escape or pace\n-Obsessively lick or self-groom\n-Demand constant attention\n\nMental stimulation is the missing piece in most behavior problems.",
        title_hr: 'Umoran ≠ nužno smiren',
        content_hr: "Mnogi vlasnici misle da je fizička aktivnost dovoljna — ali psima, posebice inteligentnim ili radnim pasminama, potrebna je i mentalna stimulacija.\nBez nje, čak i dobro izmoreni psi mogu:\n• Pretjerano lajati\n• Kopati ili destruktivno žvakati\n• Bježati ili nemirno šetati\n• Opsesivno lizati/uređivati se\n• Tražiti stalnu pažnju\n\nMentalna stimulacija često je „nestali komad slagalice” kod problema u ponašanju."
      },
      {
        id: 2,
        title: 'What Is Mental Stimulation?',
        content: "It’s any activity that challenges your dog to:\n\n-Solve a problem\n-Make a choice\n-Use their nose\n-Learn a new skill\n-Work their brain and body together\n\nMental stimulation taps into instinctual drives — especially sniffing, chewing, hunting, chasing, herding, retrieving, and problem-solving.",
        title_hr: 'Što je mentalna stimulacija?',
        content_hr: "To je svaka aktivnost koja izaziva psa da:\n• Riješi problem\n• Donese izbor\n• Koristi njuškanje\n• Nauči novu vještinu\n• Uključi mozak i tijelo zajedno\n\nMentalna stimulacija dotiče instinkte — posebno njuškanje, žvakanje, lov, potjeru, tjeranje stoke, aportiranje i rješavanje zadataka."
      },
      {
        id: 3,
        title: 'Signs Your Dog Needs More Mental Engagement',
        content: "-Listless or agitated in the home\n-Getting “the zoomies” frequently\n-Destroying toys or furniture\n-Constantly seeking attention\n-Repeating obsessive behaviors\n-Struggles to settle even after long walks\n\nThese are not disobedience — they’re unmet needs.",
        title_hr: 'Znakovi da psu treba više mentalnog angažmana',
        content_hr: "• Klonulost ili nemir u domu\n• Česti „zoomiji”\n• Uništavanje igračaka ili namještaja\n• Stalno traženje pažnje\n• Ponavljajuća, opsesivna ponašanja\n• Teško se smiruje i nakon dugih šetnji\n\nTo nije neposluh — to su neispunjene potrebe."
      },
      {
        id: 4,
        title: 'Easy Ways to Add Mental Enrichment',
        content: "-Snuffle mats\n-Lick mats with yogurt or peanut butter\n-Frozen Kongs stuffed with wet food\n-Puzzle feeders\n-Hide-and-seek games with toys or treats\n-Scent work using essential oils\n-“Find It” games using food\n\nStart with 1–2 activities per day, rotating often to prevent boredom.",
        title_hr: 'Jednostavni načini za mentalno obogaćivanje',
        content_hr: "• Snuffle prostirke\n• Lick prostirke s jogurtom ili kikiriki maslacem\n• Zamrznuti Kongovi punjeni mokrom hranom\n• Hranilice‑zagonetke\n• Skrivalice s igračkama ili poslasticama\n• Rad po mirisima (eterična ulja)\n• Igra „Nađi!” s hranom\n\nKrenite s 1–2 aktivnosti dnevno i često rotirajte da izbjegnete monotoniju."
      },
      {
        id: 5,
        title: 'Training Sessions = Brain Workouts',
        content: "5–10 minutes of focused training uses more energy than a long walk.\nUse short sessions to:\n\n-Teach new tricks\n-Refine existing cues\n-Practice impulse control\n-Improve leash manners\n-Strengthen calm behavior around distractions\n\nMental work builds confidence, control, and calmness.",
        title_hr: 'Trening sesije = vježbe za mozak',
        content_hr: "5–10 minuta fokusiranog treninga troši više energije nego duga šetnja.\nKratke sesije koristite za:\n• Učenje novih trikova\n• Doradu postojećih naredbi\n• Vježbanje kontrole impulsa\n• Bolje manire na povodniku\n• Jačanje mira uz ometanja\n\nMentalni rad gradi samopouzdanje, kontrolu i smirenost."
      },
      {
        id: 6,
        title: 'Interactive Play Builds the Bond',
        content: "Play is not just fun — it teaches your dog:\n\n-Focus\n-Patience\n-Impulse control\n-Cooperation\n-Trust\n\nUse tug games with rules, flirt poles, or retrieval games that include sits and stays.",
        title_hr: 'Interaktivna igra gradi vezu',
        content_hr: "Igra nije samo zabava — uči psa:\n• Fokus\n• Strpljenju\n• Kontroli impulsa\n• Suradnji\n• Povjerenju\n\nKoristite potezanje uz pravila, „flirt pole” ili igre aportiranja koje uključuju sjedi/čekaj."
      },
      {
        id: 7,
        title: 'Real-Life Problem Solving',
        content: "Challenge your dog with:\n\n-Light agility setups (cones, boxes, cushions)\n-Obstacle courses in the house\n-Teaching names of toys\n-Turning off lights, closing drawers\n-Sorting or fetching items by color or shape\n\nYes — your dog can learn way more than you think.",
        title_hr: 'Rješavanje „životnih” zadataka',
        content_hr: "Izazovite psa:\n• Laka agiliti postava (čunjevi, kutije, jastučići)\n• Prepreke u kući\n• Učenje naziva igračaka\n• Gašenje svjetla, zatvaranje ladica\n• Razvrstavanje/donošenje predmeta po boji ili obliku\n\nDa — vaš pas može naučiti mnogo više nego što mislite."
      },
      {
        id: 8,
        title: 'A Mentally Stimulated Dog Is a Calm Dog',
        content: "When your dog has brain outlets:\n\n✅ They sleep more deeply\n✅ Barking decreases\n✅ Destructive chewing fades\n✅ Anxiety reduces\n✅ Focus and training improve\n\nBored dogs misbehave. Fulfilled dogs thrive.",
        title_hr: 'Mentalno stimuliran pas je smiren pas',
        content_hr: "Kad pas ima „izlaz” za mozak:\n\n✅ Spava dublje\n✅ Manje laje\n✅ Destruktivno žvakanje se smanjuje\n✅ Anksioznost opada\n✅ Fokus i trening napreduju\n\nDosadni psi se loše ponašaju. Ispunjeni psi napreduju."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The strategies in this section are supported by canine enrichment research and behavioral science. Core references include the work of the American Kennel Club (AKC), the Association of Professional Dog Trainers (APDT), and publications such as 'Canine Enrichment for the Real World' by Allie Bender and Emily Strong. These experts emphasize the importance of mental stimulation in reducing behavioral issues and promoting overall well-being. For full citations, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Strategije u ovom odjeljku podržane su istraživanjima o obogaćivanju okoliša i znanošću o ponašanju pasa. Ključni izvori uključuju radove American Kennel Club (AKC), Udruge profesionalnih trenera pasa (APDT) te knjige poput „Canine Enrichment for the Real World” autorica Allie Bender i Emily Strong. Ovi stručnjaci naglašavaju važnost mentalne stimulacije za smanjenje problema u ponašanju i poticanje općeg blagostanja. Za potpune izvore posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '7-2': {
    id: '7-2',
    title: 'Roll Over',
    title_hr: 'Prevrni se',
    backgroundImage: require('../assets/checkpointBackgrounds/20.jpg'),
    screens: [
      {
        id: 1,
        title: '“Roll Over” Isn’t Just for Fun',
        content: "While it’s often viewed as a circus trick, teaching “Roll Over” helps with:\n\n-Confidence building\n-Body awareness\n-Flexibility and coordination\n-Comfort with handling (especially belly and back)\n\nAnd yes — it’s a total crowd-pleaser, too.",
        title_hr: '„Prevrni se” nije samo za zabavu',
        content_hr: "Iako se često doživljava kao cirkuski trik, učenje „Prevrni se” pomaže u:\n• Izgradnji samopouzdanja\n• Svijesti o tijelu\n• Fleksibilnosti i koordinaciji\n• Ugodi pri rukovanju (osobito trbuh i leđa)\n\nI da — publika ga obožava."
      },
      {
        id: 2,
        title: 'Pre-Requisites for Success',
        content: "Before teaching this trick, your dog should:\n\n-Be comfortable in “Down” position\n-Be able to follow a lure\n-Feel safe and relaxed around you\n-Not have back or joint issues (check with vet if unsure)\n\nChoose a soft surface (rug, mat, or bed) to reduce discomfort.",
        title_hr: 'Preduvjeti za uspjeh',
        content_hr: "Prije učenja trika, pas bi trebao:\n• Biti opušten u položaju „Lezi”\n• Pratiti mamac\n• Osjećati se sigurno i opušteno uz vas\n• Ne imati problema s leđima ili zglobovima (po potrebi provjerite kod veterinara)\n\nBirajte mekanu podlogu (tepih, prostirka, krevet) radi ugode."
      },
      {
        id: 3,
        title: 'Step-by-Step “Roll Over” Guide',
        content: "-Start with your dog in a down position\n-Hold a treat near their nose\n-Slowly move it toward their shoulder, then over their back\n-As their body starts to twist, reward any tiny movement\n-Gradually lure all the way over\n-When they complete the roll, say “Yes!” and reward\n-Practice 3–5 times per session\nRepeat for several days before adding the verbal cue.",
        title_hr: 'Vodič korak po korak',
        content_hr: "• Krenite iz položaja „Lezi”\n• Držite poslasticu uz njušku\n• Polako vodite prema ramenu, pa preko leđa\n• Nagradite i najmanji zaokret tijela\n• Postupno navodite do potpunog okreta\n• Kad se prevrne, recite „Da!” i nagradite\n• Vježbajte 3–5 ponavljanja po sesiji\nPonovite nekoliko dana prije dodavanja verbalne naredbe."
      },
      {
        id: 4,
        title: 'Add the Cue',
        content: "Once your dog follows the hand motion consistently:\n\n-Say “Roll Over” right before you lure\n-Use a consistent hand signal\n-Slowly reduce reliance on the lure\n\nEventually, your dog will roll with just the cue + gesture.",
        title_hr: 'Dodajte naredbu',
        content_hr: "Kad pas dosljedno prati pokret rukom:\n• Izgovorite „Prevrni se” neposredno prije navođenja\n• Koristite dosljedan rukovni signal\n• Postupno smanjujte oslanjanje na mamac\n\nNa kraju će se prevrtati samo na naredbu + gestu."
      },
      {
        id: 5,
        title: 'Troubleshooting Sticking Points',
        content: "❌ Dog rolls halfway and stops?\n➡️ Break into smaller steps. Reward every inch of progress.\n\n❌ Dog won’t lie on their side?\n➡️ Reward “Side” position separately before continuing.\n\n❌ Dog backs up or stands up?\n➡️ Practice against a wall or couch to limit space.\n\nPatience wins. Most dogs need several days to “unlock” the full motion.",
        title_hr: 'Rješavanje zastoja',
        content_hr: "❌ Pas se okrene napola i stane?\n➡️ Razlomite na manje korake. Nagradite svaki pomak.\n\n❌ Ne želi leći na bok?\n➡️ Posebno nagrađujte položaj „Na boku” prije nastavka.\n\n❌ Ustaje ili se povlači unatrag?\n➡️ Vježbajte uz zid ili kauč kako biste ograničili prostor.\n\nStrpljenje pobjeđuje. Većini pasa treba nekoliko dana da „otključaju” puni pokret."
      },
      {
        id: 6,
        title: 'Keep Sessions Short and Fun',
        content: "-Train when your dog is calm\n-Use lots of praise and encouragement\n-End on a success (even partial)\n-Celebrate small wins — don’t rush the full move\n\nYou’re building trust, not performing for a show.",
        title_hr: 'Kratke i zabavne sesije',
        content_hr: "• Trenirajte kad je pas miran\n• Koristite mnogo pohvala i ohrabrivanja\n• Završite uspjehom (čak i djelomičnim)\n• Slavite male pobjede — ne žurite s cijelim pokretom\n\nGradite povjerenje, ne izvodite predstavu."
      },
      {
        id: 7,
        title: 'Build Off of “Roll Over”',
        content: "Once your dog knows this trick, you can chain it into:\n\n-Sit → Down → Roll Over\n-Play dead (“Bang!”)\n-Yoga-style flows for flexibility\n-Creative TikTok or YouTube content\n\nIt also builds momentum for more complex tricks in Level 9.",
        title_hr: 'Nadogradnja na „Prevrni se”',
        content_hr: "Kad svlada trik, možete ga uvezati u:\n• Sjedi → Lezi → Prevrni se\n• „Mrtav” (Bang!)\n• Yoga‑flow za fleksibilnost\n• Kreativan TikTok/YouTube sadržaj\n\nStvara zamah za složenije trikove u razini 9."
      },
      {
        id: 8,
        title: 'Trick Training Strengthens Your Relationship',
        content: "Teaching tricks is a game — but also a deep bonding tool.\nIt teaches your dog to:\n\n✅ Focus\n✅ Trust you physically\n✅ Problem-solve\n✅ Enjoy learning\n\nA playful brain is a happy brain.",
        title_hr: 'Trik‑trening jača odnos',
        content_hr: "Učenje trikova je igra — ali i moćan alat povezivanja.\nUči psa da:\n\n✅ Održava fokus\n✅ Fizički vam vjeruje\n✅ Rješava probleme\n✅ Uživа u učenju\n\nRazigran mozak je sretan mozak."
      }
    ]
  },
  '7-3': {
    id: '7-3',
    title: 'Stop Door Dashing',
    title_hr: 'Zaustavite izlijetanje kroz vrata',
    backgroundImage: require('../assets/checkpointBackgrounds/21.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why Dogs Bolt Through Doors',
        content: "To your dog, an open door = freedom, fun, chase, opportunity.\nDogs run through doors because:\n\n-It’s exciting\n-They’ve never been taught not to\n-They’ve been accidentally rewarded (they got outside!)\n-They’re overstimulated\n\nIt’s dangerous — and preventable.",
        title_hr: 'Zašto psi jurnu kroz vrata',
        content_hr: "Otvorena vrata = sloboda, zabava, potjera, prilika.\nPsi izlete jer:\n• Uzbudljivo je\n• Nikad nisu naučili suprotno\n• Bili su slučajno nagrađeni (izašli su van!)\n• Previše su stimulirani\n\nOpasno je — i može se spriječiti."
      },
      {
        id: 2,
        title: 'Set a New Association: Door = Stillness',
        content: "We want your dog to think:\n\n➡️ “Open door = wait.”\n➡️ “Looking at handler = door opens.”\n➡️ “Bolting = door stays shut.”\n\nImpulse control begins before the door opens.",
        title_hr: 'Nova asocijacija: vrata = mirovanje',
        content_hr: "Želimo da pas nauči:\n\n➡️ „Otvorena vrata = čekaj.”\n➡️ „Pogled na vodiča = vrata se otvaraju.”\n➡️ „Jurnjava = vrata ostaju zatvorena.”\n\nKontrola impulsa počinje prije otvaranja vrata."
      },
      {
        id: 3,
        title: 'Step-by-Step Training',
        content: "-Stand near a closed door\n-Ask your dog to “Sit” or “Wait”\n-Put hand on doorknob → if they move, remove hand\n-If they stay still, open door 1 inch → close it again\n-Repeat, gradually increasing how far the door opens\n-Only open fully when your dog holds position\n-Release them with a cue like “Okay!” or “Break!”\n\nYou’re training patience through progress.",
        title_hr: 'Trening korak po korak',
        content_hr: "• Stanite pokraj zatvorenih vrata\n• Tražite „Sjedi” ili „Čekaj”\n• Ruka na kvaki → ako se pomakne, maknite ruku\n• Ako miruje, otvorite 2–3 cm → zatvorite\n• Ponavljajte i postupno povećavajte otvaranje\n• Potpuno otvorite tek kad drži poziciju\n• Oslobodite naredbom „Može!” ili „Break!”\n\nUčite strpljenje kroz postupni napredak."
      },
      {
        id: 4,
        title: 'Use a Leash During Practice',
        content: "Early on, have your dog on leash even indoors.\nThis prevents dashing while you build the habit safely.\nYou can drop the leash as your dog gains self-control.",
        title_hr: 'Koristite povodnik u vježbi',
        content_hr: "U početku držite psa na povodniku i u kući.\nTako sprječavate izlijetanje dok sigurno gradite naviku.\nPovodnik možete spustiti kad stekne bolju samokontrolu."
      },
      {
        id: 5,
        title: 'Add Real-Life Scenarios',
        content: "Practice with:\n\n-Front door\n-Back door\n-Garage door\n-Car door\n-Apartment hallway\n-Gate to yard\n\nUse a release word after calm behavior. Make waiting the way to get freedom.",
        title_hr: 'Dodajte stvarne situacije',
        content_hr: "Vježbajte na:\n• Ulaznim vratima\n• Stražnjim vratima\n• Garažnim vratima\n• Vratima auta\n• Hodniku zgrade\n• Vratima dvorišta\n\nNakon mirnog ponašanja dajte riječ oslobađanja. Čekanje postaje put do slobode."
      },
      {
        id: 6,
        title: 'Teach “Wait” as a Standalone Cue',
        content: "“Wait” means:\n\n➡️ Pause and hold position until released.\n\nIt’s different from “Stay” (which means don’t move at all).\nUse “Wait” at:\n\n-Doorways\n-Food bowls\n-Car exits\n-Stairs\n-Crosswalks\n\nThis builds daily discipline.",
        title_hr: 'Naučite samostalnu naredbu „Čekaj”',
        content_hr: "„Čekaj” znači:\n\n➡️ Zastani i drži poziciju dok ne dobiješ dozvolu.\n\nRazlikuje se od „Stani/ostani” (ne miči se uopće).\nKoristite „Čekaj” na:\n• Vratima\n• Zdjeli s hranom\n• Izlasku iz auta\n• Stepenicama\n• Pješačkim prijelazima\n\nTo gradi svakodnevnu disciplinu."
      },
      {
        id: 7,
        title: 'Reinforce Calm with Real Rewards',
        content: "Don’t just use food. Use what they want:\n\n-Going outside\n-Greeting a guest\n-Getting in the car\n-Starting a walk\n\nMake calm behavior the gateway to everything exciting.",
        title_hr: 'Potkrijepite mir stvarnim nagradama',
        content_hr: "Ne koristite samo hranu. Iskoristite ono što pas želi:\n• Izlazak van\n• Pozdrav gosta\n• Ulazak u auto\n• Početak šetnje\n\nNeka mirno ponašanje bude ulaznica za sve uzbudljivo."
      },
      {
        id: 8,
        title: 'Door Dashing Is About Opportunity Control',
        content: "If your dog has bolted in the past, it’s not rebellion — it’s instinct.\nYou’re teaching a new instinct:\n\n“Stop. Check in. Wait for permission.”\nAnd that mindset shift? It could save their life.",
        title_hr: 'Izlijetanje je stvar kontrole prilika',
        content_hr: "Ako je pas ranije izlijetao, to nije bunt — to je instinkt.\nUčite novi instinkt:\n\n„Stani. Pogledaj vodiča. Pričekaj dopuštenje.”\nTa promjena razmišljanja može mu spasiti život."
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The training strategies in this section are informed by behavior science and force-free dog training methods promoted by experts such as Victoria Stilwell, the American Veterinary Society of Animal Behavior (AVSAB), and Karen Pryor Academy. These approaches emphasize impulse control, environmental management, and positive reinforcement to address door-related behaviors. For detailed sources, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Trening strategije u ovom odjeljku temelje se na znanosti o ponašanju i metodama treninga bez prisile koje promiču stručnjaci poput Victorije Stilwell, Američkog društva za veterinarsko ponašanje (AVSAB) i Karen Pryor Academy. Ovi pristupi naglašavaju kontrolu impulsa, upravljanje okruženjem i pozitivno potkrepljenje za rješavanje ponašanja vezanih uz vrata. Za potpune izvore posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '8-1': {
    id: '8-1',
    title: 'How Dogs Handle Separation: Anxiety vs. Boredom',
    title_hr: 'Kako psi podnose odvajanje: anksioznost vs. dosada',
    backgroundImage: require('../assets/checkpointBackgrounds/22.jpg'),
    screens: [
      {
        id: 1,
        title: 'Alone Time Is a Skill — Not a Default',
        content: 'Dogs are social animals. Being left alone doesn’t always come naturally, especially if:\n• They’ve never been trained for independence\n• They were recently adopted or rehomed\n• They\'re overly bonded (a “velcro dog”)\n• They associate your departure with stress\n\nTeaching alone time calmly and gradually is essential for emotional balance.',
        title_hr: 'Vrijeme nasamo je vještina — ne podrazumijeva se',
        content_hr: 'Psi su društvene životinje. Biti sam ne dolazi uvijek prirodno, posebno ako:\n• Nikad nisu učeni neovisnosti\n• Nedavno su udomljeni ili premješteni\n• Pretjerano su vezani („velcro” pas)\n• Vaš odlazak povezuju sa stresom\n\nUčenje samostalnosti mirno i postupno ključno je za emocionalnu ravnotežu.'
      },
      {
        id: 2,
        title: 'Separation Anxiety vs. Boredom: Know the Difference',
        content: 'Separation Anxiety:\n• Whining, barking, or howling after you leave\n• Pacing or drooling\n• Destructive behavior near exits\n• Attempts to escape crates or rooms\n• Accidents only when alone\n\nBoredom / Lack of Stimulation:\n• Chewing random objects\n• Barking at outside noises\n• Digging or rearranging items\n• Getting into trash or food\n\nAnxious dogs panic when alone. Bored dogs find entertainment.',
        title_hr: 'Anksioznost od odvajanja vs. dosada: prepoznajte razliku',
        content_hr: 'Anksioznost od odvajanja:\n• Cvilenje, lajanje ili zavijanje nakon vašeg odlaska\n• Hodanje amo‑tamo ili slinjenje\n• Uništavanje blizu izlaza\n• Pokušaji bijega iz kaveza/sobe\n• Nečistoće samo kad su sami\n\nDosada / manjak stimulacije:\n• Žvakanje raznih predmeta\n• Lajanje na vanjske zvukove\n• Kopanje ili premještanje stvari\n• Čačkanje po smeću/hrani\n\nAnksiozni psi paničare kad su sami. Dosadnim psima zabava je cilj.'
      },
      {
        id: 3,
        title: 'Preventing Separation Anxiety Starts Early',
        content: 'Start independence training on Day 1:\n• Don’t make dramatic exits or arrivals\n• Let your dog rest away from you (different room or crate)\n• Teach them to settle on their own mat\n• Practice “out of sight” breaks often\n• Use routines to build predictability\n\nConfidence builds through consistency, not coddling.',
        title_hr: 'Prevencija anksioznosti počinje rano',
        content_hr: 'Trening neovisnosti od prvog dana:\n• Bez dramatičnih odlazaka ili dolazaka\n• Dopustite odmor odvojeno (druga prostorija/kavez)\n• Naučite ga smirivanju na prostirci\n• Često vježbajte kratke „izvan vidokruga” pauze\n• Koristite rutine za predvidljivost\n\nSamopouzdanje raste kroz dosljednost, ne kroz pretjerano tetošenje.'
      },
      {
        id: 4,
        title: 'Training Alone Time (Step-by-Step)',
        content: '• Start with short absences (walk into another room)\n• Return calmly — no excitement\n• Gradually increase duration (30 sec → 1 min → 5 min…)\n• Use enrichment while you’re away (Kongs, lick mats, chews)\n• Add white noise or soft music to reduce outside triggers\n• If using a crate, ensure it\'s already associated with safety\n\nGo slow — 5 calm minutes is better than 30 minutes of panic.',
        title_hr: 'Trening samostalnosti (korak po korak)',
        content_hr: '• Krenite s kratkim izostancima (odite u drugu sobu)\n• Vratite se mirno — bez uzbuđenja\n• Postupno produljujte (30 s → 1 min → 5 min…)\n• Ostavite obogaćenje (Kong, lick prostirke, žvakalice)\n• Bijeli šum ili tiha glazba smanjuju okidače\n• Ako koristite kavez, neka bude povezan sa sigurnošću\n\nIdite polako — 5 mirnih minuta bolje je od 30 minuta panike.'
      },
      {
        id: 5,
        title: 'Build an “Alone Time Routine”',
        content: 'Use consistent cues and rewards to reduce anxiety:\n1) Potty break\n2) Short sniff walk\n3) Calm enrichment item\n4) Cue: “Be right back” or “See you soon”\n5) Leave without drama\n\nThis predictable ritual helps your dog settle faster.',
        title_hr: 'Složite rutinu „vrijeme nasamo”',
        content_hr: 'Dosljedni signali i nagrade smanjuju anksioznost:\n1) Izlazak na nuždu\n2) Kratka njuškalačka šetnja\n3) Smireno obogaćenje\n4) Signal: „Odmah se vraćam/vidimo se”\n5) Odlazak bez drame\n\nPredvidljiv ritual pomaže bržem smirivanju.'
      },
      {
        id: 6,
        title: 'What Not to Do',
        content: '❌ Sneak out secretly\n❌ Overhype your return\n❌ Use crate as punishment\n❌ Punish destructive behavior after the fact\n❌ Ignore early signs of distress\n\nUnaddressed anxiety only worsens over time.',
        title_hr: 'Što ne raditi',
        content_hr: '❌ Iskradati se potajno\n❌ Pretjerano uzbuđeno vraćati se kući\n❌ Koristiti kavez kao kaznu\n❌ Kažnjavati štetu nakon događaja\n❌ Zanemarivati rane znakove uznemirenosti\n\nNeobrađena anksioznost s vremenom se pogoršava.'
      },
      {
        id: 7,
        title: 'Tools That Help',
        content: '✅ Food-dispensing toys (Kong, Toppl, etc.)\n✅ Crate or safe room\n✅ Calming music (e.g., “Through a Dog’s Ear”)\n✅ Pet cameras (with audio)\n✅ Scented items that smell like you (worn shirt, blanket)\n\nRemember: Mental security matters more than physical confinement.',
        title_hr: 'Alati koji pomažu',
        content_hr: '✅ Igračke s hranom (Kong, Toppl…)\n✅ Kavez ili sigurna soba\n✅ Umirujuća glazba (npr. „Through a Dog’s Ear”)\n✅ Kamere za kućne ljubimce (s audiom)\n✅ Predmeti s vašim mirisom (nošena majica, deka)\n\nZapamtite: mentalna sigurnost važnija je od fizičkog zatvaranja.'
      },
      {
        id: 8,
        title: 'Calm Independence = True Emotional Maturity',
        content: 'When your dog learns to be okay alone:\n✅ You regain freedom\n✅ They feel safer\n✅ Stress behaviors fade\n✅ Your bond strengthens\n\nYou’re not “abandoning” them. You’re teaching trust — in you, in the home, and in their own ability to self-soothe.',
        title_hr: 'Mirna samostalnost = emocionalna zrelost',
        content_hr: 'Kad pas nauči biti sam:\n✅ Vi imate više slobode\n✅ On se osjeća sigurnije\n✅ Stresna ponašanja se smanjuju\n✅ Vaša veza jača\n\nNe „napuštate” ga. Učite povjerenju — u vas, dom i vlastito smirivanje.'
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The content in this section is informed by research and practices from veterinary behaviorists and canine separation anxiety experts such as Malena DeMartini, the American Veterinary Society of Animal Behavior (AVSAB), and Certified Separation Anxiety Trainers (CSAT). These principles emphasize desensitization, predictable routines, and emotional self-regulation. For more detailed references, visit the \"Sources & References\" page in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Sadržaj u ovom odjeljku temelji se na istraživanjima i praksi stručnjaka za ponašanje pasa i anksioznost od odvajanja, poput Malene DeMartini, Američkog društva za veterinarsko ponašanje (AVSAB) i certificiranih trenera za anksioznost od odvajanja (CSAT). Ova načela naglašavaju desenzitizaciju, predvidljive rutine i emocionalnu samoregulaciju. Za detaljne izvore posjetite stranicu \"Izvori i literatura\" unutar aplikacije."
      }

    ]
  },
  '8-2': {
    id: '8-2',
    title: 'Go to Place (Mat Command)',
    title_hr: 'Idi na mjesto (prostirka)',
    backgroundImage: require('../assets/checkpointBackgrounds/23.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why “Go to Place” Is a Life Hack',
        content: 'This command gives your dog a job:\n➡️ “Go to your mat and stay there calmly.”\n\nPerfect for:\n• Mealtimes\n• Guests entering\n• Busy moments (kids, deliveries)\n• Resetting energy levels\n• Building calm independence\n\nIt’s a physical and emotional anchor.',
        title_hr: 'Zašto je „Idi na mjesto” životni trik',
        content_hr: 'Ova naredba daje psu zadatak:\n➡️ „Idi na svoju prostirku i mirno ostani.”\n\nIdealno za:\n• Vrijeme obroka\n• Ulazak gostiju\n• Zauzete trenutke (djeca, dostave)\n• Resetiranje energije\n• Izgradnju mirne samostalnosti\n\nTo je fizička i emocionalna „sidra”.'
      },
      {
        id: 2,
        title: 'Prepping for Success',
        content: '• Choose a non-slippery, comfortable mat\n• Place it in a quiet, accessible location\n• Use high-value treats\n• Train when your dog is not overexcited\n\nGoal: Make the mat rewarding from the start.',
        title_hr: 'Priprema za uspjeh',
        content_hr: '• Odaberite neklizajuću, udobnu prostirku\n• Smjestite je na mirno, dostupno mjesto\n• Koristite vrijedne poslastice\n• Trenirajte kad pas nije preuzbuđen\n\nCilj: od početka učiniti prostirku nagrađujućom.'
      },
      {
        id: 3,
        title: 'Teaching “Place” Step-by-Step',
        content: '• Stand near the mat with your dog on leash\n• Toss a treat onto the mat → as they step on it, say “Yes!”\n• After a few reps, add the cue: “Place” / “Go to bed”\n• When they go willingly, ask for a “Down”\n• Reward staying on the mat\n• Release with “Okay” after a few seconds\n\nRepeat 5–10 times per session.',
        title_hr: 'Učenje „Mjesto” korak po korak',
        content_hr: '• Stanite uz prostirku s psom na povodniku\n• Bacite poslasticu na prostirku → čim stane na nju, recite „Da!”\n• Nakon nekoliko ponavljanja dodajte naredbu: „Mjesto/Idi u krevet”\n• Kad ide voljno, zatražite „Lezi”\n• Nagradite ostanak na prostirci\n• Oslobodite „Može” nakon par sekundi\n\nPonovite 5–10 puta po sesiji.'
      },
      {
        id: 4,
        title: 'Build Duration & Distraction Slowly',
        content: 'Once your dog reliably goes to the mat:\n• Increase how long they stay\n• Add distance (1 step → 5 steps → out of sight)\n• Add distractions (door knocks, people, food sounds)\n• Only reward calm staying and smooth exits\n\nIf they leave early: reset without scolding and try again.',
        title_hr: 'Trajanje i ometanja gradite postupno',
        content_hr: 'Kad pas pouzdano ide na prostirku:\n• Produljujte ostanak\n• Dodajte udaljenost (1 korak → 5 koraka → izvan vidokruga)\n• Dodajte ometanja (kucanje, ljudi, zvukovi hrane)\n• Nagrađujte samo miran ostanak i smirene odlaske\n\nAko prerano ustane: resetirajte bez grđenja i ponovite.'
      },
      {
        id: 5,
        title: 'Make It a Routine for Key Moments',
        content: 'Use “Place”:\n• Before opening the front door\n• During mealtimes\n• While answering a phone call\n• When guests enter\n• After high play/excitement\n\nThe mat becomes a signal to self-regulate.',
        title_hr: 'Ritual za ključne trenutke',
        content_hr: 'Koristite „Mjesto”:\n• Prije otvaranja ulaznih vrata\n• Za vrijeme obroka\n• Dok odgovarate na poziv\n• Kad gosti ulaze\n• Nakon burne igre/uzbuđenja\n\nProstirka postaje signal za samoregulaciju.'
      },
      {
        id: 6,
        title: 'Tips to Supercharge the Cue',
        content: '✅ Always reward calmness\n✅ Occasionally drop surprise treats on the mat\n✅ Use soothing tones and gentle petting to reinforce stillness\n✅ Don’t overuse commands — let them choose to stay\n\nMake the mat the most relaxing place in the house.',
        title_hr: 'Savjeti za „turbo” napredak',
        content_hr: '✅ Uvijek nagrađujte mir\n✅ Povremeno bacite „iznenadne” poslastice na prostirku\n✅ Umirujući ton i lagano maženje učvršćuju mirnoću\n✅ Ne pretjerujte s naredbama — dopustite da sami biraju ostanak\n\nNeka prostirka bude najopuštenije mjesto u domu.'
      },
      {
        id: 7,
        title: 'Advanced Uses',
        content: '• Pair with “Leave it” for impulse control\n• Practice outside (portable mats!)\n• Use during grooming or nail trimming\n• Work toward 10–15 minutes of unprompted staying\n\nThis is real-world calmness in action.',
        title_hr: 'Napredne primjene',
        content_hr: '• Uparite s „Pusti” za kontrolu impulsa\n• Vježbajte vani (prijenosne prostirke!)\n• Koristite pri njezi ili rezanju noktiju\n• Ciljajte 10–15 min nenajavljenog ostanka\n\nTo je mir u stvarnim situacijama.'
      },
      {
        id: 8,
        title: '“Place” = Calm On Demand',
        content: 'Instead of saying “No” when your dog’s hyper…\nInstead of chasing them off the table or couch…\nYou say: “Place.”\nAnd they know what to do.\n\nThat’s leadership. That’s trust. That’s power.',
        title_hr: '„Mjesto” = mir na zahtjev',
        content_hr: 'Umjesto „Ne” kad je pas preuzbuđen…\nUmjesto tjeranja sa stola ili kauča…\nKažete: „Mjesto.”\nI zna što treba.\n\nTo je vodstvo. To je povjerenje. To je moć.'
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The techniques in this module are based on evidence-based dog training approaches used by certified professional dog trainers (CPDT-KA) and positive reinforcement advocates like Karen Pryor, Victoria Stilwell, and the Fear Free Pets initiative. The 'Go to Place' behavior is commonly used in behavior modification plans for impulse control and household management. For citations and detailed reading, please visit the \"Sources & References\" section in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Tehnike u ovom modulu temelje se na metodama dresure pasa zasnovanim na dokazima, koje koriste certificirani treneri pasa (CPDT-KA) i zagovaratelji pozitivnog potkrepljenja poput Karen Pryor, Victorije Stilwell i inicijative Fear Free Pets. Naredba „Idi na mjesto” često se koristi u planovima modifikacije ponašanja za kontrolu impulsa i upravljanje ponašanjem u kućanstvu. Za citate i dodatnu literaturu posjetite odjeljak „Izvori i literatura” u aplikaciji."
      }

    ]
  },
  '8-3': {
    id: '8-3',
    title: 'Fixing Attention-Seeking Behavior (Whining, Barking)',
    title_hr: 'Uklanjanje traženja pažnje (cviljenje, lajanje)',
    backgroundImage: require('../assets/checkpointBackgrounds/24.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why Attention-Seeking Happens',
        content: 'If your dog:\n• Whines when you ignore them\n• Barks for toys or play\n• Nudges you constantly\n• Demands petting non-stop\n• Gets louder when you look away\n\n…they’ve learned these behaviors get results. Attention — even negative — is a powerful reward.',
        title_hr: 'Zašto se događa traženje pažnje',
        content_hr: 'Ako vaš pas:\n• Cvili kad ga ignorirate\n• Laje tražeći igru ili igračku\n• Stalno vas gura njuškom/šapom\n• Traži maženje bez prestanka\n• Pojača „glasnoću” kad skrenete pogled\n\n…naučio je da to funkcionira. Pažnja — čak i negativna — snažna je nagrada.'
      },
      {
        id: 2,
        title: 'It Starts With You',
        content: 'Ask yourself:\n• Do I pet or talk when my dog demands it?\n• Do I give treats when they bark?\n• Do I break rules when they “look cute”?\n• Do I let them interrupt my work or sleep?\n\nIf “yes” — even occasionally — your dog has trained you.',
        title_hr: 'Sve počinje s vama',
        content_hr: 'Zapitajte se:\n• Mazim li ili pričam kad on to zahtijeva?\n• Dajem li poslasticu kad laje?\n• Kršim li pravila jer „izgleda slatko”?\n• Dopuštam li prekid posla ili sna?\n\nAko je odgovor „da” — pa makar ponekad — pas je dresirao vas.'
      },
      {
        id: 3,
        title: 'Golden Rule: Ignore Demands, Reward Calm',
        content: '✅ Don’t respond to barking, whining, pawing, nudging\n✅ Wait for 3–5 seconds of silence or stillness\n✅ Then — and only then — give attention or reward\n\nDogs repeat what works. If chaos works, you’ll get more chaos. If calm works, you’ll get calm.',
        title_hr: 'Zlatno pravilo: ignorirajte zahtjeve, nagradite mir',
        content_hr: '✅ Ne reagirajte na lajanje, cviljenje, grebanje, gurkanje\n✅ Pričekajte 3–5 sekundi tišine ili mirovanja\n✅ Tek tada dajte pažnju ili nagradu\n\nPsi ponavljaju ono što djeluje. Ako djeluje kaos — dobit ćete više kaosa. Ako djeluje mir — dobit ćete mir.'
      },
      {
        id: 4,
        title: 'Create a “Calm Gets Paid” System',
        content: 'Use this pattern:\n• Dog lies down calmly → treat\n• Dog sits politely while you cook → praise\n• Dog ignores you during a meeting → reward after\n\nSurprise rewards for good behavior = accelerated learning.\nYou’re reinforcing choices, not just commands.',
        title_hr: 'Sustav „mir se isplaćuje”',
        content_hr: 'Koristite ovaj obrazac:\n• Pas mirno legne → poslastica\n• Sjedi pristojno dok kuhate → pohvala\n• Ignorira vas tijekom sastanka → nagrada nakon\n\nIznenadne nagrade za dobro ponašanje = ubrzano učenje.\nPotkrepljujete izbore, ne samo naredbe.'
      },
      {
        id: 5,
        title: 'Interrupt the Pattern of Demands',
        content: 'If your dog barks for attention:\n• Stand up silently and leave the room\n• Don’t yell, scold, or explain\n• Return after ~30 seconds\n• If they’re calm — engage; if not — repeat\n\nThis is extinction: removing the reward.',
        title_hr: 'Prekinite obrazac zahtjeva',
        content_hr: 'Ako pas laje tražeći pažnju:\n• Ustanite tiho i napustite prostoriju\n• Ne vičite, ne grdite, ne objašnjavajte\n• Vratite se nakon ~30 sekundi\n• Ako je miran — uključite se; ako nije — ponovite\n\nTo je gašenje ponašanja: uklanjanje nagrade.'
      },
      {
        id: 6,
        title: 'Enrichment Reduces Attention-Seeking',
        content: 'Most attention-seeking is rooted in:\n• Boredom\n• Excess energy\n• Lack of stimulation\n\nUse:\n• Food puzzles\n• Sniff walks\n• Training games\n• DIY enrichment (e.g., towel or muffin tin hides)\n\nSatisfy the need, not the symptom.',
        title_hr: 'Obogaćivanje smanjuje traženje pažnje',
        content_hr: 'Većina traženja pažnje proizlazi iz:\n• Dosade\n• Viška energije\n• Manjka stimulacije\n\nKoristite:\n• Zagonetke s hranom\n• Njuškalačke šetnje\n• Trening‑igrice\n• DIY obogaćivanje (npr. ručnik ili kalup za muffine)\n\nZadovoljite potrebu, ne samo simptom.'
      },
      {
        id: 7,
        title: 'Common Mistakes',
        content: '❌ “Just this once” exceptions\n❌ Talking while “ignoring”\n❌ Laughing/smiling (dogs read body language!)\n❌ Letting others undo your rules\n\nConsistency → clarity → peace.',
        title_hr: 'Česte pogreške',
        content_hr: '❌ Izuzeci „samo ovaj put”\n❌ Razgovor dok „ignorirate”\n❌ Smijeh/ osmijeh (psi čitaju govor tijela!)\n❌ Dopuštanje drugima da ruše vaša pravila\n\nDosljednost → jasnoća → mir.'
      },
      {
        id: 8,
        title: 'From Clingy to Confident',
        content: 'As your dog learns:\n➡️ Barking = ignored\n➡️ Whining = no reaction\n➡️ Calm = rewarded\n\nYou’ll see a shift:\n• Less whining, more watching\n• Less jumping, more relaxing\n• Less barking, more peace\n\nYou’re not shutting your dog out — you’re showing them a better way.',
        title_hr: 'Od „priljepka” do samopouzdanja',
        content_hr: 'Kad pas nauči:\n➡️ Lajanje = ignorirano\n➡️ Cvilenje = bez reakcije\n➡️ Mir = nagrađen\n\nVidjet ćete promjenu:\n• Manje cviljenja, više promatranja\n• Manje skakanja, više opuštanja\n• Manje lajanja, više mira\n\nNe odbacujete psa — pokazujete mu bolji način.'
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The strategies in this module are based on behavioral science and positive reinforcement training frameworks widely used by certified trainers (CPDT-KA) and behaviorists. Key influences include Patricia McConnell, Dr. Ian Dunbar, and the work of the Karen Pryor Academy. Techniques like extinction, reinforcement of calm, and enrichment-based behavior modification are backed by decades of research. For scientific citations and deeper reading, visit the \"Sources & References\" section in the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Strategije u ovom modulu temelje se na bihevioralnoj znanosti i okvirima pozitivnog potkrepljenja koje koriste certificirani treneri (CPDT-KA) i bihevioristi. Ključni izvori uključuju Patriciju McConnell, dr. Iana Dunbara i rad Karen Pryor Akademije. Tehnike poput gašenja ponašanja, nagrađivanja mira i obogaćivanja okruženja poduprte su desetljećima istraživanja. Za znanstvene izvore i dodatno čitanje posjetite odjeljak „Izvori i literatura” u aplikaciji."
      }

    ]
  },
  '9-1': {
    id: '9-1',
    title: 'How to Read Your Dog in New Environments',
    title_hr: 'Kako čitati psa u novim okruženjima',
    backgroundImage: require('../assets/checkpointBackgrounds/25.jpg'),
    screens: [
      {
        id: 1,
        title: 'Environments Change — Signals Remain',
        content: 'Even well-trained dogs act differently in:\n• A new park\n• A busy street\n• A friend’s house\n• A vet’s waiting room\n• A crowded event\n\nNew places = new smells, sounds, pressure.\nYour job: read your dog early — and adapt.',
        title_hr: 'Okruženja se mijenjaju — signali ostaju',
        content_hr: 'Čak i dobro dresirani psi ponašaju se drukčije u:\n• Novom parku\n• Prometnoj ulici\n• Tuđem domu\n• Čekaonici veterinara\n• Gužvi/manifestaciji\n\nNova mjesta = novi mirisi, zvukovi, pritisak.\nVaš posao: rano „pročitati” psa — i prilagoditi se.'
      },
      {
        id: 2,
        title: 'Scan the Scene — Then Your Dog',
        content: 'Before stepping in or off-leash:\n✅ Spot distractions (dogs, kids, noises)\n✅ Note movement, entrances, triggers\n✅ Check leash laws and safe zones\n\nThen look at your dog:\n• Tail up/down/tight/loose?\n• Ears back/forward/twitching?\n• Sniffing, freezing, avoiding eye contact?\n• Will they take a treat?\n\nAnswers = ready or overwhelmed.',
        title_hr: 'Prvo skenirajte okolinu — zatim psa',
        content_hr: 'Prije ulaska ili puštanja s povodnika:\n✅ Uočite ometanja (psi, djeca, buka)\n✅ Provjerite kretanje, ulaze, okidače\n✅ Pravila o povodniku i sigurne zone\n\nZatim pogledajte psa:\n• Rep gore/dolje/zategnut/opusten?\n• Uši unatrag/naprijed/titraju?\n• Njuši, ukoči se, izbjegava kontakt očima?\n• Uzimа li poslasticu?\n\nOdgovori = spreman ili preopterećen.'
      },
      {
        id: 3,
        title: 'Know the Threshold',
        content: 'Threshold = tipping point from “I can think” → “I can’t focus.”\n\nBefore threshold:\n• Takes food\n• Responds to cues\n• Steady breathing\n• Loose body\n\nBeyond threshold:\n• Barking/lunging\n• Tunnel vision\n• Pulling\n• Ignoring\n• Trembling/hiding\n\nIf over threshold, they can’t learn — move away.',
        title_hr: 'Poznajte prag pobuđenosti',
        content_hr: 'Prag = prijelomnica „mogu misliti” → „ne mogu se fokusirati”.\n\nIspod praga:\n• Uzimа hranu\n• Odgovara na naredbe\n• Disanje je mirno\n• Tijelo opušteno\n\nIznad praga:\n• Lajanje/jurišanje\n• „Tunelski vid”\n• Povlačenje\n• Ignoriranje\n• Drhtanje/skrivanje\n\nAko je iznad praga, nema učenja — udaljite se.'
      },
      {
        id: 4,
        title: 'Tips for New Environments',
        content: '• Arrive early to observe\n• Let them sniff (gather intel)\n• Keep leash loose; you stay calm\n• Reward check-ins and self-control\n• Be patient — novelty = overload\n\nThey’re not misbehaving — they’re adjusting.',
        title_hr: 'Savjeti za nova okruženja',
        content_hr: '• Dođite ranije i promatrajte\n• Dopustite njuškanje (prikupljanje informacija)\n• Povodnik neka bude opušten; vi ostanite mirni\n• Nagrađujte provjere pogledom i samokontrolu\n• Budite strpljivi — novina = preopterećenje\n\nNe „neposluša” — prilagođava se.'
      },
      {
        id: 5,
        title: 'The Check-In Habit',
        content: 'Train “look-back” in new places:\n• Dog glances at something → wait\n• Looks back at you → “Yes!” + reward\n• Repeat across contexts\n\nSoon, check-ins become automatic. You’re the anchor.',
        title_hr: 'Navika „provjere”',
        content_hr: 'Učite „pogled unatrag” na novim mjestima:\n• Pas pogleda nešto → pričekajte\n• Vrati pogled na vas → „Da!” + nagrada\n• Ponavljajte u raznim kontekstima\n\nUskoro provjere postaju automatske. Vi ste sidro.'
      },
      {
        id: 6,
        title: 'Short Sessions Win',
        content: 'Dogs don’t generalize easily:\n“Sitting at home” ≠ “Sitting in a busy plaza.”\n\nKeep 5–10 min sessions, end on success, revisit later.\nMultiple contexts = fluency.',
        title_hr: 'Kratke sesije pobjeđuju',
        content_hr: 'Psi slabo generaliziraju:\n„Sjedi kod kuće” ≠ „Sjedi na prometnom trgu”.\n\nDržite sesije 5–10 min, završite uspjehom, vratite se kasnije.\nViše konteksta = tečnost.'
      },
      {
        id: 7,
        title: 'Always Have an Exit Strategy',
        content: 'If reactivity/shutdown/overstimulation:\n• Walk away calmly\n• Don’t yank or scold\n• Use food to refocus\n• End early\n• Decompress at home\n\nIt doesn’t have to be perfect — just safe and informative.',
        title_hr: 'Uvijek imajte izlaznu strategiju',
        content_hr: 'Ako se pojavi reaktivnost/„gašenje”/preopterećenje:\n• Udaljite se mirno\n• Ne trzajte i ne grdite\n• Vratite fokus hranom\n• Završite ranije\n• „Ispuhajte” se kod kuće\n\nNe mora biti savršeno — samo sigurno i poučno.'
      },
      {
        id: 8,
        title: 'Mastery = Understanding',
        content: 'When you can read your dog anywhere:\n✅ You prevent problems\n✅ You support confidence\n✅ You become the trusted guide\n✅ You truly lead\n\nThis is what separates owners from handlers.',
        title_hr: 'Majstorstvo = razumijevanje',
        content_hr: 'Kad možete čitati psa bilo gdje:\n✅ Sprječavate probleme\n✅ Gradite samopouzdanje\n✅ Postajete pouzdan vodič\n✅ Uistinu vodite\n\nTo razlikuje vlasnike od pravih vodiča.'
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The behavioral principles covered here are grounded in modern force-free training methods and observational strategies promoted by organizations like the International Association of Animal Behavior Consultants (IAABC) and the Certification Council for Professional Dog Trainers (CCPDT). Concepts such as threshold management, environmental scanning, and reward-based check-ins are supported by works from trainers like Grisha Stewart (BAT Method) and Leslie McDevitt (Control Unleashed). For more detailed scientific sources, visit the \"Sources & References\" section inside the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Principi ponašanja obrađeni ovdje temelje se na suvremenim metodama treninga bez prisile i promatračkim tehnikama koje promiču organizacije poput Međunarodnog udruženja za bihevioralne savjetnike za životinje (IAABC) i Certifikacijskog vijeća za profesionalne trenere pasa (CCPDT). Pojmovi poput upravljanja pragom pobuđenosti, skeniranja okoline i nagrađivanih „provjera” poduprti su radovima trenera kao što su Grisha Stewart (BAT metoda) i Leslie McDevitt (Control Unleashed). Za detaljnije znanstvene izvore posjetite odjeljak „Izvori i literatura” u aplikaciji."
      }

    ]
  },
  '9-2': {
    id: '9-2',
    title: 'Fetch & Drop It',
    title_hr: 'Donesi i pusti',
    backgroundImage: require('../assets/checkpointBackgrounds/26.jpg'),
    screens: [
      {
        id: 1,
        title: 'Why Fetch Is More Than a Game',
        content: 'Fetch teaches:\n• Focus and chase control\n• Drop-and-release behavior\n• Endurance + bonding\n• Impulse control under excitement\n• Real-world retrieval\n\n…but only when taught properly.',
        title_hr: 'Zašto je „donesi” više od igre',
        content_hr: '„Donesi” uči:\n• Fokus i kontrolu potjere\n• Ponašanje „pusti/oslobodi”\n• Izdržljivost + povezivanje\n• Kontrolu impulsa u uzbuđenju\n• Aportiranje u stvarnim situacijama\n\n…ali samo ako je pravilno naučeno.'
      },
      {
        id: 2,
        title: 'Find the Right Toy',
        content: '✅ Medium-size ball or soft toy\n✅ Easy to carry; not too hard or slippery\n✅ Matches your dog’s preference (plush vs. rubber)\n\nAvoid too small (choking) or overly bouncy (frustrating).',
        title_hr: 'Nađite pravu igračku',
        content_hr: '✅ Srednja loptica ili mekana igračka\n✅ Lako se nosi; ne pretvrda ni skliska\n✅ U skladu s preferencijom psa (pliš vs. guma)\n\nIzbjegavajte premale (opasnost gušenja) ili preodskakljive (frustrirajuće).'
      },
      {
        id: 3,
        title: 'Teach Fetch (No Retrieving Yet)',
        content: 'Start with:\n• Toss the toy 1–2 ft\n• If they grab it → praise\n• Encourage return with second toy or treat\n• Reward returns even without drops\n• Slowly extend distance\n\nGoal: chase → return → reward.',
        title_hr: 'Učenje „donesi” (bez traženja predmeta)',
        content_hr: 'Počnite:\n• Bacite igračku 30–60 cm\n• Ako je zgrabi → pohvala\n• Vratite ga drugom igračkom ili poslasticom\n• Nagradite povratak i bez „puštanja”\n• Postupno povećavajte udaljenost\n\nCilj: potjera → povratak → nagrada.'
      },
      {
        id: 4,
        title: 'Teach “Drop It” Separately',
        content: '• Offer toy; let them tug/play\n• Say “Drop it” once, calmly\n• Hold a treat near nose\n• When they release → reward + praise\n• Give the toy back immediately (not a punishment)\n\nRepeat until a quick verbal drop.',
        title_hr: 'Učite „pusti” odvojeno',
        content_hr: '• Ponudite igračku; dopustite potezanje/igru\n• Jednom mirno recite „Pusti”\n• Poslasticu držite blizu njuške\n• Kad pusti → nagrada + pohvala\n• Odmah vratite igračku (nije kazna)\n\nPonavljajte dok verbalno ne pušta brzo.'
      },
      {
        id: 5,
        title: 'Combine Fetch + Drop',
        content: 'When “Drop it” is fluent:\n• Play fetch\n• On return, cue “Drop it”\n• Reward with treat or another toss\n• Celebrate calm returns and fast drops\n\nReturning the toy = more fun.',
        title_hr: 'Spojite „donesi” + „pusti”',
        content_hr: 'Kad „Pusti” postane tečno:\n• Igrajte „donesi”\n• Pri povratku dajte „Pusti”\n• Nagradite poslasticom ili novim bacanjem\n• Slavite mirne povratke i brza puštanja\n\nVraćanje igračke = više zabave.'
      },
      {
        id: 6,
        title: 'If They Run Off With the Toy',
        content: 'Try:\n• Swapping with another toy\n• Running the other way (trigger chase)\n• Using a long line early on\n• Rewarding any return attempt, even halfway\n\nDon’t chase — it teaches “run away and guard.”',
        title_hr: 'Ako bježi s igračkom',
        content_hr: 'Pokušajte:\n• Zamjenu drugom igračkom\n• Trčanje u suprotnom smjeru (okida potjeru)\n• Dugi povodnik u ranoj fazi\n• Nagraditi svaki pokušaj povratka, čak i na pola\n\nNe jurite ga — uči „bježi i čuvaj”.'
      },
      {
        id: 7,
        title: 'Add Complexity Over Time',
        content: '• Two-toy switches\n• New environments (park, beach, yard)\n• Named item retrievals\n• “To hand” vs “on floor” delivery\n\nTurn play into structured training.',
        title_hr: 'Postupno dodajte složenost',
        content_hr: '• Zamjene s dvije igračke\n• Nova okruženja (park, plaža, dvorište)\n• Aportiranje po imenu predmeta\n• Predaja „u ruku” vs. „na pod”\n\nPretvorite igru u strukturirani trening.'
      },
      {
        id: 8,
        title: 'Fetch = Total Exercise',
        content: 'Done right, fetch is a:\n✅ Focus outlet\n✅ Energy release\n✅ Cooperative routine\n✅ Leadership tool\n\nNot just fun — functional training in disguise.',
        title_hr: '„Donesi” = potpuna vježba',
        content_hr: 'Kad je pravilno izveden, „donesi” je:\n✅ Izlaz za fokus\n✅ Pražnjenje energije\n✅ Suradnička rutina\n✅ Alat vodstva\n\nNe samo zabava — funkcionalni trening „u maski”.'
      }
    ]
  },
  '9-3': {
    id: '9-3',
    title: 'Eliminate Mounting / Humping Behavior',
    title_hr: 'Uklonite montiranje / skakanje (humping)',
    backgroundImage: require('../assets/checkpointBackgrounds/27.jpg'),
    screens: [
      {
        id: 1,
        title: 'It’s Not Always Sexual',
        content: 'Mounting is usually about:\n• Excitement\n• Stress\n• Overstimulation\n• Social confusion\n• Habit\n• Lack of boundaries\n\nIt’s not dominance — it’s displacement behavior.',
        title_hr: 'Nije uvijek seksualno ponašanje',
        content_hr: 'Montiranje je najčešće povezano s:\n• Uzbuđenjem\n• Stresom\n• Pretjeranom stimulacijom\n• Socijalnom zbunjenošću\n• Navikom\n• Manjkom granica\n\nNije dominacija — već „preusmjeravanje” napetosti.'
      },
      {
        id: 2,
        title: 'When Does It Start?',
        content: 'Mounting can begin:\n• Adolescence (5–8 months)\n• In stressful environments\n• Around new dogs or people\n• During high arousal (play, greetings)\n\nDogs mount when energy has no direction.',
        title_hr: 'Kada počinje?',
        content_hr: 'Montiranje može započeti:\n• U adolescenciji (5–8 mjeseci)\n• U stresnim okruženjima\n• Uz nove pse ili ljude\n• U visokoj pobuđenosti (igra, pozdrav)\n\nPas montira kad energija nema smjer.'
      },
      {
        id: 3,
        title: 'Observe the Context',
        content: 'Ask:\n• Is it during play?\n• Does it happen when guests arrive?\n• Same person/dog/object every time?\n• Was the dog anxious or bored beforehand?\n\nThe pattern reveals the cause and fix.',
        title_hr: 'Promatrajte kontekst',
        content_hr: 'Zapitajte se:\n• Događa li se tijekom igre?\n• Pojavi li se kad stignu gosti?\n• Uvijek ista osoba/pas/predmet?\n• Je li pas prije toga bio tjeskoban ili mu je bilo dosadno?\n\nObrazac otkriva uzrok i rješenje.'
      },
      {
        id: 4,
        title: 'What to Do in the Moment',
        content: '• Interrupt calmly — don’t yell or punish\n• Say “Off/Leave it”\n• Body block or gently remove\n• Redirect to “Sit/Place”\n• Reward calm, alternate behavior\n\nTiming matters — pay the right choice.',
        title_hr: 'Što učiniti u trenutku',
        content_hr: '• Prekinite mirno — bez vikanja i kazne\n• Recite „Dolje/Pusti”\n• Blokirajte tijelom ili nježno odmaknite\n• Preusmjerite na „Sjedi/Mjesto”\n• Nagradite mirnu, alternativnu reakciju\n\nTajming je bitan — nagradite pravi izbor.'
      },
      {
        id: 5,
        title: 'What NOT to Do',
        content: '❌ Laugh or encourage\n❌ Push off aggressively\n❌ Punish harshly (shame/fear)\n❌ Ignore repeated patterns\n\nDogs read tone and energy more than words.',
        title_hr: 'Što NE raditi',
        content_hr: '❌ Smijati se ili poticati\n❌ Grubo odgurivati\n❌ Oštro kažnjavati (sram/strah)\n❌ Ignorirati ponavljanja\n\nPsi više „čitaju” ton i energiju nego riječi.'
      },
      {
        id: 6,
        title: 'Reduce Triggers',
        content: '• Shorten/soften play\n• Add breaks during playdates\n• Supervise with guests/kids\n• Prevent prolonged indoor boredom\n\nSatisfied dogs mount less.',
        title_hr: 'Smanjite okidače',
        content_hr: '• Skraćujte/ublažite igru\n• Uvodi te pauze tijekom druženja\n• Nadzor s gostima/djecom\n• Spriječite dugotrajnu dosadu u kući\n\nZadovoljan pas rjeđe montira.'
      },
      {
        id: 7,
        title: 'Neutering Isn’t a Guaranteed Fix',
        content: 'Neutering may reduce sexually driven mounting, but many dogs still mount after being fixed.\n\nReason: habit or emotion > hormones.\nTraining beats surgery.',
        title_hr: 'Kastracija nije zajamčeno rješenje',
        content_hr: 'Kastracija može smanjiti seksualno motivirano montiranje, ali mnogi psi nastavljaju i nakon zahvata.\n\nRazlog: navika ili emocija > hormoni.\nTrening je važniji od operacije.'
      },
      {
        id: 8,
        title: 'Consistency Ends It',
        content: 'If you consistently:\n• Interrupt early\n• Stay calm\n• Redirect\n• Reward alternatives\n• Prevent overstimulation\n\n…mounting fades over days or weeks.\nIt’s not about dominance — it’s about guidance.',
        title_hr: 'Dosljednost ga gasi',
        content_hr: 'Ako dosljedno:\n• Rano prekidate\n• Ostanete mirni\n• Preusmjeravate\n• Nagrađujete alternative\n• Sprječavate preopterećenje\n\n…montiranje se smanjuje kroz dane ili tjedne.\nNije stvar dominacije — nego usmjeravanja.'
      },
      {
        id: 9,
        title: 'Sources & References',
        content: "ℹ️ The advice in this module is based on evidence-backed practices from certified force-free trainers and veterinary behaviorists. Mounting is widely recognized in the field of canine behavior as a displacement or arousal-driven behavior — not a dominance signal — as documented by experts like Dr. Patricia McConnell (PhD, CAAB) and Dr. Ian Dunbar. Training guidance aligns with protocols from the IAABC, Fear Free Pets, and the CCPDT. For more in-depth reading, visit the \"Sources & References\" section inside the app.",
        title_hr: 'Izvori i literatura',
        content_hr: "ℹ️ Savjeti u ovom modulu temelje se na dokazanim praksama certificiranih trenera bez prisile i veterinarskih biheviorista. Montiranje se u stručnoj literaturi prepoznaje kao ponašanje izazvano pobuđenošću ili preusmjeravanjem napetosti — a ne kao znak dominacije — što potvrđuju stručnjaci poput dr. Patricije McConnell (PhD, CAAB) i dr. Iana Dunbara. Trening smjernice usklađene su s protokolima IAABC, Fear Free Pets i CCPDT. Za dublje izvore, posjetite odjeljak „Izvori i literatura” u aplikaciji."
      }

    ]
  }

};

export function getCheckpointContent(checkpointId: string): CheckpointContent | null {
  return CHECKPOINT_CONTENT[checkpointId] || null;
}
