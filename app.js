const exerciseInfo = [
  { title: "Podnik a jeho okolí", subtitle: "Případová studie Alza.cz", icon: "◌", description: "Vnější prostředí podniku, zájmové skupiny a životní cyklus." },
  { title: "Rozvaha podniku", subtitle: "Majetek a zdroje", icon: "▤", description: "Aktiva, pasiva, bilanční rovnice a změny v rozvaze." },
  { title: "Výrobní kapacita", subtitle: "Využití a produktivita", icon: "◫", description: "Časový fond, kapacita výroby a její využití." },
  { title: "Kalkulace nákladů", subtitle: "Úplné i neúplné náklady", icon: "∑", description: "Režie, kalkulační jednice, příspěvek na úhradu a hrubé rozpětí." },
  { title: "Nákladové funkce", subtitle: "Bod zvratu", icon: "⌁", description: "Fixní a variabilní náklady, bod zvratu a bezpečnostní koeficient." }
];

const categoryOptions = ["Makrookolí", "Mikrookolí", "Vnitřní prostředí"];
const round = (n, digits = 2) => Number(n.toFixed(digits));
const fmt = (n, digits = 2) => new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: digits }).format(n);
const randomInt = (min, max, step = 1) => min + Math.floor(Math.random() * ((max - min) / step + 1)) * step;
const numberField = (label, answer, unit = "", digits = 2) => ({ label, kind: "number", answer, unit, tolerance: digits === 0 ? 0 : 0.03 });
const choiceField = (label, answer, options) => ({ label, kind: "choice", answer, options });

function environmentTask(isNew) {
  const items = isNew
    ? [
      ["Nové pravidlo ochrany osobních údajů", "Makrookolí", "Právní a politické podmínky působí na všechny podniky."],
      ["Dodavatel balicích materiálů", "Mikrookolí", "Dodavatel je konkrétní partner v bezprostředním okolí."],
      ["Zaměstnanci e-shopu", "Vnitřní prostředí", "Pracovníci jsou součástí samotného podniku."],
      ["Růst zájmu zákazníků o doručení do výdejních boxů", "Mikrookolí", "Zákazníci a jejich preference patří do mikrookolí."],
      ["Rozvoj automatizace skladů", "Makrookolí", "Technologický vývoj je součástí makrookolí."]
    ]
    : [
      ["Změna zákonů pro internetový prodej", "Makrookolí", "Legislativa je součástí politicko-právního makrookolí."],
      ["Dodavatel elektroniky", "Mikrookolí", "Dodavatelé jsou konkrétní skupinou v mikrookolí."],
      ["Zaměstnanci Alzy", "Vnitřní prostředí", "Zaměstnanci jsou vnitřním faktorem podniku."],
      ["Konkurence v e-commerce", "Mikrookolí", "Konkurenti působí v bezprostředním tržním okolí."],
      ["Rozvoj digitálních technologií", "Makrookolí", "Technologické změny tvoří část makrookolí."]
    ];
  return {
    title: "Roztřiď faktory podnikatelského prostředí",
    tag: "TŘÍDĚNÍ",
    intro: "U každé položky vyber, zda patří do makrookolí, mikrookolí, nebo vnitřního prostředí podniku.",
    fields: items.map(([name, answer, why]) => ({ ...choiceField(name, answer, categoryOptions), feedback: why })),
    solution: "Makrookolí působí na podnik z širšího prostředí (například legislativa nebo technologie). Mikrookolí tvoří konkrétní tržní partneři, zákazníci a konkurenti. Vnitřní prostředí zahrnuje zdroje a lidi uvnitř podniku."
  };
}

function capitalTask(isNew) {
  const shares = isNew ? randomInt(20000, 80000, 10000) : 100000;
  const nominal = isNew ? randomInt(500, 1500, 100) : 1000;
  const issue = nominal + (isNew ? randomInt(80, 250, 10) : 150);
  const market = issue + (isNew ? randomInt(20, 200, 10) : 50);
  const capital = shares * nominal;
  const premium = shares * (issue - nominal);
  return {
    title: "Základní kapitál a emisní ážio",
    tag: "VÝPOČET",
    intro: `Společnost vydala ${fmt(shares, 0)} akcií. Jmenovitá hodnota jedné akcie je ${fmt(nominal, 0)} Kč, emisní cena ${fmt(issue, 0)} Kč a tržní cena ${fmt(market, 0)} Kč. Urči základní kapitál a emisní ážio. Tržní cena je uvedena jako doplňující údaj.`,
    fields: [
      numberField("Základní kapitál (Kč)", capital, "Kč", 0),
      numberField("Emisní ážio celkem (Kč)", premium, "Kč", 0)
    ],
    solution: `Základní kapitál = počet akcií × jmenovitá hodnota = ${fmt(shares, 0)} × ${fmt(nominal, 0)} = ${fmt(capital, 0)} Kč.\nEmisní ážio = počet akcií × (emisní cena − jmenovitá hodnota) = ${fmt(shares, 0)} × (${fmt(issue, 0)} − ${fmt(nominal, 0)}) = ${fmt(premium, 0)} Kč. Tržní cena se do těchto výpočtů nezahrnuje.`
  };
}

