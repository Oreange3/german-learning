import { writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))

const PRONOUNS = [
  { id: 'ich', label: 'ich', Sub: 'Ich', v: 'ich', En: 'I', be: 'am', have: 'have', s: '', q: 'Do I', qBe: 'Am I', es: false, acc: 'mich', dat: 'mir', poss: 'mein', enPoss: 'my' },
  { id: 'du', label: 'du', Sub: 'Du', v: 'du', En: 'You', be: 'are', have: 'have', s: '', q: 'Do you', qBe: 'Are you', es: false, acc: 'dich', dat: 'dir', poss: 'dein', enPoss: 'your' },
  { id: 'er', label: 'er', Sub: 'Er', v: 'er', En: 'He', be: 'is', have: 'has', s: 's', q: 'Does he', qBe: 'Is he', es: false, acc: 'ihn', dat: 'ihm', poss: 'sein', enPoss: 'his' },
  { id: 'sie', label: 'sie', Sub: 'Sie', v: 'er', En: 'She', be: 'is', have: 'has', s: 's', q: 'Does she', qBe: 'Is she', es: false, acc: 'sie', dat: 'ihr', poss: 'ihr', enPoss: 'her' },
  { id: 'es', label: 'es', Sub: 'Es', v: 'er', En: 'It', be: 'is', have: 'has', s: 's', q: 'Does it', qBe: 'Is it', es: true, acc: 'es', dat: 'ihm', poss: 'sein', enPoss: 'its' },
  { id: 'wir', label: 'wir', Sub: 'Wir', v: 'wir', En: 'We', be: 'are', have: 'have', s: '', q: 'Do we', qBe: 'Are we', es: false, acc: 'uns', dat: 'uns', poss: 'unser', enPoss: 'our' },
  { id: 'ihr', label: 'ihr', Sub: 'Ihr', v: 'ihr', En: 'You all', be: 'are', have: 'have', s: '', q: 'Do you all', qBe: 'Are you all', es: false, acc: 'euch', dat: 'euch', poss: 'euer', enPoss: 'your' },
  { id: 'sieP', label: 'sie (they)', Sub: 'Sie', v: 'wir', En: 'They', be: 'are', have: 'have', s: '', q: 'Do they', qBe: 'Are they', es: false, acc: 'sie', dat: 'ihnen', poss: 'ihr', enPoss: 'their' },
  { id: 'Sie', label: 'Sie (formal)', Sub: 'Sie', v: 'wir', En: 'You (formal)', be: 'are', have: 'have', s: '', q: 'Do you (formal)', qBe: 'Are you (formal)', es: false, acc: 'Sie', dat: 'Ihnen', poss: 'Ihr', enPoss: 'your' },
]

const GROUPS = [
  { id: 'g1', bank: 1, name: 'Nominative · Daily', focus: 'Nominative + simple daily words' },
  { id: 'g2', bank: 1, name: 'Present · Daily verbs', focus: 'Present tense + everyday actions' },
  { id: 'g3', bank: 1, name: 'Nominative + Accusative · Home', focus: 'Nominative + Accusative · Home' },
  { id: 'g4', bank: 1, name: 'Nominative + Accusative · Email', focus: 'Nominative + Accusative · Email' },
  { id: 'g5', bank: 1, name: 'Dative · Help and giving', focus: 'Dative objects · Help and giving' },
  { id: 'g6', bank: 1, name: 'Time first · Verb second', focus: 'Time first, then the verb' },
  { id: 'g7', bank: 1, name: 'Modal verbs · Plans', focus: 'Modal verbs + plans' },
  { id: 'g8', bank: 1, name: 'Separable verbs · Daily', focus: 'Separable verbs · Daily life' },
  { id: 'g9', bank: 1, name: 'Perfect · What happened', focus: 'Perfect tense · What happened' },
  { id: 'g10', bank: 1, name: 'weil / dass · Reasons', focus: 'weil and dass · verb at the end' },
  { id: 'g11', bank: 2, name: 'Nominative · Daily, set 2', focus: 'Nominative + simple daily words' },
  { id: 'g12', bank: 2, name: 'Shopping · Accusative', focus: 'Nominative + Accusative · Shopping' },
  { id: 'g13', bank: 2, name: 'Travel · Places', focus: 'Travel + places and times' },
  { id: 'g14', bank: 2, name: 'Family · Calls and visits', focus: 'Family + calls and visits' },
  { id: 'g15', bank: 2, name: 'Appointments · Time', focus: 'Appointments + clock times' },
  { id: 'g16', bank: 2, name: 'Negation · nicht and kein', focus: 'Negation with nicht and kein' },
  { id: 'g17', bank: 2, name: 'Questions · Daily', focus: 'Yes/no and W-questions' },
  { id: 'g18', bank: 2, name: 'Accusative prepositions', focus: 'für, ohne, durch, gegen' },
  { id: 'g19', bank: 2, name: 'Dative prepositions', focus: 'mit, bei, nach, zu, von' },
  { id: 'g20', bank: 2, name: 'Longer sentences · Work and life', focus: 'Longer real-life sentences' },
]

const IRREG = {
  sein: { ich: 'bin', du: 'bist', er: 'ist', wir: 'sind', ihr: 'seid' },
  haben: { ich: 'habe', du: 'hast', er: 'hat', wir: 'haben', ihr: 'habt' },
  werden: { ich: 'werde', du: 'wirst', er: 'wird', wir: 'werden', ihr: 'werdet' },
  wissen: { ich: 'weiß', du: 'weißt', er: 'weiß', wir: 'wissen', ihr: 'wisst' },
  möchten: { ich: 'möchte', du: 'möchtest', er: 'möchte', wir: 'möchten', ihr: 'möchtet' },
  können: { ich: 'kann', du: 'kannst', er: 'kann', wir: 'können', ihr: 'könnt' },
  müssen: { ich: 'muss', du: 'musst', er: 'muss', wir: 'müssen', ihr: 'müsst' },
  wollen: { ich: 'will', du: 'willst', er: 'will', wir: 'wollen', ihr: 'wollt' },
  dürfen: { ich: 'darf', du: 'darfst', er: 'darf', wir: 'dürfen', ihr: 'dürft' },
  sollen: { ich: 'soll', du: 'sollst', er: 'soll', wir: 'sollen', ihr: 'sollt' },
}

const CHANGE = {
  essen: { du: 'isst', er: 'isst' },
  fahren: { du: 'fährst', er: 'fährt' },
  lesen: { du: 'liest', er: 'liest' },
  sehen: { du: 'siehst', er: 'sieht' },
  nehmen: { du: 'nimmst', er: 'nimmt' },
  geben: { du: 'gibst', er: 'gibt' },
  schlafen: { du: 'schläfst', er: 'schläft' },
  laufen: { du: 'läufst', er: 'läuft' },
  treffen: { du: 'triffst', er: 'trifft' },
  vergessen: { du: 'vergisst', er: 'vergisst' },
  sprechen: { du: 'sprichst', er: 'spricht' },
  helfen: { du: 'hilfst', er: 'hilft' },
  tragen: { du: 'trägst', er: 'trägt' },
  waschen: { du: 'wäschst', er: 'wäscht' },
  halten: { du: 'hältst', er: 'hält' },
  anfangen: { du: 'fängst', er: 'fängt' },
  fangen: { du: 'fängst', er: 'fängt' },
  einladen: { du: 'lädst', er: 'lädt' },
  laden: { du: 'lädst', er: 'lädt' },
  verlassen: { du: 'verlässt', er: 'verlässt' },
  gießen: { du: 'gießt', er: 'gießt' },
  lassen: { du: 'lässt', er: 'lässt' },
  empfehlen: { du: 'empfiehlst', er: 'empfiehlt' },
}

const SEPARABLE = new Set([
  'anrufen',
  'aufstehen',
  'einkaufen',
  'mitbringen',
  'anfangen',
  'aufhören',
  'ankommen',
  'abfahren',
  'umsteigen',
  'einsteigen',
  'aussteigen',
  'ausdrucken',
  'weiterleiten',
  'absagen',
  'einladen',
  'abholen',
  'anmachen',
  'ausmachen',
  'zurückkommen',
  'aufschreiben',
  'anhängen',
  'vorbeikommen',
])

function stemOf(inf) {
  if (inf.endsWith('en')) return inf.slice(0, -2)
  if (inf.endsWith('n')) return inf.slice(0, -1)
  return inf
}

function needsE(stem) {
  if (/[td]$/.test(stem)) return true
  if (!/[mn]$/.test(stem) || stem.length < 2) return false
  const prev = stem[stem.length - 2]
  return !'aeiouäöülmnrh'.includes(prev)
}

function conj(inf, p) {
  const person = p.v
  if (IRREG[inf]) return IRREG[inf][person]
  const changed = CHANGE[inf]
  if (person === 'du' && changed?.du) return changed.du
  if (person === 'er' && changed?.er) return changed.er
  const stem = stemOf(inf)
  const extra = needsE(stem)
  if (person === 'ich') return `${stem}e`
  if (person === 'du') return `${stem}${extra ? 'est' : 'st'}`
  if (person === 'er') return `${stem}${extra ? 'et' : 't'}`
  if (person === 'wir') return inf.endsWith('en') ? inf : `${inf}en`
  if (person === 'ihr') return `${stem}${extra ? 'et' : 't'}`
  return inf
}

function sep(inf, p) {
  if (!SEPARABLE.has(inf)) return { verb: conj(inf, p), prefix: '' }
  const prefixes = ['zurück', 'weiter', 'an', 'auf', 'aus', 'ein', 'mit', 'ab', 'um', 'vor']
  const prefix = prefixes.find((item) => inf.startsWith(item))
  const rest = inf.slice(prefix.length)
  return { verb: conj(rest, p), prefix }
}

function mid(p) {
  if (p.id === 'Sie') return 'Sie'
  if (p.id === 'sie' || p.id === 'sieP' || p.id === 'es') return p.id === 'es' ? 'es' : 'sie'
  return p.Sub.toLowerCase()
}

function enMid(p) {
  return p.En === 'I' ? 'I' : p.En.replace(/^./, (ch) => ch.toLowerCase())
}

function otherDat(p) {
  return p.id === 'ich' ? 'dir' : 'mir'
}

function otherAcc(p) {
  return p.id === 'ich' ? 'dich' : 'mich'
}

function otherEn(p) {
  return p.id === 'ich' ? 'you' : 'me'
}

function possPlural(p, kase) {
  const stem = p.poss === 'euer' ? 'eur' : p.poss
  if (kase === 'dat') return `${stem}en`
  return `${stem}e`
}

function poss(p, gender, kase) {
  const base = p.poss
  const euer = base === 'euer'
  const stem = euer ? 'eur' : base
  if (kase === 'nom') {
    if (gender === 'm' || gender === 'n') return euer ? 'euer' : base
    return `${stem}e`
  }
  if (kase === 'acc') {
    if (gender === 'm') return `${stem}en`
    if (gender === 'n') return euer ? 'euer' : base
    return `${stem}e`
  }
  if (kase === 'dat') {
    if (gender === 'f') return `${stem}er`
    return `${stem}em`
  }
  return base
}

function enVerb(p, base, third) {
  if (p.s) return third || `${base}${base.endsWith('y') && !/[aeiou]y$/.test(base) ? '' : ''}${base.endsWith('s') || base.endsWith('sh') || base.endsWith('ch') || base.endsWith('x') || base.endsWith('o') ? 'es' : base.endsWith('y') && !/[aeiou]y$/.test(base) ? 'ies' : 's'}`.replace(/yies$/, 'ies')
  return base
}

function thirdPerson(base) {
  if (base.endsWith('y') && !/[aeiou]y$/.test(base)) return `${base.slice(0, -1)}ies`
  if (/(s|sh|ch|x|o)$/.test(base)) return `${base}es`
  return `${base}s`
}

function V(p, base, third) {
  return p.s ? third || thirdPerson(base) : base
}

function cap(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text
}

function pair(stars, en, de, alt) {
  return { stars, en, de, alt: alt && alt !== de ? alt : '' }
}

function timeAlt(de) {
  if (/[,?]/.test(de)) return ''
  if (/\b(an|auf|aus|ein|mit|ab|um|zu|vor|zurück|weiter)\.$/.test(de)) return ''
  const match = de.match(/^(.*) (heute|morgen|gestern|jetzt|später|gleich)\.$/)
  if (!match) return ''
  const body = match[1]
  const time = match[2]
  const parts = body.split(' ')
  if (parts.length < 3) return ''
  if (parts[2] === time) return ''
  const next = `${parts[0]} ${parts[1]} ${time} ${parts.slice(2).join(' ')}.`
  return next === de ? '' : next
}

function personG1(p) {
  return [
    pair(1, `${p.En} ${p.be} tired.`, `${p.Sub} ${conj('sein', p)} müde.`),
    pair(1, `${p.En} ${p.be} hungry.`, `${p.Sub} ${conj('sein', p)} hungrig.`),
    pair(1, `${p.En} ${p.have} time.`, `${p.Sub} ${conj('haben', p)} Zeit.`),
    pair(1, `${p.En} ${p.have} a question.`, `${p.Sub} ${conj('haben', p)} eine Frage.`),
    pair(1, `${p.En} live in Cologne.`, `${p.Sub} ${conj('wohnen', p)} in Köln.`),
    pair(1, `${p.En} come from Spain.`, `${p.Sub} ${conj('kommen', p)} aus Spanien.`),
    pair(1, `${p.En} work in an office.`, `${p.Sub} ${conj('arbeiten', p)} im Büro.`),
    pair(1, `${p.En} ${p.be} at home.`, `${p.Sub} ${conj('sein', p)} zu Hause.`),
    pair(1, `${p.En} ${p.be} at work.`, `${p.Sub} ${conj('sein', p)} auf der Arbeit.`),
    pair(1, `${p.En} ${p.be} ready.`, `${p.Sub} ${conj('sein', p)} fertig.`),
    pair(1, `${p.En} ${p.be} sick today.`, `${p.Sub} ${conj('sein', p)} heute krank.`, timeAlt(`${p.Sub} ${conj('sein', p)} heute krank.`)),
    pair(1, `${p.En} ${p.have} a break now.`, `${p.Sub} ${conj('haben', p)} jetzt Pause.`, `Jetzt ${conj('haben', p)} ${mid(p)} Pause.`),
    pair(2, `${p.En} speak a little German.`, `${p.Sub} ${conj('sprechen', p)} ein bisschen Deutsch.`),
    pair(2, `${p.En} ${p.be} new here.`, `${p.Sub} ${conj('sein', p)} neu hier.`, `${p.Sub} ${conj('sein', p)} hier neu.`),
    pair(1, `${p.En} ${p.have} the keys.`, `${p.Sub} ${conj('haben', p)} die Schlüssel.`),
    pair(2, `${p.En} ${p.be} on the way.`, `${p.Sub} ${conj('sein', p)} unterwegs.`),
    pair(1, `${p.En} ${p.be} in the kitchen.`, `${p.Sub} ${conj('sein', p)} in der Küche.`),
    pair(2, `${p.En} wait at the station.`, `${p.Sub} ${conj('warten', p)} am Bahnhof.`),
    pair(2, `${p.En} ${p.be} glad.`, `${p.Sub} ${conj('sein', p)} froh.`),
    pair(2, `${p.En} ${p.have} a meeting later.`, `${p.Sub} ${conj('haben', p)} später ein Meeting.`, `${p.Sub} ${conj('haben', p)} ein Meeting später.`),
  ]
}

