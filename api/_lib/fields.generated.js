// Generováno buildem z site.config.json – needitovat
export default {
  "brand": "ALFA ESTATE",
  "company": {
    "legalName": "ALFA ESTATE V&S Partners s.r.o.",
    "ico": "10799796",
    "dic": "CZ10799796",
    "address": "V. Meerwalda 57/8, 360 06 Karlovy Vary – Dvory",
    "street": "Majakovského 707/29",
    "city": "Karlovy Vary",
    "zip": "360 05",
    "register": "Společnost je zapsána v obchodním rejstříku vedeném Krajským soudem v Plzni, oddíl C, vložka 40638. Živnostenský úřad: Magistrát města Karlovy Vary.",
    "phone": "+420 603 382 392",
    "email": "alfaestate@alfaestate.cz",
    "privacyEmail": "alfaestate@alfaestate.cz",
    "mainSite": "https://alfaestate.cz/",
    "mainSiteLabel": "alfaestate.cz",
    "social": {
      "facebook": "",
      "instagram": "https://www.instagram.com/alfaestate_vs_partners/",
      "linkedin": ""
    },
    "openingHoursSchema": "Mo-Fr 09:00-17:00",
    "summary": "Certifikovaná realitní kancelář v Karlových Varech. Člen Realitní komory ČR. Makléři s 16 lety praxe na realitním trhu Karlovarského kraje.",
    "hours": [
      {
        "days": "Po–Pá",
        "time": "9:00–17:00"
      },
      {
        "days": "So",
        "time": "dle dohody"
      },
      {
        "days": "Ne",
        "time": "zavřeno"
      }
    ],
    "officeAddress": "Majakovského 707/29, 360 05 Karlovy Vary – Rybáře",
    "contacts": [
      {
        "name": "Soňa Petříková",
        "phone": "+420 603 382 392"
      },
      {
        "name": "Vít Čirik",
        "phone": "+420 776 686 776"
      }
    ],
    "founded": "2021-05-05",
    "rentalSite": "https://pronajemzapad.cz/",
    "rentalLabel": "Pronájmy Západ",
    "phonesText": "+420 603 382 392 (Soňa Petříková) · +420 776 686 776 (Vít Čirik)"
  },
  "fields": [
    {
      "name": "serviceType",
      "label": "Co potřebujete",
      "type": "chips",
      "required": true,
      "width": "full",
      "options": [
        "Tržní odhad ceny nemovitosti",
        "Odhad pro dědické řízení",
        "Znalecký posudek"
      ],
      "step": 1
    },
    {
      "name": "propertyType",
      "label": "Typ nemovitosti",
      "type": "select",
      "required": true,
      "options": [
        "Byt",
        "Rodinný dům",
        "Pozemek",
        "Jiné"
      ],
      "step": 1
    },
    {
      "name": "address",
      "label": "Adresa / lokalita",
      "type": "text",
      "required": true,
      "placeholder": "Ulice, město",
      "step": 1,
      "autocomplete": "street-address"
    },
    {
      "name": "name",
      "label": "Jméno a příjmení",
      "type": "text",
      "required": true,
      "autocomplete": "name",
      "step": 1
    },
    {
      "name": "phone",
      "label": "Telefon",
      "type": "tel",
      "required": true,
      "autocomplete": "tel",
      "step": 1,
      "inputmode": "tel"
    },
    {
      "name": "email",
      "label": "E-mail",
      "type": "email",
      "autocomplete": "email",
      "step": 2
    },
    {
      "name": "disposition",
      "label": "Dispozice",
      "type": "select",
      "options": [
        "1+kk",
        "1+1",
        "2+kk",
        "2+1",
        "3+kk",
        "3+1",
        "4+kk",
        "4+1",
        "5+ a větší",
        "Neuvedeno"
      ],
      "step": 2,
      "showWhen": {
        "propertyType": [
          "Byt"
        ]
      }
    },
    {
      "name": "area",
      "label": "Užitná plocha (m²)",
      "type": "number",
      "placeholder": "např. 65",
      "step": 2
    },
    {
      "name": "condition",
      "label": "Stav nemovitosti",
      "type": "select",
      "options": [
        "Novostavba",
        "Po rekonstrukci",
        "Dobrý",
        "Před rekonstrukcí",
        "Špatný"
      ],
      "step": 2,
      "showWhen": {
        "propertyType": [
          "Byt",
          "Rodinný dům"
        ]
      }
    },
    {
      "name": "reason",
      "label": "Důvod zájmu",
      "type": "select",
      "options": [
        "Chci prodat",
        "Zvažuji prodej",
        "Jen mě zajímá cena",
        "Chci nemovitost pronajmout",
        "Jiné"
      ],
      "step": 2,
      "hideForService": [
        "Odhad pro dědické řízení"
      ]
    },
    {
      "name": "fileNumber",
      "label": "Spisová značka řízení",
      "type": "text",
      "step": 2,
      "onlyService": [
        "Odhad pro dědické řízení"
      ],
      "placeholder": "pokud už řízení běží"
    },
    {
      "name": "notary",
      "label": "Kontakt na notáře",
      "type": "text",
      "step": 2,
      "onlyService": [
        "Odhad pro dědické řízení"
      ],
      "placeholder": "jméno, telefon nebo e-mail"
    },
    {
      "name": "note",
      "label": "Poznámka",
      "type": "textarea",
      "width": "full",
      "placeholder": "Cokoli dalšího, co nám pomůže",
      "step": 2
    }
  ],
  "confirmClient": false
};
