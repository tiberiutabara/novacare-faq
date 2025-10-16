# FAQ Accordion Novacare

## Innhold

1. [Oversikt](#oversikt)
2. [Teknologier](#teknologier)  
3. [Installasjon](#installasjon)  
4. [Oppstart](#oppstart)  

---

## Oversikt

Dette er en FAQ side kodeoppgave for Novacare. Prosjektet bruker GraphQL med Apollo Client for datafetching, og Shadcn UI for et minimalistisk design. Prosjektet er bygget med Vite og skrevet i React/ TypeScript.

Nøkkelfunksjoner:

- FAQ vist i et trekkspill for å vise og skjule svar.  
- Dynamisk innhold hentet fra Contentful via GraphQL.  
- Minimalistisk UI med ShadcnUI.  

---

## Teknologier

- **GraphQL** 
- **Apollo Client**  
- **Shadcn UI** 
- **Tailwind CSS** 
- **Vite**
- **ReactJS**
- **TypeScript** 

---

## Installasjon

1. Klon repository:

```bash
git clone https://github.com/tiberiutabara/novacare-faq.git
cd novacare-faq
```

2. Installer dependencies:

```bash
npm install
```

3. Opprett en `.env`-fil i rotmappen og legg inn følgende:

```env
VITE_CONTENTFUL_SPACE=q0fnx0gj00da
VITE_CONTENTFUL_ENV=master
VITE_CONTENTFUL_TOKEN=nlYde6hGa_MS0B0Ip1pMMQFGs0icI_ntabFjMhrjaUw
```

Disse er nødvendige for å hente innhold fra Contentfuls GraphQL API.

## Oppstart

1. Start lokale serveren:

```bash
npm run dev
```

2. Åpne nettleseren og gå til:
   
http://localhost:5173

---