function esG1() {
  return [
    pair(1, 'It is cold.', 'Es ist kalt.'),
    pair(1, 'It is warm today.', 'Es ist heute warm.', 'Es ist warm heute.'),
    pair(1, 'It is raining.', 'Es regnet.'),
    pair(1, 'It is late.', 'Es ist spät.'),
    pair(1, 'It is still early.', 'Es ist noch früh.'),
    pair(1, 'It is dark outside.', 'Es ist draußen dunkel.', 'Es ist dunkel draußen.'),
    pair(1, 'It is quiet here.', 'Es ist ruhig hier.', 'Es ist hier ruhig.'),
    pair(1, 'It is too loud.', 'Es ist zu laut.'),
    pair(1, 'It is open.', 'Es ist offen.'),
    pair(1, 'It is closed.', 'Es ist zu.'),
    pair(1, 'It is broken.', 'Es ist kaputt.'),
    pair(1, 'It is new.', 'Es ist neu.'),
    pair(2, 'It is expensive.', 'Es ist teuer.'),
    pair(1, 'It is cheap.', 'Es ist billig.'),
    pair(1, 'It is ready.', 'Es ist fertig.'),
    pair(1, 'It is empty.', 'Es ist leer.'),
    pair(1, 'It is full.', 'Es ist voll.'),
    pair(2, 'It is nearby.', 'Es ist in der Nähe.'),
    pair(2, 'It works.', 'Es funktioniert.'),
    pair(2, 'It takes ten minutes.', 'Es dauert zehn Minuten.'),
  ]
}

function personG2(p) {
  return [
    pair(2, `${p.En} ${V(p, 'drink')} coffee in the morning.`, `${p.Sub} ${conj('trinken', p)} morgens Kaffee.`, `${p.Sub} ${conj('trinken', p)} Kaffee morgens.`),
    pair(2, `${p.En} ${V(p, 'eat')} lunch at twelve.`, `${p.Sub} ${conj('essen', p)} um zwölf zu Mittag.`),
    pair(2, `${p.En} ${V(p, 'buy')} bread on the way home.`, `${p.Sub} ${conj('kaufen', p)} auf dem Heimweg Brot.`),
    pair(2, `${p.En} ${V(p, 'read')} the news on the train.`, `${p.Sub} ${conj('lesen', p)} im Zug die Nachrichten.`),
    pair(2, `${p.En} ${V(p, 'cook')} pasta tonight.`, `${p.Sub} ${conj('kochen', p)} heute Abend Pasta.`, `${p.Sub} ${conj('kochen', p)} Pasta heute Abend.`),
    pair(2, `${p.En} ${V(p, 'walk')} to the supermarket.`, `${p.Sub} ${conj('gehen', p)} zum Supermarkt.`),
    pair(2, `${p.En} ${V(p, 'take')} the bus to work.`, `${p.Sub} ${conj('nehmen', p)} den Bus zur Arbeit.`),
    pair(2, `${p.En} ${V(p, 'start')} at nine.`, `${p.Sub} ${sep('anfangen', p).verb} um neun an.`),
    pair(2, `${p.En} ${V(p, 'finish')} at five.`, `${p.Sub} ${sep('aufhören', p).verb} um fünf auf.`),
    pair(2, `${p.En} ${V(p, 'sleep')} until eight on Sunday.`, `${p.Sub} ${conj('schlafen', p)} am Sonntag bis acht.`),
    pair(2, `${p.En} ${V(p, 'learn')} German after work.`, `${p.Sub} ${conj('lernen', p)} nach der Arbeit Deutsch.`),
    pair(2, `${p.En} ${V(p, 'call')} home in the evening.`, `${p.Sub} ${conj('rufen', p)} abends zu Hause an.`, `Abends ${conj('rufen', p)} ${mid(p)} zu Hause an.`),
    pair(2, `${p.En} ${V(p, 'pay')} by card.`, `${p.Sub} ${conj('bezahlen', p)} mit Karte.`),
    pair(2, `${p.En} ${V(p, 'look for', 'looks for')} the charger.`, `${p.Sub} ${conj('suchen', p)} das Ladegerät.`),
    pair(2, `${p.En} ${V(p, 'find')} the receipt.`, `${p.Sub} ${conj('finden', p)} den Kassenzettel.`),
    pair(2, `${p.En} ${V(p, 'open')} the window.`, `${p.Sub} ${conj('öffnen', p)} das Fenster.`),
    pair(2, `${p.En} ${V(p, 'close')} the door.`, `${p.Sub} ${conj('schließen', p)} die Tür.`),
    pair(2, `${p.En} ${V(p, 'wait')} for the elevator.`, `${p.Sub} ${conj('warten', p)} auf den Aufzug.`),
    pair(2, `${p.En} ${V(p, 'sit')} by the window.`, `${p.Sub} ${conj('sitzen', p)} am Fenster.`),
    pair(2, `${p.En} ${V(p, 'need')} a short break.`, `${p.Sub} ${conj('brauchen', p)} eine kurze Pause.`),
  ]
}

function esG2() {
  return [
    pair(2, 'It starts at nine.', 'Es fängt um neun an.'),
    pair(2, 'It ends at five.', 'Es hört um fünf auf.'),
    pair(2, 'It opens at eight.', 'Es öffnet um acht.', 'Es macht um acht auf.'),
    pair(2, 'It closes at six.', 'Es schließt um sechs.', 'Es macht um sechs zu.'),
    pair(2, 'It costs twelve euros.', 'Es kostet zwölf Euro.'),
    pair(2, 'It tastes good.', 'Es schmeckt gut.'),
    pair(2, 'It smells like coffee.', 'Es riecht nach Kaffee.'),
    pair(2, 'It looks fine.', 'Es sieht gut aus.'),
    pair(2, 'It still works.', 'Es funktioniert noch.'),
    pair(2, 'It does not fit.', 'Es passt nicht.'),
    pair(2, 'It belongs in the fridge.', 'Es gehört in den Kühlschrank.'),
    pair(2, 'It hangs in the hallway.', 'Es hängt im Flur.'),
    pair(2, 'It lies on the table.', 'Es liegt auf dem Tisch.'),
    pair(2, 'It stands by the door.', 'Es steht an der Tür.'),
    pair(2, 'It arrives tomorrow.', 'Es kommt morgen an.', 'Morgen kommt es an.'),
    pair(2, 'It lasts an hour.', 'Es dauert eine Stunde.'),
    pair(2, 'It helps a lot.', 'Es hilft sehr.'),
    pair(2, 'It rains again.', 'Es regnet wieder.'),
    pair(2, 'It snows in the mountains.', 'Es schneit in den Bergen.'),
    pair(2, 'It gets dark early.', 'Es wird früh dunkel.'),
  ]
}

function personG3(p) {
  return [
    pair(3, `${p.En} ${V(p, 'buy')} the bread.`, `${p.Sub} ${conj('kaufen', p)} das Brot.`),
    pair(3, `${p.En} ${V(p, 'need')} the key.`, `${p.Sub} ${conj('brauchen', p)} den Schlüssel.`),
    pair(3, `${p.En} ${V(p, 'take')} the bag.`, `${p.Sub} ${conj('nehmen', p)} die Tasche.`),
    pair(3, `${p.En} ${V(p, 'open')} the fridge.`, `${p.Sub} ${conj('öffnen', p)} den Kühlschrank.`),
    pair(3, `${p.En} ${V(p, 'clean')} the kitchen.`, `${p.Sub} ${conj('putzen', p)} die Küche.`),
    pair(3, `${p.En} ${V(p, 'wash')} the dishes.`, `${p.Sub} ${conj('waschen', p)} das Geschirr.`),
    pair(3, `${p.En} ${V(p, 'make')} coffee.`, `${p.Sub} ${conj('machen', p)} Kaffee.`),
    pair(3, `${p.En} ${V(p, 'set', 'sets')} the table.`, `${p.Sub} ${conj('decken', p)} den Tisch.`),
    pair(3, `${p.En} ${V(p, 'find')} the remote.`, `${p.Sub} ${conj('finden', p)} die Fernbedienung.`),
    pair(3, `${p.En} ${V(p, 'look for', 'looks for')} the charger.`, `${p.Sub} ${conj('suchen', p)} das Ladekabel.`),
    pair(3, `${p.En} ${V(p, 'bring')} the shopping in.`, `${p.Sub} ${conj('bringen', p)} den Einkauf rein.`),
    pair(3, `${p.En} ${V(p, 'put')} the milk in the fridge.`, `${p.Sub} ${conj('stellen', p)} die Milch in den Kühlschrank.`),
    pair(3, `${p.En} ${V(p, 'hang')} the jacket on the hook.`, `${p.Sub} ${conj('hängen', p)} die Jacke an den Haken.`),
    pair(3, `${p.En} ${V(p, 'water')} the plants.`, `${p.Sub} ${conj('gießen', p)} die Pflanzen.`),
    pair(3, `${p.En} ${V(p, 'feed')} the cat.`, `${p.Sub} ${conj('füttern', p)} die Katze.`),
    pair(3, `${p.En} ${V(p, 'close')} the window.`, `${p.Sub} ${conj('schließen', p)} das Fenster.`),
    pair(3, `${p.En} ${V(p, 'turn')} the heating down.`, `${p.Sub} ${conj('drehen', p)} die Heizung runter.`),
    pair(3, `${p.En} ${V(p, 'need')} a new light bulb.`, `${p.Sub} ${conj('brauchen', p)} eine neue Glühbirne.`),
    pair(3, `${p.En} ${V(p, 'repair')} the bike.`, `${p.Sub} ${conj('reparieren', p)} das Fahrrad.`),
    pair(3, `${p.En} ${V(p, 'take out', 'takes out')} the trash.`, `${p.Sub} ${conj('bringen', p)} den Müll raus.`),
  ]
}

function esG3() {
  return [
    pair(3, 'It needs a new battery.', 'Es braucht eine neue Batterie.'),
    pair(3, 'It has a scratch.', 'Es hat einen Kratzer.'),
    pair(3, 'It needs more time.', 'Es braucht mehr Zeit.'),
    pair(3, 'It has no lid.', 'Es hat keinen Deckel.'),
    pair(3, 'It needs a cable.', 'Es braucht ein Kabel.'),
    pair(3, 'It has a good price.', 'Es hat einen guten Preis.'),
    pair(3, 'It needs water.', 'Es braucht Wasser.'),
    pair(3, 'It has a delay.', 'Es hat Verspätung.'),
    pair(3, 'It needs a stamp.', 'Es braucht eine Briefmarke.'),
    pair(3, 'It has a wifi problem.', 'Es hat ein WLAN-Problem.'),
    pair(3, 'It needs a signature.', 'Es braucht eine Unterschrift.'),
    pair(3, 'It has enough space.', 'Es hat genug Platz.'),
    pair(3, 'It needs a password.', 'Es braucht ein Passwort.'),
    pair(3, 'It has two doors.', 'Es hat zwei Türen.'),
    pair(3, 'It needs a new filter.', 'Es braucht einen neuen Filter.'),
    pair(3, 'It has a quiet room.', 'Es hat ein ruhiges Zimmer.'),
    pair(3, 'It needs soap.', 'Es braucht Seife.'),
    pair(3, 'It has a balcony.', 'Es hat einen Balkon.'),
    pair(3, 'It needs a ticket.', 'Es braucht eine Fahrkarte.'),
    pair(3, 'It has a clear name.', 'Es hat einen klaren Namen.'),
  ]
}

function personG4(p) {
  const you = otherEn(p)
  const dir = otherDat(p)
  const dich = otherAcc(p)
  const sending = p.En === 'I' ? 'am sending' : p.s ? 'is sending' : 'are sending'
  return [
    pair(4, `${p.En} ${sending} ${you} the file today.`, `${p.Sub} ${conj('schicken', p)} ${dir} die Datei heute.`, `${p.Sub} ${conj('schicken', p)} ${dir} heute die Datei.`),
    pair(4, `${p.En} ${V(p, 'write')} back in a minute.`, `${p.Sub} ${conj('schreiben', p)} gleich zurück.`),
    pair(4, `${p.En} ${V(p, 'attach')} the invoice.`, `${p.Sub} ${conj('hängen', p)} die Rechnung an.`),
    pair(4, `${p.En} ${V(p, 'read')} the email tonight.`, `${p.Sub} ${conj('lesen', p)} die Mail heute Abend.`, `${p.Sub} ${conj('lesen', p)} heute Abend die Mail.`),
    pair(4, `${p.En} ${V(p, 'forward')} the message.`, `${p.Sub} ${conj('leiten', p)} die Nachricht weiter.`),
    pair(4, `${p.En} ${V(p, 'print')} the ticket.`, `${p.Sub} ${conj('drucken', p)} das Ticket aus.`),
    pair(4, `${p.En} ${V(p, 'need')} the address.`, `${p.Sub} ${conj('brauchen', p)} die Adresse.`),
    pair(4, `${p.En} ${V(p, 'send')} the photos later.`, `${p.Sub} ${conj('schicken', p)} die Fotos später.`, `${p.Sub} ${conj('schicken', p)} später die Fotos.`),
    pair(4, `${p.En} ${V(p, 'check')} the calendar.`, `${p.Sub} ${conj('prüfen', p)} den Kalender.`),
    pair(4, `${p.En} ${V(p, 'confirm')} the appointment.`, `${p.Sub} ${conj('bestätigen', p)} den Termin.`),
    pair(4, `${p.En} ${V(p, 'thank', 'thanks')} ${you} for the reply.`, `${p.Sub} ${conj('danken', p)} ${dir} für die Antwort.`),
    pair(4, `${p.En} ${V(p, 'ask')} ${you} for a short update.`, `${p.Sub} ${conj('bitten', p)} ${dich} um ein kurzes Update.`),
    pair(4, `${p.En} ${V(p, 'save')} the document.`, `${p.Sub} ${conj('speichern', p)} das Dokument.`),
    pair(4, `${p.En} ${V(p, 'open')} the link.`, `${p.Sub} ${conj('öffnen', p)} den Link.`),
    pair(4, `${p.En} ${V(p, 'copy')} the text.`, `${p.Sub} ${conj('kopieren', p)} den Text.`),
    pair(4, `${p.En} ${V(p, 'sign')} the form.`, `${p.Sub} ${conj('unterschreiben', p)} das Formular.`),
    pair(4, `${p.En} ${V(p, 'get in touch', 'gets in touch')} tomorrow.`, `${p.Sub} ${conj('melden', p)} ${p.acc} morgen.`, `Morgen ${conj('melden', p)} ${mid(p)} ${p.acc}.`),
    pair(4, `${p.En} ${V(p, 'wait')} for ${p.id === 'du' ? 'my' : 'your'} answer.`, `${p.Sub} ${conj('warten', p)} auf ${p.id === 'du' ? 'meine' : p.id === 'Sie' ? 'Ihre' : 'deine'} Antwort.`),
    pair(4, `${p.En} ${V(p, 'send')} ${you} the new link.`, `${p.Sub} ${conj('schicken', p)} ${dir} den neuen Link.`),
    pair(4, `${p.En} ${V(p, 'send')} a short note after lunch.`, `${p.Sub} ${conj('schicken', p)} nach dem Mittagessen eine kurze Nachricht.`, `${p.Sub} ${conj('schicken', p)} eine kurze Nachricht nach dem Mittagessen.`),
  ]
}

