const exerciseInfo = [
  { number: 2, title: "Rozvaha podniku", subtitle: "Majetek a zdroje", icon: "▤", description: "Aktiva, pasiva, bilanční rovnice a změny v rozvaze." },
  { number: 3, title: "Výrobní kapacita", subtitle: "Využití a produktivita", icon: "◫", description: "Časový fond, kapacita výroby a její využití." },
  { number: 4, title: "Kalkulace nákladů", subtitle: "Úplné i neúplné náklady", icon: "∑", description: "Režie, kalkulační jednice, příspěvek na úhradu a hrubé rozpětí." },
  { number: 5, title: "Nákladové funkce", subtitle: "Bod zvratu", icon: "⌁", description: "Fixní a variabilní náklady, bod zvratu a bezpečnostní koeficient." }
];

const round = (n, digits = 2) => Number(n.toFixed(digits));
const fmt = (n, digits = 2) => new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: digits }).format(n);
const randomInt = (min, max, step = 1) => min + Math.floor(Math.random() * ((max - min) / step + 1)) * step;
const numberField = (label, answer, unit = "", digits = 2) => ({ label, kind: "number", answer, unit, tolerance: digits === 0 ? 0 : 0.03 });
const choiceField = (label, answer, options) => ({ label, kind: "choice", answer, options });
const shuffle = items => {
  const shuffledItems = [...items];
  for (let i = shuffledItems.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]];
  }
  return shuffledItems;
};
const exerciseCountLabel = count => `${count} ${count === 1 ? "úloha" : count < 5 ? "úlohy" : "úloh"}`;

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
  const initialBank = isNew ? randomInt(140000, 280000, 10000) : 265000;
  const initialGoods = isNew ? randomInt(40000, 100000, 5000) : 85000;
  const purchase = isNew ? randomInt(70000, 180000, 5000) : 200000;
  const repayment = isNew ? randomInt(10000, 30000, 5000) : 20000;
  const tax = isNew ? randomInt(4000, 12000, 1000) : 8000;
  const sale = isNew ? randomInt(40000, 100000, 5000) : 80000;
  const newLoan = isNew ? randomInt(200000, 500000, 10000) : 650000;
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
  const shifts = isNew ? randomInt(2, 3) : 2;
  const days = isNew ? randomInt(230, 260, 5) : 260;
  const hours = 8;
  const loss = isNew ? randomInt(3, 8) / 100 : 0.05;
  const productivity = isNew ? randomInt(10, 25, 5) / 10 : 2;
  const annualTime = shifts * days * hours * (1 - loss);
  const capacity = annualTime * productivity;
  const units = isNew ? randomInt(2500, 5000, 100) : 3800;
  const kgEach = isNew ? randomInt(900, 1500, 10) : 1320;
  const required = units * kgEach / 1000;
  const utilization = required / capacity * 100;
  const reserve = capacity - required;
  const requiredMachines = Math.ceil(15000 / capacity);
  return {
    title: "Kapacita stroje a plán výroby",
    tag: "VÝPOČET",
    intro: `Stroj pracuje ${shifts} směny denně, ${days} pracovních dnů za rok a směna trvá ${hours} hodin. Opravy a údržba představují ${loss * 100}% času. Produktivita je ${fmt(productivity)} t/hod. Plán je ${fmt(units, 0)} kusů výrobku; na kus je třeba ${fmt(kgEach, 0)} kg výkovků. Urči časový fond, kapacitu a plánované využití.`,
    fields: [
      numberField("Využitelný časový fond (hod/rok)", Math.round(annualTime), "hod", 0),
      numberField("Roční výrobní kapacita (t)", Math.round(capacity), "t", 0),
      numberField("Plánovaná výroba výkovků (t)", required, "t", 0),
      numberField("Koeficient plánovaného využití (%)", utilization, "%"),
      numberField("Kapacitní rezerva (t)", Math.round(reserve), "t", 0),
      numberField("Stroje potřebné pro výrobu 15 000 t", requiredMachines, "ks", 0)
    ],
    solution: `Využitelný fond = směny × dny × hodiny × (1 − ztráty) = ${shifts} × ${days} × 8 × ${1 - loss} = ${fmt(annualTime, 0)} hod.\nKapacita = časový fond × produktivita = ${fmt(annualTime, 0)} × ${fmt(productivity)} = ${fmt(capacity, 0)} t.\nPlán = ${fmt(units, 0)} × ${fmt(kgEach, 0)} kg = ${fmt(required, 0)} t. Využití = plán / kapacita × 100 = ${fmt(utilization)} %. Rezerva = kapacita − plán = ${fmt(reserve, 0)} t.\nPočet strojů pro 15 000 t = zaokrouhlení nahoru (15 000 / kapacita jednoho stroje) = ${requiredMachines}.`
  };
}