function balanceTask(isNew) {
  const fixed = isNew ? randomInt(7000, 14000, 500) : 10000;
  const longDebt = isNew ? randomInt(1000, 2800, 100) : 1600;
  const shortDebt = isNew ? randomInt(400, 900, 50) : 580;
  const reserves = isNew ? randomInt(200, 600, 50) : 400;
  const financial = isNew ? randomInt(10, 100, 10) : 10;
  const inventory = isNew ? randomInt(300, 700, 50) : 500;
  const receivables = isNew ? randomInt(400, 800, 50) : 540;
  const bankCash = isNew ? randomInt(400, 800, 50) : 650;
  const cashAnswer = isNew ? randomInt(20, 180, 10) : 50;
  const current = financial + inventory + receivables + bankCash + cashAnswer;
  const equity = fixed + current - longDebt - shortDebt - reserves;
  const currentParts = `z toho krátkodobý finanční majetek ${fmt(financial, 0)} tis. Kč, zásoby ${fmt(inventory, 0)} tis. Kč, pohledávky ${fmt(receivables, 0)} tis. Kč a peněžní prostředky na účtech ${fmt(bankCash, 0)} tis. Kč`;
  return {
    title: "Doplň chybějící položku rozvahy",
    tag: "ROZVAHA",
    intro: `Podnik vykazuje dlouhodobý majetek ${fmt(fixed, 0)} tis. Kč a oběžná aktiva ${fmt(current, 0)} tis. Kč (${currentParts}). Pasiva tvoří dlouhodobé závazky ${fmt(longDebt, 0)} tis. Kč, krátkodobé závazky ${fmt(shortDebt, 0)} tis. Kč, rezervy ${fmt(reserves, 0)} tis. Kč a vlastní kapitál ${fmt(equity, 0)} tis. Kč. Vypočítej peníze v pokladně, celková aktiva a pasiva.`,
    fields: [
      numberField("Peněžní prostředky v pokladně (tis. Kč)", cashAnswer, "tis. Kč", 0),
      numberField("Aktiva celkem (tis. Kč)", fixed + current, "tis. Kč", 0),
      numberField("Pasiva celkem (tis. Kč)", fixed + current, "tis. Kč", 0)
    ],
    solution: `Pokladna = oběžná aktiva − známé ostatní oběžné položky. Aktiva celkem = dlouhodobý majetek + oběžná aktiva = ${fmt(fixed + current, 0)} tis. Kč.\nBilanční rovnice: aktiva = pasiva. Pasiva celkem = vlastní kapitál + závazky + rezervy = ${fmt(fixed + current, 0)} tis. Kč.`
  };
}

function ledgerTask(isNew) {
  const initialBank = isNew ? 190000 : 265000;
  const initialGoods = isNew ? 62000 : 85000;
  const purchase = isNew ? 125000 : 200000;
  const repayment = isNew ? 15000 : 20000;
  const tax = isNew ? 5000 : 8000;
  const sale = isNew ? 60000 : 80000;
  const newLoan = isNew ? 300000 : 650000;
  const assetsOpen = 50000 + 6000 + initialGoods + 14000 + 9000 + initialBank;
  const equityOpen = assetsOpen - 6000 - 90000 - 50000;
  const cashEnd = 9000 + 14000 - 11000 + 50000 - 15000;
  const bankEnd = initialBank - repayment - tax - 50000 - 90000 + newLoan;
  const supplierEnd = 6000 + purchase - 90000;
  const loanEnd = 90000 - repayment + newLoan;
  const taxEnd = 50000 - tax;
  const equityEnd = equityOpen + sale;
  const assetsEnd = 50000 + 6000 + 15000 + initialGoods + purchase + 11000 + 80000 + cashEnd + bankEnd;
  const passiveEnd = equityEnd + supplierEnd + loanEnd + taxEnd;
  return {
    title: "Změny rozvahy během období",
    tag: "SOUHRNNÁ ÚLOHA",
    intro: `Na začátku období má podnik aktiva ${fmt(assetsOpen, 0)} Kč, dodavatelské závazky 6 000 Kč, úvěr 90 000 Kč a závazek k FÚ 50 000 Kč. Během období: přijatá faktura za zboží ${fmt(purchase, 0)} Kč; splátka úvěru ${fmt(repayment, 0)} Kč; zaplacená daň ${fmt(tax, 0)} Kč; odběratel uhradí 14 000 Kč do pokladny; nákup zboží hotově 11 000 Kč; vystavená faktura za dodané zboží ${fmt(sale, 0)} Kč; přesun 50 000 Kč z účtu do pokladny; úhrada dodavateli 90 000 Kč; nová faktura za materiál 15 000 Kč a její úhrada z pokladny; nový úvěr ${fmt(newLoan, 0)} Kč připsán na účet. Pro účely této úlohy se při prodeji eviduje výnos a zvýšení pohledávky/vlastního kapitálu; ocenění vyskladněného zboží není zadáno.`,
    fields: [
      numberField("Vlastní kapitál na začátku (Kč)", equityOpen, "Kč", 0),
      numberField("Pokladna na konci období (Kč)", cashEnd, "Kč", 0),
      numberField("Bankovní účet na konci období (Kč)", bankEnd, "Kč", 0),
      numberField("Aktiva celkem na konci období (Kč)", assetsEnd, "Kč", 0),
      numberField("Pasiva celkem na konci období (Kč)", passiveEnd, "Kč", 0)
    ],
    solution: `Počáteční vlastní kapitál = aktiva − závazky = ${fmt(assetsOpen, 0)} − (6 000 + 90 000 + 50 000) = ${fmt(equityOpen, 0)} Kč.\nPokladna na konci = 9 000 + 14 000 − 11 000 + 50 000 − 15 000 = ${fmt(cashEnd, 0)} Kč. Materiál na konci činí 6 000 + 15 000 = 21 000 Kč.\nÚčet na konci = ${fmt(initialBank, 0)} − ${fmt(repayment, 0)} − ${fmt(tax, 0)} − 50 000 − 90 000 + ${fmt(newLoan, 0)} = ${fmt(bankEnd, 0)} Kč.\nVýnos z vystavené faktury zvyšuje pohledávky a vlastní kapitál o ${fmt(sale, 0)} Kč. Konečná aktiva i pasiva po započtení všech změn musí být shodná: ${fmt(assetsEnd, 0)} Kč.`
  };
}

