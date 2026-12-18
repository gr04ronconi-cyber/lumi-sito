// Dati del menù Uvapane (copiati dal menù stampato "Percorsi d'Inverno" e dalla carta dei vini).
// Per aggiornare un prezzo o un piatto basta cambiare questo file.
window.MENU = {
  locale: {
    nome: "Uvapane",
    sottotitolo: "Sapori di orto e di mare",
    stagione: "Percorsi d'Inverno",
    indirizzo: "Via Santa Maria, 54 – 00048 Nettuno (RM)",
    telefono: "+39 371 316 0452",
    whatsapp: "393713160452",
    sito: "www.uvapane.it",
    social: "@uvapane",
    orari: [
      ["Lun, Mar, Gio", "18:00 – 24:00"],
      ["Ven, Sab, Dom", "12:00 – 15:00 · 18:00 – 24:00"],
      ["Mercoledì", "Chiuso"]
    ]
  },
  sezioni: [
    { id: "antipasti", titolo: "Gli Antipasti", piatti: [
      ["Delizie del mare", "Sette proposte secondo ciò che dona il mare", 40],
      ["Percorsi dell'orto", "Selezione di creme vegetali, sfizi fritti stagionali, degustazione di tre formaggi e padellino con stufato di stagione", 20],
      ["Crudité by Uvapane", "In base al pescato del giorno", 35],
      ["L'ovetto, il broccoletto accappato e il cafone", "Uovo, broccoletto e cialda di pane cafone by Uvapane", 16],
      ["Polpo, zucca e note di rosmarino", "Polpo al rosmarino su crema di zucca", 18],
      ["Soffice di patate allo zafferano", "Ripieno di taleggio fondente", 16],
      ["Crème dell'orto", "Vellutate di stagione con carciofo, zucca, pane e cous cous", 15]
    ]},
    { id: "primi", titolo: "Primi piatti", piatti: [
      ["Minestra di nonna Carmelina", "Minestra cremosa con carciofi, stracciatella d'uovo e tubetti", 18],
      ["Pacchero in crema al lime e tartare di gambero rosa", "", 18],
      ["Il tagliolino | la zucca | il baccalà", "", 16],
      ["Il tonnarello | la cacio e pepe | la tartare di gambero rosso", "", 18],
      ["Il fusillo | il polpo | il broccoletto", "Fusilli al ragù di polpo, cimette ripassate e scaglie di pecorino", 16],
      ["La linguina | la tartare di scampi | l'uncinato", "", 25]
    ]},
    { id: "secondi", titolo: "Secondi piatti", piatti: [
      ["Fritto di calamaro", "", 18],
      ["Baccalà arrosto, broccoletto ripassato e cialda di polenta", "", 18],
      ["Zuppa zero lische", "", 35],
      ["Pescato grigliato by Uvapane", "Minimo per due persone", 35],
      ["Branzino sfilettato in crosta di patate sabbiate", "", 18]
    ]},
    { id: "contorni", titolo: "Contorni", piatti: [
      ["Broccoletti ripassati", "", 5],
      ["Cimette di broccoletto arrosto", "", 8],
      ["Patate al padellino", "", 5],
      ["Scaloppa di porcino", "", 10],
      ["Insalata di misticanza", "", 5]
    ]},
    { id: "dessert", titolo: "Dessert", nota: "Tutti i dessert 8 €", piatti: [
      ["Caprese di Veronique", "", null],
      ["Lemon Pebbles", "", null],
      ["Bacio al Belvedere", "", null]
    ]},
    { id: "bevande", titolo: "Bevande", piatti: [
      ["Acqua naturale / frizzante", "", 2.5],
      ["Bibite in lattina o bottiglia (33 cl)", "", 3.5],
      ["Birre in bottiglia", "", 5],
      ["Caffè", "", 1.5],
      ["Decaffeinato", "", 2],
      ["Amari e grappe", "", 4],
      ["Liquori tipici", "", 4]
    ]}
  ],
  // [nome, cantina, descrizione, prezzo, tipo]  tipo: b = bianco, r = rosato, s = bollicine
  vini: [
    ["Albana di Romagna", "Albarara", "Albicocca e ginestra, caldo e avvolgente", 25, "b"],
    ["Incrocio Bruni Versus", "Vignamato", "Frutta esotica ed erbe aromatiche, fresco e sapido", 23, "b"],
    ["Moscatello Evoluzione", "Terre d'Abruzzo", "Frutta candita, miele e spezie, ricco e persistente", 35, "b"],
    ["Pecorino Moscatello", "Terre d'Abruzzo", "Sapidità del Pecorino unita ai profumi del Moscatello", 28, "b"],
    ["Verdicchio dei Castelli di Jesi", "Bucci", "Anice, fiori bianchi e mandorle, elegante e strutturato", 35, "b"],
    ["Villa Bianchi Vermentino", "Umani Ronchi", "Floreale e agrumato, media struttura con chiusura sapida", 20, "b"],
    ["Vermentino di Sardegna", "Quartomoro", "Macchia mediterranea e frutta gialla, caldo e avvolgente", 35, "b"],
    ["Sketta Grecanico", "Cantina Marilina", "Leggera macerazione, erbe mediterranee, materico e minerale", 28, "b"],
    ["V 90 Cataratto", "Brugnano", "Agrumi e fiori bianchi, snello, fresco e pulito", 18, "b"],
    ["V90 Grillo", "Brugnano", "Zagara, melone bianco e agrumi, solare e sapido", 18, "b"],
    ["Magia di Rosa", "Ca' du Ferrà", "Rosato ligure, piccoli frutti rossi ed erbe mediterranee", 40, "r"],
    ["Pinot Nero Rosato Buontempo", "La Caladora", "Rosato trentino, lampone e fiori, snello e dal finale pulito", 25, "r"],
    ["Brezza Marina", "Divina Provvidenza", "Delicato, agrumato, leggero, fresco e sapido", 18, "b"],
    ["Cacchione", "Divina Provvidenza", "Autoctono di Nettuno, frutta gialla, iodio e sapidità", 20, "b"],
    ["Caliga Vermentino", "Tenimenti Leone", "Pesca bianca, agrumi, erbe aromatiche e finale minerale", 28, "b"],
    ["Divina Aeris", "Divina Provvidenza", "Frutta matura, sorso morbido, avvolgente e persistente", 25, "b"],
    ["Mare Divino", "Divina Provvidenza", "Agrumi e fiori di campo, fresco e armonico", 20, "b"],
    ["Nephtun", "Muscari e Tomajoli", "Frutta matura, miele e spezie, ricco e caldo", 48, "b"],
    ["Pantastico", "Cantina Bacco", "Fiori bianchi e mela, snello e beverino", 18, "b"],
    ["Valea", "Muscari e Tomajoli", "Minerale ed erbaceo, ottima struttura e lunga persistenza", 48, "b"],
    ["Bonanzole Colline di Levante", "Ca' du Ferrà", "Minerale e salmastro, erbe aromatiche, struttura piena", 40, "b"],
    ["Luccicante Vermentino", "Colline di Levanto", "Agrumi e salsedine, acidità vibrante, finale sapido", 45, "b"],
    ["Pigato Riviera Ligure Ponente", "", "Salvia e frutta bianca, morbido, finale ammandorlato", 30, "b"],
    ["Falanghina dei Campi Flegrei", "La Sibilla", "Vulcanico, ginestra e pietra focaia, acidità vibrante", 45, "b"],
    ["Langhe Arneis Sarot", "Cascina Carlot", "Pesca bianca, pera e nocciola, fresco e armonico", 25, "b"],
    ["Nascetta", "Conterno", "Salvia, rosmarino e agrumi, sapido, strutturato e longevo", 25, "b"],
    ["Friulano", "Bidoli", "Fiori di campo e pera, finale di mandorla amara", 28, "b"],
    ["Pinot Grigio", "Bidoli", "Mela golden, pera e fiori, equilibrato e morbido", 28, "b"],
    ["Ribolla Gialla", "La Boatina", "Agrumato e floreale, agile, acidità tagliente e asciutto", 35, "b"],
    ["Sauvignon Blanc", "Bidoli", "Salvia e pompelmo, fresco e netto", 28, "b"],
    ["Traminer Aromatico", "Bidoli", "Petali di rosa, litchi e spezie, pieno e aromatico", 28, "b"],
    ["Garganera", "Monte Comon", "Frutta bianca e agrumi, leggero e beverino", 20, "b"],
    ["Monte Sei Soave DOC", "", "Vulcanico, fiori bianchi e mandorla, sapido e minerale", 28, "b"],
    ["Champagne Brut Nature", "Larnaudie-Hirault", "Secco e fresco, con bollicine fini e gusto pulito, senza zuccheri aggiunti", 50, "s"],
    ["Champagne Extra Pinot Noir", "Binon-Coquard", "Asciutto e di carattere, dal gusto pieno, ricco e deciso", 50, "s"],
    ["Franciacorta Brut Metodo Classico", "La Valle", "Bollicina italiana fine ed elegante, morbida e con note agrumate", 45, "s"]
  ],
  allergeni: [
    "Cereali contenenti glutine", "Crostacei e prodotti a base di crostacei", "Uova e prodotti a base di uova",
    "Pesce e prodotti a base di pesce", "Arachidi e prodotti a base di arachidi", "Soia e prodotti a base di soia",
    "Latte e prodotti a base di latte", "Frutta a guscio", "Sedano e prodotti a base di sedano",
    "Senape e prodotti a base di senape", "Semi di sesamo e prodotti derivati", "Anidride solforosa e solfiti",
    "Lupini e prodotti a base di lupini", "Molluschi e prodotti a base di molluschi"
  ]
};
