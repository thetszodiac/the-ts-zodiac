
/* All 144 Sun x Moon mashup assignments */

const moonSigns = [
    "Aries", "Taurus", "Gemini", "Cancer",
    "Leo", "Virgo", "Libra", "Scorpio",
    "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const mashups = {

    Aries: [
        "Cassandra x mad woman x I Did Something Bad",
        "Our Song x Jump Then Fall",
        "Sparks Fly x Message In A Bottle",
        "Carolina x no body, no crime",
        "Sparks Fly x gold rush",
        "Should've Said No x You're Not Sorry",
        "Death By A Thousand Cuts x The Great War",
        "The Great War x You're Losing Me",
        "the 1 x Wonderland",
        "Would've Could've Should've x I Know Places",
        "I Can Fix Him (No Really I Can) x I Can See You",
        "closure x A Perfectly Good Heart"
    ],

    Taurus: [
        "Guilty as Sin? x Untouchable",
        "Paper Rings x Stay Stay Stay",
        "The Prophecy x long story short",
        "ivy x Call It What You Want",
        "Ours x the last great american dynasty",
        "Out Of The Woods x All You Had To Do Was Stay",
        "Begin Again x Paris",
        "Would've Could've Should've x ivy",
        "Cornelia Street x The Bolter",
        "Cornelia Street x Maroon",
        "Sweet Nothing x hoax",
        "Mine x Starlight"
    ],

    Gemini: [
        "Sparks Fly x Message In A Bottle",
        "Speak Now x Hey Stephen",
        "Getaway Car x august x The Other Side Of The Door",
        "The Tortured Poets Department x Maroon",
        "Sweeter Than Fiction x Holy Ground",
        "Getaway Car x Out Of The Woods",
        "imgonnagetyouback x Dress",
        "Haunted x Wonderland",
        "The Bolter x Labyrinth",
        "You're On Your Own, Kid x long story short",
        "Hits Different x Welcome To New York",
        "Message In A Bottle x How You Get The Girl x New Romantics"
    ],

    Cancer: [
        "Carolina x no body, no crime",
        "Tim McGraw x Timeless",
        "Our Song x Call It What You Want",
        "Last Kiss x Sad Beautiful Tragic",
        "Mary's Song x So High School x Everything Has Changed",
        "White Horse x coney island",
        "We Were Happy x happiness",
        "I Love You, I'm Sorry x Last Kiss",
        "You Are In Love x cowboy like me",
        "Fifteen x You're On Your Own, Kid",
        "It's Nice To Have A Friend x dorothea",
        "tis the damn season x Daylight"
    ],

    Leo: [
        "The Alchemy x Treacherous",
        "I Think He Knows x Gorgeous",
        "The Albatross x Holy Ground",
        "I Don't Wanna Live Forever x imgonnagetyouback",
        "Clara Bow x The Lucky One",
        "The Albatross x Dancing With Our Hands Tied",
        "mirrorball x Clara Bow",
        "This Is What You Came For x gold rush",
        "the last great american dynasty x Run",
        "thanK you aIMee x Mean",
        "Mr Perfectly Fine x Better Than Revenge",
        "I Don't Wanna Live Forever x Dress"
    ],

    Virgo: [
        "Espresso x Is It Over Now? x Please Please Please",
        "right where you left me x All You Had To Do Was Stay",
        "long story short x The Story Of Us",
        "Hits Different x Death By A Thousand Cuts",
        "The Albatross x Dancing With Our Hands Tied",
        "Out Of The Woods x Is It Over Now? x Clean",
        "Afterglow x Dress",
        "You're Losing Me x How Did It End?",
        "this is me trying × Daylight",
        "My Boy Only Breaks His Favourite Toys x This Is Why We Can't Have Nice Things",
        "Nothing New x Dear Reader",
        "My Boy Only Breaks His Favourite Toys x coney island"
    ],

    Libra: [
        "Come Back…Be Here x The Way I Loved You x The Other Side Of The Door",
        "mirrorball x Guilty as Sin?",
        "Death By A Thousand Cuts x Getaway Car",
        "Fresh Out The Slammer x You Are In Love",
        "Today Was A Fairytale x I Think He Knows",
        "Afterglow x Dress",
        "Come Back…Be Here x Daylight",
        "The Manuscript x Red",
        "The Archer x Question…?",
        "Everything Has Changed x End Game x I Think He Knows",
        "mirrorball x epiphany",
        "All Of The Girls You Loved Before x Crazier"
    ],

    Scorpio: [
        "Should've Said No x I Did Something Bad",
        "I Don't Wanna Live Forever x Mine",
        "I Don't Wanna Live Forever x I Wish You Would",
        "False God x tis the damn season",
        "Red x Maroon",
        "us. x Out Of The Woods",
        'False God x "Slut!"',
        "The Black Dog x Haunted",
        "Is It Over Now? x I Wish You Would",
        "Haunted x exile",
        "Mr Perfectly Fine x Red",
        "The Black Dog x Come Back…Be Here x Maroon"
    ],

    Sagittarius: [
        "The Bolter x Getaway Car",
        "The Prophecy x This Love",
        "State Of Grace x Labyrinth",
        "Tim McGraw x cowboy like me",
        "King Of My Heart x The Alchemy",
        "State Of Grace x You're On Your Own, Kid",
        "The Archer x Question…?",
        "Maroon x cowboy like me",
        "A Place In This World x New Romantics",
        "The Archer x You're On Your Own, Kid",
        "Long Live x Change",
        "Long Live x New Year's Day x The Manuscript"
    ],

    Capricorn: [
        "Sparks Fly x I Can Fix Him (No Really I Can)",
        "I Almost Do x The Moment I Knew",
        "this is me trying x Labyrinth",
        "Dear John x Sad Beautiful Tragic",
        "thanK you aIMee x Mean",
        "Cold As You x exile",
        "this is me trying x Daylight",
        "Forever & Always x Maroon",
        "You're On Your Own, Kid x Long Live",
        "I Forgot That You Existed x This Is Why We Can't Have Nice Things",
        "it's time to go x Better Man",
        "Clean x evermore"
    ],

    Aquarius: [
        "I Can Fix Him (No Really I Can) x I Can See You",
        "I Can See You x Mine",
        "The Tortured Poets Department x Now That We Don't Talk",
        "This Love x Ours",
        "the last great american dynasty x Run",
        "Say Don't Go x Welcome To New York x Clean",
        "Glitch x Everything Has Changed",
        "The Black Dog x exile",
        "Long Live x Change",
        "it's time to go x Better Man",
        "Nothing New x Dear Reader",
        "Fresh Out The Slammer x High Infidelity"
    ],

    Pisces: [
        "closure x A Perfectly Good Heart",
        "New Year's Day x peace",
        "Message In A Bottle x How You Get The Girl x New Romantics",
        "This Love x Call It What You Want",
        "Death By A Thousand Cuts x Babe",
        "Foolish One x Tell Me Why",
        "loml x White Horse",
        "loml x Don't You",
        "Superstar x invisible string",
        "evermore x Peter",
        "I Look In People's Windows x Snow On The Beach",
        "I Hate It Here x the lakes"
    ]

};