function esG4() {
  return [
    pair(4, 'It is in the attachment.', 'Es ist im Anhang.'),
    pair(4, 'It is in the last email.', 'Es steht in der letzten Mail.'),
    pair(4, 'It arrives this afternoon.', 'Es kommt heute Nachmittag an.'),
    pair(4, 'It is still missing.', 'Es fehlt noch.'),
    pair(4, 'It is on the shared drive.', 'Es liegt auf dem gemeinsamen Laufwerk.'),
    pair(4, 'It needs a reply today.', 'Es braucht heute eine Antwort.', 'Es braucht eine Antwort heute.'),
    pair(4, 'It looks complete.', 'Es sieht vollständig aus.'),
    pair(4, 'It is the wrong file.', 'Es ist die falsche Datei.'),
    pair(4, 'It opens without a password.', 'Es öffnet sich ohne Passwort.'),
    pair(4, 'It is too large to send.', 'Es ist zu groß zum Schicken.'),
    pair(4, 'It has the new date.', 'Es hat das neue Datum.'),
    pair(4, 'It is ready to print.', 'Es ist bereit zum Drucken.'),
    pair(4, 'It belongs in the folder.', 'Es gehört in den Ordner.'),
    pair(4, 'It came in this morning.', 'Es ist heute Morgen gekommen.', 'Es ist heute Morgen angekommen.'),
    pair(4, 'It needs a signature.', 'Es braucht eine Unterschrift.'),
    pair(4, 'It is already signed.', 'Es ist schon unterschrieben.'),
    pair(4, 'It goes to accounting.', 'Es geht an die Buchhaltung.'),
    pair(4, 'It is due on Friday.', 'Es ist am Freitag fällig.'),
    pair(4, 'It explains the change.', 'Es erklärt die Änderung.'),
    pair(4, 'It is enough for today.', 'Es reicht für heute.', 'Für heute reicht es.'),
  ]
}

function personG5(p) {
  const other = p.id === 'ich' ? 'dir' : 'mir'
  const otherEn = p.id === 'ich' ? 'you' : 'me'
  return [
    pair(4, `${p.En} ${V(p, 'help')} ${otherEn} with the bags.`, `${p.Sub} ${conj('helfen', p)} ${other} mit den Taschen.`),
    pair(4, `${p.En} ${V(p, 'give')} ${otherEn} the key.`, `${p.Sub} ${conj('geben', p)} ${other} den Schlüssel.`),
    pair(4, `${p.En} ${V(p, 'show')} ${otherEn} the way.`, `${p.Sub} ${conj('zeigen', p)} ${other} den Weg.`),
    pair(4, `${p.En} ${V(p, 'bring')} ${otherEn} a coffee.`, `${p.Sub} ${conj('bringen', p)} ${other} einen Kaffee.`),
    pair(4, `${p.En} ${V(p, 'tell')} ${otherEn} the time.`, `${p.Sub} ${conj('sagen', p)} ${other} die Uhrzeit.`),
    pair(4, `${p.En} ${V(p, 'lend')} ${otherEn} the charger.`, `${p.Sub} ${conj('leihen', p)} ${other} das Ladegerät.`),
    pair(4, `${p.En} ${V(p, 'send')} ${otherEn} the address.`, `${p.Sub} ${conj('schicken', p)} ${other} die Adresse.`),
    pair(4, `${p.En} ${V(p, 'explain')} ${otherEn} the plan.`, `${p.Sub} ${conj('erklären', p)} ${other} den Plan.`),
    pair(4, `${p.En} ${V(p, 'buy')} ${otherEn} a ticket.`, `${p.Sub} ${conj('kaufen', p)} ${other} eine Fahrkarte.`),
    pair(4, `${p.En} ${V(p, 'write')} ${otherEn} a short message.`, `${p.Sub} ${conj('schreiben', p)} ${other} eine kurze Nachricht.`),
    pair(4, `${p.En} ${V(p, 'answer')} ${otherEn} later.`, `${p.Sub} ${conj('antworten', p)} ${other} später.`, `Später ${conj('antworten', p)} ${mid(p)} ${other}.`),
    pair(4, `${p.En} ${V(p, 'thank', 'thanks')} ${otherEn} for the help.`, `${p.Sub} ${conj('danken', p)} ${other} für die Hilfe.`),
    pair(5, `${p.En} ${V(p, 'believe')} ${otherEn}.`, `${p.Sub} ${conj('glauben', p)} ${other}.`),
    pair(4, `${p.En} ${V(p, 'follow')} ${otherEn} to the office.`, `${p.Sub} ${conj('folgen', p)} ${other} ins Büro.`),
    pair(5, `${p.En} ${V(p, 'trust')} ${otherEn}.`, `${p.Sub} ${conj('vertrauen', p)} ${other}.`),
    pair(4, `${p.En} ${V(p, 'pass')} ${otherEn} the salt.`, `${p.Sub} ${conj('reichen', p)} ${other} das Salz.`),
    pair(4, `${p.En} ${V(p, 'read')} ${otherEn} the note.`, `${p.Sub} ${conj('lesen', p)} ${other} die Notiz vor.`),
    pair(4, `${p.En} ${V(p, 'recommend')} ${otherEn} this café.`, `${p.Sub} ${conj('empfehlen', p)} ${other} dieses Café.`),
    pair(5, `${p.En} ${V(p, 'wish')} ${otherEn} a nice evening.`, `${p.Sub} ${conj('wünschen', p)} ${other} einen schönen Abend.`),
    pair(4, `${p.En} ${V(p, 'leave')} ${otherEn} the umbrella.`, `${p.Sub} ${conj('lassen', p)} ${other} den Schirm da.`),
  ]
}

function esG5() {
  return [
    pair(4, 'It helps me a lot.', 'Es hilft mir sehr.'),
    pair(4, 'It belongs to my sister.', 'Es gehört meiner Schwester.'),
    pair(4, 'It tastes good to me.', 'Es schmeckt mir gut.'),
    pair(4, 'It seems fine to us.', 'Es scheint uns in Ordnung.'),
    pair(4, 'It happens to me often.', 'Es passiert mir oft.'),
    pair(4, 'It is enough for me.', 'Es reicht mir.'),
    pair(4, 'It is important to her.', 'Es ist ihr wichtig.'),
    pair(4, 'It is clear to them.', 'Es ist ihnen klar.'),
    pair(5, 'It occurs to me now.', 'Es fällt mir jetzt ein.', 'Jetzt fällt es mir ein.'),
    pair(4, 'It suits him.', 'Es passt ihm.'),
    pair(4, 'It is missing from the box.', 'Es fehlt in der Kiste.'),
    pair(4, 'It answers the question.', 'Es beantwortet die Frage.'),
    pair(4, 'It gives us more time.', 'Es gibt uns mehr Zeit.'),
    pair(4, 'It shows me the way.', 'Es zeigt mir den Weg.'),
    pair(4, 'It tells you the platform.', 'Es sagt dir das Gleis.'),
    pair(5, 'It matters to the team.', 'Es ist dem Team wichtig.'),
    pair(4, 'It is close to the station.', 'Es ist nah am Bahnhof.'),
    pair(4, 'It is similar to the old one.', 'Es ist dem alten ähnlich.', 'Es ähnelt dem alten.'),
    pair(4, 'It follows the main road.', 'Es folgt der Hauptstraße.'),
    pair(4, 'It thanks the guests.', 'Es dankt den Gästen.'),
  ]
}

function personG6(p) {
  return [
    pair(5, `Today ${enMid(p)} ${V(p, 'work')} from home.`, `Heute ${conj('arbeiten', p)} ${mid(p)} von zu Hause.`),
    pair(5, `Tomorrow ${enMid(p)} ${V(p, 'go', 'goes')} to the doctor.`, `Morgen ${conj('gehen', p)} ${mid(p)} zum Arzt.`),
    pair(5, `Now ${enMid(p)} ${p.have} a minute.`, `Jetzt ${conj('haben', p)} ${mid(p)} eine Minute.`),
    pair(5, `Later ${enMid(p)} ${V(p, 'call')} back.`, `Später ${conj('rufen', p)} ${mid(p)} zurück.`),
    pair(5, `This evening ${enMid(p)} ${V(p, 'cook')}.`, `Heute Abend ${conj('kochen', p)} ${mid(p)}.`),
    pair(5, `On Monday ${enMid(p)} ${V(p, 'start')}.`, `Am Montag ${conj('fangen', p)} ${mid(p)} an.`),
    pair(5, `After work ${enMid(p)} ${V(p, 'buy')} milk.`, `Nach der Arbeit ${conj('kaufen', p)} ${mid(p)} Milch.`),
    pair(5, `At eight ${enMid(p)} ${p.be} at the station.`, `Um acht ${conj('sein', p)} ${mid(p)} am Bahnhof.`),
    pair(5, `In the morning ${enMid(p)} ${V(p, 'drink')} tea.`, `Morgens ${conj('trinken', p)} ${mid(p)} Tee.`),
    pair(5, `This week ${enMid(p)} ${p.have} little time.`, `Diese Woche ${conj('haben', p)} ${mid(p)} wenig Zeit.`),
    pair(5, `Yesterday ${enMid(p)} ${p.s ? 'was' : p.En === 'I' ? 'was' : 'were'} in town.`, `Gestern ${p.v === 'ich' ? 'war' : p.v === 'du' ? 'warst' : p.v === 'er' ? 'war' : p.v === 'ihr' ? 'wart' : 'waren'} ${mid(p)} in der Stadt.`),
    pair(5, `Then ${enMid(p)} ${V(p, 'take')} the tram.`, `Dann ${conj('nehmen', p)} ${mid(p)} die Straßenbahn.`),
    pair(5, `First ${enMid(p)} ${V(p, 'read')} the mail.`, `Zuerst ${conj('lesen', p)} ${mid(p)} die Mail.`),
    pair(5, `After that ${enMid(p)} ${V(p, 'write')} back.`, `Danach ${conj('schreiben', p)} ${mid(p)} zurück.`),
    pair(5, `On the weekend ${enMid(p)} ${V(p, 'sleep')} longer.`, `Am Wochenende ${conj('schlafen', p)} ${mid(p)} länger.`),
    pair(5, `At lunch ${enMid(p)} ${V(p, 'meet')} a colleague.`, `In der Mittagspause ${conj('treffen', p)} ${mid(p)} einen Kollegen.`),
    pair(5, `Tonight ${enMid(p)} ${V(p, 'stay')} home.`, `Heute Abend ${conj('bleiben', p)} ${mid(p)} zu Hause.`),
    pair(5, `In ten minutes ${enMid(p)} ${p.be} there.`, `In zehn Minuten ${conj('sein', p)} ${mid(p)} da.`),
    pair(5, `Next week ${enMid(p)} ${V(p, 'fly', 'flies')} to Vienna.`, `Nächste Woche ${conj('fliegen', p)} ${mid(p)} nach Wien.`),
    pair(5, `Before the meeting ${enMid(p)} ${V(p, 'print')} the notes.`, `Vor dem Meeting ${conj('drucken', p)} ${mid(p)} die Notizen aus.`),
  ]
}

function esG6() {
  return [
    pair(5, 'Today it is colder.', 'Heute ist es kälter.'),
    pair(5, 'Tomorrow it starts at ten.', 'Morgen fängt es um zehn an.'),
    pair(5, 'Now it is quiet.', 'Jetzt ist es ruhig.'),
    pair(5, 'Later it will be full.', 'Später wird es voll.'),
    pair(5, 'This evening it closes early.', 'Heute Abend macht es früh zu.'),
    pair(5, 'On Monday it is closed.', 'Am Montag ist es zu.'),
    pair(5, 'After lunch it opens again.', 'Nach dem Mittagessen macht es wieder auf.'),
    pair(5, 'At eight it is still dark.', 'Um acht ist es noch dunkel.'),
    pair(5, 'In the morning it is cheaper.', 'Morgens ist es günstiger.'),
    pair(5, 'This week it is on sale.', 'Diese Woche ist es im Angebot.'),
    pair(5, 'Yesterday it rained all day.', 'Gestern hat es den ganzen Tag geregnet.'),
    pair(5, 'Then it stopped.', 'Dann hat es aufgehört.'),
    pair(5, 'First it looks complicated.', 'Zuerst sieht es kompliziert aus.'),
    pair(5, 'After that it is easy.', 'Danach ist es einfach.'),
    pair(5, 'On the weekend it is busy.', 'Am Wochenende ist es voll.'),
    pair(5, 'At lunch it is loud.', 'In der Mittagspause ist es laut.'),
    pair(5, 'Tonight it stays open.', 'Heute Abend bleibt es offen.'),
    pair(5, 'In ten minutes it is ready.', 'In zehn Minuten ist es fertig.'),
    pair(5, 'Next week it is cheaper.', 'Nächste Woche ist es billiger.'),
    pair(5, 'Before the meeting it is quiet.', 'Vor dem Meeting ist es ruhig.'),
  ]
}

