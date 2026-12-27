// Elenco delle parole del gioco.
// - Una coppia per riga: parola / parola simile. Il gioco ne sceglie una a caso come segreta.
// - Si può scrivere anche una parola sola: non uscirà nella modalità "Una parola simile".
// - Per una nuova categoria, copiate un blocco intero e cambiate nome e parole.
// - Non usate il carattere ` (accento grave) dentro le parole.
const PAROLE = {

"Cibo": `
Pizza / Focaccia
Lasagne / Cannelloni
Tiramisù / Zuppa inglese
Gelato / Granita
Carbonara / Amatriciana
Hamburger / Hot dog
Arancino / Supplì
Mozzarella / Burrata
Cioccolato / Nutella
Panettone / Pandoro
Risotto / Paella
Cornetto / Bombolone
Patatine fritte / Crocchette
Sushi / Sashimi
Anguria / Melone
Limone / Arancia
Caffè / Tè
Birra / Vino
Miele / Marmellata
Popcorn / Noccioline
Polenta / Purè
Torta / Crostata
`,

"Animali": `
Cane / Lupo
Gatto / Lince
Leone / Tigre
Cavallo / Zebra
Delfino / Squalo
Pinguino / Foca
Rana / Rospo
Ape / Vespa
Coniglio / Lepre
Coccodrillo / Iguana
Elefante / Ippopotamo
Gallina / Tacchino
Pecora / Capra
Topo / Criceto
Polpo / Medusa
Aquila / Gufo
Farfalla / Libellula
Tartaruga / Lumaca
Scimmia / Gorilla
Giraffa / Cammello
Serpente / Lombrico
Orso / Panda
`,

"Luoghi": `
Spiaggia / Piscina
Montagna / Collina
Ospedale / Farmacia
Scuola / Università
Cinema / Teatro
Supermercato / Mercato
Aeroporto / Stazione
Palestra / Stadio
Ristorante / Pizzeria
Hotel / Campeggio
Castello / Museo
Biblioteca / Libreria
Bosco / Giungla
Deserto / Savana
Discoteca / Karaoke
Chiesa / Cimitero
Zoo / Circo
Ascensore / Scale
Isola / Nave da crociera
Bar / Gelateria
Prigione / Caserma
Fattoria / Agriturismo
`,

"Oggetti": `
Ombrello / Impermeabile
Telefono / Tablet
Orologio / Sveglia
Forchetta / Cucchiaio
Divano / Poltrona
Lampada / Candela
Specchio / Finestra
Zaino / Valigia
Penna / Matita
Chiave / Lucchetto
Letto / Amaca
Spazzolino / Pettine
Frigorifero / Congelatore
Occhiali / Binocolo
Forbici / Coltello
Cuscino / Coperta
Martello / Cacciavite
Scopa / Aspirapolvere
Libro / Rivista
Portafoglio / Borsa
Tazza / Bicchiere
Televisore / Proiettore
`,

"Lavori": `
Medico / Infermiere
Cuoco / Pizzaiolo
Pompiere / Poliziotto
Insegnante / Bidello
Pilota / Astronauta
Attore / Regista
Barbiere / Estetista
Avvocato / Giudice
Muratore / Architetto
Idraulico / Elettricista
Cantante / Ballerino
Contadino / Giardiniere
Cameriere / Barista
Giornalista / Scrittore
Veterinario / Dentista
Tassista / Autista di autobus
Postino / Corriere
Mago / Clown
Bagnino / Pescatore
Sarto / Calzolaio
`,

"Sport e tempo libero": `
Calcio / Rugby
Tennis / Ping pong
Basket / Pallavolo
Nuoto / Pallanuoto
Sci / Snowboard
Ciclismo / Motociclismo
Boxe / Karate
Golf / Biliardo
Scacchi / Dama
Yoga / Pilates
Pesca / Caccia
Danza classica / Pattinaggio
Bowling / Bocce
Surf / Vela
Arrampicata / Escursionismo
Tombola / Lotteria
Briscola / Scopa
Nascondino / Mosca cieca
Karaoke / Concerto
Puzzle / Cruciverba
Videogioco / Flipper
Maratona / Staffetta
`,

"Feste e occasioni": `
Natale / Capodanno
Pasqua / Pasquetta
Carnevale / Halloween
Compleanno / Laurea
Matrimonio / Battesimo
San Valentino / Anniversario
Ferragosto / Vacanze estive
Babbo Natale / Befana
Presepe / Albero di Natale
Fuochi d'artificio / Coriandoli
Regalo / Sorpresa
Brindisi / Discorso
Grigliata / Picnic
Addio al celibato / Festa a sorpresa
Uovo di Pasqua / Calza della Befana
Renna / Slitta
Colomba / Panettone
Stella cometa / Ghirlanda
`,

"Natura e viaggi": `
Sole / Luna
Pioggia / Neve
Vulcano / Terremoto
Mare / Lago
Fiume / Cascata
Arcobaleno / Tramonto
Aereo / Elicottero
Treno / Metropolitana
Automobile / Camion
Bicicletta / Monopattino
Barca / Canoa
Rosa / Tulipano
Quercia / Pino
Fulmine / Tuono
Tenda / Camper
Passaporto / Carta d'identità
Mappa / Bussola
Nuvola / Nebbia
Stella / Pianeta
Cactus / Palma
`,

"Fantasia": `
Vampiro / Zombie
Drago / Dinosauro
Strega / Fata
Fantasma / Mummia
Sirena / Unicorno
Pirata / Corsaro
Re / Imperatore
Principessa / Regina
Robot / Alieno
Cavaliere / Samurai
Supereroe / Ninja
Gigante / Ciclope
Folletto / Gnomo
Lupo mannaro / Orco
Macchina del tempo / Teletrasporto
Bacchetta magica / Pozione
Tappeto volante / Mongolfiera
Tesoro / Lampada magica
`,

};
