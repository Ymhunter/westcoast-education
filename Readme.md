# WestCoast Education

En responsiv webbapplikation för WestCoast Education där besökare kan se kurser, skapa konto och boka kurser, och där administratörer kan lägga till kurser och se bokningar.

Byggd med HTML, CSS och Vanilla JavaScript (ES-moduler). Inga ramverk eller bibliotek.

## Starta projektet

Projektet använder JavaScript-moduler och måste köras via en lokal server.

1. Öppna mappen i Visual Studio Code
2. Installera tillägget **Live Server**
3. Högerklicka på `index.html` och välj **Open with Live Server**

## Testkonton

| Roll  | E-post             | Lösenord |
|-------|--------------------|----------|
| Admin | admin@westcoast.se | admin123 |
| Elev  | anna@example.com   | anna123  |

## Funktioner

### Steg 1: Proof of Concept
- Startsida med populära kurser
- Sida med alla kurser
- Detaljsida med kurstitel, kursnummer, antal dagar, klassrum/distans, bild, datum och pris
- Registrering och inloggning
- Bokning med kundnamn, faktureringsadress, e-post och mobilnummer
- Bokningen kräver inloggning och sparas kopplad till användaren

### Steg 2: Administrationsverktyg
- Lägga till kurser med kurstitel, kursnummer, antal dagar och kostnad
- Lista vilka kunder som har bokat respektive kurs
- Endast användare med rollen admin har åtkomst

## Struktur

```
js/
  data/         Startdata som JavaScript-arrayer (kurser, användare, bokningar)
  services/     Logik för kurser, bokningar och inloggning
  utils/        Små återanvändbara hjälpfunktioner
  components/   Återanvändbara delar (kurskort, meny)
  pages/        En fil per HTML-sida
```

## Principer

- **DRY:** gemensam kod ligger i `utils/`, `components/` och `services/`, till exempel ett kurskort som används på flera sidor och en formulärhanterare som används av alla formulär
- **KISS:** inga ramverk, en tydlig uppgift per fil och korta funktioner
- **Clean Code:** beskrivande namn, små funktioner och ingen oanvänd kod

## Data

All startdata ligger som JavaScript-arrayer i `js/data/`. Ändringar (nya användare, kurser och bokningar) sparas i webbläsarens `localStorage` så att de finns kvar efter omladdning.

Återställ all data genom att skriva `localStorage.clear()` i webbläsarens konsol.

## Begränsningar

Detta är ett Proof of Concept utan server. I ett riktigt system skulle lösenord hashas och data sparas i en databas på en server, och e-post för bekräftelser skulle skickas därifrån.
