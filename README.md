# Overordnet oversigt 
Liste over alle gruppemedlemmer – med fulde navn og github brugernavn 

## Frederik Engel Melin Melgaard Madsen 

## Dayan Abdullahpour Vafai 

## Persian Moradi 

### Projektets navn 
#### Sportsklub 

#### Projekttype: CRM-system  

Screenshot af den kørende frontend.

# Frontend

![Screenshotaffrontend](./docs/images/frontend.png)

Lidt længere beskrivelse af projektets formål og anvendelse – fx typiske brugsscenarier. 
Vores sportsklub er et CRM-system bygget og designet til en sportsklub der har flere hold, sportsgrene og faciliteter. Den primære grund til vi har valgt at bygge et CRM-system til en sportsklub er, fordi vi finder sport interessant og ser et generelt problem i klub håndtering i flere sportsgrene. 

Brugerscenariet er f.eks. at der i sportsklubben skal oprettes et nyt hold da u10 piger fodboldholdet allerede er fyldt, men grunden efterspørgslen på u10 piger fodbold er steget markant, skal klubben nu oprette et nyt u10 piger fodboldhold (2), hvor de både skal kunne oprette medlemmer, tilføje medlemmer eller flytte medlemmer dertil. 


## Beskrivelse af hvordan man kan få en lokal udgave af frontenden til at udvikle på – connecte den til backenden, og få den op at køre.


Når github repositoriet bliver clonet/downloadet ned og åbent i VS-code skal der køres: 

cd frontend 
npm install 
npm run dev (for at kører serveren) 
Åbn adressen Vite skriver, typisk http://localhost:5173. Frontend kalder http://localhost:3000, så backend skal køre først. 

 
## Komponenthieraki 
```
frontend/
── src/
    ── components/
        ── common/
            ── ConfirmDialog.jsx
            ── ErrorMessage.jsx
            ── LoadingSpinner.css
            ── LoadingSpinner.jsx
            ── SearchFilterBar.jsx
            ── Select.jsx
            ── SuccessMessage.jsx
        ── dashboard/
            ── StatCard.jsx
            ── UpcommingTrainings.jsx
        ── layout/
            ── Layout.jsx
            ── Navbar.jsx
        ── members/
            ── MemberForm.jsx
            ── MemberInfo.jsx
            ── MemberRow.jsx
            ── MemberTable.jsx
            ── MemberTeams.jsx
        ── teams/
            ── AddMemberToTeam.jsx
            ── CapacityBar.jsx
            ── TeamCard.jsx
            ── TeamForm.jsx
            ── TeamInfo.jsx
            ── TeamList.jsx
            ── TeamMemberList.jsx
        ── trainings/
            ── TrainingForm.jsx
            ── TrainingList.jsx
```
## Wireframes

Wireframes er udarbejdet for at visualisere applikationens
brugergrænseflade, navigation og funktionalitet inden implementeringen.

### Dashboard

![Dashboard](./docs/wireframes/dashboard.jpg)

### Holdadministration

#### Holdoversigt
![Holdoversigt](./docs/wireframes/hold-oversigt.jpg)

#### Holddetaljer
![Holddetaljer](./docs/wireframes/hold-detaljer.jpg)

#### Opret hold
![Opret hold](./docs/wireframes/opret-hold.jpg)

#### Rediger hold
![Rediger hold](./docs/wireframes/rediger-hold.jpg)

### Medlemsadministration

#### Medlemsoversigt
![Medlemsoversigt](./docs/wireframes/medlemmer-oversigt.jpg)

#### Medlemsdetaljer
![Medlemsdetaljer](./docs/wireframes/medlem-detaljer.jpg)

#### Opret medlem
![Opret medlem](./docs/wireframes/opret-medlem.jpg)

#### Rediger medlem
![Rediger medlem](./docs/wireframes/rediger-medlem.jpg)

### Træningsadministration

#### Træningsoversigt
![Træningsoversigt](./docs/wireframes/traenings-oversigt.jpg)