function capacityTask(isNew) {
  const shifts = isNew ? 3 : 2;
  const days = isNew ? 250 : 260;
  const hours = 8;
  const loss = isNew ? 0.04 : 0.05;
  const productivity = isNew ? 1.5 : 2;
  const annualTime = shifts * days * hours * (1 - loss);
  const capacity = annualTime * productivity;
  const units = isNew ? 3000 : 3800;
  const kgEach = isNew ? 1100 : 1320;
  const required = units * kgEach / 1000;
  const utilization = required / capacity * 100;
  const reserve = capacity - required;
  const requiredMachines = Math.ceil(15000 / capacity);
  return {
    title: "Kapacita stroje a plán výroby",
    tag: "VÝPOČET",
    intro: `Stroj pracuje ${shifts} směny denně, ${days} pracovních dnů za rok a směna trvá ${hours} hodin. Opravy a údržba představují ${loss * 100}% času. Produktivita je ${fmt(productivity)} t/hod. Plán je ${fmt(units, 0)} kusů výrobku; na kus je třeba ${fmt(kgEach, 0)} kg výkovků. Urči časový fond, kapacitu a plánované využití.`,
    fields: [
      numberField("Využitelný časový fond (hod/rok)", annualTime, "hod", 0),
      numberField("Roční výrobní kapacita (t)", capacity, "t", 0),
      numberField("Plánovaná výroba výkovků (t)", required, "t", 0),
      numberField("Koeficient plánovaného využití (%)", utilization, "%"),
      numberField("Kapacitní rezerva (t)", reserve, "t", 0),
      numberField("Stroje potřebné pro výrobu 15 000 t", requiredMachines, "ks", 0)
    ],
    solution: `Využitelný fond = směny × dny × hodiny × (1 − ztráty) = ${shifts} × ${days} × 8 × ${1 - loss} = ${fmt(annualTime, 0)} hod.\nKapacita = časový fond × produktivita = ${fmt(annualTime, 0)} × ${fmt(productivity)} = ${fmt(capacity, 0)} t.\nPlán = ${fmt(units, 0)} × ${fmt(kgEach, 0)} kg = ${fmt(required, 0)} t. Využití = plán / kapacita × 100 = ${fmt(utilization)} %. Rezerva = kapacita − plán = ${fmt(reserve, 0)} t.\nPočet strojů pro 15 000 t = zaokrouhlení nahoru (15 000 / kapacita jednoho stroje) = ${requiredMachines}.`
  };
}

function fullCostTask(isNew) {
  const overhead = isNew ? 180000 : 150000;
  const base = isNew ? 60000 : 50000;
  const products = isNew
    ? [{ name: "A", material: 55, wage: 75, other: 12 }, { name: "B", material: 42, wage: 50, other: 18 }, { name: "C", material: 70, wage: 35, other: 20 }]
    : [{ name: "A", material: 40, wage: 80, other: 15 }, { name: "B", material: 50, wage: 60, other: 20 }, { name: "C", material: 70, wage: 40, other: 25 }];
  const rate = overhead / base;
  return {
    title: "Rozvržení výrobní režie",
    tag: "KALKULACE ÚPLNÝCH NÁKLADŮ",
    intro: `Režie podniku činí ${fmt(overhead, 0)} Kč za měsíc. Rozvrhovou základnou jsou přímé mzdy, které celkem činí ${fmt(base, 0)} Kč. Pro každý výrobek spočítej režii na kalkulační jednici a vlastní náklady výroby.`,
    fields: [
      numberField("Rozvrhová sazba režie (násobek přímých mezd)", rate, "×"),
      ...products.flatMap(p => [
        numberField(`Výrobek ${p.name}: výrobní režie (Kč/ks)`, p.wage * rate, "Kč/ks"),
        numberField(`Výrobek ${p.name}: vlastní náklady výroby (Kč/ks)`, p.material + p.wage + p.other + p.wage * rate, "Kč/ks")
      ])
    ],
    solution: `Rozvrhová sazba = režie / rozvrhová základna = ${fmt(overhead, 0)} / ${fmt(base, 0)} = ${fmt(rate)}. Každý výrobek nese režii podle svých přímých mezd.\n${products.map(p => `Výrobek ${p.name}: režie ${fmt(p.wage)} × ${fmt(rate)} = ${fmt(p.wage * rate)} Kč/ks; vlastní náklady výroby = materiál ${p.material} + mzdy ${p.wage} + ostatní přímé náklady ${p.other} + režie ${fmt(p.wage * rate)} = ${fmt(p.material + p.wage + p.other + p.wage * rate)} Kč/ks.`).join("\n")}`
  };
}

