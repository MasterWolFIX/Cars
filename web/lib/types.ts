export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
}

export interface PakietCennikowy {
  _id: string;
  _type: "pakietCennikowy";
  slug: { current: string };
  nazwa: string;
  cena: number;
  opisWlaczone: string[];
  kolejnosc: number;
}

export interface ZdjecieGalerii {
  _id: string;
  _type: "zdjecieGalerii";
  obraz: SanityImage;
  podpis: string;
  modelAuta: string;
  kolor?: string;
  opisKrotki?: string;
  altText: string;
  pakietPowiazany?: {
    _id: string;
    nazwa: string;
    slug: { current: string };
  };
}

export interface UstawieniaFirmy {
  _id: string;
  _type: "ustawieniaFirmy";
  nazwaFirmy: string;
  telefon: string;
  email: string;
  adres?: string;
  instagram?: string;
  facebook?: string;
  godzinyDzialania?: string;
  opisKrotki?: string;
  mapEmbedUrl?: string;
}
