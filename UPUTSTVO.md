# Bojić Šlep Služba

## Pregled i objavljivanje

Raspakujte ZIP i otvorite index.html za lokalni pregled. Za rad veza ka WhatsApp-u, mapi i društvenim mrežama potreban je internet. Sistemska stranica 404 predviđena je za rad na serveru.

Na Vercel postavite sadržaj raspakovane fascikle tako da index.html i vercel.json budu u osnovnom direktorijumu. Nije potrebna komanda za build. Stranice su statički HTML, CSS i JavaScript.

Pre objave proverite broj telefona, adresu i radno vreme preuzete sa prethodnog sajta. U politici privatnosti ranije je stajala interna napomena za unos PIB-a i matičnog broja. Proverite koje podatke firme treba dopuniti u politika-privatnosti/index.html. Ta napomena je uklonjena sa javne stranice.

## Ponuda vozila

Unosite samo proverene podatke u assets/js/vozila.js. Bez vozila ostavite window.CARS = []; i prikazaće se poruka da trenutno nema vozila u ponudi.

Za novo vozilo dodajte objekat unutar uglastih zagrada. Ovo je šablon za popunjavanje, bez podataka o stvarnom vozilu.

```js
{
  id: "",         // jedinstvena, trajna oznaka bez razmaka, npr. interni broj oglasa
  marka: "",
  model: "",
  godiste: null,  // broj
  km: null,       // broj kilometara
  cena: null,     // ceo broj u evrima ili null za cenu na upit
  gorivo: "",
  menjac: "",
  karoserija: "",
  snaga: "",      // uključite jedinicu
  lokacija: "",
  opis: "",
  slike: []       // niz putanja do fotografija
}
```

1. Popunite id, marku, model, godište, kilometražu, gorivo i menjač. Brojeve upišite bez navodnika, tačaka, razmaka ili jedinica. Za isto gorivo i menjač uvek koristite isti naziv.
2. Fotografije smestite u images/vozila/ i putanje navedite redom, na primer slike: ["/images/vozila/prednja.webp", "/images/vozila/bocna.webp"]. Prva slika je naslovna. Preporučujemo WebP, približno 1.400 px po dužoj strani. Svakom vozilu dodelite zasebna imena datoteka.
3. Više objekata odvojite zarezom. Za izmenu promenite podatke u odgovarajućem objektu. Zadržite isti id da bi postojeći linkovi i dalje radili. Za uklanjanje obrišite ceo objekat i zarez iza njega.
4. Sačuvajte datoteku kao UTF-8, osvežite stranicu i ponovo objavite sajt. Proverite ponudu, fotografije i vezu do detalja. Ako menjate fotografiju, koristite novo ime datoteke zbog keširanja.

## Slike i video

Početna stranica koristi images/video-01.mp4 i naslovnu sliku images/cover.webp. Pri zameni koristite horizontalni MP4 (H.264) i odgovarajući WebP kadar. Promenite i putanje u index.html ako koristite nove nazive.

Poslovne fotografije img-XX.webp koriste varijante -320.webp i -640.webp. Kada menjate fotografiju, zamenite sve tri veličine ili ažurirajte src i srcset na stranicama koje je koriste.

## Upiti

Obrasci pripremaju tekst poruke. Posetilac je šalje u WhatsApp-u i tamo može ručno priložiti fotografije. Sajt nema serversku bazu upita. Za promenu broja proverite sve HTML datoteke i assets/js/main.js i assets/js/catalog.js.


## Prikaz na telefonu i računaru

Na telefonu srednje dugme u donjem meniju otvara sve stranice. Na stranicama sa otvorenim obrascem meni je ispod sadržaja kako ne bi prekrivao polja. Na računaru su sve stranice dostupne u zaglavlju.

Za uvećanje fotografije na stranici Šlep služba dodirnite je ili pritisnite Enter. Fotografije možete listati prevlačenjem ili strelicama na tastaturi. Taster Escape zatvara prikaz.

Naslovna fotografija šlep službe na početnoj stranici je img-04.webp. Pri zameni proverite kadar na oba ekrana. Video se ne pokreće automatski ako je uključeno smanjeno kretanje ili ako pregledač prijavi režim uštede podataka ili sporu 2G vezu.

## Mistek Digital Web

Kada sajt bude objavljen, u assets/js/main.js unesite punu adresu sa https:// između navodnika u redu const mistekURL = ''; i ponovo objavite izmenjeni fajl. Naziv u podnožju svih stranica tada postaje veza. Dok je adresa prazna, prikazuje se samo tekst.
