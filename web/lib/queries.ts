export const pakietyQuery = `
  *[_type == "pakietCennikowy"] | order(kolejnosc asc) {
    _id,
    "slug": slug.current,
    nazwa,
    cena,
    opisWlaczone,
    kolejnosc
  }
`;

export const galeriaQuery = `
  *[_type == "zdjecieGalerii"] | order(_createdAt asc) {
    _id,
    obraz,
    podpis,
    modelAuta,
    kolor,
    opisKrotki,
    altText,
    pakietPowiazany-> {
      _id,
      nazwa,
      "slug": slug.current
    }
  }
`;

export const ustawieniaQuery = `
  *[_type == "ustawieniaFirmy"][0] {
    _id,
    nazwaFirmy,
    telefon,
    email,
    adres,
    instagram,
    facebook,
    godzinyDzialania,
    opisKrotki,
    mapEmbedUrl
  }
`;

export const galeriaPreviewQuery = `
  *[_type == "zdjecieGalerii"] | order(_createdAt asc) [0...6] {
    _id,
    obraz,
    podpis,
    modelAuta,
    altText,
    pakietPowiazany-> {
      _id,
      nazwa,
      "slug": slug.current
    }
  }
`;
