export const ALLERGENS = {
  gluten: { code: "1", label: "Lepek" },
  crustaceans: { code: "2", label: "Korýši" },
  eggs: { code: "3", label: "Vejce" },
  fish: { code: "4", label: "Ryby" },
  peanuts: { code: "5", label: "Arašídy" },
  soy: { code: "6", label: "Sója" },
  milk: { code: "7", label: "Mléko" },
  nuts: { code: "8", label: "Skořápkové plody" },
  celery: { code: "9", label: "Celer" },
  mustard: { code: "10", label: "Hořčice" },
  sesame: { code: "11", label: "Sezam" },
  sulphites: { code: "12", label: "Oxid siřičitý" },
  lupin: { code: "13", label: "Vlčí bob" },
  molluscs: { code: "14", label: "Měkkýši" },
} as const;

export type AllergenKey = keyof typeof ALLERGENS;

export type MenuItem = {
  id: string;
  name: string;
  nameIt?: string;
  description?: string;
  price: number;
  allergens: AllergenKey[];
  badge?: "novinka" | "doporučujeme" | "veganské";
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  italian: string;
  items: MenuItem[];
};

export const MENU: MenuCategory[] = [
  {
    id: "kava",
    title: "Káva",
    subtitle: "Klasické italské espresso bez kyselosti",
    italian: "Caffè",
    items: [
      {
        id: "espresso",
        name: "Espresso",
        nameIt: "Espresso",
        description: "Plnotělé, sametové, s tmavou cremou. Tak jak má být.",
        price: 65,
        allergens: [],
      },
      {
        id: "doppio",
        name: "Doppio",
        nameIt: "Doppio",
        description: "Dvojité espresso pro pravé kávomilce.",
        price: 85,
        allergens: [],
      },
      {
        id: "ristretto",
        name: "Ristretto",
        nameIt: "Ristretto",
        description: "Krátké, koncentrované, intenzivní.",
        price: 65,
        allergens: [],
      },
      {
        id: "americano",
        name: "Americano",
        nameIt: "Caffè americano",
        description: "Espresso doplněné horkou vodou.",
        price: 75,
        allergens: [],
      },
      {
        id: "cappuccino",
        name: "Cappuccino",
        nameIt: "Cappuccino",
        description: "Espresso, mléko a hedvábná pěna v dokonalé harmonii.",
        price: 89,
        allergens: ["milk"],
        badge: "doporučujeme",
      },
      {
        id: "latte-macchiato",
        name: "Latte Macchiato",
        nameIt: "Latte macchiato",
        description: "Vrstvené mléko zlehka „poskvrněné“ espressem.",
        price: 95,
        allergens: ["milk"],
      },
      {
        id: "marocchino",
        name: "Marocchino",
        nameIt: "Marocchino",
        description: "Espresso, kakao a napěněné mléko v malém skle.",
        price: 95,
        allergens: ["milk"],
      },
      {
        id: "caffe-corretto",
        name: "Caffè corretto",
        nameIt: "Caffè corretto",
        description: "Espresso „opravené“ kapkou grappy nebo sambucy.",
        price: 110,
        allergens: ["sulphites"],
      },
      {
        id: "affogato",
        name: "Affogato al caffè",
        nameIt: "Affogato",
        description: "Vanilková zmrzlina topená horkým espressem.",
        price: 125,
        allergens: ["milk", "eggs"],
      },
    ],
  },
  {
    id: "mleka",
    title: "Mléka & alternativy",
    subtitle: "Příplatek k jakékoliv kávě",
    italian: "Latte & alternative",
    items: [
      {
        id: "plnotucne",
        name: "Plnotučné mléko",
        price: 0,
        allergens: ["milk"],
      },
      {
        id: "polotucne",
        name: "Polotučné mléko",
        price: 0,
        allergens: ["milk"],
      },
      {
        id: "bezlaktozove",
        name: "Bezlaktózové mléko",
        price: 15,
        allergens: ["milk"],
      },
      { id: "sojove", name: "Sójové mléko", price: 15, allergens: ["soy"], badge: "veganské" },
      { id: "kokosove", name: "Kokosové mléko", price: 15, allergens: [], badge: "veganské" },
      { id: "mandlove", name: "Mandlové mléko", price: 15, allergens: ["nuts"], badge: "veganské" },
      { id: "ryzove", name: "Rýžové mléko", price: 15, allergens: [], badge: "veganské" },
      { id: "ovesne", name: "Ovesné mléko (barista)", price: 15, allergens: ["gluten"], badge: "veganské" },
      { id: "hrachove", name: "Hrachové mléko", price: 18, allergens: [], badge: "novinka" },
    ],
  },
  {
    id: "brunch",
    title: "Brunch",
    subtitle: "Podáváme do 14:00 každý den",
    italian: "Colazione & brunch",
    items: [
      {
        id: "anglicka",
        name: "Anglická snídaně",
        nameIt: "Colazione inglese",
        description:
          "Sázené vejce, anglická slanina, klobáska, fazole v rajčatech, grilované rajče, žampiony, opečený toast.",
        price: 285,
        allergens: ["gluten", "eggs", "milk", "celery"],
      },
      {
        id: "avo-toast",
        name: "Avokádový toast",
        nameIt: "Toast con avocado",
        description:
          "Kvasový chléb, rozmačkané avokádo s limetkou, pošírované vejce, ředkvičky, chilli vločky.",
        price: 245,
        allergens: ["gluten", "eggs"],
        badge: "doporučujeme",
      },
      {
        id: "eggs-benedict",
        name: "Eggs Benedict s pršutem",
        nameIt: "Uova alla benedettina",
        description:
          "Anglický muffin, parmská šunka, pošírovaná vejce, holandská omáčka, pažitka.",
        price: 295,
        allergens: ["gluten", "eggs", "milk"],
      },
      {
        id: "saksuka",
        name: "Šakšuka",
        description:
          "Vejce zapečená v omáčce z rajčat, papriky a koření, podáváme s feta sýrem a chlebem.",
        price: 265,
        allergens: ["gluten", "eggs", "milk"],
      },
      {
        id: "ricotta-pancakes",
        name: "Ricotta pancakes",
        nameIt: "Pancake alla ricotta",
        description:
          "Nadýchané lívance s ricottou, lesní ovoce, javorový sirup, máta.",
        price: 245,
        allergens: ["gluten", "eggs", "milk"],
      },
      {
        id: "burrata",
        name: "Burrata s rajčaty",
        nameIt: "Burrata e pomodori",
        description:
          "Krémová burrata, marinovaná rajčata, bazalka, balsamico, focaccia.",
        price: 295,
        allergens: ["gluten", "milk", "sulphites"],
      },
      {
        id: "italska-omeleta",
        name: "Italská omeleta s pancettou",
        nameIt: "Frittata con pancetta",
        description:
          "Omeleta s pancettou, parmazánem, rukolou a cherry rajčaty.",
        price: 245,
        allergens: ["eggs", "milk"],
      },
      {
        id: "syrniky",
        name: "Tvarohové syrniky",
        description:
          "Tvarohové placičky s lesním ovocem a zakysanou smetanou.",
        price: 215,
        allergens: ["gluten", "eggs", "milk"],
      },
    ],
  },
  {
    id: "vina",
    title: "Vína & šumivá",
    subtitle: "Italský výběr po sklence i lahvi",
    italian: "Vini & bollicine",
    items: [
      {
        id: "prosecco",
        name: "Prosecco DOC",
        nameIt: "Prosecco DOC Treviso",
        description: "Suchý šumivý klasik, jablko a bílé květy. 0,1 l.",
        price: 95,
        allergens: ["sulphites"],
      },
      {
        id: "prosecco-rose",
        name: "Prosecco Rosé",
        nameIt: "Prosecco Rosé DOC",
        description: "Růžové šumivé z Glery a Pinot Nero. 0,1 l.",
        price: 105,
        allergens: ["sulphites"],
      },
      {
        id: "pinot-grigio",
        name: "Pinot Grigio",
        nameIt: "Pinot Grigio Friuli",
        description: "Suché bílé, hruška, citrus, minerální závěr. 0,1 l.",
        price: 89,
        allergens: ["sulphites"],
      },
      {
        id: "vermentino",
        name: "Vermentino",
        nameIt: "Vermentino di Sardegna",
        description: "Aromatické bílé z přímoří, bylinky a moře. 0,1 l.",
        price: 105,
        allergens: ["sulphites"],
      },
      {
        id: "chianti",
        name: "Chianti Classico",
        nameIt: "Chianti Classico DOCG",
        description: "Suché červené, třešně, tabák, hladké taniny. 0,1 l.",
        price: 115,
        allergens: ["sulphites"],
      },
      {
        id: "montepulciano",
        name: "Montepulciano d'Abruzzo",
        nameIt: "Montepulciano d'Abruzzo",
        description: "Plné červené, švestky, lékořice. 0,1 l.",
        price: 99,
        allergens: ["sulphites"],
      },
      {
        id: "aperol",
        name: "Aperol Spritz",
        nameIt: "Aperol Spritz",
        description: "Aperol, Prosecco, sodovka, plátek pomeranče.",
        price: 145,
        allergens: ["sulphites"],
      },
      {
        id: "hugo",
        name: "Hugo",
        description: "Prosecco, bezový sirup, máta, limetka, sodovka.",
        price: 145,
        allergens: ["sulphites"],
      },
    ],
  },
  {
    id: "dezerty",
    title: "Dolce",
    subtitle: "Ke kávě i jen tak",
    italian: "Dolci",
    items: [
      {
        id: "tiramisu",
        name: "Tiramisu",
        nameIt: "Tiramisù della casa",
        description:
          "Mascarpone, savoiardi, espresso, kakao. Domácí, jak má být.",
        price: 145,
        allergens: ["gluten", "eggs", "milk"],
        badge: "doporučujeme",
      },
      {
        id: "cantucci",
        name: "Cantucci",
        nameIt: "Cantucci",
        description:
          "Toskánské mandlové biscotti — pár kousků k espressu nebo Vin Santo.",
        price: 75,
        allergens: ["gluten", "eggs", "nuts"],
      },
      {
        id: "cornetto",
        name: "Cornetto",
        nameIt: "Cornetto",
        description: "Italská obdoba croissantu — máslový, sladký, lehký.",
        price: 75,
        allergens: ["gluten", "eggs", "milk"],
      },
      {
        id: "maritozzo",
        name: "Maritozzo se šlehačkou",
        nameIt: "Maritozzo con la panna",
        description: "Římská sladká buchta plněná čerstvě šlehanou smetanou.",
        price: 115,
        allergens: ["gluten", "eggs", "milk"],
      },
      {
        id: "panna-cotta",
        name: "Panna cotta",
        nameIt: "Panna cotta ai frutti di bosco",
        description: "Smetanový krém s lesním ovocem.",
        price: 125,
        allergens: ["milk"],
      },
    ],
  },
];
