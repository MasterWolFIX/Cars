import { defineType, defineField } from "sanity";

export default defineType({
  name: "zdjecieGalerii",
  title: "Zdjęcie galerii",
  type: "document",
  fields: [
    defineField({
      name: "obraz",
      title: "Zdjęcie",
      type: "image",
      description: "Zalecana rozdzielczość: minimum 1200×900 px.",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "altText",
      title: "Tekst alternatywny (alt)",
      type: "string",
      description:
        'Opis zdjęcia dla czytników ekranu i SEO. Np. "Biały Mercedes S-Class udekorowany białymi kwiatami".',
      validation: (Rule) =>
        Rule.required()
          .min(10)
          .max(150)
          .error("Alt text jest wymagany i powinien mieć 10–150 znaków."),
    }),
    defineField({
      name: "podpis",
      title: "Podpis zdjęcia",
      type: "string",
      description: "Widoczny w galerii i lightboxie.",
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: "modelAuta",
      title: "Model samochodu",
      type: "string",
      description: 'Np. "Mercedes-Benz S-Class W222"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "kolor",
      title: "Kolor nadwozia",
      type: "string",
      description: 'Np. "Biały", "Czarny", "Srebrny"',
    }),
    defineField({
      name: "opisKrotki",
      title: "Krótki opis",
      type: "text",
      rows: 2,
      description: "Opcjonalny krótki opis auta (do 200 znaków).",
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "pakietPowiazany",
      title: "Powiązany pakiet cenowy",
      type: "reference",
      to: [{ type: "pakietCennikowy" }],
      description:
        "Wybierz pakiet, który odpowiada temu autu. Link do pakietu pojawi się w lightboxie galerii.",
    }),
  ],
  preview: {
    select: {
      title: "podpis",
      subtitle: "modelAuta",
      media: "obraz",
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle,
        media,
      };
    },
  },
});
