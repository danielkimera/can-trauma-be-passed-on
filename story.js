/*
  site/story.js  (version 3, copied from drafts/story.js for the full build)
  Shared copy. Rules: neutral tone, no em dashes, plain language.
  The site presents SCHOOLS OF THOUGHT. It never gives its own verdict.
  Every study was checked online on 6 Dec 2026 (links here and in RESEARCH.md).
  Numbers still need a final read against the full papers before public use.

  Card fields:
    place      country or setting, shown first
    event      what happened, with its dates
    published  year and journal of the study (not the year of the event)
    link       where to read the study
    hl         a phrase inside `text` to highlight
*/
window.STORY = {
  title: "Can trauma be passed on?",
  titleHl: "passed on",
  dek: "There are two main schools of thought. Pick one to explore, see its evidence and its limits, then cross to the other side.",

  definition: {
    title: "What is trauma?",
    text: "Trauma is the lasting effect of an experience that overwhelms a person's ability to cope.",
    hl: "overwhelms",
    note: "Most researchers accept this definition. They split on a different question: can trauma reach the next generation, and if so, how? There are two main schools of thought.",
    schools: [
      { who: "One school of thought", name: "Nature", text: "says a hard experience may change how genes are switched on, and that this change could be passed down to children." },
      { who: "The other school of thought", name: "Nurture", text: "says children may learn fear, silence or worry from the way they are raised." }
    ]
  },

  /* A fictional family. Each school of thought reads the same story its own way. */
  family: {
    kicker: "A fictional family",
    title: "One family, three generations",
    note: "Vera, Mila and Luka are not real people. Their story can be read in two ways: once through the Nature school of thought, and once through the Nurture school of thought. We say \"a traumatic event\" on purpose: it could be a war, a conflict, a disaster or a loss.",
    people: [
      { role: "Grandmother", name: "Vera",
        facts: "Went through a traumatic event as a young woman. She was pregnant with Mila at the time. She survived, rebuilt her life, and has rarely spoken about what happened.",
        hl: "a traumatic event" },
      { role: "Mother", name: "Mila",
        facts: "Was born a few months later. She grew up in a home where the past was not discussed. When she was upset, she was often told it was not that bad." },
      { role: "Son", name: "Luka",
        facts: "Is ten and has never lived through anything like it. When something upsets him, he keeps it to himself. He notices that his mother goes quiet when he asks about the past, and, like her, he does not talk about things when he is struggling." }
    ],
    question: "If the way Luka handles hard feelings is linked to what Vera went through, how could it have reached him?",
    questionHl: "how could it have reached him?"
  },

  map: {
    kicker: "Two schools of thought",
    title: "How might trauma have reached the third generation?",
    intro: "Choose one to explore first. At the end of it, you can cross to the other side."
  },

  nature: {
    label: "Nature",
    tagline: "It travels in the body",
    beats: [
      { id: "claim", kicker: "The Nature school of thought",
        title: "Trauma may leave chemical marks on genes.",
        text: "This school of thought says a hard experience can change how some genes are switched on or off, without changing the genes themselves. Some researchers think a few of these changes could be passed to children, and possibly to grandchildren.",
        hl: "passed to children" },
      { id: "science", kicker: "The science",
        title: "Epigenetics: a layer on top of DNA.",
        text: "\"Epi\" means \"on top of\". Small chemical tags sit on DNA and work like dimmer switches: they turn a gene up or down without changing the genetic code itself. This matters because some of these genes run the body's stress system, the alarm that releases the stress hormone cortisol. If a hard experience changes the tags on those genes, it could make that alarm more or less sensitive. The tags can change.",
        hl: "The tags can change.",
        aside: "The biologist Conrad Waddington coined the word in 1942.", photo: "waddington" },
      { id: "evidence", kicker: "The evidence", title: "What studies report.",
        cards: [
          { place: "Laboratory study, United States", event: "Mice trained to fear a smell",
            published: "Published 2013, Nature Neuroscience", stat: "2 generations",
            link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4196602",
            title: "Mice and a smell",
            text: "Researchers trained male mice to fear a smell like cherry blossom by pairing it with a mild shock. Their pups were never trained, yet they reacted more strongly to that smell. So did the generation after them. Some pups were conceived by IVF, so they could not have learned the fear from their fathers. The trained fathers' sperm had fewer tags on the gene for that smell's receptor.",
            hl: "So did the generation after them." },
          { place: "Netherlands", event: "Dutch Hunger Winter, 1944 to 1945",
            published: "Published 2008, PNAS", stat: "About 60 years later",
            link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2579375",
            title: "Born after a famine",
            text: "Near the end of the Second World War, a famine hit the western Netherlands. Some babies were conceived during it. About 60 years later, researchers took blood samples from these adults. They had fewer tags on a growth gene called IGF2 than a brother or sister of the same sex who was conceived before or after the famine.",
            hl: "fewer tags on a growth gene called IGF2",
            note: "This study is about hunger in the womb, not psychological trauma. It shows the body can record early hardship." },
          { place: "United States", event: "The 9/11 attacks, 2001",
            published: "Published 2005, Journal of Clinical Endocrinology and Metabolism", stat: "38 mothers",
            link: "https://www.sciencedaily.com/releases/2005/05/050503153904.htm",
            title: "Babies after 9/11",
            text: "Researchers followed 38 women who were pregnant on 11 September 2001 and directly exposed to the attacks in New York. A year later, they measured the stress hormone cortisol in the mothers and their babies. Mothers who had developed PTSD, and their babies, had lower cortisol than mothers who did not develop PTSD and their babies.",
            hl: "and their babies, had lower cortisol" },
          { place: "Holocaust survivors in New York", event: "The Holocaust, 1939 to 1945",
            published: "Published 2016, Biological Psychiatry", stat: "32 survivors, 22 adult children",
            link: "https://pubmed.ncbi.nlm.nih.gov/26410355/",
            title: "Children of Holocaust survivors",
            text: "Rachel Yehuda's team studied Jewish Holocaust survivors and their adult children. They compared them with Jewish parents who lived outside Europe during the war, and their children. At one spot on FKBP5, a gene that helps the body switch off its stress response once a threat has passed, survivors had more tags than the comparison parents, and survivors' children had fewer tags than the comparison children. A 2020 study of 125 adult children of survivors also found fewer tags at that spot.",
            hl: "survivors' children had fewer tags" },
          { place: "Rwanda", event: "Genocide against the Tutsi, 1994",
            published: "Published 2022, Epigenomics", stat: "33 mothers, 26 children",
            link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8672329",
            title: "Children carried during the genocide",
            text: "Researchers compared Tutsi women who were pregnant during the genocide with Tutsi women who were pregnant at the same time but living outside Rwanda. They also tested the children those women had been carrying. The children who were in the womb during the genocide had more tags on three genes (BCOR, PRDM8 and VWDE).",
            hl: "had more tags on three genes" }
        ] },
      { id: "family", kicker: "The family, through the Nature lens",
        title: "What the Nature school would say about Luka.",
        text: "Vera (the grandmother) was pregnant with Mila (the mother) during the traumatic event. This school of thought would point out that Mila, like the babies in the 9/11 and Rwanda studies, was exposed to her mother's stress before she was born. It would suggest that marks from that time may have shaped Mila's stress response, and that some might have reached Luka (the son). That last step, from Mila to Luka, has not yet been shown in people.",
        hl: "has not yet been shown in people" },
      { id: "limits", kicker: "The limits", title: "What critics of this school say.",
        cards: [
          { title: "Not shown in humans yet",
            text: "Rachel Yehuda, who led the Holocaust study, wrote in a 2018 review that human studies have not yet shown trauma effects being inherited through these tags. She noted that the word \"transmission\" is often used loosely.",
            link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6127768", published: "Published 2018, World Psychiatry" },
          { title: "Most tags are wiped",
            text: "In mammals, most tags are wiped clean twice: once when eggs and sperm are made, and again soon after conception. That leaves little room for marks to pass on.",
            link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4020004/", published: "Published 2014, Cell" },
          { title: "Small studies", photo: "mice-small",
            text: "Many of these studies are small. The 2016 Holocaust study had 32 survivors and 22 adult children, and the 9/11 study had 38 mothers. For comparison, a 2015 guide to study size estimated that studies scanning DNA for tag differences need more than 100 people in each group just to reliably spot a large difference, and far more for small ones. In small groups, a pattern can appear by chance. The mouse results were also questioned on statistical grounds.",
            hl: "Many of these studies are small.",
            link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4588864/", published: "Study size guide: published 2015, International Journal of Epidemiology" },
          { title: "Womb, not inheritance",
            text: "In the famine, 9/11 and Rwanda studies, the child was in the womb during the event, so the child's own body was exposed through the mother. That is different from a mark being passed down through sperm or eggs to a later generation." },
          { title: "Forever damaged?",
            text: "If trauma were written into genes, would people be damaged by what their parents or grandparents went through? Many researchers reject that reading. Tags can change during a lifetime, and some researchers suggest certain changes may be the body adapting to a hard world rather than damage. In 2014, a group of scientists warned in Nature, a leading science journal, against using epigenetics to blame mothers, or to treat biology as fate.",
            hl: "would people be damaged by what their parents or grandparents went through?",
            link: "https://www.nature.com/articles/512131a", published: "Published 2014, Nature (science journal)" }
        ] },
      { id: "summary", kicker: "The debate, in short",
        title: "Two readings of the same evidence.",
        text: "Supporters of this school say the body of Mila (the mother) may have been shaped before she was born, and that this might reach Luka (the son). Critics reply that this step has not been shown in people, and that biology is not fate." }
    ]
  },

  nurture: {
    label: "Nurture",
    tagline: "It travels in the home",
    beats: [
      { id: "claim", kicker: "The Nurture school of thought",
        title: "What is passed on is behaviour and environment, not biology.",
        text: "This school of thought says children learn from the world they grow up in. How parents cope with their own past, how they talk, and how they react to their children's feelings all become part of that world.",
        hl: "children learn from the world they grow up in" },
      { id: "how", kicker: "The how", title: "Ways it might happen.",
        cards: [
          { place: "Northern Uganda", event: "After a long civil war",
            published: "Published 2014, Child Abuse and Neglect", stat: "368 children",
            link: "https://ojp.gov/ncjrs/virtual-library/abstracts/does-war-contribute-family-violence-against-children-findings-two",
            title: "Parenting shaped by the past",
            text: "Researchers interviewed 368 children and the adults raising them. The strongest predictor of harsh, aggressive parenting was the adult's own experience of maltreatment as a child, meaning physical or emotional abuse, or neglect. Other risks included mothers facing violence from a partner, fathers with PTSD, and alcohol problems.",
            hl: "the adult's own experience of maltreatment as a child" },
          { place: "Rwanda", event: "After the genocide against the Tutsi, 1994",
            published: "Published 2014, International Journal of Mental Health Systems", stat: "125 mothers",
            link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3978019",
            title: "A cycle of violence",
            text: "Researchers interviewed 125 mothers who lived through the genocide, and their children. Two findings stood out. First, the children's problems, such as anxiety, sadness or aggression, were most closely linked to their mother's anxiety. Second, mothers who had been mistreated in their own childhood were more likely to be violent towards their own children. The researchers describe this as a cycle of violence: harm in one childhood can repeat in the next.",
            hl: "harm in one childhood can repeat in the next" },
          { title: "Trauma dumping",
            text: "A parent talks about painful things from their past, often without meaning to burden anyone. A child who hears this too early or too often can take on fear and sadness that were never theirs. Researchers call this secondary traumatization. A review of studies on refugee families found that the harm seemed to depend less on whether parents talked about the past, and more on how: how much they shared, when, and whether it suited the child's age.",
            hl: "secondary traumatization",
            link: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4574085/", published: "Review, Transcultural Psychiatry" },
          { title: "Dismissal",
            text: "\"It's not that bad.\" Some parents brush off or play down a child's sadness or fear, often because that is how they were raised themselves. Dismissal can also come as comparison (\"we went through worse\"). In the 1990s, the psychologist John Gottman studied this. He described it as a dismissing style of parenting, the opposite of coaching, where a parent helps a child name a feeling and work through it. In his studies, children of more dismissing parents tended to find strong feelings harder to manage.",
            hl: ["\"It's not that bad.\"", "\"we went through worse\""] },
          { title: "Silence and shame",
            text: "A family never speaks about a traumatic event in its past. The psychologist Yael Danieli called this a \"conspiracy of silence\" in families of Holocaust survivors. She argued that the silence itself can teach a child that some feelings must stay hidden.",
            hl: "\"conspiracy of silence\"",
            link: "https://enrs.eu/article/listening-beyond-silence-my-professional-journey" }
        ] },
      { id: "family", kicker: "The family, through the Nurture lens",
        title: "What the Nurture school would say about Luka.",
        text: "Vera (the grandmother) never spoke about what happened, so Mila (the mother) learned not to ask. When Mila was upset, she was told it was not that bad, and she learned to keep her feelings to herself. Luka (the son) now does the same: he goes quiet when he is struggling. This school of thought would say Luka is not carrying the event itself. He may be picking up a habit of silence that was handed down through daily life, not through genes.",
        hl: "a habit of silence" },
      { id: "limits", kicker: "The limits", title: "What critics of this school say.",
        cards: [
          { title: "Many children do well",
            text: "Early studies of Holocaust survivors' children found high levels of anxiety and depression. But many of those children were recruited from mental health clinics, where people go for help because they are already struggling. In 2003, researchers combined 32 groups with 4,418 people. In groups recruited from the general public, children of survivors were not more anxious or troubled, on average, than other children. A 2008 review of 13 groups of grandchildren, with 1,012 people, found the same. The authors called it a sign of remarkable resilience.",
            hl: "not more anxious or troubled, on average, than other children",
            link: "https://openaccess.leidenuniv.nl/handle/1887/2352", published: "Published 2003 and 2008" },
          { title: "Hard to measure",
            text: "Parenting, silence and shame are hard to measure. Many studies rely on what people remember about their own childhood, and memories can change." },
          { title: "Upbringing or genes?",
            text: "Parents pass on genes as well as habits. A pattern that looks learned could partly be inherited, and studies of ordinary families cannot easily separate the two." }
        ] },
      { id: "summary", kicker: "The debate, in short",
        title: "Two readings of the same family.",
        text: "Supporters of this school say Luka (the son) may have learned to stay silent from the way his family handles pain. Critics reply that many children in families like his grow up without lasting problems, and that it is hard to prove a habit was handed down rather than caused by something else." }
    ]
  },

  endOfPath: {
    nature: "You have heard the Nature school of thought.",
    nurture: "You have heard the Nurture school of thought.",
    other: "Cross to the other side",
    meet: "Go to where they meet",
    map: "Back to the question",
    bothDone: "You have heard both schools of thought. Next: where they meet."
  },

  overlap: {
    label: "Where they meet",
    tagline: "Body and home, together",
    intro: { kicker: "Where they meet", title: "Body and home may not be separate.",
      text: "Many researchers who study genes and child development now look at body and home together, in the same families. The link is the tags from the Nature side: the chemical switches on DNA that can turn stress genes up or down. If care at home can change those switches, body and home are not separate. These studies do not pick a winner. They suggest the two schools of thought may describe parts of the same process." },
    beats: [
      { id: "care", place: "Laboratory study, Canada", published: "Published 2004, Nature Neuroscience", chip: "Care changes tags",
        title: "Care can change tags.",
        text: "Michael Meaney's team studied rat mothers. Pups that were licked and groomed more had fewer tags on a stress gene. When pups were swapped at birth, the pattern followed the mother who raised them, not the one who gave birth to them. Here, care shaped biology.",
        hl: "care shaped biology", aside: "This was in rats, not people." },
      { id: "gene", place: "United States", published: "Published 2013, Nature Neuroscience", chip: "Gene and childhood",
        link: "https://www.doi.org/10.1038/NN.3275",
        title: "Genes and childhood work together.",
        text: "FKBP5 is a gene that helps the body switch off its stress response once a threat has passed. It comes in different versions. People with one version who suffered physical or sexual abuse as children had fewer tags on part of the gene, which was linked to a stress system that stays out of balance. People with the same version who were not abused did not. Trauma in adulthood did not show this effect, so timing may matter.",
        hl: "People with the same version who were not abused did not." },
      { id: "parent", place: "Holocaust survivors in New York", published: "Published 2008, Journal of Psychiatric Research", chip: "A parent's health",
        link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2612639",
        title: "A parent's health, not only the event.",
        text: "In a study of 211 adult children of Holocaust survivors, those whose mothers had PTSD were more likely to have PTSD themselves. Surviving the Holocaust alone did not explain it. The study cannot tell whether this came through the body, the home or both.",
        hl: "through the body, the home or both" },
      { id: "rwanda", place: "Rwanda", published: "Published 2014, World Journal of Biological Psychiatry", chip: "Womb and home",
        link: "https://archive-ouverte.unige.ch/unige:72646",
        title: "Mothers and children after the genocide.",
        text: "Researchers compared 25 Tutsi women who were pregnant during the genocide with 25 Tutsi women who were pregnant at the same time but living abroad. The exposed mothers and their children both had more tags on a stress hormone gene (NR3C1) and lower levels of the stress hormone cortisol. These children were exposed in the womb and then raised by these mothers, so both paths are possible.",
        hl: "so both paths are possible" },
      { id: "therapy", place: "United States", published: "Published 2013, Frontiers in Psychiatry", chip: "Tags can change",
        link: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3784793/",
        title: "Tags may change with help.",
        text: "In a pilot study of 16 veterans with PTSD, those who recovered after talking therapy had fewer tags afterwards on FKBP5, the gene that helps switch off the stress response. It is a very small study, but it suggests these tags may not be fixed for life.",
        hl: "may not be fixed for life" },
      { id: "homes", place: "Rwanda", published: "Published 2021, BMJ Global Health", chip: "Homes can change",
        link: "https://gh.bmj.com/content/6/1/e003508.abstract",
        title: "Homes can change too.",
        text: "Sugira Muryango, a home-visit programme in rural Rwanda, worked with more than 1,000 families living in poverty. In a randomised trial, the young children in the programme made more progress in skills such as movement, communication and problem solving. At home, fathers became more involved, and harsh discipline and violence between partners went down.",
        hl: "harsh discipline and violence between partners went down" },
      { id: "caution", chip: "Not a verdict",
        title: "What the overlap does not say.",
        text: "Most of these studies are small, and some are in animals. None proves that trauma is inherited through genes, and none proves it is only learned. They suggest the question may be how much of each, and what helps." }
    ],
    family: { kicker: "The family, where both meet",
      title: "Both readings could be partly right.",
      text: "The body of Mila (the mother) may have been shaped before she was born, and her home shaped how she copes. The overlap research adds one more possibility: what happens next may matter too. Talking, warmth and support could shape how Luka (the son) grows up.",
      hl: "what happens next may matter too" }
  },

  vote: {
    title: "Your take",
    intro: "Pick the one closest to your view. There is no right answer.",
    options: [
      { id: "genes", text: "Trauma can be passed on through genes." },
      { id: "raised", text: "It is mainly passed on through how we are raised." },
      { id: "both", text: "It is both, and they cannot be separated." },
      { id: "unsure", text: "I am not convinced either way." },
      { id: "seen", text: "I have seen this in my own family or community." }
    ],
    sample: { genes: 6, raised: 9, both: 11, unsure: 4, seen: 7 },
    sampleLabel: "Sample data for the demo, not real results",
    yoursLabel: "The solid bar includes your answer."
  },

  /* Archive photos for the study cards, keyed by the card's event.
     All from Wikimedia Commons: public domain or Creative Commons, credited on each card.
     Chosen to show places and memorials, not victims. Shown in greyscale to match the archive style. */
  photos: {
    "Mice trained to fear a smell": { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Lab_mice_436262.jpg/960px-Lab_mice_436262.jpg", alt: "White laboratory mice", credit: "Understanding Animal Research", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Lab_mice_436262.jpg" },
    "Dutch Hunger Winter, 1944 to 1945": { src: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Twee_deelnemers_aan_de_hongertochten_tijdens_de_hongerwinter.jpg", alt: "Two people on a journey to find food during the Dutch Hunger Winter", credit: "Anefo, photographer unknown (Nationaal Archief)", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Twee_deelnemers_aan_de_hongertochten_tijdens_de_hongerwinter.jpg" },
    "The 9/11 attacks, 2001": { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Tribute_in_Light_%28air_force_2%29_tilt_corrected.jpg/960px-Tribute_in_Light_%28air_force_2%29_tilt_corrected.jpg", alt: "The Tribute in Light memorial over Lower Manhattan", credit: "Denise Gould, US Air Force", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Tribute_in_Light_(air_force_2)_tilt_corrected.jpg" },
    "The Holocaust, 1939 to 1945": { src: "https://upload.wikimedia.org/wikipedia/commons/1/12/Museum_of_Jewish_Heritage_2.jpg", alt: "The Museum of Jewish Heritage, a living memorial to the Holocaust, in New York", credit: "Adam Riggall", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Museum_of_Jewish_Heritage_2.jpg" },
    "Genocide against the Tutsi, 1994": { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Grounds_of_Kigali_Genocide_Memorial_with_City_in_the_Distance_-_Kigali_-_Rwanda.jpg/960px-Grounds_of_Kigali_Genocide_Memorial_with_City_in_the_Distance_-_Kigali_-_Rwanda.jpg", alt: "The gardens of the Kigali Genocide Memorial, with the city behind", credit: "Adam Jones", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Grounds_of_Kigali_Genocide_Memorial_with_City_in_the_Distance_-_Kigali_-_Rwanda.jpg" },
    "After a long civil war": { src: "https://upload.wikimedia.org/wikipedia/commons/0/06/Palenga_IDP_camp%2C_northern_Uganda.jpg", alt: "A camp for displaced people in northern Uganda", credit: "K. Burns, US government", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Palenga_IDP_camp,_northern_Uganda.jpg" },
    "After the genocide against the Tutsi, 1994": { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Kigali_Memorial_Center_Sign_-_Genocide_Memorial_Center_-_Kigali_-_Rwanda.jpg/960px-Kigali_Memorial_Center_Sign_-_Genocide_Memorial_Center_-_Kigali_-_Rwanda.jpg", alt: "The sign at the entrance to the Kigali Genocide Memorial", credit: "Adam Jones", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Kigali_Memorial_Center_Sign_-_Genocide_Memorial_Center_-_Kigali_-_Rwanda.jpg" },
    "waddington": { src: "https://upload.wikimedia.org/wikipedia/commons/2/2e/C.H._Waddington_in_Page_from_a_photograph_album_given_to_C.H._Waddington_by_his_colleagues%2C_1955_%28cropped%29.jpg", alt: "Portrait of the biologist Conrad Waddington, 1955", credit: "Miron Latyzsewski", license: "CC BY 3.0", page: "https://commons.wikimedia.org/wiki/File:C.H._Waddington_in_Page_from_a_photograph_album_given_to_C.H._Waddington_by_his_colleagues,_1955_(cropped).jpg", portrait: true },
    "mice-small": { src: "https://upload.wikimedia.org/wikipedia/commons/5/52/White_lab_mice_near.JPG", alt: "A white laboratory mouse", credit: "Pogrebnoj-Alexandroff", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:White_lab_mice_near.JPG" },
  },

  credit: "This is a side project from my play Behind the Mask, about how trauma passes through families and shapes how East Africa talks about mental health.",

  projectNote: "This website was developed for a class project. The research behind it is preliminary: it is based on a first reading of the studies, not a full review, so it is a starting point for discussion rather than a final answer."
};
