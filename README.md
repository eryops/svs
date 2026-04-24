# Programmeringsuppgift – Svenska Spel – Senior Frontend (Team Nummer)

## Kom igång

```bash
npm install
npm run dev
```

Projektet körs sedan på [http://localhost:3000](http://localhost:3000).

## Uppgiften

### I korthet

Tänk dig ett nummerspel med 50 nummer där man ska välja 10 nummer till en eller flera rader och sedan rätta alla rader och visa vilka nummer man valt som var rätt.

**Tidsuppskattning:** Uppgiften bör ta ungefär **3–4 timmar**. Fokusera på det du hinner göra bra snarare än att försöka hinna med allt.

**_TIPS:_** Läs igenom hela uppgiften först för att få en överblick och se ifall det är något längre fram som kan påverka val av lösning. För inspiration kan du se våra nummerspel på svenskaspel.se.

### Mer information

Det finns en grundstruktur i projektet (se projektfilerna).  
Till att börja med: gör det som behövs på ett så funktionellt och robust sätt som möjligt – fokusera inte på utseende i första hand. Det viktigaste är primärt funktion, men viss visuell tydlighet behövs (t.ex. för att se vilka siffror som går att välja och vad som är valt).

Det är fritt fram att använda internet (dokumentation, forum och liknande). **AI får användas som stöd**. Vi vill att du dokumenterar **var och hur AI har använts** (se “AI-stöd” nedan).

Tänk dig att detta skulle vara en riktig produkt där mycket funktionalitet ska kunna läggas till i efterhand. Vi värderar därför struktur, läsbarhet, rimliga abstraktioner och tydliga gränssnitt.

---

## Tekniska krav (obligatoriskt)

- **Next.js**
- **TypeScript**
- **React**
- **State management** – state ska hanteras med state management-bibliotek. Valfritt vilket, men exempel på lämpliga alternativ är [Redux](https://redux.js.org/), [Zustand](https://zustand-demo.pmnd.rs/) eller [Jotai](https://jotai.org/).
- Valfritt styling-upplägg (CSS Modules, Tailwind, etc.)

### Rekommenderat (ej krav, men uppskattas)

- Enkel men tydlig komponentstruktur och kodstandard
- Enhetstester och/eller UI-tester (t.ex. Jest/Testing Library, Playwright)
- Tillgänglighetsfokus (t.ex. tangentbordsnavigering, semantik, aria-attributes där det behövs)

---

## Funktionella krav

### Att göra

#### 1) UI för nummerbrickan (1–50)

- Visa en “bricka” med nummer **1–50**.
- Det ska vara tydligt vilka nummer som är valbara, valda och avmarkerade.

#### 2) Välja nummer (två sätt)

Implementera följande två sätt att välja nummer:

1. **Manuellt**: klicka på ett nummer på brickan för att välja/avmarkera.
2. **Slumpa**: klicka på “Slumpa nummer” för att slumpa fram en hel rad (10 nummer).

**När ett nummer väljs (oavsett manuellt eller slumpat):**

- Markera numret i brickan
- Lägg till numret i raden – **numren i raden ska alltid vara sorterade**
- Klick på ett valt nummer igen ska avmarkera numret och ta bort det från raden

#### 3) Vidareutveckla slump-funktionaliteten

- Manuellt valda nummer påverkas inte av “Slumpa nummer”, t.ex.:
  - om 2 nummer har valts manuellt, så slumpas bara de övriga 8 numren
  - om 3 nummer har valts manuellt och övriga 7 redan har slumpats fram tas de 7 slumpade numren bort och 7 nya nummer slumpas fram
  - om 10 nummer har valts **manuellt** inaktiveras “Slumpa nummer”-knappen

#### 4) Hantera flera rader

- Användaren skall kunna lägga till fler rader (t.ex. via en "Lägg till rad"-knapp).
- Lagda rader presenteras i en lista **under spelbrickan**.
- Efter att en rad lagts till nollställs brickan så att användaren kan påbörja en ny rad.
- Klick på en redan lagd rad ska **aktivera den raden i spelbrickan** igen, så att användaren kan redigera den (ändra nummer, slumpa om osv.).
- Varje lagd rad ska ha en **"Ta bort"-knapp** bredvid sig som raderar raden.
- Det ska gå att lägga till så man har upp till (max) 5 rader.

#### 5) Rättning

- Knappen "Rätta mina rader" aktiveras först när det finns **minst en lagd rad med 10 nummer**.
- Vid klick på "Rätta mina rader":
  - Ta bort/dölj brickan
  - Hämta "rätt rad" från en `getCorrectRow`-funktion
    - Mocka ett API-anrop (t.ex. en async-funktion med liten fördröjning) som returnerar 10 slumpmässiga nummer i intervallet 1–50
    - Rätt rad ska genereras en gång per rättning (dvs. resultatet kan variera mellan olika rättningar, men ska vara stabilt inom en och samma)
  - Rader som ej har 10 markeringar skall ej rättas.
  - **Alla lagda rader rättas mot samma rätta rad.** Markera de nummer i varje rad som även finns i rätt rad.
  - Visa ett tydligt resultat per rad (t.ex. antal rätt).
  - Det ska finnas möjlighet att **starta om** (t.ex. en "Spela igen"-knapp) så att användaren kan göra en ny omgång

---

## Icke-funktionella krav (vad vi tittar på)

Vi tittar särskilt på:

- **Kodkvalitet och struktur** (läsbarhet, namngivning, rimliga abstraktioner, komponentgränser)
- **TypeScript** (tydliga typer, bra domänmodeller)
- **Next.js-användning** (rimlig projektstruktur, tydlig separation mellan UI/logic, etc.)
- **Tillgänglighet** (grundläggande semantik, fokus/tangentbord där rimligt)
- **State management** (genomtänkt val och användning av state management-bibliotek)
- **Prestanda/robusthet** (undvik onödiga rerenders, stabil state-hantering, deterministiska funktioner)

---

## Leverans

- Lämna in som en länk till GitHub repo eller zip-fil.
- Inkludera instruktioner för hur vi kör projektet lokalt.
- Fyll i sektionen **"Mina anteckningar"** längst ner i denna fil.

### AI-stöd

AI-verktyg (t.ex. Copilot, ChatGPT, Claude) får användas men bör dokumenteras.

---

## Mina anteckningar

Jag har inte gjort någora förändringar i hur man kör projektet men för att komma till spelet så måste man gå till [http://localhost:3000/Game](http://localhost:3000/Game). Jag la till playwrigt-tester och de körs när dev är igång med hjälp av npm run test.

Det var ett kul och, för mig, lärorikt projekt. Det var en del klurigare delar och vissa saker var enklare än vad jag själv kanske tänkte mig från början.
Jag har använt (och bråkat med) AI, både microsofts copilot på datorn och githubs copilot i vs-code som automatiskt vill hjälpa till när man skriver (ibland inte så hjälpsam dock...)
Jag la lite mer tid än vad som stod i uppgiften för jag ville ta tillfället i akt och lära mig lite mer när jag ändå gjorde projektet och kolla lite mer på vad som anses vara best practice i React. Tänkandet skiljer sig lite från Vue och vissa saker som är förbjudna i Vue är hur man gör saker i React och tvärt om. Men mycket kändes bekant från när jag jobbat med React tidigare och copilot i VS code hjälpte ju lite med viss syntax.

### Vad gick bra?

Jag är nöjd med att jag fick ihop en så användbar lösning som jag fick, det var ju trots allt ett tag sedan jag jobbade med React. Jag tycker att mycket av kodstrukturen ändå kanns bra och överskådlig (finns förbättringspotesional, absolut) men jag tror det ändå är ganska lätt för någon annan att ta vid och vidareutveckla appen. Eller för mig själv att göra det.

### Vad gick mindre bra?

Det var lite bråkigt för mig med storen, i Vue används den inte i samma utsträckning som i React då det inte "behövs" på samma sätt. Jag är van att mest använda den för tillexempel behörighet och användardata. Plus att storen jag jobbat med i vue nog är lite mer Redux än zustand. När jag väl kom in i det så känns zustand ändå ganska straightforward. Anledningen att jag anser att detta gick mindre bra var för att jag tog en del hjälp av AI här och då blev storen inte så bra från början och jag fick göra om en del när jag kom till att lägga till flera rader och hur man skulle hantera nummrena iom detta. Jag tror att lösningen till slut ändå blev ganska bra.

### Vad var den största utmaningen?

Att lägga till och ta bort rader på ett vettigt och inte överjobbat sätt. AI var halvbra som hjälpmedel här, den ville att jag skulle göra lite väl avnacerade lösningar men jag hittade sen ett sätt som jag tyckte funkade bra och som är tydligt. Jag tror att jag kanske tänkte i för krångliga banor från början.

### Vad skulle du göra om du hade mer tid?

Mer tester, nu la jag till väldigt enkla tester i Playwright för det inte skulle dra ut så mycket på tiden så fler playwright-tester och några kompleterande unit-tester. Jag skulle nog även splitta upp storen och förfina Page:en lite, den känns lite stor och rörig. Skulle dela upp den i ett par komponenter till tror jag.
Sen är den ju inte så vacker så där skulle jag fixa till mer. Några knappar inte disablas när de borde, vilket jag också skulle fixat. Man kanske tex inte ska kunna rätta en rad om det inte finns något att rätta.
Sen hade jag även sett över tillgängligheten, jag tror den är relativt bra för jag använde rätt semantik så mycket jag kunde och försökte fixa det där jag inte kunde göra det. Jag la dock inte någon större tid på detta så jag har förmodligen missat något.

### Skulle du gjort något annorlunda om du fick börja om?

Det hade jag nog aboslut, jag tänker framförallt när det gäller storen, jag hade forfarnde valt zustand men jag hade tänkt igenom det där med raderna redan från start. Jag förlitade mig lite för mycket på AI just där då jag ville komma igång snabbt. Nu har jag lite mer koll känner jag själv så jag hade kunnat komma igång på ett helt annat sätt nu utan AI. Sen finns det alltid småsaker som man tänker att man kunnat gjort bättre/annorlunda. Jag hade ju gärna fått in lite mer tester men jag valde att prioritera att få till en så färdig produkt som möjligt på de timmarna jag hade på mig.