function fullCostTask(isNew) {
  const overhead = isNew ? randomInt(120000, 240000, 10000) : 150000;
  const base = isNew ? randomInt(60000, 100000, 5000) : 50000;
  const firstWage = isNew ? randomInt(40, 120, 5) : 80;
  const secondWage = isNew ? randomInt(40, 120, 5) : 60;
  const products = isNew
    ? [
      { name: "A", material: randomInt(40, 100, 5), wage: firstWage, other: randomInt(10, 30, 2) },
      { name: "B", material: randomInt(40, 100, 5), wage: secondWage, other: randomInt(10, 30, 2) },
      { name: "C", material: randomInt(40, 100, 5), wage: randomInt(30, 100, 5), other: randomInt(10, 30, 2) }
    ]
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
  const generatedItem = name => {
    const direct = randomInt(200, 800, 50);
    const variable = direct + randomInt(100, 300, 50);
    return {
      name,
      volume: randomInt(6000, 24000, 1000),
      direct,
      variable,
      price: variable + randomInt(250, 700, 50)
    };
  };
  const items = isNew
    ? [generatedItem("Stolní"), generatedItem("Tyčový")]
    : [{ name: "Tlačítkový", volume: 16000, price: 800, direct: 350, variable: 420 }, { name: "Dotykový", volume: 11500, price: 1200, direct: 380, variable: 460 }];
  const fixed = isNew ? randomInt(5000000, 10000000, 100000) : 6800000;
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
  const price = isNew ? randomInt(10000, 16000, 500) : 11700;
  const variable = isNew ? price - randomInt(2500, 5000, 500) : 7300;
  const fixed = isNew ? randomInt(1000000, 2400000, 100000) : 1760000;
  const target = isNew ? randomInt(500000, 800000, 100000) : 1320000;
  const contribution = price - variable;
  const breakEven = fixed / contribution;
  const capacity = isNew ? Math.ceil(breakEven * 2.2 / 10) * 10 : 1150;
  const production = isNew ? Math.ceil(breakEven * 1.3 / 10) * 10 : 800;
  const safety = (production - breakEven) / production * 100;
  const targetVolume = (fixed + target) / contribution;
  const maxProfit = capacity * contribution - fixed;
  return {
    title: "Bod zvratu a výrobní kapacita",
    tag: "BOD ZVRATU",
    intro: `Slévárna má čtvrtletní kapacitu ${fmt(capacity, 0)} t. Cena je ${fmt(price, 0)} Kč/t, fixní náklady ${fmt(fixed, 0)} Kč a variabilní náklady ${fmt(variable, 0)} Kč/t. Urči bod zvratu, bezpečnostní koeficient při výrobě ${fmt(production, 0)} t, objem nutný pro zisk ${fmt(target, 0)} Kč a maximální zisk při plné kapacitě.`,
    fields: [
      numberField("Příspěvek na úhradu na tunu (Kč/t)", contribution, "Kč/t", 0),
      numberField("Bod zvratu (t)", breakEven, "t"),
      numberField("Kritické využití kapacity (%)", breakEven / capacity * 100, "%"),
      numberField(`Koeficient bezpečnosti při ${fmt(production, 0)} t (%)`, safety, "%"),
      numberField("Objem pro požadovaný zisk (t)", targetVolume, "t"),
      numberField("Maximální zisk při plné kapacitě (Kč)", maxProfit, "Kč", 0)
    ],
    solution: `Příspěvek na úhradu/t = cena − variabilní náklady = ${fmt(price, 0)} − ${fmt(variable, 0)} = ${fmt(contribution, 0)} Kč.\nBod zvratu q = fixní náklady / příspěvek = ${fmt(fixed, 0)} / ${fmt(contribution, 0)} = ${fmt(breakEven)} t. Kritické využití = q / kapacita × 100 = ${fmt(breakEven / capacity * 100)} %.\nKoeficient bezpečnosti při ${fmt(production, 0)} t = (${fmt(production, 0)} − q) / ${fmt(production, 0)} × 100 = ${fmt(safety)} %.\nPro cílový zisk: q = (fixní náklady + požadovaný zisk) / příspěvek = ${fmt(targetVolume)} t.\nMaximální zisk při plné kapacitě = (cena − variabilní náklady) × kapacita − fixní náklady = ${fmt(maxProfit, 0)} Kč.`
  };
}

