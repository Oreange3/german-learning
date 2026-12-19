/** Common nouns with real genders. Articles below are the standard case forms. */

function n(id, gender, singular, genitive, plural, plDat, en, enPl) {
  return { id, gender, singular, genitive, plural, plDat, en, enPl }
}

export const genderNouns = [
  n('mann', 'm', 'Mann', 'Mannes', 'Männer', 'Männern', 'man', 'men'),
  n('tisch', 'm', 'Tisch', 'Tisches', 'Tische', 'Tischen', 'table', 'tables'),
  n('stuhl', 'm', 'Stuhl', 'Stuhls', 'Stühle', 'Stühlen', 'chair', 'chairs'),
  n('hund', 'm', 'Hund', 'Hundes', 'Hunde', 'Hunden', 'dog', 'dogs'),
  n('tag', 'm', 'Tag', 'Tages', 'Tage', 'Tagen', 'day', 'days'),
  n('apfel', 'm', 'Apfel', 'Apfels', 'Äpfel', 'Äpfeln', 'apple', 'apples'),
  n('baum', 'm', 'Baum', 'Baumes', 'Bäume', 'Bäumen', 'tree', 'trees'),
  n('zug', 'm', 'Zug', 'Zuges', 'Züge', 'Zügen', 'train', 'trains'),
  n('bruder', 'm', 'Bruder', 'Bruders', 'Brüder', 'Brüdern', 'brother', 'brothers'),
  n('vater', 'm', 'Vater', 'Vaters', 'Väter', 'Vätern', 'father', 'fathers'),
  n('loeffel', 'm', 'Löffel', 'Löffels', 'Löffel', 'Löffeln', 'spoon', 'spoons'),
  n('schluessel', 'm', 'Schlüssel', 'Schlüssels', 'Schlüssel', 'Schlüsseln', 'key', 'keys'),
  n('freund', 'm', 'Freund', 'Freundes', 'Freunde', 'Freunden', 'friend', 'friends'),
  n('monat', 'm', 'Monat', 'Monats', 'Monate', 'Monaten', 'month', 'months'),
  n('bahnhof', 'm', 'Bahnhof', 'Bahnhofs', 'Bahnhöfe', 'Bahnhöfen', 'station', 'stations'),
  n('park', 'm', 'Park', 'Parks', 'Parks', 'Parks', 'park', 'parks'),
  n('frau', 'f', 'Frau', 'Frau', 'Frauen', 'Frauen', 'woman', 'women'),
  n('tuer', 'f', 'Tür', 'Tür', 'Türen', 'Türen', 'door', 'doors'),
  n('schule', 'f', 'Schule', 'Schule', 'Schulen', 'Schulen', 'school', 'schools'),
  n('stadt', 'f', 'Stadt', 'Stadt', 'Städte', 'Städten', 'city', 'cities'),
  n('katze', 'f', 'Katze', 'Katze', 'Katzen', 'Katzen', 'cat', 'cats'),
  n('mutter', 'f', 'Mutter', 'Mutter', 'Mütter', 'Müttern', 'mother', 'mothers'),
  n('schwester', 'f', 'Schwester', 'Schwester', 'Schwestern', 'Schwestern', 'sister', 'sisters'),
  n('lampe', 'f', 'Lampe', 'Lampe', 'Lampen', 'Lampen', 'lamp', 'lamps'),
  n('strasse', 'f', 'Straße', 'Straße', 'Straßen', 'Straßen', 'street', 'streets'),
  n('uhr', 'f', 'Uhr', 'Uhr', 'Uhren', 'Uhren', 'clock', 'clocks'),
  n('blume', 'f', 'Blume', 'Blume', 'Blumen', 'Blumen', 'flower', 'flowers'),
  n('tasche', 'f', 'Tasche', 'Tasche', 'Taschen', 'Taschen', 'bag', 'bags'),
  n('frage', 'f', 'Frage', 'Frage', 'Fragen', 'Fragen', 'question', 'questions'),
  n('wohnung', 'f', 'Wohnung', 'Wohnung', 'Wohnungen', 'Wohnungen', 'apartment', 'apartments'),
  n('kind', 'n', 'Kind', 'Kindes', 'Kinder', 'Kindern', 'child', 'children'),
  n('haus', 'n', 'Haus', 'Hauses', 'Häuser', 'Häusern', 'house', 'houses'),
  n('buch', 'n', 'Buch', 'Buches', 'Bücher', 'Büchern', 'book', 'books'),
  n('auto', 'n', 'Auto', 'Autos', 'Autos', 'Autos', 'car', 'cars'),
  n('fenster', 'n', 'Fenster', 'Fensters', 'Fenster', 'Fenstern', 'window', 'windows'),
  n('maedchen', 'n', 'Mädchen', 'Mädchens', 'Mädchen', 'Mädchen', 'girl', 'girls'),
  n('glas', 'n', 'Glas', 'Glases', 'Gläser', 'Gläsern', 'glass', 'glasses'),
  n('zimmer', 'n', 'Zimmer', 'Zimmers', 'Zimmer', 'Zimmern', 'room', 'rooms'),
  n('bett', 'n', 'Bett', 'Bettes', 'Betten', 'Betten', 'bed', 'beds'),
  n('jahr', 'n', 'Jahr', 'Jahres', 'Jahre', 'Jahren', 'year', 'years'),
  n('handy', 'n', 'Handy', 'Handys', 'Handys', 'Handys', 'mobile phone', 'mobile phones'),
  n('fruehstueck', 'n', 'Frühstück', 'Frühstücks', 'Frühstücke', 'Frühstücken', 'breakfast', 'breakfasts'),
  n('museum', 'n', 'Museum', 'Museums', 'Museen', 'Museen', 'museum', 'museums'),
  n('brot', 'n', 'Brot', 'Brotes', 'Brote', 'Broten', 'bread', 'loaves of bread'),
  n('gespraech', 'n', 'Gespräch', 'Gesprächs', 'Gespräche', 'Gesprächen', 'conversation', 'conversations'),
  n('bus', 'm', 'Bus', 'Busses', 'Busse', 'Bussen', 'bus', 'buses'),
  n('platz', 'm', 'Platz', 'Platzes', 'Plätze', 'Plätzen', 'square', 'squares'),
  n('weg', 'm', 'Weg', 'Weges', 'Wege', 'Wegen', 'way', 'ways'),
  n('name', 'm', 'Name', 'Namens', 'Namen', 'Namen', 'name', 'names'),
  n('junge', 'm', 'Junge', 'Jungen', 'Jungen', 'Jungen', 'boy', 'boys'),
  n('lehrer', 'm', 'Lehrer', 'Lehrers', 'Lehrer', 'Lehrern', 'teacher', 'teachers'),
  n('arzt', 'm', 'Arzt', 'Arztes', 'Ärzte', 'Ärzten', 'doctor', 'doctors'),
  n('garten', 'm', 'Garten', 'Gartens', 'Gärten', 'Gärten', 'garden', 'gardens'),
  n('laden', 'm', 'Laden', 'Ladens', 'Läden', 'Läden', 'shop', 'shops'),
  n('markt', 'm', 'Markt', 'Marktes', 'Märkte', 'Märkten', 'market', 'markets'),
  n('film', 'm', 'Film', 'Films', 'Filme', 'Filmen', 'film', 'films'),
  n('computer', 'm', 'Computer', 'Computers', 'Computer', 'Computern', 'computer', 'computers'),
  n('schrank', 'm', 'Schrank', 'Schranks', 'Schränke', 'Schränken', 'cupboard', 'cupboards'),
  n('teller', 'm', 'Teller', 'Tellers', 'Teller', 'Tellern', 'plate', 'plates'),
  n('kaffee', 'm', 'Kaffee', 'Kaffees', 'Kaffees', 'Kaffees', 'coffee', 'coffees'),
  n('tee', 'm', 'Tee', 'Tees', 'Tees', 'Tees', 'tea', 'teas'),
  n('saft', 'm', 'Saft', 'Saftes', 'Säfte', 'Säften', 'juice', 'juices'),
  n('fisch', 'm', 'Fisch', 'Fisches', 'Fische', 'Fischen', 'fish', 'fish'),
  n('vogel', 'm', 'Vogel', 'Vogels', 'Vögel', 'Vögeln', 'bird', 'birds'),
  n('flughafen', 'm', 'Flughafen', 'Flughafens', 'Flughäfen', 'Flughäfen', 'airport', 'airports'),
  n('koffer', 'm', 'Koffer', 'Koffers', 'Koffer', 'Koffern', 'suitcase', 'suitcases'),
  n('mantel', 'm', 'Mantel', 'Mantels', 'Mäntel', 'Mänteln', 'coat', 'coats'),
  n('schuh', 'm', 'Schuh', 'Schuhs', 'Schuhe', 'Schuhen', 'shoe', 'shoes'),
  n('brief', 'm', 'Brief', 'Briefes', 'Briefe', 'Briefen', 'letter', 'letters'),
  n('stift', 'm', 'Stift', 'Stiftes', 'Stifte', 'Stiften', 'pen', 'pens'),
  n('satz', 'm', 'Satz', 'Satzes', 'Sätze', 'Sätzen', 'sentence', 'sentences'),
  n('preis', 'm', 'Preis', 'Preises', 'Preise', 'Preisen', 'price', 'prices'),
  n('student', 'm', 'Student', 'Studenten', 'Studenten', 'Studenten', 'student', 'students'),
  n('kueche', 'f', 'Küche', 'Küche', 'Küchen', 'Küchen', 'kitchen', 'kitchens'),
  n('arbeit', 'f', 'Arbeit', 'Arbeit', 'Arbeiten', 'Arbeiten', 'work', 'jobs'),
  n('zeit', 'f', 'Zeit', 'Zeit', 'Zeiten', 'Zeiten', 'time', 'times'),
  n('familie', 'f', 'Familie', 'Familie', 'Familien', 'Familien', 'family', 'families'),
  n('freundin', 'f', 'Freundin', 'Freundin', 'Freundinnen', 'Freundinnen', 'friend', 'friends'),
  n('lehrerin', 'f', 'Lehrerin', 'Lehrerin', 'Lehrerinnen', 'Lehrerinnen', 'teacher', 'teachers'),
  n('adresse', 'f', 'Adresse', 'Adresse', 'Adressen', 'Adressen', 'address', 'addresses'),
  n('nummer', 'f', 'Nummer', 'Nummer', 'Nummern', 'Nummern', 'number', 'numbers'),
  n('karte', 'f', 'Karte', 'Karte', 'Karten', 'Karten', 'card', 'cards'),
  n('fahrkarte', 'f', 'Fahrkarte', 'Fahrkarte', 'Fahrkarten', 'Fahrkarten', 'ticket', 'tickets'),
  n('reise', 'f', 'Reise', 'Reise', 'Reisen', 'Reisen', 'trip', 'trips'),
  n('pause', 'f', 'Pause', 'Pause', 'Pausen', 'Pausen', 'break', 'breaks'),
  n('stunde', 'f', 'Stunde', 'Stunde', 'Stunden', 'Stunden', 'hour', 'hours'),
  n('woche', 'f', 'Woche', 'Woche', 'Wochen', 'Wochen', 'week', 'weeks'),
  n('nacht', 'f', 'Nacht', 'Nacht', 'Nächte', 'Nächten', 'night', 'nights'),
  n('suppe', 'f', 'Suppe', 'Suppe', 'Suppen', 'Suppen', 'soup', 'soups'),
  n('banane', 'f', 'Banane', 'Banane', 'Bananen', 'Bananen', 'banana', 'bananas'),
  n('flasche', 'f', 'Flasche', 'Flasche', 'Flaschen', 'Flaschen', 'bottle', 'bottles'),
  n('tasse', 'f', 'Tasse', 'Tasse', 'Tassen', 'Tassen', 'cup', 'cups'),
  n('jacke', 'f', 'Jacke', 'Jacke', 'Jacken', 'Jacken', 'jacket', 'jackets'),
  n('hose', 'f', 'Hose', 'Hose', 'Hosen', 'Hosen', 'pair of trousers', 'pairs of trousers'),
  n('zeitung', 'f', 'Zeitung', 'Zeitung', 'Zeitungen', 'Zeitungen', 'newspaper', 'newspapers'),
  n('antwort', 'f', 'Antwort', 'Antwort', 'Antworten', 'Antworten', 'answer', 'answers'),
  n('sprache', 'f', 'Sprache', 'Sprache', 'Sprachen', 'Sprachen', 'language', 'languages'),
  n('pruefung', 'f', 'Prüfung', 'Prüfung', 'Prüfungen', 'Prüfungen', 'exam', 'exams'),
  n('bibliothek', 'f', 'Bibliothek', 'Bibliothek', 'Bibliotheken', 'Bibliotheken', 'library', 'libraries'),
  n('apotheke', 'f', 'Apotheke', 'Apotheke', 'Apotheken', 'Apotheken', 'pharmacy', 'pharmacies'),
  n('bank', 'f', 'Bank', 'Bank', 'Banken', 'Banken', 'bank', 'banks'),
  n('haltestelle', 'f', 'Haltestelle', 'Haltestelle', 'Haltestellen', 'Haltestellen', 'stop', 'stops'),
  n('kirche', 'f', 'Kirche', 'Kirche', 'Kirchen', 'Kirchen', 'church', 'churches'),
  n('bad', 'n', 'Bad', 'Bades', 'Bäder', 'Bädern', 'bathroom', 'bathrooms'),
  n('foto', 'n', 'Foto', 'Fotos', 'Fotos', 'Fotos', 'photo', 'photos'),
  n('bild', 'n', 'Bild', 'Bildes', 'Bilder', 'Bildern', 'picture', 'pictures'),
  n('heft', 'n', 'Heft', 'Heftes', 'Hefte', 'Heften', 'notebook', 'notebooks'),
  n('wort', 'n', 'Wort', 'Wortes', 'Wörter', 'Wörtern', 'word', 'words'),
  n('beispiel', 'n', 'Beispiel', 'Beispiels', 'Beispiele', 'Beispielen', 'example', 'examples'),
  n('problem', 'n', 'Problem', 'Problems', 'Probleme', 'Problemen', 'problem', 'problems'),
  n('hotel', 'n', 'Hotel', 'Hotels', 'Hotels', 'Hotels', 'hotel', 'hotels'),
  n('restaurant', 'n', 'Restaurant', 'Restaurants', 'Restaurants', 'Restaurants', 'restaurant', 'restaurants'),
  n('ticket', 'n', 'Ticket', 'Tickets', 'Tickets', 'Tickets', 'ticket', 'tickets'),
  n('flugzeug', 'n', 'Flugzeug', 'Flugzeugs', 'Flugzeuge', 'Flugzeugen', 'plane', 'planes'),
  n('fahrrad', 'n', 'Fahrrad', 'Fahrrads', 'Fahrräder', 'Fahrrädern', 'bicycle', 'bicycles'),
  n('schiff', 'n', 'Schiff', 'Schiffes', 'Schiffe', 'Schiffen', 'ship', 'ships'),
  n('ei', 'n', 'Ei', 'Eis', 'Eier', 'Eiern', 'egg', 'eggs'),
  n('getraenk', 'n', 'Getränk', 'Getränks', 'Getränke', 'Getränken', 'drink', 'drinks'),
  n('hemd', 'n', 'Hemd', 'Hemdes', 'Hemden', 'Hemden', 'shirt', 'shirts'),
  n('kleid', 'n', 'Kleid', 'Kleides', 'Kleider', 'Kleidern', 'dress', 'dresses'),
  n('geschenk', 'n', 'Geschenk', 'Geschenks', 'Geschenke', 'Geschenken', 'gift', 'gifts'),
  n('spiel', 'n', 'Spiel', 'Spiels', 'Spiele', 'Spielen', 'game', 'games'),
  n('lied', 'n', 'Lied', 'Liedes', 'Lieder', 'Liedern', 'song', 'songs'),
  n('buero', 'n', 'Büro', 'Büros', 'Büros', 'Büros', 'office', 'offices'),
  n('geschaeft', 'n', 'Geschäft', 'Geschäfts', 'Geschäfte', 'Geschäften', 'shop', 'shops'),
  n('krankenhaus', 'n', 'Krankenhaus', 'Krankenhauses', 'Krankenhäuser', 'Krankenhäusern', 'hospital', 'hospitals'),
  n('dorf', 'n', 'Dorf', 'Dorfes', 'Dörfer', 'Dörfern', 'village', 'villages'),
  n('meer', 'n', 'Meer', 'Meeres', 'Meere', 'Meeren', 'sea', 'seas'),
]

