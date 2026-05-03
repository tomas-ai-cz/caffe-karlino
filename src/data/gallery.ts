export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
};

const u = (id: string, w = 1600, h = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const HERO_PHOTO: Photo = {
  src: u("photo-1521017432531-fbd92d768814", 1920, 1080),
  alt: "Espresso s krémovou cremou",
  width: 1920,
  height: 1080,
  credit: "Tyler Nix / Unsplash",
};

export const ABOUT_PHOTO: Photo = {
  src: u("photo-1554118811-1e0d58224f24", 1400, 1000),
  alt: "Interiér moderní kavárny",
  width: 1400,
  height: 1000,
  credit: "Nafinia Putra / Unsplash",
};

export const ROASTERY_PHOTO: Photo = {
  src: u("photo-1453614512568-c4024d13c247", 1400, 1000),
  alt: "Pražená kávová zrna",
  width: 1400,
  height: 1000,
  credit: "Tina Guina / Unsplash",
};

export const GALLERY: Photo[] = [
  {
    src: u("photo-1495474472287-4d71bcdd2085", 900, 1200),
    alt: "Cappuccino z vrchu",
    width: 900,
    height: 1200,
    credit: "Brigitte Tohm / Unsplash",
  },
  {
    src: u("photo-1497935586351-b67a49e012bf", 1200, 800),
    alt: "Útulné posezení v kavárně",
    width: 1200,
    height: 800,
    credit: "Toa Heftiba / Unsplash",
  },
  {
    src: u("photo-1559925393-8be0ec4767c8", 900, 1200),
    alt: "Latte art ve sklenici",
    width: 900,
    height: 1200,
    credit: "Devi Puspita Amartha Yahya / Unsplash",
  },
  {
    src: u("photo-1533089860892-a7c6f0a88666", 1200, 900),
    alt: "Brunch s pošírovanými vejci",
    width: 1200,
    height: 900,
    credit: "Eaters Collective / Unsplash",
  },
  {
    src: u("photo-1494314671902-399b18174975", 1200, 800),
    alt: "Barista u páky",
    width: 1200,
    height: 800,
    credit: "Tyler Nix / Unsplash",
  },
  {
    src: u("photo-1559496417-e7f25cb247f3", 900, 1200),
    alt: "Tiramisu na talíři",
    width: 900,
    height: 1200,
    credit: "Iñigo De la Maza / Unsplash",
  },
  {
    src: u("photo-1601493700631-2b16ec4b4716", 1200, 900),
    alt: "Sklenka prosecca",
    width: 1200,
    height: 900,
    credit: "Andre Ouellet / Unsplash",
  },
  {
    src: u("photo-1525351484163-7529414344d8", 900, 1200),
    alt: "Avokádový toast",
    width: 900,
    height: 1200,
    credit: "Brooke Lark / Unsplash",
  },
];