function technologyTask(isNew) {
  const fixed1 = isNew ? randomInt(100000, 300000, 10000) : 200000;
  const generatedVariable1 = isNew ? randomInt(30, 60, 5) : 30;
  const variable1 = generatedVariable1;
  const variable2 = isNew ? randomInt(10, 25, 5) : 10;
  const fixed2 = isNew
    ? fixed1 + (variable1 - variable2) * randomInt(15000, 60000, 5000)
    : 1200000;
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

function balanceClassificationTask(isNew) {
  const sourceItems = [
    ["Výrobní hala", "Dlouhodobý majetek"],
    ["Materiál na skladě", "Oběžná aktiva"],
    ["Základní kapitál", "Vlastní kapitál"],
    ["Bankovní úvěr splatný za pět let", "Dlouhodobé závazky"],
    ["Faktura dodavateli se splatností za 14 dní", "Krátkodobé závazky"]
  ];
  const generatedItems = [
    ["Dodávka používaná několik let", "Dlouhodobý majetek"],
    ["Pohledávka za odběratelem", "Oběžná aktiva"],
    ["Nerozdělený zisk minulých let", "Vlastní kapitál"],
    ["Investiční úvěr splatný za tři roky", "Dlouhodobé závazky"],
    ["Mzdy splatné v příštím měsíci", "Krátkodobé závazky"]
  ];
  const items = isNew ? shuffle(generatedItems) : sourceItems;
  const options = ["Dlouhodobý majetek", "Oběžná aktiva", "Vlastní kapitál", "Dlouhodobé závazky", "Krátkodobé závazky"];
  return {
    title: "Zařaď položky do rozvahy",
    tag: "TŘÍDĚNÍ",
    intro: "Každou položku přiřaď do správné části rozvahy.",
    fields: items.map(([name, answer]) => choiceField(name, answer, options)),
    solution: "Dlouhodobý majetek slouží podniku déle než jedno období. Oběžná aktiva se spotřebují nebo přemění na peníze v kratším čase. Vlastní kapitál a závazky jsou zdroje krytí majetku; podle doby splatnosti rozlišujeme dlouhodobé a krátkodobé závazky."
  };
}

function balanceOperationTask(isNew) {
  const operations = [
    ["Podnik nakoupí materiál na fakturu od dodavatele.", "Rostou aktiva i pasiva"],
    ["Odběratel zaplatí svůj dluh na bankovní účet.", "Mění se struktura aktiv, jejich součet zůstává stejný"],
    ["Podnik splatí část úvěru z bankovního účtu.", "Klesají aktiva i pasiva"],
    ["Podnik převede peníze z bankovního účtu do pokladny.", "Mění se struktura aktiv, jejich součet zůstává stejný"],
    ["Dodavatelský krátkodobý závazek se převede na dlouhodobý úvěr.", "Mění se struktura pasiv, jejich součet zůstává stejný"]
  ];
  const items = isNew ? shuffle(operations) : operations;
  const options = [
    "Rostou aktiva i pasiva",
    "Klesají aktiva i pasiva",
    "Mění se struktura aktiv, jejich součet zůstává stejný",
    "Mění se struktura pasiv, jejich součet zůstává stejný"
  ];
  return {
    title: "Urči změnu v rozvaze",
    tag: "ROZVAHOVÉ OPERACE",
    intro: "Rozhodni, jak se po každé operaci změní aktiva a pasiva podniku.",
    fields: items.map(([name, answer]) => choiceField(name, answer, options)),
    solution: "Nákup na fakturu zvyšuje majetek i závazky. Inkaso pohledávky a přesun peněz mezi účtem a pokladnou pouze mění složení aktiv. Splátka úvěru snižuje peníze i závazek. Překlasifikování závazku mění složení pasiv, nikoli jejich celkovou výši."
  };
}

function productivityTask(isNew) {
  const workers = isNew ? randomInt(8, 24, 2) : 12;
  const days = isNew ? randomInt(18, 24) : 20;
  const hours = isNew ? randomInt(7, 8) : 8;
  const output = isNew ? randomInt(2400, 6000, 200) : 3200;
  const totalHours = workers * days * hours;
  const productivity = output / totalHours;
  const laborPerUnit = totalHours / output;
  return {
    title: "Produktivita práce a pracnost",
    tag: "VÝPOČET",
    intro: `Tým ${workers} pracovníků vyrobil za ${days} pracovních dnů při ${hours} hodinách denně celkem ${fmt(output, 0)} kusů. Vypočítej produktivitu práce v kusech na člověkohodinu a pracnost v člověkohodinách na kus.`,
    fields: [
      numberField("Celkový počet člověkohodin", totalHours, "h", 0),
      numberField("Produktivita práce (ks/člověkohodinu)", productivity, "ks/h"),
      numberField("Pracnost (člověkohodin na kus)", laborPerUnit, "h/ks")
    ],
    solution: `Člověkohodiny = počet pracovníků × dny × hodin denně = ${workers} × ${days} × ${hours} = ${fmt(totalHours, 0)} h.\nProduktivita = vyrobené kusy / člověkohodiny = ${fmt(output, 0)} / ${fmt(totalHours, 0)} = ${fmt(productivity)} ks/h.\nPracnost = člověkohodiny / vyrobené kusy = ${fmt(totalHours, 0)} / ${fmt(output, 0)} = ${fmt(laborPerUnit)} h/ks.`
  };
}

function capacityPlanTask(isNew) {
  const machines = isNew ? randomInt(2, 6) : 3;
  const shifts = isNew ? randomInt(1, 3) : 2;
  const days = isNew ? randomInt(220, 250, 5) : 240;
  const hours = 8;
  const downtime = isNew ? randomInt(3, 10) : 5;
  const productivity = isNew ? randomInt(8, 20, 2) : 12;
  const timeFund = machines * shifts * days * hours * (1 - downtime / 100);
  const capacity = timeFund * productivity;
  const utilizationPlan = isNew ? randomInt(65, 90, 5) : 80;
  const plan = Math.round(capacity * utilizationPlan / 100);
  const utilization = plan / capacity * 100;
  return {
    title: "Plán výroby a využití kapacity",
    tag: "VÝPOČET",
    intro: `${machines} stejných strojů pracuje ${shifts} směny denně, ${days} dnů v roce po ${hours} hodinách. Odstávky tvoří ${downtime} % času a výkon stroje je ${productivity} ks/h. Podnik plánuje vyrobit ${fmt(plan, 0)} kusů. Vypočítej celkový časový fond, kapacitu a využití.`,
    fields: [
      numberField("Využitelný časový fond všech strojů (hod)", timeFund, "hod"),
      numberField("Výrobní kapacita (ks)", capacity, "ks"),
      numberField("Koeficient využití kapacity (%)", utilization, "%"),
      numberField("Kapacitní rezerva (ks)", capacity - plan, "ks")
    ],
    solution: `Časový fond = počet strojů × směny × dny × hodiny × (1 − odstávky) = ${machines} × ${shifts} × ${days} × ${hours} × ${1 - downtime / 100} = ${fmt(timeFund)} hod.\nKapacita = časový fond × výkon = ${fmt(timeFund)} × ${productivity} = ${fmt(capacity)} ks.\nVyužití = plán / kapacita × 100 = ${fmt(plan, 0)} / ${fmt(capacity)} × 100 = ${fmt(utilization)} %. Rezerva = kapacita − plán = ${fmt(capacity - plan)} ks.`
  };
}

function costClassificationTask(isNew) {
  const sourceItems = [
    ["Materiál spotřebovaný přímo na výrobek", "Přímý náklad"],
    ["Mzda pracovníka za konkrétní kus", "Přímý náklad"],
    ["Nájem správní budovy", "Nepřímý náklad"],
    ["Odpis výrobní haly", "Nepřímý náklad"],
    ["Přímý obal výrobku", "Přímý náklad"]
  ];
  const generatedItems = [
    ["Surovina vložená do konkrétního výrobku", "Přímý náklad"],
    ["Kusová mzda operátora", "Přímý náklad"],
    ["Osvětlení společných výrobních prostor", "Nepřímý náklad"],
    ["Mzda vedoucího výroby", "Nepřímý náklad"],
    ["Speciální etiketa výrobku", "Přímý náklad"]
  ];
  const items = isNew ? shuffle(generatedItems) : sourceItems;
  const options = ["Přímý náklad", "Nepřímý náklad"];
  return {
    title: "Rozliš přímé a nepřímé náklady",
    tag: "TŘÍDĚNÍ NÁKLADŮ",
    intro: "Urči, zda lze náklad jednoznačně přiřadit konkrétnímu výrobku (přímý), nebo se musí rozvrhnout mezi více výrobků (nepřímý).",
    fields: items.map(([name, answer]) => choiceField(name, answer, options)),
    solution: "Přímé náklady lze přiřadit konkrétní kalkulační jednici bez rozvrhování, například přímý materiál nebo kusovou mzdu. Nepřímé náklady slouží více výrobkům či provozům a rozdělují se pomocí rozvrhové základny."
  };
}

function costSheetTask(isNew) {
  const material = isNew ? randomInt(120, 500, 10) : 240;
  const wage = isNew ? randomInt(100, 300, 10) : 180;
  const other = isNew ? randomInt(20, 80, 5) : 45;
  const manufacturingOverhead = isNew ? randomInt(300000, 700000, 50000) : 450000;
  const wageBase = isNew ? randomInt(100000, 250000, 10000) : 150000;
  const adminOverhead = isNew ? randomInt(150000, 400000, 25000) : 240000;
  const productionBase = isNew ? randomInt(800000, 1600000, 50000) : 1200000;
  const manufacturingRate = manufacturingOverhead / wageBase;
  const manufacturingShare = wage * manufacturingRate;
  const productionCost = material + wage + other + manufacturingShare;
  const adminRate = adminOverhead / productionBase;
  const adminShare = productionCost * adminRate;
  const fullCost = productionCost + adminShare;
  return {
    title: "Sestav kalkulaci úplných nákladů",
    tag: "KALKULACE",
    intro: `Na 1 kus připadá přímý materiál ${fmt(material, 0)} Kč, přímé mzdy ${fmt(wage, 0)} Kč a ostatní přímé náklady ${fmt(other, 0)} Kč. Výrobní režie ${fmt(manufacturingOverhead, 0)} Kč se rozvrhuje podle přímých mezd, jejichž základna je ${fmt(wageBase, 0)} Kč. Správní režie ${fmt(adminOverhead, 0)} Kč se rozvrhuje podle vlastních nákladů výroby v celkové výši ${fmt(productionBase, 0)} Kč. Urči sazby režií, vlastní náklady výroby a úplné vlastní náklady na kus.`,
    fields: [
      numberField("Sazba výrobní režie (násobek mezd)", manufacturingRate, "×"),
      numberField("Výrobní režie na kus (Kč)", manufacturingShare, "Kč"),
      numberField("Vlastní náklady výroby na kus (Kč)", productionCost, "Kč"),
      numberField("Sazba správní režie (%)", adminRate * 100, "%"),
      numberField("Úplné vlastní náklady na kus (Kč)", fullCost, "Kč")
    ],
    solution: `Sazba výrobní režie = ${fmt(manufacturingOverhead, 0)} / ${fmt(wageBase, 0)} = ${fmt(manufacturingRate)} násobku mezd. Režie na kus = ${fmt(wage, 0)} × ${fmt(manufacturingRate)} = ${fmt(manufacturingShare)} Kč.\nVlastní náklady výroby = materiál + mzdy + ostatní přímé náklady + výrobní režie = ${fmt(material, 0)} + ${fmt(wage, 0)} + ${fmt(other, 0)} + ${fmt(manufacturingShare)} = ${fmt(productionCost)} Kč.\nSazba správní režie = ${fmt(adminOverhead, 0)} / ${fmt(productionBase, 0)} × 100 = ${fmt(adminRate * 100)} %. Správní režie na kus = ${fmt(productionCost)} × ${fmt(adminRate)} = ${fmt(adminShare)} Kč. Úplné vlastní náklady = ${fmt(productionCost)} + ${fmt(adminShare)} = ${fmt(fullCost)} Kč.`
  };
}

function highLowCostTask(isNew) {
  const fixed = isNew ? randomInt(100000, 500000, 10000) : 240000;
  const variable = isNew ? randomInt(40, 160, 10) : 80;
  const lowOutput = isNew ? randomInt(1000, 3000, 100) : 2000;
  const highOutput = lowOutput + (isNew ? randomInt(1000, 3000, 100) : 2000);
  const targetOutput = highOutput + (isNew ? randomInt(500, 2000, 100) : 1000);
  const lowCost = fixed + variable * lowOutput;
  const highCost = fixed + variable * highOutput;
  const targetCost = fixed + variable * targetOutput;
  return {
    title: "Odvoď nákladovou funkci metodou dvou období",
    tag: "NÁKLADOVÁ FUNKCE",
    intro: `Při výrobě ${fmt(lowOutput, 0)} kusů byly celkové náklady ${fmt(lowCost, 0)} Kč. Při výrobě ${fmt(highOutput, 0)} kusů činily ${fmt(highCost, 0)} Kč. Metodou dvou období odvoď variabilní náklady na kus, fixní náklady a celkové náklady při výrobě ${fmt(targetOutput, 0)} kusů.`,
    fields: [
      numberField("Variabilní náklady na kus (Kč/ks)", variable, "Kč/ks", 0),
      numberField("Fixní náklady (Kč)", fixed, "Kč", 0),
      numberField(`Celkové náklady při ${fmt(targetOutput, 0)} ks (Kč)`, targetCost, "Kč", 0)
    ],
    solution: `Variabilní náklady na kus = změna nákladů / změna objemu = (${fmt(highCost, 0)} − ${fmt(lowCost, 0)}) / (${fmt(highOutput, 0)} − ${fmt(lowOutput, 0)}) = ${fmt(variable, 0)} Kč/ks.\nFixní náklady = celkové náklady − variabilní náklady = ${fmt(lowCost, 0)} − ${fmt(variable, 0)} × ${fmt(lowOutput, 0)} = ${fmt(fixed, 0)} Kč.\nNákladová funkce C(q) = ${fmt(fixed, 0)} + ${fmt(variable, 0)}q. Při ${fmt(targetOutput, 0)} ks: C = ${fmt(fixed, 0)} + ${fmt(variable, 0)} × ${fmt(targetOutput, 0)} = ${fmt(targetCost, 0)} Kč.`
  };
}

function breakEvenPlanTask(isNew) {
  const price = isNew ? randomInt(900, 2000, 50) : 1200;
  const variable = isNew ? price - randomInt(250, 600, 50) : 750;
  const fixed = isNew ? randomInt(400000, 1200000, 50000) : 600000;
  const targetProfit = isNew ? randomInt(100000, 500000, 25000) : 200000;
  const plannedOutput = isNew ? randomInt(1800, 5000, 100) : 3000;
  const contribution = price - variable;
  const breakEven = fixed / contribution;
  const profit = contribution * plannedOutput - fixed;
  const targetOutput = Math.ceil((fixed + targetProfit) / contribution);
  return {
    title: "Bod zvratu, plán a cílový zisk",
    tag: "BOD ZVRATU",
    intro: `Výrobek se prodává za ${fmt(price, 0)} Kč/ks, variabilní náklady jsou ${fmt(variable, 0)} Kč/ks a fixní náklady činí ${fmt(fixed, 0)} Kč. Vypočítej bod zvratu, zisk při plánu ${fmt(plannedOutput, 0)} kusů a objem potřebný pro zisk ${fmt(targetProfit, 0)} Kč.`,
    fields: [
      numberField("Příspěvek na úhradu na kus (Kč/ks)", contribution, "Kč/ks", 0),
      numberField("Bod zvratu (ks)", breakEven, "ks"),
      numberField(`Zisk při výrobě ${fmt(plannedOutput, 0)} ks (Kč)`, profit, "Kč", 0),
      numberField(`Objem pro zisk ${fmt(targetProfit, 0)} Kč (ks)`, targetOutput, "ks")
    ],
    solution: `Příspěvek na úhradu = cena − variabilní náklady = ${fmt(price, 0)} − ${fmt(variable, 0)} = ${fmt(contribution, 0)} Kč/ks.\nBod zvratu = fixní náklady / příspěvek = ${fmt(fixed, 0)} / ${fmt(contribution, 0)} = ${fmt(breakEven)} ks.\nZisk při ${fmt(plannedOutput, 0)} kusech = příspěvek × množství − fixní náklady = ${fmt(contribution, 0)} × ${fmt(plannedOutput, 0)} − ${fmt(fixed, 0)} = ${fmt(profit, 0)} Kč.\nPro cílový zisk platí q = (fixní náklady + cílový zisk) / příspěvek = (${fmt(fixed, 0)} + ${fmt(targetProfit, 0)}) / ${fmt(contribution, 0)} = ${fmt(targetOutput)} ks; výsledek se zaokrouhluje nahoru na celé kusy.`
  };
}

function productCostFunctionTask(isNew) {
  const rent = isNew ? randomInt(50000, 120000, 5000) : 80000;
  const admin = isNew ? randomInt(4000000, 8000000, 100000) : 6000000;
  const material = isNew ? randomInt(40, 100, 5) : 60;
  const hours = isNew ? randomInt(2, 8) / 10 : 0.5;
  const wage = isNew ? randomInt(120, 240, 10) : 100;
  const output = isNew ? randomInt(5000, 20000, 500) : 10000;
  const fixed = rent * 12 + admin;
  const variable = material + hours * wage;
  const total = fixed + variable * output;
  return {
    title: "Sestav nákladovou funkci",
    tag: "NÁKLADOVÁ FUNKCE",
    intro: `Továrna platí nájem ${fmt(rent, 0)} Kč měsíčně a správní i odbytové náklady ${fmt(admin, 0)} Kč ročně. Materiál na kus stojí ${fmt(material, 0)} Kč a výroba jednoho kusu vyžaduje ${fmt(hours)} hodiny práce při mzdě ${fmt(wage, 0)} Kč/h. Sestav roční nákladovou funkci C(q) = FC + AVC·q a vypočítej náklady při ${fmt(output, 0)} kusech.`,
    fields: [
      numberField("Roční fixní náklady (Kč)", fixed, "Kč", 0),
      numberField("Variabilní náklady na kus (Kč/ks)", variable, "Kč/ks"),
      numberField(`Celkové náklady při ${fmt(output, 0)} ks (Kč)`, total, "Kč", 0)
    ],
    solution: `Roční fixní náklady = nájem × 12 + správní a odbytové náklady = ${fmt(rent, 0)} × 12 + ${fmt(admin, 0)} = ${fmt(fixed, 0)} Kč.\nVariabilní náklady na kus = materiál + mzda práce = ${fmt(material, 0)} + ${fmt(hours)} × ${fmt(wage, 0)} = ${fmt(variable)} Kč/ks.\nNákladová funkce: C(q) = ${fmt(fixed, 0)} + ${fmt(variable)}q. Při ${fmt(output, 0)} kusech: C = ${fmt(fixed, 0)} + ${fmt(variable)} × ${fmt(output, 0)} = ${fmt(total, 0)} Kč.`
  };
}

const banks = [
  [
    { title: "Základní kapitál a ážio", build: capitalTask, exam: true },
    { title: "Doplň rozvahu", build: balanceTask, exam: false },
    { title: "Změny v rozvaze", build: ledgerTask, exam: false },
    { title: "Třídění rozvahových položek", build: balanceClassificationTask, exam: false },
    { title: "Rozvahové operace", build: balanceOperationTask, exam: false }
  ],
  [
    { title: "Kapacita pracovního stroje", build: capacityTask, exam: true },
    { title: "K čemu slouží koeficienty využití?", build: () => ({
      title: "Produktivita, pracnost a kapacita",
      tag: "OTÁZKA",
      intro: "Odpověz stručně: co vyjadřuje výrobní kapacita, jak se liší intenzivní a extenzivní využití a jak spolu souvisí produktivita a pracnost?",
      fields: [{ label: "Tvoje odpověď", kind: "text", answer: "" }],
      solution: "Výrobní kapacita je maximální dosažitelný objem výroby za období při daných podmínkách. Extenzivní využití vyjadřuje využití časového fondu, intenzivní využití porovnává skutečný výkon s kapacitní normou. Produktivita je výstup na jednotku vstupu; pracnost je potřebný vstupní čas na jednotku výstupu, takže při stejných podmínkách jsou převrácenými veličinami."
    }), exam: false },
    { title: "Produktivita a pracnost", build: productivityTask, exam: false },
    { title: "Plán výroby a kapacitní rezerva", build: capacityPlanTask, exam: false }
  ],
  [
    { title: "Rozvržení výrobní režie", build: fullCostTask, exam: true },
    { title: "Příspěvek na úhradu a zisk", build: contributionTask, exam: false },
    { title: "Přímé a nepřímé náklady", build: costClassificationTask, exam: false },
    { title: "Kalkulace úplných nákladů", build: costSheetTask, exam: false }
  ],
  [
    { title: "Bod zvratu slévárny", build: breakEvenTask, exam: true },
    { title: "Volba technologie", build: technologyTask, exam: false },
    { title: "Nákladová funkce výrobku A", build: productCostFunctionTask, exam: false },
    { title: "Nákladová funkce metodou dvou období", build: highLowCostTask, exam: false },
    { title: "Bod zvratu a plánovaný zisk", build: breakEvenPlanTask, exam: false }
  ]
];

let selectedExercise = 0;
let selectedTask = 0;
let generated = false;
let explanationsOn = true;
let activeView = "portal";
let currentTasks = [];
let examTasks = [];
let examSubmitted = false;
let taskInstance = 0;
let studySession = 0;
const answers = new Map();
const checked = new Set();
const openedHelp = new Set();

const homeView = document.querySelector("#home-view");
const portalView = document.querySelector("#portal-view");
const networksView = document.querySelector("#networks-view");
const practiceView = document.querySelector("#practice-view");
const examView = document.querySelector("#exam-view");
const studyView = document.querySelector("#study-view");
const economyActions = document.querySelector("#economy-actions");
const exerciseCards = document.querySelector("#exercise-cards");
const networkImportPanel = document.querySelector("#network-import-panel");
const networkBankPanel = document.querySelector("#network-bank-panel");
const networkJsonInput = document.querySelector("#network-json-input");
const networkImportMessage = document.querySelector("#network-import-message");
const networkBrowseView = document.querySelector("#network-browse-view");
const networkExamView = document.querySelector("#network-exam-view");
const networkExamSetup = document.querySelector("#network-exam-setup");
const networkExamSession = document.querySelector("#network-exam-session");
let networkBank = null;
let networkBrowseIndex = 0;
let networkBrowseAnswers = new Map();
let networkBrowseChecked = new Set();
let networkBrowseNotice = "";
let networkMode = "browse";
let networkExamIndexes = [];
let networkExamAnswers = new Map();
let networkExamSubmitted = false;
let studyTasks = [];
let studyIndex = 0;

function makeTask(exerciseIndex, taskIndex, isGenerated, key) {
  const task = banks[exerciseIndex][taskIndex].build(isGenerated);
  return { ...task, key, exerciseIndex, taskIndex };
}

function currentKey(exerciseIndex, taskIndex, isGenerated) {
  return `practice-${exerciseIndex}-${taskIndex}-${isGenerated ? "new" : "source"}`;
}

function exerciseNumber(index) {
  return String(exerciseInfo[index].number).padStart(2, "0");
}

function renderExerciseCards() {
  exerciseCards.innerHTML = exerciseInfo.map((ex, index) => `
    <button class="exercise-card" type="button" data-exercise="${index}">
      <span class="number"><span>CV. ${exerciseNumber(index)}</span><span class="card-icon" aria-hidden="true">${ex.icon}</span></span>
      <h3>${ex.title}</h3><p>${ex.subtitle}</p><small class="task-count">${exerciseCountLabel(banks[index].length)}</small><span class="card-arrow" aria-hidden="true">↗</span>
    </button>`).join("");
  const taskTotal = banks.reduce((total, bank) => total + bank.length, 0);
  document.querySelector("#economy-summary").textContent = `${banks.length} cvičení · ${taskTotal} úloh`;
}

function setView(view) {
  activeView = view;
  portalView.hidden = view !== "portal";
  networksView.hidden = view !== "networks";
  homeView.hidden = view !== "home";
  practiceView.hidden = view !== "practice";
  examView.hidden = view !== "exam";
  studyView.hidden = view !== "study";
  economyActions.hidden = view === "portal" || view === "networks";
  const selectedSection = ["home", "practice", "exam", "study"].includes(view) ? "economy" : view;
  document.querySelectorAll(".site-nav [data-section]").forEach(button => {
    button.classList.toggle("active", button.dataset.section === selectedSection);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function validateNetworkBank(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Kořen JSONu musí být objekt.");
  }
  if (typeof value.title !== "string" || !value.title.trim() || value.title.length > 200) {
    throw new Error("Pole „title“ musí být text o délce 1 až 200 znaků.");
  }
  if (!Array.isArray(value.questions) || value.questions.length === 0 || value.questions.length > 500) {
    throw new Error("Pole „questions“ musí obsahovat 1 až 500 otázek.");
  }

  const questions = value.questions.map((question, questionIndex) => {
    const number = questionIndex + 1;
    if (!question || typeof question !== "object" || Array.isArray(question)) {
      throw new Error(`Otázka ${number} musí být objekt.`);
    }
    if (typeof question.question !== "string" || !question.question.trim() || question.question.length > 5000) {
      throw new Error(`Otázka ${number}: „question“ musí být neprázdný text do 5000 znaků.`);
    }
    if (!Array.isArray(question.options) || question.options.length < 2 || question.options.length > 20) {
      throw new Error(`Otázka ${number}: „options“ musí obsahovat 2 až 20 možností.`);
    }
    if (question.options.some(option => typeof option !== "string" || !option.trim() || option.length > 2000)) {
      throw new Error(`Otázka ${number}: každá možnost musí být neprázdný text do 2000 znaků.`);
    }
    const rawAnswers = Array.isArray(question.answer) ? question.answer : [question.answer];
    if (!rawAnswers.length || rawAnswers.some(answer => !Number.isInteger(answer) || answer < 0 || answer >= question.options.length)) {
      throw new Error(`Otázka ${number}: „answer“ musí být index možnosti nebo pole platných indexů.`);
    }
    if (new Set(rawAnswers).size !== rawAnswers.length) {
      throw new Error(`Otázka ${number}: „answer“ obsahuje duplicitní index.`);
    }
    if (question.explanation !== undefined && (typeof question.explanation !== "string" || question.explanation.length > 5000)) {
      throw new Error(`Otázka ${number}: „explanation“ musí být text do 5000 znaků.`);
    }
    return {
      question: question.question.trim(),
      options: question.options.map(option => option.trim()),
      answers: [...rawAnswers].sort((a, b) => a - b),
      explanation: question.explanation?.trim() || ""
    };
  });

  return { title: value.title.trim(), questions };
}

function importNetworkQuestions() {
  const source = networkJsonInput.value.trim();
  networkImportMessage.classList.remove("error");
  if (!source) {
    networkImportMessage.textContent = "Nejdřív vlož JSON s otázkami.";
    networkImportMessage.classList.add("error");
    return;
  }
  if (source.length > 2_000_000) {
    networkImportMessage.textContent = "JSON je příliš velký. Limit je 2 000 000 znaků.";
    networkImportMessage.classList.add("error");
    return;
  }

  let parsed;
  try {
    parsed = JSON.parse(source);
  } catch (error) {
    networkImportMessage.textContent = `JSON se nepodařilo načíst: ${error.message}`;
    networkImportMessage.classList.add("error");
    return;
  }

  try {
    networkBank = validateNetworkBank(parsed);
  } catch (error) {
    networkImportMessage.textContent = error.message;
    networkImportMessage.classList.add("error");
    return;
  }

  networkBrowseIndex = 0;
  networkBrowseAnswers = new Map();
  networkBrowseChecked = new Set();
  networkBrowseNotice = "";
  networkExamIndexes = [];
  networkExamAnswers = new Map();
  networkExamSubmitted = false;
  networkMode = "browse";
  networkImportPanel.hidden = true;
  networkBankPanel.hidden = false;
  document.querySelector("#network-cancel-replace").hidden = true;
  document.querySelector("#network-exam-result").innerHTML = "";
  renderNetworkBank();
}

function answersMatch(selected, expected) {
  const actual = [...new Set(selected)].sort((a, b) => a - b);
  return actual.length === expected.length && actual.every((answer, index) => answer === expected[index]);
}

function formatNetworkAnswers(question, indexes) {
  return indexes.map(index => escapeHtml(question.options[index])).join(", ");
}

function renderNetworkBank() {
  document.querySelector("#network-bank-title").textContent = networkBank.title;
  document.querySelector("#network-bank-count").textContent = `${networkBank.questions.length} OTÁZEK`;
  document.querySelectorAll("[data-network-mode]").forEach(button => {
    const selected = button.dataset.networkMode === networkMode;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-selected", String(selected));
  });

  networkBrowseView.hidden = networkMode !== "browse";
  networkExamView.hidden = networkMode !== "exam";
  if (networkMode === "browse") {
    renderNetworkBrowseQuestion();
    return;
  }
  networkExamSetup.hidden = networkExamIndexes.length > 0;
  networkExamSession.hidden = networkExamIndexes.length === 0;
  if (networkExamIndexes.length) renderNetworkExam();
}

function renderNetworkBrowseQuestion() {
  const question = networkBank.questions[networkBrowseIndex];
  const selected = networkBrowseAnswers.get(networkBrowseIndex) || [];
  const multiple = question.answers.length > 1;
  const checked = networkBrowseChecked.has(networkBrowseIndex);
  const isCorrect = checked && answersMatch(selected, question.answers);
  document.querySelector("#network-browse-position").textContent = `OTÁZKA ${networkBrowseIndex + 1} / ${networkBank.questions.length} · ${networkBrowseChecked.size} ZKONTROLOVÁNO`;
  document.querySelector("#network-browse-progress-bar").style.width = `${(networkBrowseIndex + 1) / networkBank.questions.length * 100}%`;
  document.querySelector("#network-browse-question").innerHTML = `
    <p class="network-question-number">OTÁZKA ${networkBrowseIndex + 1}${multiple ? " · VYBER VŠECHNY SPRÁVNÉ ODPOVĚDI" : ""}</p>
    <h2>${escapeHtml(question.question)}</h2>
    <div class="network-options">${question.options.map((option, optionIndex) => `
      <label class="network-option">
        <input type="${multiple ? "checkbox" : "radio"}" name="network-browse-${networkBrowseIndex}" data-network-browse-answer="${optionIndex}" ${selected.includes(optionIndex) ? "checked" : ""}>
        <span>${escapeHtml(option)}</span>
      </label>`).join("")}
    </div>
    ${networkBrowseNotice ? `<p class="network-feedback error">${escapeHtml(networkBrowseNotice)}</p>` : ""}
    ${checked ? `<div class="network-feedback ${isCorrect ? "correct" : "incorrect"}">
      <strong>${isCorrect ? "Správně." : "Ještě ne."}</strong>
      <p>Správná odpověď: ${formatNetworkAnswers(question, question.answers)}</p>
      ${question.explanation ? `<p>${escapeHtml(question.explanation)}</p>` : ""}
    </div>` : ""}`;
  document.querySelector("[data-network-prev]").disabled = networkBrowseIndex === 0;
  document.querySelector("[data-network-next]").disabled = networkBrowseIndex === networkBank.questions.length - 1;
}

function startNetworkExam() {
  const selectedSize = document.querySelector("#network-exam-size").value;
  const requestedSize = selectedSize === "all" ? networkBank.questions.length : Number(selectedSize);
  const size = Math.min(requestedSize, networkBank.questions.length);
  networkExamIndexes = shuffle(Array.from({ length: networkBank.questions.length }, (_, index) => index)).slice(0, size);
  networkExamAnswers = new Map();
  networkExamSubmitted = false;
  networkExamSetup.hidden = true;
  networkExamSession.hidden = false;
  document.querySelector("#network-exam-result").innerHTML = "";
  renderNetworkExam();
}

function renderNetworkExamProgress() {
  const answered = networkExamIndexes.filter(index => (networkExamAnswers.get(index) || []).length).length;
  document.querySelector("#network-exam-progress").textContent = networkExamSubmitted
    ? `VYHODNOCENO · ${answered} / ${networkExamIndexes.length} ZODPOVĚZENO`
    : `${answered} / ${networkExamIndexes.length} ZODPOVĚZENO`;
  document.querySelector("#network-exam-progress-bar").style.width = `${answered / networkExamIndexes.length * 100}%`;
}

function renderNetworkExam() {
  renderNetworkExamProgress();
  document.querySelector("#network-exam-questions").innerHTML = networkExamIndexes.map((questionIndex, examIndex) => {
    const question = networkBank.questions[questionIndex];
    const selected = networkExamAnswers.get(questionIndex) || [];
    const multiple = question.answers.length > 1;
    const isCorrect = networkExamSubmitted && answersMatch(selected, question.answers);
    return `<article class="network-question-card network-exam-question">
      <p class="network-question-number">OTÁZKA ${examIndex + 1} / ${networkExamIndexes.length}${multiple ? " · VYBER VŠECHNY SPRÁVNÉ ODPOVĚDI" : ""}</p>
      <h2>${escapeHtml(question.question)}</h2>
      <div class="network-options">${question.options.map((option, optionIndex) => {
        const isAnswer = question.answers.includes(optionIndex);
        const isSelected = selected.includes(optionIndex);
        const state = networkExamSubmitted && isAnswer ? " is-correct" : networkExamSubmitted && isSelected ? " is-wrong" : "";
        return `<label class="network-option${state}">
          <input type="${multiple ? "checkbox" : "radio"}" name="network-exam-${questionIndex}" data-network-exam-question="${questionIndex}" data-network-exam-answer="${optionIndex}" ${isSelected ? "checked" : ""} ${networkExamSubmitted ? "disabled" : ""}>
          <span>${escapeHtml(option)}</span>
        </label>`;
      }).join("")}</div>
      ${networkExamSubmitted ? `<div class="network-feedback ${isCorrect ? "correct" : "incorrect"}">
        <strong>${isCorrect ? "Správně." : "Nesprávně."}</strong>
        <p>Správná odpověď: ${formatNetworkAnswers(question, question.answers)}</p>
        ${question.explanation ? `<p>${escapeHtml(question.explanation)}</p>` : ""}
      </div>` : ""}
    </article>`;
  }).join("");
  document.querySelector("#network-exam-submit").hidden = networkExamSubmitted;
}

function finishNetworkExam() {
  networkExamSubmitted = true;
  const correct = networkExamIndexes.filter(index =>
    answersMatch(networkExamAnswers.get(index) || [], networkBank.questions[index].answers)
  ).length;
  const total = networkExamIndexes.length;
  const percentage = Math.round(correct / total * 100);
  renderNetworkExam();
  document.querySelector("#network-exam-result").innerHTML = `
    <div class="exam-result">
      <span class="score-number">${percentage} %</span>
      <h2>Výsledek zkoušky</h2>
      <p>Správně ${correct} z ${total} otázek. Pod otázkami najdeš správné odpovědi a případná vysvětlení.</p>
      <button id="network-exam-restart" class="button button-dark" type="button">Zkusit novou zkoušku</button>
    </div>`;
}

function startStudy() {
  const sessionId = ++studySession;
  let step = 0;
  studyTasks = banks.flatMap((bank, exerciseIndex) =>
    bank.map((_, taskIndex) => makeTask(exerciseIndex, taskIndex, true, `study-${sessionId}-${step++}`))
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
  document.querySelector("#study-description").textContent = `Cvičení ${exerciseNumber(task.exerciseIndex)} · ${exercise.title} — ${exercise.description}`;
  document.querySelector("#study-progress-label").textContent = `KROK ${String(currentStep).padStart(2, "0")} / ${studyTasks.length}`;
  document.querySelector("#study-progress-bar").style.width = `${currentStep / studyTasks.length * 100}%`;
  document.querySelector("#study-outline-count").textContent = `${studyTasks.length} kroků`;

  let step = 0;
  document.querySelector("#study-nav").innerHTML = banks.map((bank, exerciseIndex) => `
    <div class="study-nav-group">
      <span class="study-nav-label">CVIČENÍ ${exerciseNumber(exerciseIndex)}</span>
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
  document.querySelector("#practice-eyebrow").textContent = `CVIČENÍ ${exerciseNumber(index)}`;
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
    <div class="task-meta"><span class="task-tag">${task.tag}</span>${inExam || inStudy ? `<span class="task-tag">CVIČENÍ ${exerciseNumber(task.exerciseIndex)}</span>` : ""}</div>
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
  document.querySelector("#exam-progress-label").textContent = `${complete} z ${examTasks.length} úloh vyplněno`;
  document.querySelector("#exam-progress-bar").style.width = `${complete / examTasks.length * 100}%`;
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
    return setView("portal");
  }

  const sectionButton = event.target.closest("[data-section]");
  if (sectionButton) {
    const section = sectionButton.dataset.section;
    return setView(section === "economy" ? "home" : section);
  }

  if (event.target.closest("#network-load-json")) return importNetworkQuestions();
  if (event.target.closest("#network-replace-json")) {
    networkBankPanel.hidden = true;
    networkImportPanel.hidden = false;
    document.querySelector("#network-cancel-replace").hidden = false;
    networkImportMessage.textContent = "";
    networkImportMessage.classList.remove("error");
    networkJsonInput.focus();
    return;
  }
  if (event.target.closest("#network-cancel-replace")) {
    networkImportPanel.hidden = true;
    networkBankPanel.hidden = false;
    document.querySelector("#network-cancel-replace").hidden = true;
    return;
  }
  const networkModeButton = event.target.closest("[data-network-mode]");
  if (networkModeButton) {
    networkMode = networkModeButton.dataset.networkMode;
    return renderNetworkBank();
  }
  if (event.target.closest("[data-network-prev]")) {
    networkBrowseIndex = Math.max(0, networkBrowseIndex - 1);
    networkBrowseNotice = "";
    return renderNetworkBrowseQuestion();
  }
  if (event.target.closest("[data-network-next]")) {
    networkBrowseIndex = Math.min(networkBank.questions.length - 1, networkBrowseIndex + 1);
    networkBrowseNotice = "";
    return renderNetworkBrowseQuestion();
  }
  if (event.target.closest("[data-network-check]")) {
    const selected = networkBrowseAnswers.get(networkBrowseIndex) || [];
    if (!selected.length) networkBrowseNotice = "Nejdřív vyber odpověď.";
    else {
      networkBrowseChecked.add(networkBrowseIndex);
      networkBrowseNotice = "";
    }
    return renderNetworkBrowseQuestion();
  }
  if (event.target.closest("#network-exam-start")) return startNetworkExam();
  if (event.target.closest("#network-exam-submit")) return finishNetworkExam();
  if (event.target.closest("#network-exam-restart")) return startNetworkExam();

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
  if (event.target.matches("[data-network-browse-answer]")) {
    const questionIndex = networkBrowseIndex;
    const optionIndex = Number(event.target.dataset.networkBrowseAnswer);
    const question = networkBank.questions[questionIndex];
    let selected = networkBrowseAnswers.get(questionIndex) || [];
    if (question.answers.length > 1) {
      selected = selected.includes(optionIndex)
        ? selected.filter(index => index !== optionIndex)
        : [...selected, optionIndex];
    } else {
      selected = [optionIndex];
    }
    networkBrowseAnswers.set(questionIndex, selected);
    networkBrowseChecked.delete(questionIndex);
    networkBrowseNotice = "";
    const selector = `[data-network-browse-answer="${optionIndex}"]`;
    renderNetworkBrowseQuestion();
    document.querySelector(selector)?.focus();
    return;
  }
  if (event.target.matches("[data-network-exam-answer]")) {
    const questionIndex = Number(event.target.dataset.networkExamQuestion);
    const optionIndex = Number(event.target.dataset.networkExamAnswer);
    const question = networkBank.questions[questionIndex];
    let selected = networkExamAnswers.get(questionIndex) || [];
    if (question.answers.length > 1) {
      selected = selected.includes(optionIndex)
        ? selected.filter(index => index !== optionIndex)
        : [...selected, optionIndex];
    } else {
      selected = [optionIndex];
    }
    networkExamAnswers.set(questionIndex, selected);
    renderNetworkExamProgress();
    return;
  }
  if (event.target.matches("#explain-toggle")) {
    explanationsOn = event.target.checked;
    updateToggle();
  }
});

renderExerciseCards();
setView("portal");