#### Opret træning
![Opret træning](./docs/wireframes/opret-traening.jpg)

### Genbrugelige komponenter

![Komponenter](./docs/wireframes/komponenter.jpg)

 
# Backend 
## Beskrivelse af hvordan man kan få en lokal udgave af backenden til at udvikle på connecte den til databasen, og få den op at køre.  Herunder, beskrivelse af hvad. env filen skal indeholde 

Når github repositoriet bliver clonet/downloadet ned og åbent i VS-code skal der køres: 

cd backend 
npm install 
cp env.example .env 
npm run dev (for at kører serveren) 
Arkitektur 
Overordnet arkitekturbeskrivelse, mappe-struktur, navngivning, ressource-oversigt 

Backenden er et REST API i Node.js, opdelt i lag: 

Route → Controller → Repository → Database 


## Arkitektur 

Routes: definerer endpoints 
Controllers: håndterer request og response 
Rules: forretningsregler for medlemmer 
Repositories: databasekald 
DTOs: bestemmer formen på data 
Errorhandling: fælles fejlhåndtering 
 

## Mappestruktur: 

Sportshold_fullstack/ 

── api-test/           Test af endpoints for API-test 

── backend/ 

    ── routes/         Definerer endpoints og kalder på controllere 

    ── controllers/    Håndterer både request og response 

    ── rules/          Håndtere regler for medlemmer i brugerflade 

    ── repositories/   Et samlet sted for databasekald  

    ── dtos/           Bestemmer formen på de data, der sendes 

    ── errorhandling/  En fælles fejlhåndtering 

    ── db.js           Vores databaseforbindelse 

    ── server.js       Starter serveren 

    ── .env.example    Skabelon for vores api opsætning med databasen 

└── database/           Databasefiler 

  

## Navngivning 

Lagfiler: ressource.lag.js, fx member.controller.js 
Regler og hjælpefiler: camelCase, fx memberRules.js 
Klasser: PascalCase, fx HTTPError.js 
Mapper: små bogstaver, fx controllers 
Endpoints: engelsk flertal, fx /members 
 

## Ressourcer

- **Medlemmer:** `/members`
- **Trænere:** `/coaches`
- **Hold:** `/teams`
- **Sportsgrene:** `/sports`
- **Træninger:** `/trainings`
- **Faciliteter:** `/facilities`

Alle ressourcer har de samme fem endpoints, her vist med `/members`:

- `GET /members`: hent alle
- `GET /members/:id`: hent én
- `POST /members`: opret
- `PUT /members/:id`: opdater
- `DELETE /members/:id`: slet
 



# Pseudokode 

Pseudokode eller lignende for service-funktioner – ikke standard CRUD-operationer, men dem der er særlige i applikationen her. 

## 1. FUNCTION getEligibleMembers(teamId) 
Find holdets id fra requesten 
 
Hent holdet fra databasen 
 
Hvis holdet ikke eksisterer: 
Returner 404 
 
Hent alle medlemmer fra databasen 
 
Hent id'erne på medlemmer, der allerede er på holdet 
 
Opret en tom liste over relevante medlemmer 
 
Gennemgå alle medlemmer: 
 
Hvis medlemmet ikke allerede er på holdet: 
Kontroller alder og køn med checkMemberFitsTeam 
 
Hvis medlemmet opfylder kravene: 
Tilføj medlemmet til listen 
 
Ellers: 
Frasorter medlemmet 
 
Lav listen om til JSON 
 
Returner listen med statuskode 200 

## 2. FUNCTION checkMemberFitsTeam(member, team) 
Modtag et medlem og et hold 
 
Hvis holdet ikke er et mixhold: 
 
Hvis medlemmets køn ikke matcher holdets køn: 
Returner fejl 409 
 
Beregn medlemmets alder ud fra sæsonår og fødselsår 
 
Find holdets minimums- og maksimumsalder 
 
Hvis aldersgruppen ikke eksisterer: 
Returner fejl 409 
 
Hvis medlemmets alder er under minimumsalderen 
eller over maksimumsalderen: 
Returner fejl 409 
 