function contributionTask(isNew) {
  const items = isNew
    ? [{ name: "Stolní", volume: 9000, price: 1600, direct: 700, variable: 790 }, { name: "Tyčový", volume: 21000, price: 900, direct: 300, variable: 355 }]
    : [{ name: "Tlačítkový", volume: 16000, price: 800, direct: 350, variable: 420 }, { name: "Dotykový", volume: 11500, price: 1200, direct: 380, variable: 460 }];
  const fixed = isNew ? 12500000 : 6800000;
  const contribution = items.map(p => p.price - p.variable);
  const totalProfit = items.reduce((sum, p, i) => sum + contribution[i] * p.volume, 0) - fixed;
  return {
    title: "Variabilní náklady a příspěvek na úhradu",
    tag: "KALKULACE NEÚPLNÝCH NÁKLADŮ",
    intro: `Podnik prodává dva výrobky. Za jednotku: ${items.map(p => `${p.name.toLowerCase()} – cena ${fmt(p.price, 0)} Kč, přímé náklady ${fmt(p.direct, 0)} Kč, variabilní náklady ${fmt(p.variable, 0)} Kč, objem ${fmt(p.volume, 0)} ks`).join("; ")}. Fixní náklady podniku jsou ${fmt(fixed, 0)} Kč. Vypočítej variabilní režii, příspěvek na úhradu a zisk.`,
    fields: [
      ...items.flatMap((p, i) => [
        numberField(`${p.name}: variabilní režie na kus (Kč/ks)`, p.variable - p.direct, "Kč/ks", 0),
        numberField(`${p.name}: příspěvek na úhradu na kus (Kč/ks)`, contribution[i], "Kč/ks", 0)
      ]),
      numberField("Zisk podniku za období (Kč)", totalProfit, "Kč", 0)
    ],
    solution: `Variabilní režie = variabilní náklady − přímé náklady. Příspěvek na úhradu = cena − variabilní náklady.\n${items.map((p, i) => `${p.name}: režie ${fmt(p.variable - p.direct, 0)} Kč/ks; příspěvek ${fmt(p.price, 0)} − ${fmt(p.variable, 0)} = ${fmt(contribution[i], 0)} Kč/ks; příspěvek za objem = ${fmt(contribution[i], 0)} × ${fmt(p.volume, 0)} = ${fmt(contribution[i] * p.volume, 0)} Kč.`).join("\n")}\nZisk = součet příspěvků − fixní náklady = ${fmt(totalProfit, 0)} Kč.`
  };
}

function breakEvenTask(isNew) {
  const price = isNew ? 12500 : 11700;
  const variable = isNew ? 7500 : 7300;
  const fixed = isNew ? 2100000 : 1760000;
  const capacity = isNew ? 1400 : 1150;
  const target = isNew ? 1000000 : 1320000;
  const contribution = price - variable;
  const breakEven = fixed / contribution;
  const safety = (800 - breakEven) / 800 * 100;
  const targetVolume = (fixed + target) / contribution;
  const maxProfit = capacity * contribution - fixed;
  return {
    title: "Bod zvratu a výrobní kapacita",
    tag: "BOD ZVRATU",
    intro: `Slévárna má čtvrtletní kapacitu ${fmt(capacity, 0)} t. Cena je ${fmt(price, 0)} Kč/t, fixní náklady ${fmt(fixed, 0)} Kč a variabilní náklady ${fmt(variable, 0)} Kč/t. Urči bod zvratu, bezpečnostní koeficient při výrobě 800 t, objem nutný pro zisk ${fmt(target, 0)} Kč a maximální zisk při plné kapacitě.`,
    fields: [
      numberField("Příspěvek na úhradu na tunu (Kč/t)", contribution, "Kč/t", 0),
      numberField("Bod zvratu (t)", breakEven, "t"),
      numberField("Kritické využití kapacity (%)", breakEven / capacity * 100, "%"),
      numberField("Koeficient bezpečnosti při 800 t (%)", safety, "%"),
      numberField("Objem pro požadovaný zisk (t)", targetVolume, "t"),
      numberField("Maximální zisk při plné kapacitě (Kč)", maxProfit, "Kč", 0)
    ],
    solution: `Příspěvek na úhradu/t = cena − variabilní náklady = ${fmt(price, 0)} − ${fmt(variable, 0)} = ${fmt(contribution, 0)} Kč.\nBod zvratu q = fixní náklady / příspěvek = ${fmt(fixed, 0)} / ${fmt(contribution, 0)} = ${fmt(breakEven)} t. Kritické využití = q / kapacita × 100 = ${fmt(breakEven / capacity * 100)} %.\nKoeficient bezpečnosti při 800 t = (800 − q) / 800 × 100 = ${fmt(safety)} %.\nPro cílový zisk: q = (fixní náklady + požadovaný zisk) / příspěvek = ${fmt(targetVolume)} t.\nMaximální zisk při plné kapacitě = (cena − variabilní náklady) × kapacita − fixní náklady = ${fmt(maxProfit, 0)} Kč.`
  };
}