export const CASES = [
  { id: 'nom', label: 'Nominativ' },
  { id: 'akk', label: 'Akkusativ' },
  { id: 'dat', label: 'Dativ' },
  { id: 'gen', label: 'Genitiv' },
]

const ARTICLES = {
  nom: { m: 'der', f: 'die', n: 'das', pl: 'die' },
  akk: { m: 'den', f: 'die', n: 'das', pl: 'die' },
  dat: { m: 'dem', f: 'der', n: 'dem', pl: 'den' },
  gen: { m: 'des', f: 'der', n: 'des', pl: 'der' },
}

const CHOICES = {
  nom: ['der', 'die', 'das'],
  akk: ['den', 'die', 'das'],
  dat: ['dem', 'der', 'den'],
  gen: ['des', 'der'],
}

const FRAMES = {
  nom: [{ left: 'Hier ist', en: 'Here is' }],
  akk: [
    { left: 'für', en: 'for' },
    { left: 'ohne', en: 'without' },
  ],
  dat: [
    { left: 'von', en: 'from' },
    { left: 'zu', en: 'to' },
  ],
  gen: [
    { left: 'wegen', en: 'because of' },
    { left: 'trotz', en: 'despite' },
  ],
}

function frameFor(noun, caseId) {
  const options = FRAMES[caseId]
  let hash = 0
  const key = `${noun.id}-sg`
  for (let i = 0; i < key.length; i += 1) hash += key.charCodeAt(i)
  return options[hash % options.length]
}

export function makeGenderCard(noun, caseId) {
  const form = caseId === 'gen' ? noun.genitive : noun.singular
  const frame = frameFor(noun, caseId)
  return {
    id: `${noun.id}-sg`,
    form,
    phrase: `${frame.left} ___ ${form}`,
    en: `${frame.en} the ${noun.en}`,
    numberLabel: 'singular',
    answer: ARTICLES[caseId][noun.gender],
    choices: CHOICES[caseId],
  }
}

export function allGenderCards(caseId) {
  return genderNouns.map((noun) => makeGenderCard(noun, caseId))
}