Ellers: 
Godkend medlemmet 

## 3. FUNCTION checkTeamReferences(teamData, teamId) 
Modtag holdets oplysninger og id 
 
Kontroller om sportsgrenen eksisterer 
 
Hvis sportsgrenen ikke eksisterer: 
Returner 404 
 
Hent træneren fra databasen 
 
Hvis træneren ikke eksisterer: 
Returner 404 
 
Hvis trænerens sportsgren ikke matcher holdets sportsgren: 
Returner 409 
 
Hvis holdet allerede eksisterer: 
Hent eksisterende holdmedlemmers id'er 
 
Ellers: 
Opret en tom liste 
 
Hvis der ikke er sendt en ny medlemsliste: 
Behold eksisterende medlemmer 
 
Hvis antallet af medlemmer overstiger holdets kapacitet: 
Returner 400 
 
Find nye medlemmer ved at sammenligne 
den eksisterende og den modtagne medlemsliste 
 
Hvis holdet allerede eksisterer: 
 
Hent holdets eksisterende oplysninger 
 
Hvis holdets aldersgruppe eller kønskrav er ændret: 
Vælg alle tilbageværende medlemmer til validering 
 
Ellers: 
Vælg kun nye medlemmer til validering 
 
Ellers: 
Vælg alle nye medlemmer til validering 
 
Gennemgå de medlemmer, der skal valideres: 
 
Hent medlemmet fra databasen 
 
Hvis medlemmet ikke eksisterer: 
Returner 404 
 
Kontroller alder og køn med checkMemberFitsTeam 
 
Hvis alle kontroller er gennemført: 
Fortsæt med oprettelse eller opdatering af holdet 


## 4, FUNCTION createMember(memberData) 
Hent medlemmets oplysninger fra request body 
 
Kontroller om data er gyldige med DTO 
 
Hvis data ikke er gyldige: 
Afvis requesten 
 
Hent det valgte hold fra databasen 
 
Hvis holdet ikke eksisterer: 
Returner 404 
 
Hent holdets eksisterende medlemmer 
 
Hvis holdets maksimale kapacitet er nået: 
Returner 400 
 
Kontroller alder og køn med checkMemberFitsTeam 
 
Tildel medlemmet holdets sportsgren 
 
Opret medlemmet i members-tabellen 
 
Opret relationen mellem medlemmet og holdet 
i team_members-tabellen 
 
Hent det oprettede medlem inklusive sportsgrene 
 
Lav medlemmet om til JSON 
 
Returner medlemmet med statuskode 201 

 

## 5. FUNCTION coachIsBusy(coachId, teamId) 
Modtag trænerens id og holdets id 
 
Find alle træninger for det valgte hold 
 
Find alle træninger for trænerens øvrige hold 
 
Sammenlign træningstiderne for det valgte hold 
med trænerens eksisterende træningstider 
 
Hvis mindst to træninger overlapper: 
Returner true 
 
Ellers: 
Returner false 

 

## 6. FUNCTION findDoubleBooking(training, ignoreId = 0) 
Modtag oplysningerne om træningen 
og eventuelt id'et på træningen, der redigeres 
 
Find træneren for det valgte hold 
 
Undersøg eksisterende træninger i databasen 
 
Hvis en træning redigeres: 
Udelad træningen fra kontrollen 
 
Kontroller om eksisterende træningstider overlapper 
den ønskede træningstid 
 
Hvis træningstiderne overlapper: 
 
Kontroller om træningerne har samme facilitet, 
samme hold eller samme træner 
 
Hvis mindst én af disse matcher: 
Returner true 
 
Hvis ingen dobbeltbooking findes: 
Returner false 

 

## 7. FUNCTION getSportsByMemberID(memberId) 
Modtag medlemmets id 
 
Find medlemmets holdtilknytninger i team_members 
 
Lav et JOIN mellem team_members og teams 
 
Lav et JOIN mellem teams og sports 
 