const descriptions = {

    Aries: [
        "You gave everyone a fair warning, they ignored you, and now you’re gleefully burning the village down just so you can say “I told you so”.",
        "You're happy to throw yourself headfirst into a terrible decision, as long as there’s a cute outfit, good snacks, and a soft landing involved.",
        "You’re casually flirting with the entire room, accidentally falling in love mid-sentence, and getting bored before they even finish their drink.",
        "You don’t bother with subtle passive-aggression when someone hurts the people you love - you immediately choose vigilante justice and come up with the alibi afterwards.",
        "You don't actually have a crush, you just cast a hot stranger as the co-star in the movie playing inside your head and gave them flattering lighting.",
        "You made a colour-coded spreadsheet of their red flags, ignored all of it anyway, and are now furious that your own data was right.",
        "You claim to hate drama and just want peace, but you are fully prepared to lawyer your way into winning both the argument and the breakup.",
        "You fought like hell to keep the relationship alive, and the exact second it flatlined, you salted the earth and pretended they never existed.",
        "You’ve already romanticized the wreckage, packed your bags, and are halfway to a new time zone before you’ve even finished saying goodbye.",
        "You’re still furious about what happened, so you weaponized your trauma into a five year business plan out of pure spite.",
        "You saw their giant red flags, rebranded them as “misunderstood artistic choices”, and now get annoyed when your friends don't respect your terrible taste.",
        "You swear you’ve moved on and closed that chapter, yet you’re still staring at the ceiling waiting for the universe to send you a formal apology."
    ],

    Taurus: [
        "You’re having a full-blown, impulsive situationship in your head while simultaneously picking out throw pillows for the imaginary house you swore you didn't want.",
        "You are so stubbornly loyal that once you claim someone, they could commit several crimes and you’d still be making reservations for the anniversary dinner.",
        "You pray for a boring, predictable love life, yet your brain immediately gets restless the second a relationship goes two weeks without a plot twist.",
        "You claim all you want is a quiet, cosy safe haven, but you seem to exclusively adopt partners with enough emotional baggage to fill a hotel.",
        "You pretend you want a quiet, low-key life, but you’d be thrilled if your petty neighborhood drama became a local legend people gossiped about for generations.",
        "You crave a calm, predictable routine, yet you spend the entire relationship secretly hyperventilating over what could possibly go wrong.",
        "You will curate an aesthetically flawless first date with cinematic chemistry just to distract everyone from your horrifyingly messy dating history.",
        "For someone who claims to value peace and loyalty, you have an uncanny talent for wandering into toxic, soul-crushing entanglements that require years of therapy.",
        "You desperately want to put down roots, right up until someone actually hands you a house key and then you’re suddenly pricing one way flights to Europe.",
        "You would rather walk into the ocean than admit someone actually broke your heart. You’re completely fine. You're focusing on your career. So fine.",
        "You want a partner who makes life feel simple and effortless, while you secretly lie awake at night questioning whether monogamy is a capitalist scam.",
        "You come across as very grounded and practical, but you’ve already written the indie-romcom script of your relationship before the first date even ends."
    ],

    Gemini: [
        "You treat flirting like a contact sport, fire off risky texts without reading them twice, and treat the inevitable fallout as tomorrow’s problem.",
        "You’ve written six different monologues confessing your feelings, but you refuse to deliver any of them until the dinner reservation and the lighting are immaculate.",
        "You treat dating like an improv show - you’re only here for the plot twists, the dramatic exit, and the chance to scream one final monologue through the screen door.",
        "You’ll spin a three week situationship into a Pulitzer-worthy tragedy and hold a grudge over a text they sent in 2023 while claiming you’re just “fuelling the lore”.",
        "You don't just go on a date, you co-produce a high budget romantic comedy and expect a standing ovation from the group chat every time you recap it.",
        "You used a messy rebound to escape your last disaster, and now you’re stuck in the passenger seat frantically overanalyzing why the car is on fire.",
        "You can’t decide if you want to ruin their life or ruin their lipstick, so you’ll just show up looking mysteriously hot to keep them guessing until they lose their mind.",
        "You thought you were just chasing a fun little distraction, and now you’re three weeks deep in a frantic, obsessive spiral wondering where the exit went.",
        "You brag about never getting tied down, then act genuinely shocked when you accidentally catch feelings and your carefully mapped escape route catches fire.",
        "You make independence look effortless, yet you treat your personal life like a corporate merger with three contingency plans in case someone flakes.",
        "You’ll claim you’re totally fine and emotionally detached, right after you move to a new city, chop your hair off, and rebrand your breakdown as a personal evolution.",
        "You have twelve active crushes on rotation while genuinely believing the universe is about to hand-deliver your soulmate if you just manifest it hard enough."
    ],

    Cancer: [
        "You are fiercely loyal to the people you love - if anyone ever hurts them, you already have an alibi, a shovel, and a boating license ready to go.",
        "You don't just have a crush, you’ve already invented a shared history, convinced yourself you were married in a past life, and started collecting souvenirs for the scrapbook.",
        "Your ideal soulmate is someone who builds you a cosy, private safe haven and patiently listens to your uninterrupted, four hour daily monologue about nothing.",
        "You feel every minor inconvenience at roughly ten billion times the recommended human intensity and will happily mourn a three month situationship like a Victorian widow.",
        "You won't settle for anything less than a sweeping, childhood sweetheart romance complete with dramatic rain kisses and an audience to applaud your happily-ever-after.",
        "You ignore a dozen glaring red flags to keep the fairytale alive, and the second it crashes and burns, you’ll still find a way to apologise for ruining it.",
        "You have a gold medal in wearing rose tinted glasses and are capable of romanticising a relationship that ended for very good reasons until you practically miss your own misery.",
        "You’ll forgive someone for ruining your life because you love them so deeply, while quietly filing away every single detail to haunt you both until the end of time.",
        "You spend all your time insisting you’re a wild, untamable free spirit, right up until someone makes you feel safe and you accidentally commit for life.",
        "You realised at fifteen that nobody was coming to save you, decided vulnerability was wildly inefficient, and built an emotional fortress with great wifi.",
        "You want a sweet, lifelong soulmate, provided they live in a separate county and never actually demand your emotional availability. Ever.",
        "You swear you’re completely over your ex, yet one nostalgic hometown drive and a Taylor Swift bridge later, you’re convinced they’re the love of your life."
    ],

    Leo: [
        "You treat glaring warning signs like a personal challenge, fully convinced the chemistry is worth the crash because the rules only apply to side characters.",
        "You flirt like it’s an Olympic sport, then immediately sit back like royalty waiting for them to beg for your attention because chasing is beneath you.",
        "People think you’re a walking disaster right up until you randomly reappear, charm the entire room, and remind them you’re the best story they’ll ever tell.",
        "You pretend you’re fine with rejection, right before launching a moody, emotionally devastating comeback tour designed to ruin their peace of mind forever.",
        "You’re exhausted by the pressure of the spotlight, yet you’d stage a full-blown crisis if anyone ever stopped talking about you.",
        "You put on a flawless, untouchable performance for the crowd while privately spiraling over the terrifying possibility that someone might actually discover your vulnerabilities.",
        "You shapeshift to dazzle every single person in the room, then go home and cry because nobody actually knows who you are without the spotlight.",
        "You love being everyone’s secret fantasy from afar, but the exact second someone tries to actually know you, you vanish into a cloud of smoke.",
        "You want to go down in history as an icon, but you’re far too busy impulsively fleeing the country to actually stick around and manage your legacy.",
        "You keep a laminated list of everyone who ever underestimated you and treat your own massive success as a petty victory lap.",
        "You turn every breakup into a ruthless PR campaign with a revenge subplot because letting an ex think they won is a fate worse than death.",
        "You want to be worshipped like a superstar in public and whispered about like a scandalous secret in private. Pick a lane."
    ],

    Virgo: [
        "You claim to have impossibly high standards, but you’ll impulsively adopt a walking red flag just to see if you can fix them before they embarrass you in public.",
        "You pride yourself on being practical and sensible, yet one unfinished breakup is enough to freeze you in a restaurant booth for eternity.",
        "You’ve cross-examined every text, drafted twenty different theories, and are still writing a ten thousand word dissertation on why the vibe shifted in chapter three.",
        "You insist you’re coping remarkably well with the breakup while also secretly filing away every tiny slight into a colour-coded mental archive.",
        "You run your public reputation like a high stakes crisis PR firm while privately hyperventilating in a closet over one minor flaw.",
        "You’ve dissected the relationship from four hundred angles, spiraled into madness, and are now treating moving on like a strict 30 day wellness cleanse.",
        "You overanalyse the entire argument, apologise for 90% of things that weren't even your fault, and then demand a beautifully choreographed make-up scene.",
        "You’ve already conducted a full forensic autopsy on the relationship, but you’re still interrogating the corpse just to be 100% sure you didn't miss a clue.",
        "You’re exhausted from treating every relationship like a gruelling self-improvement boot camp and just want someone who doesn't feel like extra homework.",
        "You treat hyper-independence like an Olympic sport and keep notarized receipts of every time someone broke your trust just so you never have to forgive them.",
        "You love giving everyone else unsolicited life advice while lying awake at 3am and wondering if anyone has noticed you’re actually losing your mind.",
        "You try to solve your heartbreak with cold logic, while simultaneously sitting on a bench romanticising the person who broke your heart and wondering if you were the problem."
    ],

    Libra: [
        "You preach peace, love, and harmony, but you’ll happily start a screaming match, slam the door, and then stand on the porch waiting for them to beg you to come back.",
        "You glide through the room looking like an untouchable angel while privately entertaining a secret fantasy that could burn your entire comfortable life to the ground.",
        "You’re smiling politely and trying to orchestrate a graceful, mutual breakup while already holding the maps to four different escape routes.",
        "You’ve barely escaped your latest romantic disaster before declaring the very next person who texts you back has to be the true love of your life.",
        "Your expectation in love is a sweeping, big budget fairytale romance where you’re effortlessly worshipped and absolutely nothing else will do.",
        "You know the argument was technically your fault, so instead of having a messy emotional conversation, you’ve decided a killer outfit counts as a formal apology.",
        "You’re so hopelessly addicted to the idea of a perfect fairytale ending that a charming stranger you’ve known for 72 hours just got promoted to “the one”.",
        "You’ll publicly turn your heartbreak into a poetic, graceful little story while mentally watching the extended director’s cut on loop and keeping every single receipt.",
        "You claim to crave radical honesty, yet the second things get slightly too real, you start firing off hypothetical, unanswerable questions just to dodge the point.",
        "You want a romance that feels breezy and effortless, just right after you’ve vetted their credit score, five year trajectory, and power couple potential.",
        "You’re too busy dazzling the crowd and trying to single-handedly save humanity to ever let one actual person get close to you.",
        "You’re so hopelessly romantic you’ll even write a thank you note to your partner’s toxic exes for shaping them into the fairytale dream you’re currently delusional about."
    ],

    Scorpio: [
        "You don't believe in karma because you prefer to deliver the consequences personally - ideally with a PowerPoint presentation explaining exactly why they deserved it.",
        "You claim to want a peaceful, cosy romance, yet you treat emotional attachment like an extreme hostage negotiation that you're going to win.",
        "You’re desperate to win the breakup by having the last word, yet you keep restarting the argument at 2am just to see if they’ll take the bait.",
        "You’ll worship at the altar of a terrible decision and happily relapse into the exact same toxic situationship every winter as long as the chemistry hits right.",
        "You’ll burn your entire life down over a devastating, all-consuming romance, then calmly tell your friends it wasn't even that serious, just so nobody dents your pride.",
        "You’ve cross-examined the breakup like a crime scene, yet the only thing keeping you awake at night is wondering if they’re overthinking it as hard as you are.",
        "You’ll happily set your reputation on fire and worship at the altar of a walking red flag, fully convinced your messy love story is a work of art.",
        "You don't just hold a grudge - you turn your own brain into a haunted house, checking their location and replaying memories until even the ghosts wish you would move on.",
        "You swear you’re unbothered and already halfway onto your next adventure, yet you’re still lurking in their orbit just to make sure they’re miserable without you.",
        "You built emotional walls so high nobody could ever hurt you, and now you’re standing outside in the cold wondering where it all went wrong.",
        "You’re serving ice cold, unbothered detachment to their face while privately losing your mind over every memory they left behind.",
        "You claim you’ve moved on, yet you’re haunting their favorite bar, drowning in the memories, and waiting for the day they realise they fumbled a masterpiece."
    ],

    Sagittarius: [
        "You never just quietly leave a situation - you steal the keys, floor the gas pedal, and burn the bridge down just to make sure your exit looks suitably cinematic.",
        "You’re too stubborn to chase anyone and too restless to settle, so you’ve decided the universe legally owes you a soulmate who shows up right at your doorstep.",
        "You dive headfirst into every shiny new crush calling it destiny, then immediately panic ten minutes later because you realise you've trapped yourself in a maze.",
        "You act like a commitment-phobic outlaw who never looks back, but you secretly carry a sentimental scrapbook of every ex who ever felt like home.",
        "You treat romance like a championship victory tour - you want a sweeping, larger than life romance and expect the entire room to applaud your excellent taste.",
        "You love the romantic idea of a once in a lifetime love, right up until you realise nobody else is competent enough to handle your life better than you already do.",
        "Your mouth drops a brutally honest grenade into the conversation, then your brain immediately panics and tries to smooth it over with several rhetorical questions.",
        "You pretend you’re just collecting fun situationship stories, but privately you're busy turning a three-day fling into sacred, haunted personal lore.",
        "You claim you’re on a deep spiritual quest to find your place in the world, when really you’re just booking another flight or picking up another hobby because you got bored on a random Wednesday.",
        "You love preaching about living free and untamed, but you’ve secretly built up a retirement fund and three contingency plans in case your freedom ever goes bankrupt.",
        "You treat every minor life update like a glorious revolution, determined to overthrow the status quo even when literally nothing was broken in the first place.",
        "You’re always trying to keep the adventure rolling, but you're also already weeping over the memories and turning the moment into a bittersweet scene from an indie film."
    ],

    Capricorn: [
        "Your meticulously organised five year plan inexplicably includes a side project titled “rehabilitate a walking red flag purely for the adrenaline rush”.",
        "You’d rather eat glass than admit you need anyone to show up for you, and you'll happily hold a grudge for forty years over the one time someone was late to your birthday.",
        "You’re working overtime to project effortless competence while impulsively wandering straight into a brand new crush before you’ve even swept up the last disaster.",
        "You’re keeping a stone cold, professional poker face on the outside while privately grieving like a Victorian widow and burning every bridge to ashes behind you.",
        "You’re far too composed to argue with your critics in real time, so you just quietly outwork them all then stage a loud, glamorous victory lap right past everyone who underestimated you.",
        "You treat breakups like a sterile performance review, complete with an itemised bulletpoint list of every single way they failed to meet your expectations.",
        "You treat your own life like an exhausting 80 hour work week while secretly praying a charming stranger will walk in and hand you an effortless, golden fairytale.",
        "You claim you’ve completely moved on and wish them the best, but you’ve archived every betrayal in a high security mental vault until the heat death of the universe.",
        "You’ve turned hyper-independence into your entire personality, convinced that your next big solo adventure will finally deliver the applause you definitely don’t care about.",
        "You don't do messy breakups - you silently revoke their security clearance, erase them from your memory, and sleep like a baby while they wonder what happened.",
        "Once you've decided someone is dead weight, they get clinically cut from the roster and you insist on delivering a brief, condescending lecture on how they could’ve been better first.",
        "You’ve branded yourself as completely healed, composed, and unbothered, then go home and sit by a snowy window writing devastating poetry about the wreckage."
    ],

    Aquarius: [
        "You treat fixing a walking red flag like a top secret humanitarian experiment - impulsively diving in headfirst while pretending to your friends that you’re totally cool about it.",
        "You preach radical freedom and non-attachment in theory, yet the second someone catches your eye, you claim them like a rare museum artifact that nobody else is allowed to touch.",
        "You brag about how refreshing it is now that you don’t talk to your ex, but you’re hiding a three-part psychological essay in your notes app dissecting every weird habit they ever had.",
        "You insist you’re emotionally self-sufficient and you don't need anyone, while secretly praying for a cosy, quiet relationship where you aren't judged for crying over everything.",
        "You claim to reject mainstream validation and want to disappear off the grid, but you also demand a tribute and a public holiday honoring your rebellion.",
        "You’ve already moved to a new city, rebranded your personality, and declared yourself totally healed, but you’re still lying awake at 2am wondering why they didn't beg you to stay.",
        "You treat catching feelings like a literal software malfunction, stubbornly insisting it’s just a glitch, but you're already picturing how good you’d look together in couple photos.",
        "During a breakup, you serve ice cold detachment to their face while also silently haunting their Spotify activity and replaying all the evidence like a true-crime documentary.",
        "You can’t just go on a normal date or get a normal hobby - every minor Wednesday has to be a philosophical quest to overthrow the system and liberate humanity.",
        "You’ve already emotionally logged off and decided they’re beneath your intellectual level, though you insist on filing a formal exit audit before walking out.",
        "You’ve turned “nobody understands my complex mind” into a full-time personality, mostly because your biggest fear is someone realising you have completely normal, predictable feelings.",
        "You value your personal freedom above all else, yet you somehow manage to turn every morally questionable escape act into a dreamy, misunderstood tragic romance."
    ],

    Pisces: [
        "You start out writing a gentle, forgiving poem for your ex but mentally you're already throwing their stuff out onto the front lawn.",
        "You dream of a tender, poetic love that weathers every storm, provided it comes with a nice house, a quiet routine, and a legally binding contract that says they’ll never leave.",
        "You’re convinced the universe is sending you mystical soulmate signs, when really you’re just throwing mixed signals at twelve strangers and calling it manifesting.",
        "You want a love so consuming that the second someone gives you a crumb of affection, you merge your entire soul, schedule, and personality into theirs.",
        "You’ll weep poetically over the heartbreak like you're in a tragic indie film, then immediately post a devastating thirst trap just to make sure they know exactly who they lost.",
        "You keep forgiving obvious red flags out of pure delusion but mentally you're sitting in the corner aggressively circling every single failure in red pen.",
        "You’ll ignore every glaring reality check just to keep the storybook aesthetic alive, then act completely blindsided when the fairytale doesn't quite live up to the fantasy.",
        "You’re still mourning the loss of your ex years after everyone else moved on, waiting in the shadows and fully expecting them to come back and apologise for ruining your life.",
        "You don’t just have a crush, you turn crushing on someone from afar into a philosophical lecture on fate, karma, and cosmic alignment.",
        "You'd prefer to linger wistfully by the window forever, but you should really close the curtains and remind yourself that waiting around for a lost cause is a terrible return on an investment.",
        "You treat staring wistfully at someone from across the street without ever speaking a word to them like a profound spiritual connection.",
        "You don't actually want a modern relationship - you want to fake your own death, flee civilization, and weep poetically in a misty cottage surrounded by wildflowers."
    ]

};