function technologyTask(isNew) {
  const fixed1 = isNew ? 180000 : 200000;
  const variable1 = isNew ? 28 : 30;
  const fixed2 = isNew ? 950000 : 1200000;
  const variable2 = isNew ? 12 : 10;
  const threshold = (fixed2 - fixed1) / (variable1 - variable2);
  return {
    title: "Porovnání výrobních technologií",
    tag: "NÁKLADOVÁ FUNKCE",
    intro: `Náklady první technologie jsou C₁ = ${fmt(fixed1, 0)} + ${fmt(variable1, 0)}q. Náklady druhé technologie jsou C₂ = ${fmt(fixed2, 0)} + ${fmt(variable2, 0)}q. Urči objem produkce, při kterém jsou náklady stejné, a řekni, která technologie je levnější pod/nad tímto bodem.`,
    fields: [
      numberField("Bod rovnosti nákladů q (ks)", threshold, "ks"),
      choiceField("Levnější technologie při výrobě pod bodem rovnosti", "Technologie 1", ["Technologie 1", "Technologie 2"]),
      choiceField("Levnější technologie při výrobě nad bodem rovnosti", "Technologie 2", ["Technologie 1", "Technologie 2"])
    ],
    solution: `Bod rovnosti: ${fmt(fixed1, 0)} + ${fmt(variable1, 0)}q = ${fmt(fixed2, 0)} + ${fmt(variable2, 0)}q.\n(${fmt(variable1 - variable2, 0)})q = ${fmt(fixed2 - fixed1, 0)}, tedy q = ${fmt(threshold)} ks. Pod bodem rovnosti je výhodnější technologie 1, protože má nižší fixní náklady. Nad bodem rovnosti je výhodnější technologie 2, protože její variabilní náklady na kus jsou nižší.`
  };
}

const banks = [
  [
    { title: "Tři vrstvy okolí podniku", build: environmentTask, exam: true },
    { title: "Zájmové skupiny a životní cyklus", build: isNew => ({
      title: "Alza.cz: zájmové skupiny a životní cyklus",
      tag: "PŘÍPADOVÁ STUDIE",
      intro: isNew
        ? "Představ si rostoucí český e-shop s elektronikou. Uveď alespoň tři zájmové skupiny, které na něj působí, a vysvětli jejich vliv. Poté navrhni fázi životního cyklu podniku a zdůvodni ji."
        : "Odpověz vlastními slovy: uveď alespoň tři zájmové skupiny spojené s Alza.cz a vysvětli, jak mohou ovlivnit podnik. Poté pojmenuj fázi životního cyklu, ve které se podnik nachází, a zdůvodni ji.",
      fields: [{ label: "Tvoje odpověď", kind: "text", answer: "" }],
      solution: "Mezi zájmové skupiny patří například zákazníci, zaměstnanci, vlastníci, dodavatelé, věřitelé, stát a místní komunity. Ovlivňují podnik poptávkou, prací, kapitálem, dodávkami, regulací či reputací. U životního cyklu uvažuj vznik, růst, stabilizaci/zralost a případnou obnovu nebo úpadek. Alza je etablovaný podnik s dlouhodobým působením a rozsáhlou nabídkou; při zdůvodnění zvaž její růst, inovace a reakce na změny trhu."
    }), exam: false }
  ],
  [
    { title: "Základní kapitál a ážio", build: capitalTask, exam: true },
    { title: "Doplň rozvahu", build: balanceTask, exam: false },
    { title: "Změny v rozvaze", build: ledgerTask, exam: false }
  ],
  [
    { title: "Kapacita pracovního stroje", build: capacityTask, exam: true },
    { title: "K čemu slouží koeficienty využití?", build: () => ({
      title: "Produktivita, pracnost a kapacita",
      tag: "OTÁZKA",
      intro: "Odpověz stručně: co vyjadřuje výrobní kapacita, jak se liší intenzivní a extenzivní využití a jak spolu souvisí produktivita a pracnost?",
      fields: [{ label: "Tvoje odpověď", kind: "text", answer: "" }],
      solution: "Výrobní kapacita je maximální dosažitelný objem výroby za období při daných podmínkách. Extenzivní využití vyjadřuje využití časového fondu, intenzivní využití porovnává skutečný výkon s kapacitní normou. Produktivita je výstup na jednotku vstupu; pracnost je potřebný vstupní čas na jednotku výstupu, takže při stejných podmínkách jsou převrácenými veličinami."
    }), exam: false }
  ],
  [
    { title: "Rozvržení výrobní režie", build: fullCostTask, exam: true },
    { title: "Příspěvek na úhradu a zisk", build: contributionTask, exam: false }
  ],
  [
    { title: "Bod zvratu slévárny", build: breakEvenTask, exam: true },
    { title: "Volba technologie", build: technologyTask, exam: false },
    { title: "Nákladová funkce výrobku A", build: () => ({
      title: "Sestav nákladovou funkci",
      tag: "NÁKLADOVÁ FUNKCE",
      intro: "Továrna platí nájem 80 000 Kč měsíčně a správní i odbytové náklady 6 000 000 Kč ročně. Materiál na kus stojí 60 Kč a výroba jednoho kusu vyžaduje 0,5 hodiny práce při mzdě 100 Kč/h. Sestav roční nákladovou funkci C(q) = FC + AVC·q a vypočítej náklady při 10 000 kusech.",
      fields: [
        numberField("Roční fixní náklady (Kč)", 6960000, "Kč", 0),
        numberField("Variabilní náklady na kus (Kč/ks)", 110, "Kč/ks", 0),
        numberField("Celkové náklady při 10 000 ks (Kč)", 8060000, "Kč", 0)
      ],
      solution: "Roční fixní náklady = 80 000 × 12 + 6 000 000 = 6 960 000 Kč. Variabilní náklady na kus = materiál 60 + mzda (0,5 × 100) = 110 Kč/ks. Nákladová funkce: C(q) = 6 960 000 + 110q. Při 10 000 ks: C = 6 960 000 + 1 100 000 = 8 060 000 Kč."
    }), exam: false }
  ]
];

