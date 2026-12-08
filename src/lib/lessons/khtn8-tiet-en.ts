// Bản tiếng Anh cho phần lý thuyết Vở ghi KHTN 8 (Bài 30–47) — dùng khi dựng tiết song ngữ (khtn8-tiet.ts).
// Mỗi bài: s[i] = các ý của mục lý thuyết thứ i (đúng thứ tự, đúng số ý như Vở ghi);
// t[i] = bảng của mục i: head = dòng tiêu đề, rows = từng dòng (các cột cách nhau " — ").
export interface TheoryEn {
  s: string[][];
  t?: Record<number, { head: string; rows: string[] }>;
}

export const THEORY_EN: Record<string, TheoryEn> = {
  "n8-30": {
    s: [
      [
        "The human body has three parts: the head, the trunk and the limbs (arms and legs).",
        "The trunk has the chest cavity and the abdominal cavity, separated by the diaphragm.",
        "The chest cavity holds the heart and lungs. The abdominal cavity holds the stomach, intestines, liver, pancreas, kidneys, bladder and reproductive organs.",
      ],
      ["Cell → tissue → organ → organ system → organism.", "The cell is the basic unit of structure and function of the body."],
      ["Each organ system is made of several organs that work together to do one shared job."],
      [
        "Organ systems work in smooth coordination, controlled by the nervous system and the endocrine system.",
        "Example when running: muscles work hard → we breathe faster and deeper to take in more O₂; the heart beats faster to carry O₂ to the muscles; the skin sweats to lose heat.",
      ],
    ],
    t: {
      2: {
        head: "Organ system — Main organs — Main function",
        rows: [
          "Musculoskeletal — Bones, muscles, joints — Supports, protects and moves the body",
          "Digestive — Digestive tract, digestive glands — Breaks food down into nutrients and absorbs them",
          "Circulatory — Heart, blood vessels — Carries O₂, nutrients and wastes",
          "Respiratory — Airways, lungs — Takes in O₂, gives out CO₂",
          "Excretory — Kidneys, ureters, bladder, urethra — Filters blood, removes wastes (urine)",
          "Nervous system and senses — Brain, spinal cord, nerves, eyes, ears… — Controls, regulates and coordinates; receives stimuli",
          "Endocrine — Endocrine glands — Releases hormones that regulate the body",
          "Reproductive — Male and female reproductive organs — Reproduction, continuing the species",
        ],
      },
    },
  },
  "n8-31": {
    s: [
      [
        "The musculoskeletal system has the skeleton and the muscles, connected at joints.",
        "The skeleton has 3 parts: the skull, the trunk bones (spine, ribs, breastbone) and the limb bones (arms, legs).",
        "Functions: forms a frame that supports the body and keeps its shape; protects internal organs (the skull protects the brain, the rib cage protects the heart and lungs); helps the body move.",
        "Types of joints: movable joints (move easily, e.g. the knee), semi-movable joints (limited movement, e.g. between vertebrae), fixed joints (no movement, e.g. in the skull).",
      ],
      [
        "Bones contain organic matter (makes them flexible) and inorganic matter – mainly calcium salts (makes them hard) → bones are both hard and flexible and can carry heavy loads.",
        "A long bone has two ends (spongy bone) and a tube-shaped shaft (compact bone, with a cavity holding marrow) → strong but light.",
        "A muscle is made of many bundles of muscle cells (muscle fibres). When stimulated, the muscle contracts and gets shorter, pulling the bone → the body moves.",
      ],
      [
        "Common disorders: osteoporosis, curved spine, broken bones, joint degeneration, arthritis.",
        "Prevention: eat enough nutrients (calcium, protein, vitamin D) and get morning sunlight; exercise regularly; sit with good posture; carry suitable loads and use both backpack straps.",
        "First aid for a broken forearm: put on a padded splint, bandage the broken part to keep it still, then take the person to a medical centre.",
      ],
    ],
  },
  "n8-32": {
    s: [
      [
        "Nutrition is the process of taking in, changing and using nutrients to stay alive.",
        "Nutrients: carbohydrates, lipids (fats), proteins, vitamins and minerals; the body also needs water and fibre.",
      ],
      [
        "It has the digestive tract (mouth → pharynx → oesophagus → stomach → small intestine → large intestine → anus) and digestive glands (salivary glands, gastric glands, liver, pancreas, intestinal glands).",
        "Mouth: teeth grind the food and the tongue mixes it; an enzyme in saliva breaks down some starch.",
        "Stomach: muscles churn the food; the enzyme pepsin breaks down some protein.",
        "Small intestine: most chemical digestion happens here, thanks to pancreatic juice, bile and intestinal juice; nutrients are absorbed into the blood here.",
        "Large intestine: absorbs water back, forms faeces and removes them.",
      ],
      [
        "Common diseases: tooth decay, stomach ulcers, diarrhoea, constipation, food poisoning.",
        "Prevention: keep your teeth and mouth clean; eat cooked food and drink boiled water; eat on time and do not overeat; wash your hands before eating.",
        "Food safety: food that does not harm the health of people who eat it. Causes of unsafe food: microorganisms, chemicals, too many preservatives, spoiled or expired food.",
      ],
      [
        "Principles: provide enough energy and nutrients in the right balance; suit age, gender and activity level.",
        "Use the food pyramid: eat plenty of grains, vegetables and fruit; eat moderate amounts of meat, fish, eggs and milk; eat little oil, fat, sugar and salt.",
      ],
    ],
  },
  "n8-33": {
    s: [
      [
        "Blood is made of plasma (about 55%) and blood cells (about 45%).",
        "Red blood cells carry O₂ and CO₂. White blood cells protect the body. Platelets help blood clot.",
        "Plasma carries nutrients, hormones, antibodies and wastes.",
      ],
      [
        "Immunity: the body's ability not to catch a disease even when living among germs.",
        "Antigen: a foreign substance (e.g. on bacteria or viruses) that makes the body produce antibodies.",
        "Antibody: a protein made by white blood cells that binds to antigens and makes them harmless.",
        "Vaccine: made from dead or weakened germs, or part of a germ; injected into the body to build active immunity.",
      ],
      [
        "The ABO blood group system has 4 groups: A, B, AB and O.",
        "Transfusion rules: test first; choose a matching blood group so the donor's antigens are not clumped by the recipient's antibodies; never use blood that carries germs.",
      ],
      [
        "It has the heart and blood vessels: arteries, veins and capillaries.",
        "The heart has 4 chambers: 2 atria and 2 ventricles; valves make blood flow one way. The heart pumps blood around the body.",
        "Pulmonary circulation: right ventricle → pulmonary artery → lungs (take in O₂, give out CO₂) → pulmonary vein → left atrium.",
        "Systemic circulation: left ventricle → aorta → organs → vena cava → right atrium.",
      ],
      [
        "Common diseases: anaemia, haemophilia, high blood pressure, atherosclerosis, heart attack.",
        "Prevention: eat a healthy diet with little fat and salt; exercise regularly; do not smoke or drink alcohol; have regular health check-ups.",
        "When bleeding: press a bandage or gauze firmly on the wound; bleeding from an artery needs a tourniquet and immediate medical care.",
      ],
    ],
    t: {
      2: {
        head: "Blood group — Antigens on red blood cells — Antibodies in plasma",
        rows: ["A — A — β (anti-B)", "B — B — α (anti-A)", "AB — A and B — None", "O — None — α and β"],
      },
    },
  },
  "n8-34": {
    s: [
      [
        "The respiratory system has the airways (nose, throat, larynx, trachea, bronchi) and two lungs.",
        "Airways: carry air in and out of the lungs; warm, moisten and clean the air.",
        "Lungs: where gases are exchanged between the body and the environment. The lungs have millions of alveoli with thin walls surrounded by capillaries → a large surface for gas exchange.",
      ],
      [
        "Breathing movements ventilate the lungs: breathing in (the external intercostal muscles and the diaphragm contract → the chest gets bigger → air enters the lungs) and breathing out (the muscles relax → the chest gets smaller → air goes out).",
        "Gas exchange in the lungs: O₂ diffuses from the alveoli into the blood; CO₂ diffuses from the blood into the alveoli.",
        "Gas exchange in the cells: O₂ moves from the blood into the cells; CO₂ moves from the cells into the blood.",
      ],
      [
        "Common diseases: respiratory infections, pneumonia, tuberculosis, asthma, lung cancer.",
        "Causes: bacteria and viruses; cigarette smoke; dust and toxic gases from air pollution.",
        "Prevention: wear a mask in dusty or crowded places; do not smoke; plant trees; keep your home clean; get vaccinated; practise deep breathing and do sport.",
      ],
    ],
  },
  "n8-35": {
    s: [
      [
        "Excretion is the process of filtering and removing wastes, toxins and extra substances from the body → it keeps the internal environment stable.",
        "Excretory organs: the lungs remove CO₂; the skin removes sweat; the kidneys remove urine (the most wastes).",
      ],
      [
        "It has 2 kidneys, 2 ureters, the bladder and the urethra.",
        "Each kidney has about 1 million working units (nephrons), each with a glomerulus, a capsule and a tubule.",
        "Making urine: blood is filtered in the glomerulus to make primary urine; in the tubule, useful substances are taken back and more wastes are added → final urine → bladder → out of the body.",
      ],
      [
        "Common diseases: kidney stones, glomerulonephritis, kidney failure, urinary tract infections.",
        "Prevention: drink enough water; do not hold your urine; eat a healthy diet with little salt and few sour or salty foods; keep your body clean; do not overuse medicines.",
        "People with severe kidney failure may need dialysis or a kidney transplant.",
      ],
    ],
  },
  "n8-36": {
    s: [
      [
        "The body's internal environment is made of blood, tissue fluid and lymph; cells get nutrients and O₂ and remove wastes through it.",
        "Homeostasis is keeping the physical and chemical conditions of the internal environment stable (temperature, glucose, salt, pH, blood pressure…).",
        "Role: it lets cells and the body work normally. When the balance is lost → the body does not work properly, gets ill, or may even die.",
      ],
      ["Blood tests and blood pressure checks help find an imbalance early."],
      [
        "The kidneys regulate water, salt and pH and remove wastes. The lungs remove CO₂. The liver regulates blood glucose and removes toxins.",
        "The nervous system and the endocrine system (e.g. the hormones insulin and glucagon from the pancreas) control these processes.",
      ],
    ],
    t: {
      1: {
        head: "Indicator — Normal value (adults) — When abnormal",
        rows: [
          "Fasting blood glucose — About 3.9–6.4 mmol/L — High for a long time → risk of diabetes",
          "Uric acid in blood — Men ≈ 180–420 µmol/L; women ≈ 150–360 µmol/L — High → risk of gout",
          "Blood pressure — About 120/80 mmHg (systolic/diastolic) — 140/90 mmHg or higher → high blood pressure",
          "Body temperature — About 37 °C — Fever above 37.5 °C",
        ],
      },
    },
  },
  "n8-37": {
    s: [
      [
        "The nervous system has a central part (the brain and the spinal cord) and a peripheral part (nerves and ganglia).",
        "The basic unit of the nervous system is the nerve cell (neuron), with a cell body, dendrites and an axon.",
        "Function: controls, regulates and coordinates the organs and helps the body adapt to the environment.",
        "Some diseases: Alzheimer's, Parkinson's, epilepsy. Prevention: sleep enough, balance study and rest, avoid stress, avoid stimulants.",
      ],
      [
        "Addictive substances (drugs, alcohol, tobacco…) disturb and damage the nervous system, cause addiction and memory loss, harm health and hurt families and society.",
        "Students should say NO to drugs, alcohol and tobacco (including e-cigarettes) and share this message with friends and family.",
      ],
      [
        "The eyeball has 3 layers: the sclera (with the clear cornea at the front), the choroid (with the iris and pupil) and the retina (with light-sensitive cells). Inside are the lens and the vitreous humour.",
        "Light → cornea → lens → image on the retina → optic nerve → brain → we see the object.",
        "Eye problems: short-sightedness (diverging lenses), long-sightedness (converging lenses), astigmatism; pink eye, trachoma. Prevention: read in good light, keep a 30–35 cm distance, limit screen time, keep your eyes clean.",
      ],
      [
        "The ear has the outer ear (pinna, ear canal, eardrum), the middle ear (ear bones, Eustachian tube) and the inner ear (the cochlea – detects sound; the vestibular system – keeps balance).",
        "Sound → the eardrum vibrates → ear bones → cochlea → auditory nerve → brain.",
        "Ear problems: middle ear infection, tinnitus, deafness. Prevention: clean your ears properly, never use sharp objects, avoid loud noise, keep headphone volume low.",
      ],
    ],
  },
  "n8-38": {
    s: [
      [
        "The endocrine system is made of endocrine glands; they release hormones directly into the blood.",
        "Blood carries hormones to target organs, where they regulate body processes (growth, metabolism, reproduction…). A tiny amount of hormone has a strong effect.",
      ],
      ["Each gland releases its own hormones; the glands work together under the control of the nervous system."],
      [
        "Diabetes: blood glucose stays high because of a lack of insulin or because cells do not respond to insulin. Prevention: eat fewer sweets and more vegetables, exercise, keep a healthy weight.",
        "Goitre: a lack of iodine makes the thyroid gland grow bigger. Prevention: use iodised salt and eat seafood.",
        "Growth hormone disorders can cause dwarfism or gigantism.",
      ],
    ],
    t: {
      1: {
        head: "Endocrine gland — Main hormones — Function",
        rows: [
          "Pituitary gland — Growth hormone (GH) and hormones that control other glands — Stimulates growth; controls the other endocrine glands",
          "Thyroid gland — Thyroxine (TH), needs iodine — Regulates metabolism and energy use",
          "Pancreas — Insulin, glucagon — Insulin lowers, glucagon raises blood glucose",
          "Adrenal glands — Adrenaline, cortisol… — Raise heart rate and blood pressure under stress; regulate metabolism",
          "Sex glands — Testosterone (male); oestrogen, progesterone (female) — Develop sex characteristics; reproduction",
        ],
      },
    },
  },
  "n8-39": {
    s: [
      [
        "The skin has 3 layers: the epidermis (with a dead outer layer and a living layer), the dermis (with receptors, sweat glands, oil glands, blood vessels, hairs and hair follicles) and the fat layer under the skin.",
        "Functions: protects the body (against bacteria, UV rays and knocks); senses stimuli (heat, cold, pain…); regulates body temperature; releases sweat.",
        "Skin problems: acne, fungal infections, scabies, burns. Skin care: wash often, protect yourself from the sun, eat well, do not squeeze spots.",
      ],
      [
        "Human body temperature stays at about 37 °C thanks to the balance between making heat and losing heat; this keeps life processes normal.",
        "When it is hot: blood vessels under the skin widen → more heat is lost; we sweat more, and evaporating sweat takes heat away.",
        "When it is cold: blood vessels under the skin narrow → less heat is lost; hair muscles contract (goosebumps); muscles shiver to make heat.",
        "The nervous system controls these temperature responses.",
      ],
      [
        "Preventing heatstroke: wear a hat or use an umbrella in the sun; drink enough water; avoid hard activity in strong sun. Preventing chills: dress warmly; keep your neck, hands and feet warm.",
        "First aid for heatstroke: move the person to a cool, airy place, loosen their clothes, apply a cool towel and give water; if it is serious, go to a medical centre.",
        "First aid for chills: move the person to a warm place, wrap them in a blanket and give warm water.",
      ],
    ],
  },
  "n8-40": {
    s: [
      [
        "Functions of the reproductive system: reproduction to continue the species; making sex hormones.",
        "Male organs: testes (make sperm and the hormone testosterone), epididymis, sperm ducts, seminal vesicles, prostate gland, penis.",
        "Female organs: ovaries (make eggs and the hormones oestrogen and progesterone), oviducts, uterus, vagina.",
        "Puberty: the body changes physically, physiologically and emotionally, and becomes able to reproduce.",
      ],
      [
        "Fertilisation: a sperm joins an egg cell to form a zygote, usually in the oviduct.",
        "Conception: the zygote divides into an embryo, which moves down, implants in the lining of the uterus and grows into a foetus.",
        "Menstruation: if the egg is not fertilised, the lining of the uterus breaks down and leaves the body with blood. This repeats in a cycle of about 28–32 days.",
      ],
      [
        "Principles of contraception: stop eggs from maturing and being released; stop sperm from meeting the egg; stop the zygote from implanting. Teenage pregnancy harms health, study and the future.",
        "Sexually transmitted infections: HIV/AIDS, syphilis, gonorrhoea, genital warts (caused by HPV)… Prevention: do not have sex too early, practise safe sex, never share needles, get the HPV vaccine.",
        "Keep your reproductive organs clean; if you have questions, ask your parents, teachers or health workers.",
      ],
    ],
  },
  "n8-41": {
    s: [
      [
        "A habitat is where a living thing lives, including everything around it that affects it directly or indirectly.",
        "There are 4 main habitats: on land, in water, in soil, and in other living things (e.g. roundworms live in the human intestine).",
      ],
      [
        "An ecological factor is any part of the environment that affects living things.",
        "Abiotic factors: light, temperature, humidity, water, soil, air…",
        "Biotic factors: other living things and humans. Humans have a strong effect on the environment (both positive and negative).",
      ],
      [
        "A limit of tolerance is the range of an ecological factor in which a living thing can survive and develop steadily.",
        "It has a lower limit, an upper limit and an optimum range (where the organism lives best). Outside the limits, the organism dies.",
        "Example: tilapia in Viet Nam live from 5 °C (lower limit) to 42 °C (upper limit) and grow best at about 30 °C.",
      ],
    ],
  },
  "n8-42": {
    s: [
      [
        "A population is a group of individuals of the same species living in a certain area at a certain time and able to reproduce to make a new generation.",
        "Examples: the pine trees in a pine forest; the elephants in Yok Don National Park. Not a population: a cage of chickens at a market, the fish of many species in a pond.",
      ],
      [
        "Population size: the total number of individuals; it changes with seasons, years and resources.",
        "Population density: the number of individuals per unit of area or volume, e.g. 5 plants/m².",
        "Sex ratio: the ratio of males to females; it affects reproduction.",
        "Age groups: pre-reproductive, reproductive and post-reproductive; shown in an age pyramid (growing, stable, declining).",
        "Distribution: even, clumped or random.",
      ],
      ["Measures: protect habitats; ban hunting and over-harvesting; build nature reserves and national parks; breed rare species; raise awareness."],
    ],
  },
  "n8-43": {
    s: [
      [
        "A community is a group of populations of different species living in the same place at the same time, closely linked as a whole.",
        "Examples: a tropical rainforest community, a pond community, a coral reef community.",
      ],
      [
        "Diversity: how many species a community has. The more species, the more stable the community.",
        "Species composition: dominant species (many individuals, an important role, e.g. rice plants in a rice field) and characteristic species (found only in one community, e.g. palm trees in the hills of Phu Tho).",
        "Species in a community have helping relationships (mutualism, cooperation…) and opposing relationships: competition, predation (predator and prey), parasitism.",
      ],
      [
        "Biodiversity keeps communities stable and provides food, medicine, clean air…",
        "Measures: stop deforestation and illegal hunting; plant forests; build nature reserves; reduce pollution; do not release alien species; educate people.",
      ],
    ],
  },
  "n8-44": {
    s: [
      [
        "An ecosystem is a community together with its habitat; living things affect each other and their environment, forming a complete, fairly stable system.",
        "Parts: abiotic (soil, water, air, light, temperature…) and biotic: producers (green plants), consumers (animals), decomposers (bacteria, fungi).",
        "Types of ecosystems: natural – on land (forests, deserts, grasslands) and in water (seas, rivers, lakes); artificial (farm fields, fish ponds, cities).",
      ],
      [
        "A food chain is a series of species linked by feeding; each species is food for the next one. Example: Grass → Rabbit → Fox → Bacteria.",
        "Each species is a link. A food chain usually starts with a producer.",
        "A food web is made of many food chains that share many links.",
      ],
      [
        "An ecological pyramid is made of stacked rectangles showing the feeding levels: pyramids of numbers, biomass and energy.",
        "Energy decreases at each feeding level (most is lost through respiration and waste) → the energy pyramid always has a wide base and a narrow top.",
      ],
    ],
  },
  "n8-45": {
    s: [
      [
        "The biosphere is all living things on Earth together with the abiotic factors of their environment. It includes the layers of soil, water and air where living things live.",
        "The biosphere is the largest ecosystem on Earth.",
      ],
      ["The biosphere is divided into many biomes based on climate, geography and living things."],
    ],
    t: {
      1: {
        head: "Biome — Climate — Typical living things",
        rows: [
          "Tropical rainforest — Hot, humid, heavy rain all year — Very diverse: tall trees in many layers, monkeys, parrots…",
          "Desert — Very dry, hot by day, cold at night — Cacti, camels, reptiles",
          "Grassland — Dry, with a short rainy season — Grasses, zebras, lions",
          "Temperate broadleaf forest — Four clear seasons — Oaks, maples; deer, bears",
          "Taiga (northern coniferous forest) — Cold, long winters — Pines, spruces; moose",
          "Tundra — Very cold, frozen ground — Mosses, lichens; reindeer, arctic foxes",
          "Freshwater biome — Rivers, streams, lakes, ponds — Fish, shrimps, water plants",
          "Marine biome — Coastal zone, open sea — Coral reefs, fish, seaweed",
        ],
      },
    },
  },
  "n8-46": {
    s: [
      [
        "The balance of nature is the natural stable state of populations, communities and ecosystems: the number of individuals in each population always goes up and down around a stable level.",
        "Mechanism: biological control – the number of one species is kept down by another species (e.g. cats – mice, birds – caterpillars).",
      ],
      [
        "Natural causes: natural disasters (storms, floods, droughts, forest fires) and disease outbreaks.",
        "Human causes: deforestation, over-hunting, pollution, bringing in invasive species (e.g. golden apple snails, giant sensitive plants), over-using natural resources.",
      ],
      [
        "Protect and plant forests; build nature reserves; ban hunting wild animals; protect keystone species.",
        "Control alien species; reduce pollution; use resources wisely; use natural enemies instead of chemical pesticides.",
      ],
    ],
  },
  "n8-47": {
    s: [
      [
        "Wildlife plays an important role: it keeps the balance of nature and biodiversity, provides genes and medicines, and has scientific and tourism value.",
        "Many species are endangered because of hunting, illegal trade and habitat loss (e.g. pangolins, elephants, tigers, sea turtles, langurs).",
        "Measures: do not hunt, trade or use wildlife products; protect habitats; build nature reserves; rescue animals; support conservation.",
      ],
      [
        "Pollution is a change in the environment that harms people and other living things.",
        "Causes: exhaust from factories and vehicles; household and plastic waste; untreated wastewater; overuse of pesticides and chemical fertilisers; radioactive substances… (all called pollutants).",
        "Ways to reduce it: treat solid waste, wastewater and exhaust; sort waste and recycle; use clean energy (solar, wind); plant trees; use less single-use plastic; take public transport or cycle.",
      ],
      [
        "Climate change is a long-term change in climate, mainly because humans release lots of greenhouse gases (e.g. CO₂, CH₄) that warm the Earth.",
        "Signs: higher average temperatures, rising sea levels, melting ice, extreme weather (strong storms, droughts, floods, saltwater intrusion).",
        "Adaptation: plant mangrove forests and build sea dykes; choose drought- and salt-tolerant crops; save electricity and water; cut greenhouse gas emissions.",
      ],
    ],
  },
};
