import { defineType, defineField } from "sanity";

export default defineType({
  name: "ustawieniaFirmy",
  title: "Ustawienia firmy",
  type: "document",
  fields: [
    defineField({
      name: "nazwaFirmy",
      title: "Nazwa firmy",
      type: "string",
      initialValue: "AutoŚlub",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "telefon",
      title: "Numer telefonu",
      type: "string",
      description: 'Format: "+48 600 000 000"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "email",
      title: "Adres e-mail",
      type: "string",
      validation: (Rule) =>
        Rule.required().email().error("Podaj prawidłowy adres e-mail."),
    }),
    defineField({
      name: "adres",
      title: "Adres / obszar działania",
      type: "string",
      description: 'Np. "Warszawa i okolice (do 100 km)"',
    }),
    defineField({
      name: "godzinyDzialania",
      title: "Godziny kontaktu",
      type: "string",
      description: 'Np. "Pon-Ndz, 8:00-20:00"',
      initialValue: "Pon-Ndz, 8:00-20:00",
    }),
    defineField({
      name: "instagram",
      title: "Instagram (handle)",
      type: "string",
      description: 'Podaj sam handle, np. "@autoslub" lub "autoslub"',
    }),
    defineField({
      name: "facebook",
      title: "Facebook (URL lub nazwa profilu)",
      type: "string",
      description: 'Pelny URL lub nazwa profilu, np. "autoslubwarszawa"',
    }),
    defineField({
      name: "opisKrotki",
      title: "Krótki opis firmy",
      type: "text",
      rows: 3,
      description: "Wyswietlany w stopce i sekcji O nas. Max 250 znakow.",
      validation: (Rule) => Rule.max(250),
    }),
    defineField({
      name: "mapEmbedUrl",
      title: "Link embed Google Maps",
      type: "url",
      description:
        'Google Maps → Udostepnij → Osadz mape → skopiuj tylko wartosc src z tagu <iframe src="...">',
    }),
  ],
  preview: {
    select: {
      title: "nazwaFirmy",
      subtitle: "telefon",
    },
  },
});