function personG7(p) {
  return [
    pair(5, `${p.En} must work today.`, `${p.Sub} ${conj('müssen', p)} heute arbeiten.`, `Heute ${conj('müssen', p)} ${mid(p)} arbeiten.`),
    pair(5, `${p.En} can come later.`, `${p.Sub} ${conj('können', p)} später kommen.`, `Später ${conj('können', p)} ${mid(p)} kommen.`),
    pair(5, `${p.En} want to buy bread.`, `${p.Sub} ${conj('wollen', p)} Brot kaufen.`),
    pair(5, `${p.En} would like a coffee.`, `${p.Sub} ${conj('möchten', p)} einen Kaffee.`),
    pair(5, `${p.En} should call the office.`, `${p.Sub} ${conj('sollen', p)} im Büro anrufen.`),
    pair(5, `${p.En} may sit here.`, `${p.Sub} ${conj('dürfen', p)} hier sitzen.`),
    pair(5, `${p.En} must leave at six.`, `${p.Sub} ${conj('müssen', p)} um sechs gehen.`),
    pair(5, `${p.En} can help tomorrow.`, `${p.Sub} ${conj('können', p)} morgen helfen.`, `Morgen ${conj('können', p)} ${mid(p)} helfen.`),
    pair(5, `${p.En} want to stay home.`, `${p.Sub} ${conj('wollen', p)} zu Hause bleiben.`),
    pair(5, `${p.En} would like to pay by card.`, `${p.Sub} ${conj('möchten', p)} mit Karte zahlen.`),
    pair(5, `${p.En} should take an umbrella.`, `${p.Sub} ${conj('sollen', p)} einen Schirm mitnehmen.`),
    pair(5, `${p.En} cannot find the key.`, `${p.Sub} ${conj('können', p)} den Schlüssel nicht finden.`),
    pair(5, `${p.En} must buy a ticket first.`, `${p.Sub} ${conj('müssen', p)} zuerst eine Fahrkarte kaufen.`),
    pair(6, `${p.En} can speak a little German.`, `${p.Sub} ${conj('können', p)} ein bisschen Deutsch sprechen.`),
    pair(5, `${p.En} want to book a table.`, `${p.Sub} ${conj('wollen', p)} einen Tisch reservieren.`),
    pair(5, `${p.En} would like to sit outside.`, `${p.Sub} ${conj('möchten', p)} draußen sitzen.`),
    pair(6, `${p.En} should write that down.`, `${p.Sub} ${conj('sollen', p)} das aufschreiben.`),
    pair(5, `${p.En} may open the window.`, `${p.Sub} ${conj('dürfen', p)} das Fenster öffnen.`),
    pair(6, `${p.En} must change trains in Cologne.`, `${p.Sub} ${conj('müssen', p)} in Köln umsteigen.`),
    pair(5, `${p.En} can wait here.`, `${p.Sub} ${conj('können', p)} hier warten.`),
  ]
}

function esG7() {
  return [
    pair(5, 'It must be ready today.', 'Es muss heute fertig sein.', 'Heute muss es fertig sein.'),
    pair(5, 'It can wait until tomorrow.', 'Es kann bis morgen warten.'),
    pair(5, 'It should stay in the fridge.', 'Es soll im Kühlschrank bleiben.'),
    pair(5, 'It may take a while.', 'Es kann eine Weile dauern.', 'Es dürfte eine Weile dauern.'),
    pair(5, 'It must not get wet.', 'Es darf nicht nass werden.'),
    pair(5, 'It can stay here.', 'Es kann hier bleiben.'),
    pair(5, 'It should arrive today.', 'Es soll heute ankommen.', 'Heute soll es ankommen.'),
    pair(5, 'It must be signed.', 'Es muss unterschrieben werden.'),
    pair(5, 'It can go in the bag.', 'Es kann in die Tasche.'),
    pair(6, 'It should be enough.', 'Es sollte reichen.'),
    pair(5, 'It must cool down.', 'Es muss abkühlen.'),
    pair(5, 'It can start now.', 'Es kann jetzt anfangen.', 'Jetzt kann es anfangen.'),
    pair(5, 'It should be quiet here.', 'Es soll hier ruhig sein.'),
    pair(6, 'It may rain later.', 'Es kann später regnen.', 'Später kann es regnen.'),
    pair(5, 'It must be paid today.', 'Es muss heute bezahlt werden.'),
    pair(5, 'It can stay open.', 'Es kann offen bleiben.'),
    pair(5, 'It should fit in the box.', 'Es soll in die Kiste passen.'),
    pair(6, 'It must not be late.', 'Es darf nicht zu spät sein.'),
    pair(5, 'It can wait until Monday.', 'Es kann bis Montag warten.'),
    pair(5, 'It should work now.', 'Es sollte jetzt funktionieren.', 'Jetzt sollte es funktionieren.'),
  ]
}

function personG8(p) {
  const a = (inf) => sep(inf, p)
  return [
    pair(6, `${p.En} ${V(p, 'call')} later.`, `${p.Sub} ${a('anrufen').verb} später ${a('anrufen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'get up', 'gets up')} at seven.`, `${p.Sub} ${a('aufstehen').verb} um sieben ${a('aufstehen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'shop')} after work.`, `${p.Sub} ${a('einkaufen').verb} nach der Arbeit ${a('einkaufen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'bring')} the charger.`, `${p.Sub} ${a('mitbringen').verb} das Ladegerät ${a('mitbringen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'start')} at nine.`, `${p.Sub} ${a('anfangen').verb} um neun ${a('anfangen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'stop')} at five.`, `${p.Sub} ${a('aufhören').verb} um fünf ${a('aufhören').prefix}.`),
    pair(6, `${p.En} ${V(p, 'arrive')} tomorrow morning.`, `${p.Sub} ${a('ankommen').verb} morgen früh ${a('ankommen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'leave')} at half past six.`, `${p.Sub} ${a('abfahren').verb} um halb sieben ${a('abfahren').prefix}.`),
    pair(6, `${p.En} ${V(p, 'change')} in Frankfurt.`, `${p.Sub} ${a('umsteigen').verb} in Frankfurt ${a('umsteigen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'get on', 'gets on')} at the front.`, `${p.Sub} ${a('einsteigen').verb} vorne ${a('einsteigen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'get off', 'gets off')} at the next stop.`, `${p.Sub} ${a('aussteigen').verb} an der nächsten Haltestelle ${a('aussteigen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'print')} the form.`, `${p.Sub} ${a('ausdrucken').verb} das Formular ${a('ausdrucken').prefix}.`),
    pair(6, `${p.En} ${V(p, 'forward')} the mail.`, `${p.Sub} ${a('weiterleiten').verb} die Mail ${a('weiterleiten').prefix}.`),
    pair(6, `${p.En} ${V(p, 'cancel')} the appointment.`, `${p.Sub} ${a('absagen').verb} den Termin ${a('absagen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'invite')} two friends.`, `${p.Sub} ${a('einladen').verb} zwei Freunde ${a('einladen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'pick up', 'picks up')} the parcel.`, `${p.Sub} ${a('abholen').verb} das Paket ${a('abholen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'turn on', 'turns on')} the light.`, `${p.Sub} ${a('anmachen').verb} das Licht ${a('anmachen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'turn off', 'turns off')} the computer.`, `${p.Sub} ${a('ausmachen').verb} den Computer ${a('ausmachen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'come back', 'comes back')} soon.`, `${p.Sub} ${a('zurückkommen').verb} bald ${a('zurückkommen').prefix}.`),
    pair(6, `${p.En} ${V(p, 'write down', 'writes down')} the number.`, `${p.Sub} ${a('aufschreiben').verb} die Nummer ${a('aufschreiben').prefix}.`),
  ]
}

function esG8() {
  return [
    pair(6, 'It starts at nine.', 'Es fängt um neun an.'),
    pair(6, 'It stops at five.', 'Es hört um fünf auf.'),
    pair(6, 'It arrives tomorrow morning.', 'Es kommt morgen früh an.'),
    pair(6, 'It leaves at half past six.', 'Es fährt um halb sieben ab.'),
    pair(6, 'It looks good.', 'Es sieht gut aus.'),
    pair(6, 'It turns on by itself.', 'Es geht von selbst an.'),
    pair(6, 'It turns off at night.', 'Es geht nachts aus.'),
    pair(6, 'It comes back on Monday.', 'Es kommt am Montag zurück.'),
    pair(6, 'It falls down easily.', 'Es fällt leicht runter.'),
    pair(6, 'It stays on overnight.', 'Es bleibt über Nacht an.'),
    pair(6, 'It fills up quickly.', 'Es füllt sich schnell auf.'),
    pair(6, 'It cools down slowly.', 'Es kühlt langsam ab.'),
    pair(6, 'It heats up fast.', 'Es heizt sich schnell auf.'),
    pair(6, 'It shuts down at six.', 'Es fährt um sechs runter.'),
    pair(6, 'It lights up in the dark.', 'Es leuchtet im Dunkeln auf.'),
    pair(6, 'It hangs out of the bag.', 'Es hängt aus der Tasche raus.'),
    pair(6, 'It sticks out at the back.', 'Es steht hinten raus.'),
    pair(6, 'It goes on after the break.', 'Es geht nach der Pause weiter.'),
    pair(6, 'It breaks off easily.', 'Es bricht leicht ab.'),
    pair(6, 'It holds on until Friday.', 'Es hält bis Freitag durch.'),
  ]
}

function personG9(p) {
  const auxHave = conj('haben', p)
  const auxSein = conj('sein', p)
  return [
    pair(6, `${p.En} already read the email.`, `${p.Sub} ${auxHave} die Mail schon gelesen.`, `${p.Sub} ${auxHave} schon die Mail gelesen.`),
    pair(6, `${p.En} bought bread.`, `${p.Sub} ${auxHave} Brot gekauft.`),
    pair(6, `${p.En} wrote back.`, `${p.Sub} ${auxHave} zurückgeschrieben.`),
    pair(6, `${p.En} sent the file.`, `${p.Sub} ${auxHave} die Datei geschickt.`),
    pair(6, `${p.En} called the office.`, `${p.Sub} ${auxHave} im Büro angerufen.`),
    pair(7, `${p.En} went home early.`, `${p.Sub} ${auxSein} früh nach Hause gegangen.`),
    pair(6, `${p.En} came by bus.`, `${p.Sub} ${auxSein} mit dem Bus gekommen.`),
    pair(6, `${p.En} stayed home.`, `${p.Sub} ${auxSein} zu Hause geblieben.`),
    pair(6, `${p.En} ate already.`, `${p.Sub} ${auxHave} schon gegessen.`),
    pair(6, `${p.En} drank a coffee.`, `${p.Sub} ${auxHave} einen Kaffee getrunken.`),
    pair(7, `${p.En} took the train.`, `${p.Sub} ${auxHave} den Zug genommen.`),
    pair(6, `${p.En} found the key.`, `${p.Sub} ${auxHave} den Schlüssel gefunden.`),
    pair(7, `${p.En} forgot the umbrella.`, `${p.Sub} ${auxHave} den Schirm vergessen.`),
    pair(6, `${p.En} paid by card.`, `${p.Sub} ${auxHave} mit Karte bezahlt.`),
    pair(7, `${p.En} met a friend.`, `${p.Sub} ${auxHave} ${p.id === 'ich' ? 'einen Freund' : 'einen Freund'} getroffen.`),
    pair(6, `${p.En} booked a table.`, `${p.Sub} ${auxHave} einen Tisch reserviert.`),
    pair(7, `${p.En} missed the bus.`, `${p.Sub} ${auxHave} den Bus verpasst.`),
    pair(6, `${p.En} opened the window.`, `${p.Sub} ${auxHave} das Fenster geöffnet.`),
    pair(7, `${p.En} brought cake.`, `${p.Sub} ${auxHave} Kuchen mitgebracht.`),
    pair(6, `${p.En} finished the work.`, `${p.Sub} ${auxHave} die Arbeit beendet.`),
  ]
}

function esG9() {
  return [
    pair(6, 'It already arrived.', 'Es ist schon angekommen.'),
    pair(6, 'It worked yesterday.', 'Es hat gestern funktioniert.'),
    pair(6, 'It rained last night.', 'Es hat letzte Nacht geregnet.'),
    pair(6, 'It stayed closed.', 'Es ist geschlossen geblieben.'),
    pair(6, 'It got cold.', 'Es ist kalt geworden.'),
    pair(6, 'It took an hour.', 'Es hat eine Stunde gedauert.'),
    pair(7, 'It broke this morning.', 'Es ist heute Morgen kaputtgegangen.'),
    pair(6, 'It helped a lot.', 'Es hat sehr geholfen.'),
    pair(6, 'It cost twenty euros.', 'Es hat zwanzig Euro gekostet.'),
    pair(6, 'It started late.', 'Es hat spät angefangen.'),
    pair(6, 'It ended on time.', 'Es hat pünktlich aufgehört.'),
    pair(7, 'It fell off the table.', 'Es ist vom Tisch gefallen.'),
    pair(6, 'It stayed in the bag.', 'Es ist in der Tasche geblieben.'),
    pair(6, 'It opened easily.', 'Es hat sich leicht geöffnet.'),
    pair(7, 'It disappeared.', 'Es ist verschwunden.'),
    pair(6, 'It changed a lot.', 'Es hat sich sehr verändert.'),
    pair(6, 'It fitted in the box.', 'Es hat in die Kiste gepasst.'),
    pair(7, 'It went well.', 'Es ist gut gelaufen.'),
    pair(6, 'It tasted better.', 'Es hat besser geschmeckt.'),
    pair(6, 'It was enough.', 'Es hat gereicht.'),
  ]
}

function personG10(p) {
  return [
    pair(7, `${p.En} ${p.be} staying home because ${enMid(p)} ${p.be} sick.`, `${p.Sub} ${conj('bleiben', p)} zu Hause, weil ${mid(p)} krank ${conj('sein', p)}.`),
    pair(7, `${p.En} ${V(p, 'think')} that the shop is closed.`, `${p.Sub} ${conj('denken', p)}, dass der Laden zu ist.`),
    pair(7, `${p.En} ${p.be} leaving because the train is early.`, `${p.Sub} ${conj('gehen', p)}, weil der Zug früh fährt.`),
    pair(8, `${p.En} ${V(p, 'hope')} that ${enMid(p)} ${p.have} time tomorrow.`, `${p.Sub} ${conj('hoffen', p)}, dass ${mid(p)} morgen Zeit ${conj('haben', p)}.`),
    pair(7, `${p.En} ${p.be} calling because ${enMid(p)} ${p.have} a question.`, `${p.Sub} ${conj('rufen', p)} an, weil ${mid(p)} eine Frage ${conj('haben', p)}.`),
    pair(8, `${p.En} ${V(p, 'know')} that the office opens at eight.`, `${p.Sub} ${conj('wissen', p)}, dass das Büro um acht öffnet.`),
    pair(7, `${p.En} ${p.be} waiting because the bus is late.`, `${p.Sub} ${conj('warten', p)}, weil der Bus Verspätung hat.`),
    pair(8, `${p.En} said that ${enMid(p)} would come later.`, `${p.Sub} ${conj('haben', p)} gesagt, dass ${mid(p)} später ${conj('kommen', p)}.`),
    pair(7, `${p.En} ${p.be} cooking because guests are coming.`, `${p.Sub} ${conj('kochen', p)}, weil Gäste kommen.`),
    pair(8, `${p.En} ${V(p, 'believe')} that it works.`, `${p.Sub} ${conj('glauben', p)}, dass es funktioniert.`),
    pair(7, `${p.En} ${p.be} tired because ${enMid(p)} worked late.`, `${p.Sub} ${conj('sein', p)} müde, weil ${mid(p)} lange gearbeitet ${conj('haben', p)}.`),
    pair(8, `${p.En} heard that the meeting is cancelled.`, `${p.Sub} ${conj('haben', p)} gehört, dass das Meeting ausfällt.`),
    pair(7, `${p.En} ${p.be} taking a jacket because it is cold.`, `${p.Sub} ${conj('nehmen', p)} eine Jacke, weil es kalt ist.`),
    pair(8, `${p.En} ${V(p, 'see')} that the door is open.`, `${p.Sub} ${conj('sehen', p)}, dass die Tür offen ist.`),
    pair(7, `${p.En} ${p.be} writing because ${enMid(p)} ${V(p, 'need')} the address.`, `${p.Sub} ${conj('schreiben', p)}, weil ${mid(p)} die Adresse ${conj('brauchen', p)}.`),
    pair(8, `${p.En} ${V(p, 'think')} that we should start.`, `${p.Sub} ${conj('denken', p)}, dass wir anfangen sollten.`),
    pair(7, `${p.En} ${p.be} staying because the rain is heavy.`, `${p.Sub} ${conj('bleiben', p)}, weil der Regen stark ist.`),
    pair(8, `${p.En} ${V(p, 'hope')} that the parcel arrives today.`, `${p.Sub} ${conj('hoffen', p)}, dass das Paket heute ankommt.`),
    pair(7, `${p.En} ${p.be} hurrying because ${enMid(p)} ${p.be} late.`, `${p.Sub} ${conj('beeilen', p)} ${p.acc}, weil ${mid(p)} spät ${conj('sein', p)}.`),
    pair(8, `${p.En} ${V(p, 'know')} that ${enMid(p)} must sign here.`, `${p.Sub} ${conj('wissen', p)}, dass ${mid(p)} hier unterschreiben ${conj('müssen', p)}.`),
  ]
}

