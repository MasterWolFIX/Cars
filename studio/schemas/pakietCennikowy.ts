import { defineType, defineField } from "sanity";

export default defineType({
  name: "pakietCennikowy",
  title: "Pakiet cenowy",
  type: "document",
  orderings: [
    {
      title: "Kolejność wyświetlania",
      name: "kolejnoscAsc",
      by: [{ field: "kolejnosc", direction: "asc" }],
    },
  ],
  fields: [
    defineField({
      name: "nazwa",
      title: "Nazwa pakietu",
      type: "string",
      description: 'Np. "Pakiet Standard", "Pakiet Premium", "Klasyk"',
      validation: (Rule) => Rule.required().min(2).max(80),
    }),
    defineField({
      name: "slug",
      title: "Slug (adres URL)",
      type: "slug",
      description: "Używany do linkowania z galerii. Generuj automatycznie.",
      options: {
        source: "nazwa",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "cena",
      title: "Cena (zł brutto)",
      type: "number",
      description: "Podaj cenę w złotych polskich (bez groszy).",
      validation: (Rule) => Rule.required().positive().integer(),
    }),
    defineField({
      name: "opisWlaczone",
      title: "Co wchodzi w cenę",
      type: "array",
      description: 'Każda pozycja to jedna linia w liście, np. "4 godziny, kierowca, dekoracja".',
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "kolejnosc",
      title: "Kolejność wyświetlania",
      type: "number",
      description: "Niższy numer = wyżej na liście. Np. 1 = pierwszy.",
      initialValue: 10,
      validation: (Rule) => Rule.required().integer().min(1),
    }),
  ],
  preview: {
    select: {
      title: "nazwa",
      subtitle: "cena",
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: subtitle ? `${subtitle} zł` : "Brak ceny",
      };
    },
  },
});
