# Impostore

Web app in italiano per il gioco dell'impostore: da 3 a 16 giocatori, tutti sullo stesso telefono.

## Gioca subito

**https://edelweiss07.github.io/Impostore/**

È il link da condividere: si apre dal browser del telefono, senza account e senza installare nulla.

## Come si gioca

1. Inserite i nomi e scegliete impostori, categorie, indizio e tempo.
2. Passatevi il telefono: ognuno tiene premuta la carta per vedere il suo ruolo e la sua parola.
3. A turno dite una parola collegata a quella segreta. L'impostore non la conosce e deve bluffare.
4. Votate un sospetto. Se era innocente si continua, e il timer riprende da dove si era fermato.
5. Gli impostori vincono quando sono tanti quanti gli innocenti. L'ultimo impostore scoperto può ancora vincere indovinando la parola.

Punti: 1 a ogni innocente se vince il gruppo, 2 a ogni impostore se vincono gli impostori.

## Avvio

Aprite `index.html` in un browser: non c'è nulla da installare o compilare.

Il sito è pubblicato con GitHub Pages dal branch `main`. Per pubblicare una propria copia: Settings → Pages → Deploy from a branch → `main`, cartella `/ (root)`.

## Modificare le parole

Le parole sono in `parole.js`, divise per categoria, una coppia per riga:

```
Pizza / Focaccia
```

Per aggiungere una categoria, copiate un blocco intero e cambiate nome e parole. Il file `parole.js` deve stare nella stessa cartella di `index.html`.

Si possono anche aggiungere parole proprie dall'app, con la categoria "Parole vostre".

## Dati

Nomi, punti e partita in corso restano nel browser (`localStorage`). L'unica risorsa esterna sono i caratteri di Google Fonts.