function esG10() {
  return [
    pair(7, 'It is closed because it is Sunday.', 'Es ist zu, weil Sonntag ist.'),
    pair(7, 'It says that the shop opens at eight.', 'Es steht da, dass der Laden um acht öffnet.'),
    pair(7, 'It is late because the train stopped.', 'Es ist spät, weil der Zug gehalten hat.'),
    pair(8, 'It is clear that we need more time.', 'Es ist klar, dass wir mehr Zeit brauchen.'),
    pair(7, 'It is cold, so it stays inside.', 'Es bleibt drinnen, weil es kalt ist.'),
    pair(8, 'It is good that the mail arrived.', 'Es ist gut, dass die Mail angekommen ist.'),
    pair(7, 'It is empty because nobody came.', 'Es ist leer, weil niemand gekommen ist.'),
    pair(8, 'It seems that the file is missing.', 'Es scheint, dass die Datei fehlt.'),
    pair(7, 'It is loud because the window is open.', 'Es ist laut, weil das Fenster offen ist.'),
    pair(8, 'It is true that the price went up.', 'Es stimmt, dass der Preis gestiegen ist.'),
    pair(7, 'It is dark because the light is off.', 'Es ist dunkel, weil das Licht aus ist.'),
    pair(8, 'It is possible that it rains later.', 'Es ist möglich, dass es später regnet.'),
    pair(7, 'It is full because it is Friday.', 'Es ist voll, weil Freitag ist.'),
    pair(8, 'It is important that it stays dry.', 'Es ist wichtig, dass es trocken bleibt.'),
    pair(7, 'It is cheap because it is on sale.', 'Es ist billig, weil es im Angebot ist.'),
    pair(8, 'It is nice that you wrote back.', 'Es ist nett, dass du zurückgeschrieben hast.'),
    pair(7, 'It is broken because it fell down.', 'Es ist kaputt, weil es runtergefallen ist.'),
    pair(8, 'It is enough that it works.', 'Es reicht, dass es funktioniert.'),
    pair(7, 'It is quiet because the children are asleep.', 'Es ist ruhig, weil die Kinder schlafen.'),
    pair(8, 'It is better that it stays here.', 'Es ist besser, dass es hier bleibt.'),
  ]
}

function personG11(p) {
  return [
    pair(1, `${p.En} ${p.be} fine, thanks.`, `${p.Sub} ${conj('sein', p)} gut, danke.`),
    pair(1, `${p.En} ${p.have} a dog.`, `${p.Sub} ${conj('haben', p)} einen Hund.`),
    pair(1, `${p.En} live near the park.`, `${p.Sub} ${conj('wohnen', p)} in der Nähe vom Park.`),
    pair(2, `${p.En} come from Hamburg.`, `${p.Sub} ${conj('kommen', p)} aus Hamburg.`),
    pair(2, `${p.En} work as a nurse.`, `${p.Sub} ${conj('arbeiten', p)} als Pflegekraft.`),
    pair(1, `${p.En} ${p.be} in a hurry.`, `${p.Sub} ${conj('sein', p)} in Eile.`),
    pair(1, `${p.En} ${p.have} no cash.`, `${p.Sub} ${conj('haben', p)} kein Bargeld.`),
    pair(2, `${p.En} ${p.be} on holiday.`, `${p.Sub} ${conj('sein', p)} im Urlaub.`),
    pair(1, `${p.En} ${p.be} in the bathroom.`, `${p.Sub} ${conj('sein', p)} im Bad.`),
    pair(2, `${p.En} ${p.have} a headache.`, `${p.Sub} ${conj('haben', p)} Kopfschmerzen.`),
    pair(1, `${p.En} ${p.be} almost there.`, `${p.Sub} ${conj('sein', p)} fast da.`),
    pair(2, `${p.En} speak English at work.`, `${p.Sub} ${conj('sprechen', p)} auf der Arbeit Englisch.`),
    pair(1, `${p.En} ${p.have} the tickets.`, `${p.Sub} ${conj('haben', p)} die Tickets.`),
    pair(2, `${p.En} ${p.be} free this evening.`, `${p.Sub} ${conj('sein', p)} heute Abend frei.`, `${p.Sub} ${conj('sein', p)} frei heute Abend.`),
    pair(1, `${p.En} ${p.be} in room twelve.`, `${p.Sub} ${conj('sein', p)} in Zimmer zwölf.`),
    pair(2, `${p.En} wait in the lobby.`, `${p.Sub} ${conj('warten', p)} in der Lobby.`),
    pair(1, `${p.En} ${p.have} a reservation.`, `${p.Sub} ${conj('haben', p)} eine Reservierung.`),
    pair(2, `${p.En} ${p.be} from Berlin.`, `${p.Sub} ${conj('sein', p)} aus Berlin.`),
    pair(1, `${p.En} ${p.have} enough time.`, `${p.Sub} ${conj('haben', p)} genug Zeit.`),
    pair(2, `${p.En} ${p.be} back soon.`, `${p.Sub} ${conj('sein', p)} bald zurück.`, `Bald ${conj('sein', p)} ${mid(p)} zurück.`),
  ]
}

function esG11() {
  return [
    pair(1, 'It is fine.', 'Es ist in Ordnung.'),
    pair(1, 'It is sunny.', 'Es ist sonnig.'),
    pair(1, 'It is windy.', 'Es ist windig.'),
    pair(1, 'It is foggy.', 'Es ist neblig.'),
    pair(2, 'It is almost noon.', 'Es ist fast Mittag.'),
    pair(1, 'It is already dark.', 'Es ist schon dunkel.'),
    pair(1, 'It is still light.', 'Es ist noch hell.'),
    pair(2, 'It is quite far.', 'Es ist ziemlich weit.'),
    pair(1, 'It is very close.', 'Es ist ganz nah.'),
    pair(2, 'It is free of charge.', 'Es ist kostenlos.'),
    pair(1, 'It is sold out.', 'Es ist ausverkauft.'),
    pair(2, 'It is on the left.', 'Es ist links.'),
    pair(1, 'It is on the right.', 'Es ist rechts.'),
    pair(2, 'It is upstairs.', 'Es ist oben.'),
    pair(1, 'It is downstairs.', 'Es ist unten.'),
    pair(2, 'It is around the corner.', 'Es ist um die Ecke.'),
    pair(1, 'It is across the street.', 'Es ist gegenüber.'),
    pair(2, 'It is worth it.', 'Es lohnt sich.'),
    pair(1, 'It is no problem.', 'Es ist kein Problem.'),
    pair(2, 'It is almost done.', 'Es ist fast fertig.'),
  ]
}

function personG12(p) {
  return [
    pair(3, `${p.En} ${V(p, 'need')} milk and eggs.`, `${p.Sub} ${conj('brauchen', p)} Milch und Eier.`),
    pair(3, `${p.En} ${V(p, 'buy')} apples at the market.`, `${p.Sub} ${conj('kaufen', p)} Äpfel auf dem Markt.`),
    pair(3, `${p.En} ${V(p, 'take')} a basket.`, `${p.Sub} ${conj('nehmen', p)} einen Korb.`),
    pair(3, `${p.En} ${V(p, 'look for', 'looks for')} the rice.`, `${p.Sub} ${conj('suchen', p)} den Reis.`),
    pair(3, `${p.En} ${V(p, 'find')} the olive oil.`, `${p.Sub} ${conj('finden', p)} das Olivenöl.`),
    pair(3, `${p.En} ${V(p, 'try', 'tries')} the cheese.`, `${p.Sub} ${conj('probieren', p)} den Käse.`),
    pair(3, `${p.En} ${V(p, 'pay')} at the till.`, `${p.Sub} ${conj('zahlen', p)} an der Kasse.`),
    pair(3, `${p.En} ${V(p, 'need')} a bag.`, `${p.Sub} ${conj('brauchen', p)} eine Tüte.`),
    pair(3, `${p.En} ${V(p, 'buy')} a cheaper brand.`, `${p.Sub} ${conj('kaufen', p)} eine günstigere Marke.`),
    pair(4, `${p.En} ${V(p, 'return')} the shirt.`, `${p.Sub} ${conj('bringen', p)} das Hemd zurück.`),
    pair(3, `${p.En} ${V(p, 'ask')} for the receipt.`, `${p.Sub} ${conj('bitten', p)} um den Kassenzettel.`),
    pair(3, `${p.En} ${V(p, 'weigh')} the tomatoes.`, `${p.Sub} ${conj('wiegen', p)} die Tomaten.`),
    pair(3, `${p.En} ${V(p, 'choose')} the smaller size.`, `${p.Sub} ${conj('wählen', p)} die kleinere Größe.`),
    pair(4, `${p.En} ${V(p, 'order')} coffee beans online.`, `${p.Sub} ${conj('bestellen', p)} online Kaffeebohnen.`, `${p.Sub} ${conj('bestellen', p)} Kaffeebohnen online.`),
    pair(3, `${p.En} ${V(p, 'forget')} the shopping list.`, `${p.Sub} ${conj('vergessen', p)} den Einkaufszettel.`),
    pair(3, `${p.En} ${V(p, 'carry')} the heavy bag.`, `${p.Sub} ${conj('tragen', p)} die schwere Tasche.`),
    pair(4, `${p.En} ${V(p, 'compare')} the prices.`, `${p.Sub} ${conj('vergleichen', p)} die Preise.`),
    pair(3, `${p.En} ${V(p, 'need')} stamps.`, `${p.Sub} ${conj('brauchen', p)} Briefmarken.`),
    pair(3, `${p.En} ${V(p, 'buy')} flowers for Sunday.`, `${p.Sub} ${conj('kaufen', p)} Blumen für Sonntag.`),
    pair(4, `${p.En} ${V(p, 'pick up', 'picks up')} the order.`, `${p.Sub} ${conj('holen', p)} die Bestellung ab.`),
  ]
}

function esG12() {
  return [
    pair(3, 'It costs three euros.', 'Es kostet drei Euro.'),
    pair(3, 'It is on sale.', 'Es ist im Angebot.'),
    pair(3, 'It is out of stock.', 'Es ist ausverkauft.'),
    pair(3, 'It is in aisle four.', 'Es ist in Gang vier.'),
    pair(3, 'It needs a bag.', 'Es braucht eine Tüte.'),
    pair(4, 'It is cheaper online.', 'Es ist online günstiger.', 'Es ist günstiger online.'),
    pair(3, 'It has a long date.', 'Es hat ein langes Datum.'),
    pair(3, 'It is too sweet.', 'Es ist zu süß.'),
    pair(3, 'It is fresh today.', 'Es ist heute frisch.', 'Es ist frisch heute.'),
    pair(4, 'It comes in two sizes.', 'Es gibt es in zwei Größen.'),
    pair(3, 'It is the last one.', 'Es ist das letzte.'),
    pair(3, 'It is organic.', 'Es ist bio.'),
    pair(4, 'It is reduced by half.', 'Es ist um die Hälfte reduziert.'),
    pair(3, 'It is at the back.', 'Es ist hinten.'),
    pair(3, 'It is next to the bread.', 'Es ist neben dem Brot.'),
    pair(4, 'It is worth the price.', 'Es ist den Preis wert.'),
    pair(3, 'It is too big for the bag.', 'Es ist zu groß für die Tüte.'),
    pair(3, 'It is in the freezer.', 'Es ist im Gefrierfach.'),
    pair(4, 'It is cheaper than yesterday.', 'Es ist billiger als gestern.', 'Es ist günstiger als gestern.'),
    pair(3, 'It is ready at the counter.', 'Es liegt an der Theke bereit.'),
  ]
}

function personG13(p) {
  return [
    pair(4, `${p.En} ${V(p, 'take')} the train to Hamburg.`, `${p.Sub} ${conj('nehmen', p)} den Zug nach Hamburg.`),
    pair(4, `${p.En} ${V(p, 'fly', 'flies')} on Friday.`, `${p.Sub} ${conj('fliegen', p)} am Freitag.`),
    pair(4, `${p.En} ${V(p, 'need')} a window seat.`, `${p.Sub} ${conj('brauchen', p)} einen Fensterplatz.`),
    pair(4, `${p.En} ${V(p, 'have')} a reservation.`, `${p.Sub} ${conj('haben', p)} eine Reservierung.`),
    pair(4, `${p.En} ${V(p, 'wait')} on platform three.`, `${p.Sub} ${conj('warten', p)} auf Gleis drei.`),
    pair(4, `${p.En} ${V(p, 'change')} in Cologne.`, `${p.Sub} ${conj('steigen', p)} in Köln um.`),
    pair(4, `${p.En} ${V(p, 'arrive')} at noon.`, `${p.Sub} ${conj('kommen', p)} um zwölf an.`),
    pair(4, `${p.En} ${V(p, 'leave')} after breakfast.`, `${p.Sub} ${conj('fahren', p)} nach dem Frühstück los.`),
    pair(4, `${p.En} ${V(p, 'book')} a room for two nights.`, `${p.Sub} ${conj('buchen', p)} ein Zimmer für zwei Nächte.`),
    pair(5, `${p.En} ${V(p, 'ask')} for the wifi password.`, `${p.Sub} ${conj('fragen', p)} nach dem WLAN-Passwort.`),
    pair(4, `${p.En} ${V(p, 'pack')} a light jacket.`, `${p.Sub} ${conj('packen', p)} eine leichte Jacke ein.`),
    pair(4, `${p.En} ${V(p, 'show')} the ticket.`, `${p.Sub} ${conj('zeigen', p)} die Fahrkarte.`),
    pair(5, `${p.En} ${V(p, 'miss')} the connection.`, `${p.Sub} ${conj('verpassen', p)} den Anschluss.`),
    pair(4, `${p.En} ${V(p, 'walk')} to the hotel.`, `${p.Sub} ${conj('gehen', p)} zum Hotel.`),
    pair(4, `${p.En} ${V(p, 'take')} a taxi from the airport.`, `${p.Sub} ${conj('nehmen', p)} ein Taxi vom Flughafen.`),
    pair(5, `${p.En} ${V(p, 'check in', 'checks in')} online.`, `${p.Sub} ${conj('checken', p)} online ein.`),
    pair(4, `${p.En} ${V(p, 'need')} the passport.`, `${p.Sub} ${conj('brauchen', p)} den Pass.`),
    pair(4, `${p.En} ${V(p, 'stay')} near the station.`, `${p.Sub} ${conj('bleiben', p)} in der Nähe vom Bahnhof.`),
    pair(5, `${p.En} ${V(p, 'buy')} a day ticket.`, `${p.Sub} ${conj('kaufen', p)} eine Tageskarte.`),
    pair(4, `${p.En} ${V(p, 'get off', 'gets off')} at the next stop.`, `${p.Sub} ${conj('steigen', p)} an der nächsten Haltestelle aus.`),
  ]
}