let selectedExercise = 0;
let selectedTask = 0;
let generated = false;
let explanationsOn = true;
let activeView = "home";
let currentTasks = [];
let examTasks = [];
let examSubmitted = false;
let taskInstance = 0;
const answers = new Map();
const checked = new Set();
const openedHelp = new Set();

const homeView = document.querySelector("#home-view");
const practiceView = document.querySelector("#practice-view");
const examView = document.querySelector("#exam-view");
const studyView = document.querySelector("#study-view");
const exerciseCards = document.querySelector("#exercise-cards");
let studyTasks = [];
let studyIndex = 0;

function makeTask(exerciseIndex, taskIndex, isGenerated, key) {
  const task = banks[exerciseIndex][taskIndex].build(isGenerated);
  return { ...task, key, exerciseIndex, taskIndex };
}

function currentKey(exerciseIndex, taskIndex, isGenerated) {
  return `practice-${exerciseIndex}-${taskIndex}-${isGenerated ? "new" : "source"}`;
}

function renderExerciseCards() {
  exerciseCards.innerHTML = exerciseInfo.map((ex, index) => `
    <button class="exercise-card" type="button" data-exercise="${index}">
      <span class="number"><span>CV. 0${index + 1}</span><span class="card-icon" aria-hidden="true">${ex.icon}</span></span>
      <h3>${ex.title}</h3><p>${ex.subtitle}</p><span class="card-arrow" aria-hidden="true">↗</span>
    </button>`).join("");
}

