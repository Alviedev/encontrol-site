// Sponsors and supporters, shown in the footer in this order
export type Supporter = {
  id: number;
  name: string;
  url: string;
  logo: string; // white version, for the dark footer
  note?: string; // trademark line some sponsors ask for
  date: string; // when they joined the list, "D/M/YYYY"
};

export const supporters: Supporter[] = [
  {
    id: 1,
    name: "JetBrains",
    url: "https://www.jetbrains.com/",
    logo: "/support/jetbrains-mono-white.svg",
    note: "Copyright © 2026 JetBrains s.r.o. JetBrains and the JetBrains logo are trademarks of JetBrains s.r.o.",
    date: "30/6/2026",
  },
  {
    id: 2,
    name: "Xsolla",
    url: "https://xsolla.com/",
    logo: "/support/xsolla-wordmark-white.svg",
    date: "14/12/2026",
  },
];