function esG13() {
  return [
    pair(4, 'It leaves from platform three.', 'Es fährt von Gleis drei ab.'),
    pair(4, 'It arrives at noon.', 'Es kommt um zwölf an.'),
    pair(4, 'It is delayed by twenty minutes.', 'Es hat zwanzig Minuten Verspätung.'),
    pair(4, 'It stops in Cologne.', 'Es hält in Köln.'),
    pair(4, 'It goes to the airport.', 'Es fährt zum Flughafen.'),
    pair(4, 'It is the last train.', 'Es ist der letzte Zug.'),
    pair(5, 'It is cheaper in the morning.', 'Es ist morgens günstiger.'),
    pair(4, 'It is fully booked.', 'Es ist ausgebucht.'),
    pair(4, 'It includes breakfast.', 'Es ist mit Frühstück.'),
    pair(4, 'It is near the station.', 'Es ist in der Nähe vom Bahnhof.'),
    pair(5, 'It takes two hours.', 'Es dauert zwei Stunden.'),
    pair(4, 'It is a direct train.', 'Es ist ein Direktzug.'),
    pair(4, 'It leaves every hour.', 'Es fährt jede Stunde.'),
    pair(4, 'It is on the left after the exit.', 'Es ist links nach dem Ausgang.'),
    pair(5, 'It is closed for renovation.', 'Es ist wegen Umbau zu.'),
    pair(4, 'It has free wifi.', 'Es hat kostenloses WLAN.'),
    pair(4, 'It is a quiet hotel.', 'Es ist ein ruhiges Hotel.'),
    pair(5, 'It is sold out this weekend.', 'Es ist dieses Wochenende ausverkauft.'),
    pair(4, 'It is the stop after the church.', 'Es ist die Haltestelle nach der Kirche.'),
    pair(4, 'It is easier by tram.', 'Es ist einfacher mit der Straßenbahn.'),
  ]
}

function personG14(p) {
  return [
    pair(4, `${p.En} ${V(p, 'call')} ${p.enPoss} mother.`, `${p.Sub} ${conj('rufen', p)} ${poss(p, 'f', 'acc')} Mutter an.`),
    pair(4, `${p.En} ${V(p, 'visit')} ${p.enPoss} brother.`, `${p.Sub} ${conj('besuchen', p)} ${poss(p, 'm', 'acc')} Bruder.`),
    pair(4, `${p.En} ${V(p, 'help')} ${p.enPoss} father.`, `${p.Sub} ${conj('helfen', p)} ${poss(p, 'm', 'dat')} Vater.`),
    pair(4, `${p.En} ${V(p, 'pick up', 'picks up')} the children.`, `${p.Sub} ${conj('holen', p)} die Kinder ab.`),
    pair(4, `${p.En} ${V(p, 'cook')} for the family.`, `${p.Sub} ${conj('kochen', p)} für die Familie.`),
    pair(4, `${p.En} ${V(p, 'bring')} cake on Sunday.`, `${p.Sub} ${conj('bringen', p)} am Sonntag Kuchen mit.`, `${p.Sub} ${conj('bringen', p)} Kuchen am Sonntag mit.`),
    pair(4, `${p.En} ${V(p, 'write')} to ${p.enPoss} sister.`, `${p.Sub} ${conj('schreiben', p)} ${poss(p, 'f', 'dat')} Schwester.`),
    pair(5, `${p.En} ${V(p, 'invite')} ${p.enPoss} cousin.`, `${p.Sub} ${conj('laden', p)} ${poss(p, 'm', 'acc')} Cousin ein.`),
    pair(4, `${p.En} ${V(p, 'stay')} with ${p.enPoss} aunt.`, `${p.Sub} ${conj('bleiben', p)} bei ${poss(p, 'f', 'dat')} Tante.`),
    pair(4, `${p.En} ${V(p, 'meet')} ${p.enPoss} family at six.`, `${p.Sub} ${conj('treffen', p)} ${poss(p, 'f', 'acc')} Familie um sechs.`),
    pair(4, `${p.En} ${V(p, 'take')} ${p.enPoss} nephew to school.`, `${p.Sub} ${conj('bringen', p)} ${poss(p, 'm', 'acc')} Neffen zur Schule.`),
    pair(5, `${p.En} ${V(p, 'call')} back after dinner.`, `${p.Sub} ${conj('rufen', p)} nach dem Essen zurück.`),
    pair(4, `${p.En} ${V(p, 'buy')} a present for ${p.enPoss} grandmother.`, `${p.Sub} ${conj('kaufen', p)} ein Geschenk für ${poss(p, 'f', 'acc')} Großmutter.`),
    pair(4, `${p.En} ${V(p, 'wait')} for ${p.enPoss} uncle.`, `${p.Sub} ${conj('warten', p)} auf ${poss(p, 'm', 'acc')} Onkel.`),
    pair(4, `${p.En} ${V(p, 'send')} photos to ${p.enPoss} parents.`, `${p.Sub} ${conj('schicken', p)} ${possPlural(p, 'dat')} Eltern Fotos.`),
    pair(5, `${p.En} ${V(p, 'ask')} ${p.enPoss} brother for the car.`, `${p.Sub} ${conj('bitten', p)} ${poss(p, 'm', 'acc')} Bruder um das Auto.`),
    pair(4, `${p.En} ${V(p, 'sit')} with the children.`, `${p.Sub} ${conj('sitzen', p)} bei den Kindern.`),
    pair(4, `${p.En} ${V(p, 'read')} a story to ${p.enPoss} daughter.`, `${p.Sub} ${conj('lesen', p)} ${poss(p, 'f', 'dat')} Tochter eine Geschichte vor.`),
    pair(5, `${p.En} ${V(p, 'drive')} ${p.enPoss} mother to the doctor.`, `${p.Sub} ${conj('fahren', p)} ${poss(p, 'f', 'acc')} Mutter zum Arzt.`),
    pair(4, `${p.En} ${V(p, 'celebrate')} with the family.`, `${p.Sub} ${conj('feiern', p)} mit der Familie.`),
  ]
}

function esG14() {
  return [
    pair(4, 'It is my mother’s birthday.', 'Es ist der Geburtstag meiner Mutter.'),
    pair(4, 'It is a family photo.', 'Es ist ein Familienfoto.'),
    pair(4, 'It belongs to my brother.', 'Es gehört meinem Bruder.'),
    pair(4, 'It is for the children.', 'Es ist für die Kinder.'),
    pair(4, 'It is Sunday lunch.', 'Es ist das Sonntagsessen.'),
    pair(4, 'It is in the family chat.', 'Es steht im Familienchat.'),
    pair(5, 'It is my sister’s turn.', 'Es ist meine Schwester dran.'),
    pair(4, 'It is a present for Grandma.', 'Es ist ein Geschenk für Oma.'),
    pair(4, 'It is too late to call.', 'Es ist zu spät zum Anrufen.'),
    pair(4, 'It is quiet after bedtime.', 'Es ist nach dem Schlafengehen ruhig.'),
    pair(4, 'It is the spare key.', 'Es ist der Ersatzschlüssel.'),
    pair(5, 'It is easier with two people.', 'Es ist zu zweit einfacher.'),
    pair(4, 'It is my father’s old bike.', 'Es ist das alte Fahrrad meines Vaters.'),
    pair(4, 'It is ready for the visit.', 'Es ist bereit für den Besuch.'),
    pair(4, 'It is a short walk to their house.', 'Es ist ein kurzer Weg zu ihnen.'),
    pair(5, 'It is loud when everyone is here.', 'Es ist laut, wenn alle da sind.'),
    pair(4, 'It is the cake for Sunday.', 'Es ist der Kuchen für Sonntag.'),
    pair(4, 'It is my aunt’s recipe.', 'Es ist das Rezept meiner Tante.'),
    pair(4, 'It is time to pick them up.', 'Es ist Zeit, sie abzuholen.'),
    pair(5, 'It is nicer at home.', 'Es ist zu Hause schöner.', 'Es ist schöner zu Hause.'),
  ]
}

function personG15(p) {
  return [
    pair(4, `${p.En} ${p.have} an appointment at three.`, `${p.Sub} ${conj('haben', p)} um drei einen Termin.`, `${p.Sub} ${conj('haben', p)} einen Termin um drei.`),
    pair(4, `${p.En} ${V(p, 'come')} at half past two.`, `${p.Sub} ${conj('kommen', p)} um halb drei.`),
    pair(4, `${p.En} ${V(p, 'wait')} until four.`, `${p.Sub} ${conj('warten', p)} bis vier.`),
    pair(5, `${p.En} ${V(p, 'move')} the meeting to Friday.`, `${p.Sub} ${conj('verschieben', p)} das Meeting auf Freitag.`),
    pair(4, `${p.En} ${V(p, 'confirm')} the time.`, `${p.Sub} ${conj('bestätigen', p)} die Uhrzeit.`),
    pair(4, `${p.En} ${V(p, 'cancel')} tomorrow’s appointment.`, `${p.Sub} ${conj('sagen', p)} den Termin morgen ab.`),
    pair(4, `${p.En} ${p.be} ten minutes late.`, `${p.Sub} ${conj('sein', p)} zehn Minuten zu spät.`),
    pair(5, `${p.En} ${V(p, 'need')} a new appointment.`, `${p.Sub} ${conj('brauchen', p)} einen neuen Termin.`),
    pair(4, `${p.En} ${V(p, 'arrive')} before nine.`, `${p.Sub} ${conj('kommen', p)} vor neun an.`),
    pair(4, `${p.En} ${V(p, 'call')} the practice.`, `${p.Sub} ${conj('rufen', p)} in der Praxis an.`),
    pair(5, `${p.En} ${V(p, 'bring')} the insurance card.`, `${p.Sub} ${conj('bringen', p)} die Versichertenkarte mit.`),
    pair(4, `${p.En} ${p.have} time on Thursday.`, `${p.Sub} ${conj('haben', p)} am Donnerstag Zeit.`, `${p.Sub} ${conj('haben', p)} Zeit am Donnerstag.`),
    pair(4, `${p.En} ${V(p, 'sit')} in the waiting room.`, `${p.Sub} ${conj('sitzen', p)} im Wartezimmer.`),
    pair(5, `${p.En} ${V(p, 'ask')} for a later slot.`, `${p.Sub} ${conj('fragen', p)} nach einem späteren Termin.`),
    pair(4, `${p.En} ${V(p, 'write')} the date down.`, `${p.Sub} ${conj('schreiben', p)} das Datum auf.`),
    pair(4, `${p.En} ${p.be} free after five.`, `${p.Sub} ${conj('sein', p)} nach fünf frei.`),
    pair(5, `${p.En} ${V(p, 'book')} a haircut.`, `${p.Sub} ${conj('buchen', p)} einen Friseurtermin.`),
    pair(4, `${p.En} ${V(p, 'come')} a bit earlier.`, `${p.Sub} ${conj('kommen', p)} etwas früher.`),
    pair(5, `${p.En} ${V(p, 'remind')} ${otherEn(p)} of the time.`, `${p.Sub} ${conj('erinnern', p)} ${otherAcc(p)} an die Uhrzeit.`),
    pair(4, `${p.En} ${V(p, 'finish')} around six.`, `${p.Sub} ${conj('sein', p)} gegen sechs fertig.`),
  ]
}

function esG15() {
  return [
    pair(4, 'It is at three.', 'Es ist um drei.'),
    pair(4, 'It starts at half past two.', 'Es fängt um halb drei an.'),
    pair(4, 'It lasts until four.', 'Es dauert bis vier.'),
    pair(5, 'It is moved to Friday.', 'Es ist auf Freitag verschoben.'),
    pair(4, 'It is confirmed.', 'Es ist bestätigt.'),
    pair(4, 'It is cancelled.', 'Es ist abgesagt.'),
    pair(4, 'It is ten minutes late.', 'Es ist zehn Minuten zu spät.'),
    pair(5, 'It is the next free slot.', 'Es ist der nächste freie Termin.'),
    pair(4, 'It starts before nine.', 'Es fängt vor neun an.'),
    pair(4, 'It is in the calendar.', 'Es steht im Kalender.'),
    pair(5, 'It needs the insurance card.', 'Es braucht die Versichertenkarte.'),
    pair(4, 'It is on Thursday.', 'Es ist am Donnerstag.'),
    pair(4, 'It is in the waiting room.', 'Es ist im Wartezimmer.'),
    pair(5, 'It is a later slot.', 'Es ist ein späterer Termin.'),
    pair(4, 'It is the right date.', 'Es ist das richtige Datum.'),
    pair(4, 'It is free after five.', 'Es ist nach fünf frei.'),
    pair(5, 'It is a haircut at ten.', 'Es ist ein Friseurtermin um zehn.'),
    pair(4, 'It is a bit earlier.', 'Es ist etwas früher.'),
    pair(5, 'It is the reminder.', 'Es ist die Erinnerung.'),
    pair(4, 'It ends around six.', 'Es endet gegen sechs.'),
  ]
}