/* Generate the assigned mashup */

function generateMashup() {

    const sun = document.getElementById("sunSign").value;
    const moon = document.getElementById("moonSign").value;

    if (!sun || !moon) {
        alert("Please select your Sun and Moon signs!");
        return;
    }

    const moonIndex = moonSigns.indexOf(moon);
    const mashup = mashups[sun][moonIndex];

    document.getElementById("combinationTitle").textContent =
        sun + " Sun × " + moon + " Moon";

    document.getElementById("mashupResult").textContent =
        mashup;

    document.getElementById("mashupDescription").textContent =
        descriptions[sun][moonIndex];

    /* Show the results */

    const results = document.getElementById("results");
    const card = document.querySelector(".results-card");

    results.style.display = "block";

    /* Restart the card entrance animation */

    card.classList.remove("show");
    void card.offsetWidth;
    card.classList.add("show");

    /* Remove previous sparkles */

    document.querySelectorAll(".sparkle").forEach(sparkle => sparkle.remove());

    /* Create subtle sparkles around the generate button */

    const buttonWrapper = document.querySelector(".generate-wrapper");

    const sparklePositions = [
        { top: "-12px", left: "-15px", symbol: "✦" },
        { top: "-15px", right: "-14px", symbol: "✧" },
        { bottom: "-10px", left: "5px", symbol: "·" },
        { bottom: "-12px", right: "4px", symbol: "✦" }
    ];

    sparklePositions.forEach((position, index) => {
        const sparkle = document.createElement("span");

        sparkle.className = "sparkle";
        sparkle.textContent = position.symbol;

        Object.assign(sparkle.style, position);

        sparkle.style.animationDelay =
            (index * 0.12) + "s";

        buttonWrapper.appendChild(sparkle);
    });

}

