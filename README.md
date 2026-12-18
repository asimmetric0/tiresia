# Tiresia

App di astrologia gratuita in italiano. Ha un'estetica massimalista: punto croce, piastrelle medievali, tartan e ferro battuto.

## Cosa fa

- **Oggi**: l'oroscopo personale del giorno, con frase guida, Sì/No, le cinque "stanze" (amore, lavoro, mente, corpo, radici) e i transiti che toccano il tuo tema natale.
- **Tema**: il tema natale con la ruota, lo zodiaco a piastrelle, gli equilibri di elementi e modalità, le letture pianeta per pianeta, le dodici case e la griglia degli aspetti.
- **Affinità**: la sinastria con le persone che aggiungi, con punteggi per area e fili che vi legano.
- **Il cielo**: le posizioni planetarie di adesso, i moti retrogradi, gli ingressi della Luna e un calendario di sei settimane (lunazioni, ingressi, stazioni, eclissi).
- **Profilo**: i tuoi dati di nascita. Restano nel tuo spazio, oppure nel `localStorage` del browser.

Tutti i calcoli si fanno nel browser:
- zodiaco tropicale sull'eclittica vera della data;
- case Placidus, con Porfirio oltre i 66° di latitudine;
- nodo medio e Parte di Fortuna;
- fusi orari storici per le date di nascita passate.

## Struttura

```
index.html        pagina e viste (#oggi, #tema, #affinita, #cielo, #profilo)
css/stile.css     stile e motivi decorativi
js/motore.js      motore astronomico: tema, transiti, aspetti, case, calendario
js/testi.js       testi originali in italiano
js/ricamo.js      glifi, motivi a punto croce, ruota del tema, fregi
js/piastrelle.js  piastrelle, tartan, grana, stelle, cancelli
js/app.js         logica dell'app e rendering
cities.json       circa 7.500 città con coordinate e fuso orario
```

## Avvio in locale

La pagina carica `cities.json` con `fetch`, quindi va servita da un server, non aperta come file:

```sh
python3 -m http.server 8000
# poi apri http://localhost:8000
```

L'app è nata come artifact di Claude. Fuori da quell'ambiente:
- profilo e amici si salvano solo nel `localStorage` del browser;
- l'oracolo "Chiedi alle stelle" resta nascosto.

## Crediti

- Calcoli astronomici: [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT), caricato da jsDelivr.
- Città e fusi orari: [city-timezones](https://github.com/kevinroberts/city-timezones) (MIT), con circa 250 comuni italiani aggiunti a mano.
- Caratteri: Google Fonts.
- Tutti i testi astrologici sono originali.