function personG16(p) {
  return [
    pair(5, `${p.En} ${p.have} no time today.`, `${p.Sub} ${conj('haben', p)} heute keine Zeit.`, `${p.Sub} ${conj('haben', p)} keine Zeit heute.`),
    pair(5, `${p.En} ${p.be} not at home.`, `${p.Sub} ${conj('sein', p)} nicht zu Hause.`),
    pair(5, `${p.En} ${V(p, 'do', 'does')} not eat meat.`, `${p.Sub} ${conj('essen', p)} kein Fleisch.`),
    pair(5, `${p.En} cannot come tomorrow.`, `${p.Sub} ${conj('können', p)} morgen nicht kommen.`),
    pair(5, `${p.En} cannot find the key.`, `${p.Sub} ${conj('finden', p)} den Schlüssel nicht.`),
    pair(5, `${p.En} ${p.have} no cash.`, `${p.Sub} ${conj('haben', p)} kein Bargeld.`),
    pair(5, `${p.En} ${V(p, 'drink')} no coffee after four.`, `${p.Sub} ${conj('trinken', p)} nach vier keinen Kaffee.`),
    pair(5, `${p.En} ${p.be} not ready yet.`, `${p.Sub} ${conj('sein', p)} noch nicht fertig.`),
    pair(5, `${p.En} ${V(p, 'need')} no bag.`, `${p.Sub} ${conj('brauchen', p)} keine Tüte.`),
    pair(5, `${p.En} ${V(p, 'do', 'does')} not work on Sunday.`, `${p.Sub} ${conj('arbeiten', p)} am Sonntag nicht.`),
    pair(5, `${p.En} ${p.have} no appointment.`, `${p.Sub} ${conj('haben', p)} keinen Termin.`),
    pair(5, `${p.En} ${V(p, 'do', 'does')} not know the address.`, `${p.Sub} ${conj('kennen', p)} die Adresse nicht.`),
    pair(5, `${p.En} ${V(p, 'want')} no dessert.`, `${p.Sub} ${conj('wollen', p)} keinen Nachtisch.`),
    pair(5, `${p.En} ${p.be} not sure.`, `${p.Sub} ${conj('sein', p)} nicht sicher.`),
    pair(5, `${p.En} ${V(p, 'do', 'does')} not take the bus.`, `${p.Sub} ${conj('nehmen', p)} den Bus nicht.`),
    pair(5, `${p.En} ${p.have} no wifi here.`, `${p.Sub} ${conj('haben', p)} hier kein WLAN.`, `${p.Sub} ${conj('haben', p)} kein WLAN hier.`),
    pair(5, `${p.En} ${V(p, 'understand')} that not.`, `${p.Sub} ${conj('verstehen', p)} das nicht.`),
    pair(5, `${p.En} ${V(p, 'buy')} nothing today.`, `${p.Sub} ${conj('kaufen', p)} heute nichts.`, `${p.Sub} ${conj('kaufen', p)} nichts heute.`),
    pair(5, `${p.En} ${p.be} not hungry.`, `${p.Sub} ${conj('sein', p)} nicht hungrig.`),
    pair(5, `${p.En} ${V(p, 'wait')} not long.`, `${p.Sub} ${conj('warten', p)} nicht lange.`),
  ]
}

function esG16() {
  return [
    pair(5, 'It is not ready.', 'Es ist nicht fertig.'),
    pair(5, 'It is not far.', 'Es ist nicht weit.'),
    pair(5, 'It does not work.', 'Es funktioniert nicht.'),
    pair(5, 'It is not expensive.', 'Es ist nicht teuer.'),
    pair(5, 'It is not here.', 'Es ist nicht hier.'),
    pair(5, 'It is no problem.', 'Es ist kein Problem.'),
    pair(5, 'It is not open yet.', 'Es ist noch nicht offen.'),
    pair(5, 'It does not fit.', 'Es passt nicht.'),
    pair(5, 'It is not the right file.', 'Es ist nicht die richtige Datei.'),
    pair(5, 'It is not today.', 'Es ist nicht heute.', 'Heute ist es nicht.'),
    pair(5, 'It has no lid.', 'Es hat keinen Deckel.'),
    pair(5, 'It is not urgent.', 'Es ist nicht eilig.'),
    pair(5, 'It does not take long.', 'Es dauert nicht lange.'),
    pair(5, 'It is not cold.', 'Es ist nicht kalt.'),
    pair(5, 'It is not my bag.', 'Es ist nicht meine Tasche.'),
    pair(5, 'It is not on the list.', 'Es steht nicht auf der Liste.'),
    pair(5, 'It does not rain now.', 'Es regnet jetzt nicht.', 'Jetzt regnet es nicht.'),
    pair(5, 'It is not enough.', 'Es reicht nicht.'),
    pair(5, 'It is not closed.', 'Es ist nicht zu.'),
    pair(5, 'It is not the last stop.', 'Es ist nicht die letzte Haltestelle.'),
  ]
}

function personG17(p) {
  const beQ = p.qBe
  const doQ = p.q
  return [
    pair(5, `${beQ} ready?`, `${conj('sein', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} fertig?`),
    pair(5, `${doQ} have a minute?`, `${conj('haben', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} eine Minute?`),
    pair(5, `${p.qBe} coming tomorrow?`, `${conj('kommen', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} morgen?`),
    pair(5, `${doQ} live here?`, `${conj('wohnen', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} hier?`),
    pair(5, `Where ${p.s ? 'is' : p.En === 'I' ? 'am' : 'are'} ${enMid(p)}?`, `Wo ${conj('sein', p)} ${mid(p)}?`),
    pair(5, `When ${p.s ? 'does' : 'do'} ${enMid(p)} start?`, `Wann ${conj('fangen', p)} ${mid(p)} an?`),
    pair(5, `${doQ} need help?`, `${conj('brauchen', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} Hilfe?`),
    pair(5, `${doQ} speak German?`, `${conj('sprechen', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} Deutsch?`),
    pair(5, `${beQ} free this evening?`, `${conj('sein', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} heute Abend frei?`),
    pair(5, `What ${p.s ? 'does' : 'do'} ${enMid(p)} need?`, `Was ${conj('brauchen', p)} ${mid(p)}?`),
    pair(5, `${doQ} take the bus?`, `${conj('nehmen', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} den Bus?`),
    pair(5, `${beQ} at the station?`, `${conj('sein', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} am Bahnhof?`),
    pair(5, `${doQ} have the tickets?`, `${conj('haben', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} die Tickets?`),
    pair(5, `How ${p.s ? 'does' : 'do'} ${enMid(p)} get there?`, `Wie ${conj('kommen', p)} ${mid(p)} hin?`),
    pair(5, `${doQ} work from home?`, `${conj('arbeiten', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} von zu Hause?`),
    pair(5, `${beQ} hungry?`, `${conj('sein', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} hungrig?`),
    pair(5, `${doQ} know the way?`, `${conj('kennen', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} den Weg?`),
    pair(5, `Why ${p.s ? 'is' : p.En === 'I' ? 'am' : 'are'} ${enMid(p)} late?`, `Warum ${conj('sein', p)} ${mid(p)} zu spät?`),
    pair(5, `${doQ} pay by card?`, `${conj('zahlen', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} mit Karte?`),
    pair(5, `${beQ} coming with us?`, `${conj('kommen', p).replace(/^./, (ch) => ch.toUpperCase())} ${mid(p)} mit?`),
  ]
}

function esG17() {
  return [
    pair(5, 'Is it ready?', 'Ist es fertig?'),
    pair(5, 'Is it far?', 'Ist es weit?'),
    pair(5, 'Does it work?', 'Funktioniert es?'),
    pair(5, 'Is it open?', 'Ist es offen?'),
    pair(5, 'Where is it?', 'Wo ist es?'),
    pair(5, 'When does it start?', 'Wann fängt es an?'),
    pair(5, 'How much is it?', 'Wie viel kostet es?'),
    pair(5, 'Is it free?', 'Ist es kostenlos?'),
    pair(5, 'Is it still available?', 'Ist es noch da?'),
    pair(5, 'What is it?', 'Was ist es?'),
    pair(5, 'Does it take long?', 'Dauert es lange?'),
    pair(5, 'Is it at the station?', 'Ist es am Bahnhof?'),
    pair(5, 'Is it the last one?', 'Ist es das letzte?'),
    pair(5, 'How does it work?', 'Wie funktioniert es?'),
    pair(5, 'Is it closed today?', 'Ist es heute zu?'),
    pair(5, 'Is it cold outside?', 'Ist es draußen kalt?'),
    pair(5, 'Does it fit?', 'Passt es?'),
    pair(5, 'Why is it late?', 'Warum ist es zu spät?'),
    pair(5, 'Is it included?', 'Ist es inklusive?'),
    pair(5, 'Is it coming today?', 'Kommt es heute?'),
  ]
}

function personG18(p) {
  return [
    pair(6, `${p.En} ${V(p, 'buy')} flowers for ${otherEn(p)}.`, `${p.Sub} ${conj('kaufen', p)} Blumen für ${otherAcc(p)}.`),
    pair(6, `${p.En} ${V(p, 'go', 'goes')} without a jacket.`, `${p.Sub} ${conj('gehen', p)} ohne Jacke.`),
    pair(6, `${p.En} ${V(p, 'walk')} through the park.`, `${p.Sub} ${conj('gehen', p)} durch den Park.`),
    pair(6, `${p.En} ${V(p, 'wait')} for the bus.`, `${p.Sub} ${conj('warten', p)} auf den Bus.`),
    pair(6, `${p.En} ${p.have} something against the headache.`, `${p.Sub} ${conj('haben', p)} etwas gegen die Kopfschmerzen.`),
    pair(6, `${p.En} ${V(p, 'need')} a gift for ${p.enPoss} mother.`, `${p.Sub} ${conj('brauchen', p)} ein Geschenk für ${poss(p, 'f', 'acc')} Mutter.`),
    pair(6, `${p.En} ${V(p, 'leave')} without the key.`, `${p.Sub} ${conj('gehen', p)} ohne den Schlüssel.`),
    pair(6, `${p.En} ${V(p, 'drive')} through the city.`, `${p.Sub} ${conj('fahren', p)} durch die Stadt.`),
    pair(6, `${p.En} ${V(p, 'ask')} for the bill.`, `${p.Sub} ${conj('bitten', p)} um die Rechnung.`),
    pair(6, `${p.En} ${V(p, 'look')} for the exit.`, `${p.Sub} ${conj('suchen', p)} nach dem Ausgang.`),
    pair(6, `${p.En} ${V(p, 'thank', 'thanks')} ${otherEn(p)} for the help.`, `${p.Sub} ${conj('danken', p)} ${otherDat(p)} für die Hilfe.`),
    pair(6, `${p.En} ${V(p, 'take')} an umbrella for the rain.`, `${p.Sub} ${conj('nehmen', p)} einen Schirm für den Regen.`),
    pair(6, `${p.En} ${V(p, 'go', 'goes')} around the building.`, `${p.Sub} ${conj('gehen', p)} um das Gebäude.`),
    pair(6, `${p.En} ${V(p, 'care')} about the price.`, `${p.Sub} ${conj('achten', p)} auf den Preis.`),
    pair(6, `${p.En} ${V(p, 'apply')} for the job.`, `${p.Sub} ${conj('bewerben', p)} ${p.acc} um die Stelle.`),
    pair(6, `${p.En} ${V(p, 'wait')} for an answer.`, `${p.Sub} ${conj('warten', p)} auf eine Antwort.`),
    pair(6, `${p.En} ${V(p, 'pay')} for the coffee.`, `${p.Sub} ${conj('zahlen', p)} für den Kaffee.`),
    pair(6, `${p.En} ${V(p, 'come')} without the children.`, `${p.Sub} ${conj('kommen', p)} ohne die Kinder.`),
    pair(6, `${p.En} ${V(p, 'run')} through the station.`, `${p.Sub} ${conj('laufen', p)} durch den Bahnhof.`),
    pair(6, `${p.En} ${V(p, 'need')} this for work.`, `${p.Sub} ${conj('brauchen', p)} das für die Arbeit.`),
  ]
}

function esG18() {
  return [
    pair(6, 'It is for you.', 'Es ist für dich.'),
    pair(6, 'It is without sugar.', 'Es ist ohne Zucker.'),
    pair(6, 'It goes through the park.', 'Es geht durch den Park.'),
    pair(6, 'It is against the rain.', 'Es ist gegen den Regen.'),
    pair(6, 'It is a gift for my mother.', 'Es ist ein Geschenk für meine Mutter.'),
    pair(6, 'It works without a cable.', 'Es funktioniert ohne Kabel.'),
    pair(6, 'It runs through the city.', 'Es fährt durch die Stadt.'),
    pair(6, 'It is the bill for lunch.', 'Es ist die Rechnung für das Mittagessen.'),
    pair(6, 'It is around the corner.', 'Es ist um die Ecke.'),
    pair(6, 'It is for work.', 'Es ist für die Arbeit.'),
    pair(6, 'It comes without a charger.', 'Es kommt ohne Ladegerät.'),
    pair(6, 'It is good against the cold.', 'Es ist gut gegen die Kälte.'),
    pair(6, 'It is for Sunday.', 'Es ist für Sonntag.'),
    pair(6, 'It goes around the lake.', 'Es geht um den See.'),
    pair(6, 'It is without milk.', 'Es ist ohne Milch.'),
    pair(6, 'It is a ticket for two.', 'Es ist eine Karte für zwei.'),
    pair(6, 'It waits for an answer.', 'Es wartet auf eine Antwort.'),
    pair(6, 'It is for the children.', 'Es ist für die Kinder.'),
    pair(6, 'It runs through the station.', 'Es läuft durch den Bahnhof.'),
    pair(6, 'It is enough for today.', 'Es reicht für heute.', 'Für heute reicht es.'),
  ]
}