/* Save or share the results card */

async function saveCard() {

    const card = document.querySelector(".results-card");
    const button = document.getElementById("saveCardButton");

    const sun = document.getElementById("sunSign").value;
    const moon = document.getElementById("moonSign").value;

    button.disabled = true;
    button.textContent = "creating your card...";

    try {

        await document.fonts.ready;

        const canvas = await html2canvas(card, {
            backgroundColor: "#171717",
            scale: 2,
            useCORS: true,
            logging: false,

            onclone: (clonedDoc) => {

                const clonedCard =
                    clonedDoc.querySelector(".results-card");

                /* Remove entrance animation */
                clonedCard.classList.remove("show");

                /* Force full opacity */
                clonedCard.style.opacity = "1";
                clonedCard.style.transform = "none";
                clonedCard.style.animation = "none";

                /* Preserve TS Zodiac dark colours */
                clonedCard.style.backgroundColor = "#171717";
                clonedCard.style.color = "#F3EBD9";

            }
        });

        const blob = await new Promise(resolve =>
            canvas.toBlob(resolve, "image/png")
        );

        if (!blob) {
            throw new Error("Image could not be created");
        }

        const filename =
            `surprise-song-oracle-${sun}-${moon}.png`
            .toLowerCase()
            .replace(/\s+/g, "-");

        const file = new File(
            [blob],
            filename,
            { type: "image/png" }
        );

        /* Open native share menu when supported */

        if (
            navigator.canShare &&
            navigator.canShare({ files: [file] }) &&
            navigator.share
        ) {

            await navigator.share({
                files: [file]
            });

        } else {

            /* Desktop / unsupported browser fallback */

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = filename;

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setTimeout(() => URL.revokeObjectURL(url), 1000);

        }

    } catch (error) {

        if (error.name !== "AbortError") {
            console.error("Image sharing failed:", error);
            alert("Sorry, something went wrong. Please try again.");
        }

    } finally {

        button.disabled = false;
        button.textContent = "save my card ↓";

    }
}