function setView(view) {
  activeView = view;
  homeView.hidden = view !== "home";
  practiceView.hidden = view !== "practice";
  examView.hidden = view !== "exam";
  studyView.hidden = view !== "study";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startStudy() {
  let step = 0;
  studyTasks = banks.flatMap((bank, exerciseIndex) =>
    bank.map((_, taskIndex) => makeTask(exerciseIndex, taskIndex, false, `study-${step++}`))
  );
  studyIndex = 0;
  renderStudy();
  setView("study");
}

function renderStudy() {
  const task = studyTasks[studyIndex];
  const exercise = exerciseInfo[task.exerciseIndex];
  const currentStep = studyIndex + 1;
  document.querySelector("#study-title").textContent = task.title;
  document.querySelector("#study-description").textContent = `Cvičení 0${task.exerciseIndex + 1} · ${exercise.title} — ${exercise.description}`;
  document.querySelector("#study-progress-label").textContent = `KROK ${String(currentStep).padStart(2, "0")} / ${studyTasks.length}`;
  document.querySelector("#study-progress-bar").style.width = `${currentStep / studyTasks.length * 100}%`;
  document.querySelector("#study-outline-count").textContent = `${studyTasks.length} kroků`;

  let step = 0;
  document.querySelector("#study-nav").innerHTML = banks.map((bank, exerciseIndex) => `
    <div class="study-nav-group">
      <span class="study-nav-label">CVIČENÍ 0${exerciseIndex + 1}</span>
      ${bank.map((item, taskIndex) => {
        const index = step++;
        const active = index === studyIndex;
        const complete = checked.has(studyTasks[index].key);
        return `<button type="button" class="${active ? "active" : ""} ${complete ? "complete" : ""}" data-study-index="${index}">
          <span class="study-step-index">${complete ? "✓" : String(index + 1).padStart(2, "0")}</span>
          <span>${escapeHtml(item.title)}</span>
        </button>`;
      }).join("")}
    </div>`).join("");

  document.querySelector("#study-content").innerHTML = `${taskMarkup(task, false, true)}
    <div class="task-pagination study-pagination">
      <button type="button" data-study-prev ${studyIndex === 0 ? "disabled" : ""}>← Předchozí krok</button>
      <span>${currentStep} / ${studyTasks.length}</span>
      <button type="button" data-study-next>${studyIndex === studyTasks.length - 1 ? "Dokončit průchod →" : "Další krok →"}</button>
    </div>`;
}

function startExercise(index) {
  selectedExercise = index;
  selectedTask = 0;
  generated = false;
  currentTasks = banks[index].map((_, i) => makeTask(index, i, false, currentKey(index, i, false)));
  document.querySelector("#practice-eyebrow").textContent = `CVIČENÍ 0${index + 1}`;
  document.querySelector("#practice-title").textContent = exerciseInfo[index].title;
  document.querySelector("#practice-description").textContent = exerciseInfo[index].description;
  renderPractice();
  setView("practice");
}

function renderTaskNav() {
  document.querySelector("#task-count").textContent = `${banks[selectedExercise].length} celkem`;
  document.querySelector("#task-nav").innerHTML = banks[selectedExercise].map((item, index) => `
    <button type="button" class="${index === selectedTask ? "active" : ""}" data-task-index="${index}">
      <span class="nav-index">${String(index + 1).padStart(2, "0")}</span><span>${item.title}</span>
    </button>`).join("");
  document.querySelector("#source-mode").classList.toggle("selected", !generated);
  document.querySelector("#generated-mode").classList.toggle("selected", generated);
  document.querySelector("#mode-note").textContent = generated ? "Podobná úloha s novými hodnotami." : "Původní zadání podle dodaných podkladů.";
}

function fieldMarkup(field, task, index, submitted = checked.has(task.key)) {
  const currentValue = answers.get(task.key)?.[index] ?? "";
  const isGraded = submitted && field.kind !== "text";
  let stateClass = "";
  let feedback = "";
  if (isGraded) {
    const correct = field.kind === "number"
      ? numericMatch(currentValue, field)
      : currentValue === field.answer;
    stateClass = correct ? "correct" : "incorrect";
    feedback = correct ? "Správně." : `Zkus to znovu.${field.kind === "number" ? ` Správná hodnota: ${fmt(field.answer)}.` : ` Správná odpověď: ${field.answer}.`}`;
  }
  let control = "";
  if (field.kind === "number") {
    control = `<div class="answer-line"><input inputmode="decimal" type="text" autocomplete="off" data-answer="${index}" data-task-key="${task.key}" value="${escapeHtml(currentValue)}" aria-label="${escapeHtml(field.label)}"><span class="unit">${field.unit || ""}</span></div>`;
  } else if (field.kind === "choice") {
    control = `<select data-answer="${index}" data-task-key="${task.key}" aria-label="${escapeHtml(field.label)}"><option value="">Vyber odpověď…</option>${field.options.map(option => `<option value="${escapeHtml(option)}" ${currentValue === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>`;
  } else {
    control = `<textarea data-answer="${index}" data-task-key="${task.key}" placeholder="Napiš odpověď vlastními slovy…">${escapeHtml(currentValue)}</textarea>`;
  }
  return `<div class="answer-field ${stateClass}" data-field="${index}"><label>${escapeHtml(field.label)}</label>${control}<div class="field-feedback">${feedback}</div>${field.kind === "text" && submitted ? `<div class="field-feedback self-check">Porovnej svou odpověď s postupem níže a sám/sama posuď, zda ji ovládáš.</div>` : ""}</div>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function numericMatch(value, field) {
  if (String(value).trim() === "") return false;
  const normalized = String(value).replace(/\s/g, "").replace(",", ".");
  const actual = Number(normalized);
  return Number.isFinite(actual) && Math.abs(actual - field.answer) <= field.tolerance;
}

function taskMarkup(task, inExam = false, inStudy = false) {
  const isChecked = checked.has(task.key);
  const showSolution = openedHelp.has(task.key) || (explanationsOn && isChecked) || (inExam && examSubmitted);
  return `<article class="task-panel ${inExam ? "exam-task" : ""}" data-task-panel="${task.key}">
    <div class="task-meta"><span class="task-tag">${task.tag}</span>${inExam || inStudy ? `<span class="task-tag">CVIČENÍ 0${task.exerciseIndex + 1}</span>` : ""}</div>
    <h2>${escapeHtml(task.title)}</h2>
    <p class="task-intro">${escapeHtml(task.intro)}</p>
    <div class="field-list">${task.fields.map((field, index) => fieldMarkup(field, task, index, isChecked)).join("")}</div>
    ${!inExam ? `<div class="task-actions"><button class="button button-dark check-task" type="button" data-check="${task.key}">${isChecked ? "Zkontrolovat znovu" : "Zkontrolovat"}</button><button class="help-button" type="button" data-help="${task.key}">? Postup</button><span class="task-status">${isChecked ? taskStatus(task) : "Vyřeš a pak si odpověď zkontroluj."}</span></div>` : ""}
    ${showSolution ? `<section class="solution"><h3>Postup a řešení</h3><p>${escapeHtml(task.solution)}</p></section>` : ""}
  </article>`;
}

function taskStatus(task) {
  const fields = task.fields.filter(field => field.kind !== "text");
  if (!fields.length) return "Řešení zkontrolováno";
  const vals = answers.get(task.key) || [];
  const correct = fields.filter((field, i) => numericMatchOrChoice(vals[i], field)).length;
  return `${correct} z ${fields.length} správně`;
}

function numericMatchOrChoice(value, field) {
  return field.kind === "number" ? numericMatch(value, field) : value === field.answer;
}

function renderPractice() {
  renderTaskNav();
  const task = currentTasks[selectedTask];
  document.querySelector("#task-content").innerHTML = `${taskMarkup(task)}
    <div class="task-pagination">
      <button type="button" data-prev ${selectedTask === 0 ? "disabled" : ""}>← Předchozí úloha</button>
      <button type="button" data-next ${selectedTask === currentTasks.length - 1 ? "disabled" : ""}>Další úloha →</button>
    </div>`;
}

function setGeneratedMode(useGenerated) {
  generated = useGenerated;
  const instance = generated ? `-${++taskInstance}` : "";
  currentTasks = banks[selectedExercise].map((_, i) => makeTask(selectedExercise, i, generated, `${currentKey(selectedExercise, i, generated)}${instance}`));
  renderPractice();
}

function startExam() {
  examSubmitted = false;
  examTasks = banks.map((bank, exerciseIndex) => {
    const choices = bank.map((item, i) => ({ item, i })).filter(entry => entry.item.exam);
    const chosen = choices[Math.floor(Math.random() * choices.length)];
    return makeTask(exerciseIndex, chosen.i, true, `exam-${Date.now()}-${exerciseIndex}`);
  });
  document.querySelector("#exam-result").innerHTML = "";
  document.querySelector("#exam-tasks").innerHTML = examTasks.map(task => taskMarkup(task, true)).join("");
  updateExamProgress();
  setView("exam");
}

function updateExamProgress() {
  const complete = examTasks.filter(task => (answers.get(task.key) || []).some(value => String(value).trim() !== "")).length;
  document.querySelector("#exam-progress-label").textContent = `${complete} z 5 úloh vyplněno`;
  document.querySelector("#exam-progress-bar").style.width = `${complete / 5 * 100}%`;
}

function evaluateExam() {
  examSubmitted = true;
  let correct = 0;
  let total = 0;
  for (const task of examTasks) {
    const vals = answers.get(task.key) || [];
    for (let i = 0; i < task.fields.length; i++) {
      total++;
      if (numericMatchOrChoice(vals[i], task.fields[i])) correct++;
    }
    checked.add(task.key);
  }
  document.querySelector("#exam-tasks").innerHTML = examTasks.map(task => taskMarkup(task, true)).join("");
  const percentage = Math.round(correct / total * 100);
  const headline = percentage >= 80 ? "Skvělá práce!" : percentage >= 50 ? "Dobrý základ — ještě to dolaď." : "Teď už víš, co procvičit.";
  document.querySelector("#exam-result").innerHTML = `<div class="exam-result"><span class="score-number">${percentage} %</span><h2>${headline}</h2><p>Správně ${correct} z ${total} odpovědí. Pod každou úlohou najdeš celý postup.</p></div>`;
  document.querySelector("#exam-result").scrollIntoView({ behavior: "smooth", block: "center" });
}

function updateToggle() {
  document.querySelector("#explain-state").textContent = explanationsOn ? "ZAPNUTO" : "VYPNUTO";
  if (activeView === "practice") renderPractice();
  if (activeView === "exam" && examSubmitted) {
    document.querySelector("#exam-tasks").innerHTML = examTasks.map(task => taskMarkup(task, true)).join("");
  }
  if (activeView === "study") renderStudy();
}

document.addEventListener("click", event => {
  if (event.target.closest(".brand")) {
    event.preventDefault();
    return setView("home");
  }

  const exerciseButton = event.target.closest("[data-exercise]");
  if (exerciseButton) return startExercise(Number(exerciseButton.dataset.exercise));

  const navButton = event.target.closest("[data-task-index]");
  if (navButton) {
    selectedTask = Number(navButton.dataset.taskIndex);
    return renderPractice();
  }

  if (event.target.closest("#continue-button")) {
    document.querySelector("#exercise-section").scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (event.target.closest("#study-start") || event.target.closest("#study-start-hero")) return startStudy();
  if (event.target.closest("#study-back")) return setView("home");
  const studyNavButton = event.target.closest("[data-study-index]");
  if (studyNavButton) {
    studyIndex = Number(studyNavButton.dataset.studyIndex);
    return renderStudy();
  }
  if (event.target.closest("[data-study-prev]")) {
    studyIndex = Math.max(0, studyIndex - 1);
    return renderStudy();
  }
  if (event.target.closest("[data-study-next]")) {
    if (studyIndex === studyTasks.length - 1) return setView("home");
    studyIndex++;
    return renderStudy();
  }
  if (event.target.closest("#back-home")) return setView("home");
  if (event.target.closest("#exam-start")) return startExam();
  if (event.target.closest("#exam-back")) return setView("home");
  if (event.target.closest("#source-mode")) return setGeneratedMode(false);
  if (event.target.closest("#generated-mode")) return setGeneratedMode(true);
  if (event.target.closest("[data-prev]")) {
    selectedTask = Math.max(0, selectedTask - 1);
    return renderPractice();
  }
  if (event.target.closest("[data-next]")) {
    selectedTask = Math.min(currentTasks.length - 1, selectedTask + 1);
    return renderPractice();
  }
  const checkButton = event.target.closest("[data-check]");
  if (checkButton) {
    checked.add(checkButton.dataset.check);
    return activeView === "study" ? renderStudy() : renderPractice();
  }
  const helpButton = event.target.closest("[data-help]");
  if (helpButton) {
    const key = helpButton.dataset.help;
    openedHelp.has(key) ? openedHelp.delete(key) : openedHelp.add(key);
    return activeView === "study" ? renderStudy() : renderPractice();
  }
  if (event.target.closest("#exam-submit")) return evaluateExam();
});

document.addEventListener("input", event => {
  const input = event.target.closest("[data-answer]");
  if (!input) return;
  const key = input.dataset.taskKey;
  const index = Number(input.dataset.answer);
  const values = answers.get(key) || [];
  values[index] = input.value;
  answers.set(key, values);
  if (activeView === "exam" && !examSubmitted) updateExamProgress();
});
document.addEventListener("change", event => {
  if (event.target.matches("#explain-toggle")) {
    explanationsOn = event.target.checked;
    updateToggle();
  }
});

renderExerciseCards();