function personG19(p) {
  return [
    pair(6, `${p.En} ${V(p, 'go', 'goes')} by bus.`, `${p.Sub} ${conj('fahren', p)} mit dem Bus.`),
    pair(6, `${p.En} ${V(p, 'stay')} with a friend.`, `${p.Sub} ${conj('bleiben', p)} bei einem Freund.`),
    pair(6, `${p.En} ${V(p, 'go', 'goes')} home after work.`, `${p.Sub} ${conj('gehen', p)} nach der Arbeit nach Hause.`),
    pair(6, `${p.En} ${V(p, 'go', 'goes')} to the doctor.`, `${p.Sub} ${conj('gehen', p)} zum Arzt.`),
    pair(6, `${p.En} ${V(p, 'come')} from the station.`, `${p.Sub} ${conj('kommen', p)} vom Bahnhof.`),
    pair(6, `${p.En} ${V(p, 'speak')} with the teacher.`, `${p.Sub} ${conj('sprechen', p)} mit der Lehrerin.`),
    pair(6, `${p.En} ${V(p, 'live')} near the school.`, `${p.Sub} ${conj('wohnen', p)} bei der Schule.`),
    pair(6, `${p.En} ${V(p, 'travel')} to Berlin.`, `${p.Sub} ${conj('fahren', p)} nach Berlin.`),
    pair(6, `${p.En} ${V(p, 'go', 'goes')} to the supermarket.`, `${p.Sub} ${conj('gehen', p)} zum Supermarkt.`),
    pair(6, `${p.En} ${V(p, 'get')} a mail from the office.`, `${p.Sub} ${conj('bekommen', p)} eine Mail vom Büro.`),
    pair(6, `${p.En} ${V(p, 'eat')} with chopsticks.`, `${p.Sub} ${conj('essen', p)} mit Stäbchen.`),
    pair(6, `${p.En} ${V(p, 'sit')} at the window.`, `${p.Sub} ${conj('sitzen', p)} am Fenster.`),
    pair(6, `${p.En} ${V(p, 'work')} since Monday.`, `${p.Sub} ${conj('arbeiten', p)} seit Montag.`),
    pair(6, `${p.En} ${V(p, 'come')} from the meeting.`, `${p.Sub} ${conj('kommen', p)} aus dem Meeting.`),
    pair(6, `${p.En} ${V(p, 'go', 'goes')} to the bank.`, `${p.Sub} ${conj('gehen', p)} zur Bank.`),
    pair(6, `${p.En} ${V(p, 'talk')} with ${p.enPoss} sister.`, `${p.Sub} ${conj('reden', p)} mit ${poss(p, 'f', 'dat')} Schwester.`),
    pair(6, `${p.En} ${V(p, 'stay')} at home after lunch.`, `${p.Sub} ${conj('bleiben', p)} nach dem Mittagessen zu Hause.`),
    pair(6, `${p.En} ${V(p, 'drive')} to the airport.`, `${p.Sub} ${conj('fahren', p)} zum Flughafen.`),
    pair(6, `${p.En} ${V(p, 'get')} help from a colleague.`, `${p.Sub} ${conj('bekommen', p)} Hilfe von einem Kollegen.`),
    pair(6, `${p.En} ${V(p, 'pay')} with the card.`, `${p.Sub} ${conj('zahlen', p)} mit der Karte.`),
  ]
}

function esG19() {
  return [
    pair(6, 'It goes by bus.', 'Es fährt mit dem Bus.'),
    pair(6, 'It is with a friend.', 'Es ist bei einem Freund.'),
    pair(6, 'It starts after work.', 'Es fängt nach der Arbeit an.'),
    pair(6, 'It is next to the doctor.', 'Es ist beim Arzt.'),
    pair(6, 'It comes from the station.', 'Es kommt vom Bahnhof.'),
    pair(6, 'It is with the teacher.', 'Es ist bei der Lehrerin.'),
    pair(6, 'It is near the school.', 'Es ist bei der Schule.'),
    pair(6, 'It goes to Berlin.', 'Es fährt nach Berlin.'),
    pair(6, 'It is at the supermarket.', 'Es ist beim Supermarkt.'),
    pair(6, 'It comes from the office.', 'Es kommt vom Büro.'),
    pair(6, 'It is eaten with chopsticks.', 'Es wird mit Stäbchen gegessen.'),
    pair(6, 'It is at the window.', 'Es ist am Fenster.'),
    pair(6, 'It has been open since Monday.', 'Es ist seit Montag offen.'),
    pair(6, 'It comes from the meeting.', 'Es kommt aus dem Meeting.'),
    pair(6, 'It is at the bank.', 'Es ist bei der Bank.'),
    pair(6, 'It is with my sister.', 'Es ist bei meiner Schwester.'),
    pair(6, 'It stays at home after lunch.', 'Es bleibt nach dem Mittagessen zu Hause.'),
    pair(6, 'It goes to the airport.', 'Es fährt zum Flughafen.'),
    pair(6, 'It comes from a colleague.', 'Es kommt von einem Kollegen.'),
    pair(6, 'It is paid with the card.', 'Es wird mit der Karte bezahlt.'),
  ]
}

function personG20(p) {
  return [
    pair(8, `${p.En} will send the file after lunch if the wifi works.`, `${p.Sub} ${conj('schicken', p)} die Datei nach dem Mittagessen, wenn das WLAN funktioniert.`),
    pair(8, `${p.En} ${p.have} already written to the office, but nobody has answered.`, `${p.Sub} ${conj('haben', p)} schon im Büro geschrieben, aber niemand hat geantwortet.`),
    pair(8, `If ${enMid(p)} ${p.have} time tomorrow, ${enMid(p)} can come by.`, `Wenn ${mid(p)} morgen Zeit ${conj('haben', p)}, ${conj('können', p)} ${mid(p)} vorbeikommen.`),
    pair(8, `${p.En} ${V(p, 'need')} the invoice today because accounting is waiting.`, `${p.Sub} ${conj('brauchen', p)} die Rechnung heute, weil die Buchhaltung wartet.`),
    pair(9, `${p.En} would like to change the appointment because ${enMid(p)} ${p.be} ill.`, `${p.Sub} ${conj('möchten', p)} den Termin verschieben, weil ${mid(p)} krank ${conj('sein', p)}.`),
    pair(8, `${p.En} ${V(p, 'take')} the earlier train so that ${enMid(p)} ${p.be} on time.`, `${p.Sub} ${conj('nehmen', p)} den früheren Zug, damit ${mid(p)} pünktlich ${conj('sein', p)}.`),
    pair(9, `${p.En} ${p.have} left the keys at home and must go back.`, `${p.Sub} ${conj('haben', p)} die Schlüssel zu Hause gelassen und ${conj('müssen', p)} zurück.`),
    pair(8, `${p.En} ${V(p, 'call')} as soon as ${enMid(p)} ${p.be} at the station.`, `${p.Sub} ${conj('rufen', p)} an, sobald ${mid(p)} am Bahnhof ${conj('sein', p)}.`),
    pair(8, `${p.En} ${V(p, 'buy')} bread on the way home, then ${enMid(p)} ${V(p, 'cook')}.`, `${p.Sub} ${conj('kaufen', p)} auf dem Heimweg Brot, dann ${conj('kochen', p)} ${mid(p)}.`),
    pair(9, `${p.En} cannot open the attachment, so ${enMid(p)} ${V(p, 'ask')} for a new link.`, `${p.Sub} ${conj('können', p)} den Anhang nicht öffnen, deshalb ${conj('bitten', p)} ${mid(p)} um einen neuen Link.`),
    pair(8, `${p.En} ${V(p, 'meet')} a colleague in front of the café at six.`, `${p.Sub} ${conj('treffen', p)} um sechs einen Kollegen vor dem Café.`),
    pair(9, `${p.En} ${p.have} booked a table, but ${enMid(p)} still ${V(p, 'need')} the address.`, `${p.Sub} ${conj('haben', p)} einen Tisch reserviert, aber ${mid(p)} ${conj('brauchen', p)} noch die Adresse.`),
    pair(8, `${p.En} ${V(p, 'stay')} a bit longer because the rain is heavy.`, `${p.Sub} ${conj('bleiben', p)} etwas länger, weil der Regen stark ist.`),
    pair(9, `${p.En} ${V(p, 'write')} back tonight after ${enMid(p)} ${p.have} read everything.`, `${p.Sub} ${conj('schreiben', p)} heute Abend zurück, nachdem ${mid(p)} alles gelesen ${conj('haben', p)}.`),
    pair(8, `${p.En} ${V(p, 'bring')} the charger, otherwise the laptop dies.`, `${p.Sub} ${conj('bringen', p)} das Ladegerät mit, sonst ist der Laptop leer.`),
    pair(10, `${p.En} would have come earlier if the bus had not been late.`, `${p.Sub} ${p.v === 'ich' ? 'wäre' : p.v === 'du' ? 'wärst' : p.v === 'er' ? 'wäre' : p.v === 'ihr' ? 'wärt' : 'wären'} früher gekommen, wenn der Bus nicht zu spät gewesen wäre.`),
    pair(8, `${p.En} ${V(p, 'ask')} whether the shop is still open.`, `${p.Sub} ${conj('fragen', p)}, ob der Laden noch offen ist.`),
    pair(9, `${p.En} ${p.have} to pick up the parcel before the post office closes.`, `${p.Sub} ${conj('müssen', p)} das Paket abholen, bevor die Post schließt.`),
    pair(8, `${p.En} ${V(p, 'put')} the milk in the fridge as soon as ${enMid(p)} ${p.be} home.`, `${p.Sub} ${conj('stellen', p)} die Milch in den Kühlschrank, sobald ${mid(p)} zu Hause ${conj('sein', p)}.`),
    pair(9, `${p.En} ${V(p, 'thank', 'thanks')} ${otherEn(p)} for the quick reply and ${V(p, 'send')} the signed form.`, `${p.Sub} ${conj('danken', p)} ${otherDat(p)} für die schnelle Antwort und ${conj('schicken', p)} das unterschriebene Formular.`),
  ]
}

function esG20() {
  return [
    pair(8, 'It works if the wifi is stable.', 'Es funktioniert, wenn das WLAN stabil ist.'),
    pair(8, 'It arrived this morning, but nobody opened it.', 'Es ist heute Morgen angekommen, aber niemand hat es geöffnet.'),
    pair(8, 'If it rains tomorrow, it stays inside.', 'Wenn es morgen regnet, bleibt es drinnen.'),
    pair(8, 'It is due today because accounting is waiting.', 'Es ist heute fällig, weil die Buchhaltung wartet.'),
    pair(9, 'It should be moved because the room is busy.', 'Es soll verschoben werden, weil der Raum belegt ist.'),
    pair(8, 'It leaves earlier so that we are on time.', 'Es fährt früher, damit wir pünktlich sind.'),
    pair(9, 'It was left at home and must be collected.', 'Es wurde zu Hause gelassen und muss geholt werden.'),
    pair(8, 'It starts as soon as everyone is here.', 'Es fängt an, sobald alle da sind.'),
    pair(8, 'It is on the way, then it comes to the office.', 'Es ist unterwegs, dann kommt es ins Büro.'),
    pair(9, 'It will not open, so we need a new link.', 'Es lässt sich nicht öffnen, deshalb brauchen wir einen neuen Link.'),
    pair(8, 'It is in front of the café at six.', 'Es ist um sechs vor dem Café.'),
    pair(9, 'It is booked, but the address is still missing.', 'Es ist reserviert, aber die Adresse fehlt noch.'),
    pair(8, 'It stays closed because the rain is heavy.', 'Es bleibt zu, weil der Regen stark ist.'),
    pair(9, 'It comes tonight after everything is read.', 'Es kommt heute Abend, nachdem alles gelesen ist.'),
    pair(8, 'It needs the charger, otherwise it dies.', 'Es braucht das Ladegerät, sonst ist es leer.'),
    pair(10, 'It would have arrived earlier if the train had not been late.', 'Es wäre früher angekommen, wenn der Zug nicht zu spät gewesen wäre.'),
    pair(8, 'It asks whether the shop is still open.', 'Es fragt, ob der Laden noch offen ist.'),
    pair(9, 'It must be collected before the post office closes.', 'Es muss abgeholt werden, bevor die Post schließt.'),
    pair(8, 'It goes in the fridge as soon as we are home.', 'Es kommt in den Kühlschrank, sobald wir zu Hause sind.'),
    pair(9, 'It thanks you for the quick reply and includes the signed form.', 'Es dankt für die schnelle Antwort und enthält das unterschriebene Formular.'),
  ]
}

const PERSON = {
  g1: personG1,
  g2: personG2,
  g3: personG3,
  g4: personG4,
  g5: personG5,
  g6: personG6,
  g7: personG7,
  g8: personG8,
  g9: personG9,
  g10: personG10,
  g11: personG11,
  g12: personG12,
  g13: personG13,
  g14: personG14,
  g15: personG15,
  g16: personG16,
  g17: personG17,
  g18: personG18,
  g19: personG19,
  g20: personG20,
}

const ES = {
  g1: esG1,
  g2: esG2,
  g3: esG3,
  g4: esG4,
  g5: esG5,
  g6: esG6,
  g7: esG7,
  g8: esG8,
  g9: esG9,
  g10: esG10,
  g11: esG11,
  g12: esG12,
  g13: esG13,
  g14: esG14,
  g15: esG15,
  g16: esG16,
  g17: esG17,
  g18: esG18,
  g19: esG19,
  g20: esG20,
}

function cleanSentence(text) {
  return String(text).replace(/\s+/g, ' ').trim()
}

function variantsOf(item) {
  const primary = cleanSentence(item.de)
  const extra = []
  if (item.alt) extra.push(cleanSentence(item.alt))
  const unique = []
  for (const line of extra) {
    if (line && line !== primary && !unique.includes(line)) unique.push(line)
  }
  return unique.length ? [primary, unique[0]] : [primary]
}

function build() {
  const sentences = []
  for (const pronoun of PRONOUNS) {
    for (const group of GROUPS) {
      const rows = pronoun.es ? ES[group.id]() : PERSON[group.id](pronoun)
      if (rows.length !== 20) {
        throw new Error(`${pronoun.id} ${group.id} has ${rows.length} sentences`)
      }
      rows.forEach((row, index) => {
        const de = variantsOf(row)
        sentences.push({
          id: `${pronoun.id}-${group.id}-${String(index + 1).padStart(2, '0')}`,
          pronoun: pronoun.id,
          bank: group.bank,
          group: group.id,
          stars: row.stars,
          en: cleanSentence(row.en),
          de,
        })
      })
    }
  }
  return sentences
}

function assertBank(sentences) {
  const byPronoun = {}
  for (const item of sentences) {
    byPronoun[item.pronoun] = (byPronoun[item.pronoun] || 0) + 1
    if (!item.en || !item.de[0]) throw new Error(`Empty sentence ${item.id}`)
    if (item.stars < 1 || item.stars > 10) throw new Error(`Bad stars ${item.id}`)
    if (/[.]{2,}/.test(item.de[0])) throw new Error(`Odd punctuation ${item.id}`)
  }
  for (const pronoun of PRONOUNS) {
    if ((byPronoun[pronoun.id] || 0) < 200) {
      throw new Error(`${pronoun.id} has only ${byPronoun[pronoun.id]}`)
    }
  }
}

const sentences = build()
assertBank(sentences)

const out = `/* Generated by scripts/build-translate-bank.mjs. Do not edit by hand. */

export const translatePronouns = ${JSON.stringify(
  PRONOUNS.map(({ id, label }) => ({ id, label })),
  null,
  2,
)}

export const translateGroups = ${JSON.stringify(GROUPS, null, 2)}

export const translateSentences = ${JSON.stringify(sentences, null, 2)}

export function sentencesFor(pronounId, groupId) {
  return translateSentences.filter((item) => item.pronoun === pronounId && item.group === groupId)
}

export function groupsForBank(bank) {
  return translateGroups.filter((item) => item.bank === bank)
}
`

writeFileSync(resolve(here, '../src/data/translateBank.js'), out)
console.log(`Wrote ${sentences.length} sentences`)
for (const pronoun of PRONOUNS) {
  const count = sentences.filter((item) => item.pronoun === pronoun.id).length
  const withAlt = sentences.filter((item) => item.pronoun === pronoun.id && item.de.length > 1).length
  console.log(`${pronoun.id}: ${count} (${withAlt} with a second variant)`)
}