Find navnene på de sportsgrene, 
som medlemmet dyrker gennem sine hold 
 
Fjern eventuelle dubletter 
 
Sorter sportsgrenene alfabetisk 
 
Returner en liste med sportsgrenenes navne 

 

## 8. FUNCTION updateMember(memberId, memberData)  
Find medlemmets id fra requesten 
 
Hent de nye oplysninger fra request body 
 
Kontroller om data er gyldige med DTO 
 
Hvis data ikke er gyldige: 
Afvis requesten 
Hent det eksisterende medlem fra databasen 
 
Hvis medlemmet ikke eksisterer: 
Returner 404 
 
Hent alle hold, som medlemmet er tilknyttet 
 
Gennemgå alle hold: 
 
Kontroller om medlemmets nye oplysninger 
stadig opfylder holdets alders- og kønskrav 
med checkMemberFitsTeam 
 
Hvis kravene ikke er opfyldt: 
Returner fejl 409 
 
Opdater medlemmets oplysninger i databasen 
 
Hent det opdaterede medlem 
 
Lav medlemmet om til JSON 
 
Returner medlemmet med statuskode 200 


# Endpoints
API-beskrivelse – oversigt over alle endpoints med method og route 
Ressource 
Method 
Route 
Beskrivelse 
Coaches 
GET 
/coaches 
Hent alle trænere 
 
GET 
/coaches/:id 
Hent én træner 
 
POST 
/coaches 
Opret træner 
 
PUT 
/coaches/:id 
Opdater træner 
 
DELETE 
/coaches/:id 
Slet træner 
Facilities 
GET 
/facilities 
Hent alle anlæg 
 
GET 
/facilities/:id 
Hent ét anlæg 
 
POST 
/facilities 
Opret anlæg 
 
PUT 
/facilities/:id 
Opdater anlæg 
 
DELETE 
/facilities/:id 
Slet anlæg 
Members 
GET 
/members 
Hent alle medlemmer 
 
GET 
/members/:id 
Hent ét medlem 
 
POST 
/members 
Opret medlem 
 
PUT 
/members/:id 
Opdater medlem 
 
DELETE 
/members/:id 
Slet medlem 
Sports 
GET 
/sports 
Hent alle sportsgrene 
 
GET 
/sports/:id 
Hent én sportsgren 
 
POST 
/sports 
Opret sportsgren 
 
PUT 
/sports/:id 
Opdater sportsgren 
 
DELETE 
/sports/:id 
Slet sportsgren 
Teams 
GET 
/teams 
Hent alle hold 
 
GET 
/teams/:id 
Hent ét hold 
 
GET 
/teams/:id/eligible-members 
Hent medlemmer, der kan tilføjes til holdet 
 
POST 
/teams 
Opret hold 
 
PUT 
/teams/:id 
Opdater hold 
 
DELETE 
/teams/:id 
Slet hold 
Trainings 
GET 
/trainings 
Hent alle træninger 
 
GET 
/trainings/:id 
Hent én træning 
 
POST 
/trainings 
Opret træning 
 
PUT 
/trainings/:id 
Opdater træning 
 
DELETE 
/trainings/:id 
Slet træning 
 

# Database 

## Beskrivelse af opsætningen for en lokal database 
Åben en ny query tool i pgadmin4 tryk på mappen ikonet og åbenbackuppen og kør den så vil hele databasen med reglerne, tabellerne m.v. komme ind. Dernæst åben .env og ret PGDATABASE, PGUSER og PGPASSWORD, så de passer til de korrekte navne. Start derefter serveren: 

PGDATABASE: sportsklub 
PGUSER: hvilken bruger jeres database kører på f.eks. (postgres) 
PGPASSWORD: jeres kode til den database bruger. F.eks. (databasekode123) 
Backenden kan nu startes som vist hvordan i steppet oppe under backend sektionen, den startes med npm run dev. 

## Komplet E/R-diagram 
Angivelse af keys, datatyper og størrelser på alle felter i alle tabeller

![ER-diagram](./docs/images/erdiagram.png)
 
