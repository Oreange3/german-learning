import { choice, open, tf } from './helpers.js'

const lesen = 'Lesen'
const schreiben = 'Schreiben'
const sprechen = 'Sprechen'

export const a2Quizzes = [
  {
    id: 'a2-quiz-1',
    level: 'A2',
    title: 'Quiz 1 · A2',
    audience: 'Erwachsene',
    paper: 'Modellsatz',
    questions: [
      tf('a2-1-01', lesen, 'Teil 1', 'Das Zimmer ist ab dem 1. März frei.', 'Falsch', {
        passageTitle: 'E-Mail von Herrn Berger',
        passage:
          'Liebe Frau Okonkwo,\nvielen Dank für Ihre Nachricht. Das Zimmer in der WG ist ab dem 1. April frei. Die Miete ist 380 Euro plus 70 Euro Nebenkosten. Rauchen ist im Haus nicht erlaubt. Die Besichtigung kann am Dienstag um 18 Uhr stattfinden. Bitte bringen Sie eine Gehaltsabrechnung oder einen Nachweis vom Amt mit. Die Kaution von zwei Monatsmieten zahlen Sie erst, wenn Sie zusagen.\nMit freundlichen Grüßen\nKlaus Berger',
        why: 'Frei ab dem 1. April, nicht ab März.',
      }),
      tf('a2-1-02', lesen, 'Teil 1', 'Miete und Nebenkosten zusammen sind 450 Euro.', 'Richtig', {
        passageTitle: 'E-Mail von Herrn Berger',
        passage:
          'Liebe Frau Okonkwo,\nvielen Dank für Ihre Nachricht. Das Zimmer in der WG ist ab dem 1. April frei. Die Miete ist 380 Euro plus 70 Euro Nebenkosten. Rauchen ist im Haus nicht erlaubt. Die Besichtigung kann am Dienstag um 18 Uhr stattfinden. Bitte bringen Sie eine Gehaltsabrechnung oder einen Nachweis vom Amt mit. Die Kaution von zwei Monatsmieten zahlen Sie erst, wenn Sie zusagen.\nMit freundlichen Grüßen\nKlaus Berger',
        why: '380 + 70 = 450 Euro.',
      }),
      tf('a2-1-03', lesen, 'Teil 1', 'Man darf in der Wohnung rauchen.', 'Falsch', {
        passageTitle: 'E-Mail von Herrn Berger',
        passage:
          'Liebe Frau Okonkwo,\nvielen Dank für Ihre Nachricht. Das Zimmer in der WG ist ab dem 1. April frei. Die Miete ist 380 Euro plus 70 Euro Nebenkosten. Rauchen ist im Haus nicht erlaubt. Die Besichtigung kann am Dienstag um 18 Uhr stattfinden. Bitte bringen Sie eine Gehaltsabrechnung oder einen Nachweis vom Amt mit. Die Kaution von zwei Monatsmieten zahlen Sie erst, wenn Sie zusagen.\nMit freundlichen Grüßen\nKlaus Berger',
        why: 'Rauchen ist im Haus nicht erlaubt.',
      }),
      tf('a2-1-04', lesen, 'Teil 1', 'Die Kaution zahlt man schon bei der Besichtigung.', 'Falsch', {
        passageTitle: 'E-Mail von Herrn Berger',
        passage:
          'Liebe Frau Okonkwo,\nvielen Dank für Ihre Nachricht. Das Zimmer in der WG ist ab dem 1. April frei. Die Miete ist 380 Euro plus 70 Euro Nebenkosten. Rauchen ist im Haus nicht erlaubt. Die Besichtigung kann am Dienstag um 18 Uhr stattfinden. Bitte bringen Sie eine Gehaltsabrechnung oder einen Nachweis vom Amt mit. Die Kaution von zwei Monatsmieten zahlen Sie erst, wenn Sie zusagen.\nMit freundlichen Grüßen\nKlaus Berger',
        why: 'Die Kaution kommt erst, wenn Frau Okonkwo zusagt.',
      }),
      choice(
        'a2-1-05',
        lesen,
        'Teil 2',
        'Herr Novak arbeitet bis 14 Uhr und sucht danach einen Erste-Hilfe-Kurs. Welche Anzeige passt?',
        [
          'a) Volkshochschule: Erste Hilfe, Samstag 9–16 Uhr, 35 Euro',
          'b) Volkshochschule: Erste Hilfe, nur dienstags 8–12 Uhr',
          'c) Schwimmkurs, Samstag 9 Uhr',
        ],
        'a) Volkshochschule: Erste Hilfe, Samstag 9–16 Uhr, 35 Euro',
        { why: 'Samstag liegt nach der Arbeitszeit. Dienstagvormittag muss er arbeiten.' },
      ),
      choice(
        'a2-1-06',
        lesen,
        'Teil 2',
        'Frau Silva sucht eine WG und raucht nicht. Welche Anzeige passt?',
        [
          'a) Zimmer in WG, 320 Euro plus Nebenkosten, Rauchen unerwünscht, ab 1. Juni',
          'b) Zimmer auf Zeit, Raucher willkommen, nur bis Ende Mai',
          'c) Haus zu verkaufen, 420.000 Euro',
        ],
        'a) Zimmer in WG, 320 Euro plus Nebenkosten, Rauchen unerwünscht, ab 1. Juni',
        { why: 'Anzeige a sucht eine nichtrauchende Person und ist eine WG.' },
      ),
      choice(
        'a2-1-07',
        lesen,
        'Teil 2',
        'Jemand hat eine Jacke verloren und kann nur vormittags kommen. Welche Anzeige passt?',
        [
          'a) Fundbüro Rathaus: Abholung Montag bis Mittwoch 10–12 Uhr, Ausweis mitbringen',
          'b) Reinigung: Jacken in zwei Tagen, offen bis 19 Uhr',
          'c) Fundbüro: nur donnerstags 18–20 Uhr',
        ],
        'a) Fundbüro Rathaus: Abholung Montag bis Mittwoch 10–12 Uhr, Ausweis mitbringen',
        { why: '10–12 Uhr ist vormittags. Anzeige c ist abends.' },
      ),
      choice(
        'a2-1-08',
        lesen,
        'Teil 2',
        'Ein Student sucht Arbeit nur am Samstagmorgen. Welche Anzeige passt?',
        [
          'a) Bäckerei: Hilfe samstags 7–11 Uhr',
          'b) Büro: 40 Stunden von Montag bis Freitag',
          'c) Nachtschicht im Lager, 22–6 Uhr',
        ],
        'a) Bäckerei: Hilfe samstags 7–11 Uhr',
        { why: 'Nur die Bäckerei bietet den Samstagmorgen.' },
      ),
      choice(
        'a2-1-09',
        lesen,
        'Teil 3',
        'Was ist neu auf dem Wochenmarkt?',
        [
          'Es gibt jetzt auch einen Repair-Stand für kleine Geräte.',
          'Der Markt findet nur noch online statt.',
          'Hunde dürfen nicht mehr auf den Platz.',
        ],
        'Es gibt jetzt auch einen Repair-Stand für kleine Geräte.',
        {
          passageTitle: 'Kurzer Bericht',
          passage:
            'Der Wochenmarkt am Hafenplatz bleibt samstags von 8 bis 13 Uhr. Neu ist ein Repair-Stand: Zwei Rentner reparieren dort kostenlos kleine Geräte wie Toaster und Lampen. Große Geräte nehmen sie nicht an. Wer etwas bringen will, soll eine Nummer ziehen. Letzten Samstag waren schon um 9 Uhr alle Nummern weg.',
          why: 'Der neue Stand repariert kleine Geräte. Der Markt selbst bleibt vor Ort.',
        },
      ),
      choice(
        'a2-1-10',
        lesen,
        'Teil 3',
        'Welche Geräte repariert der Stand nicht?',
        ['Toaster', 'Lampen', 'Große Geräte'],
        'Große Geräte',
        {
          passageTitle: 'Kurzer Bericht',
          passage:
            'Der Wochenmarkt am Hafenplatz bleibt samstags von 8 bis 13 Uhr. Neu ist ein Repair-Stand: Zwei Rentner reparieren dort kostenlos kleine Geräte wie Toaster und Lampen. Große Geräte nehmen sie nicht an. Wer etwas bringen will, soll eine Nummer ziehen. Letzten Samstag waren schon um 9 Uhr alle Nummern weg.',
          why: 'Toaster und Lampen sind die Beispiele. Große Geräte nehmen sie nicht an.',
        },
      ),
      choice(
        'a2-1-11',
        lesen,
        'Teil 3',
        'Warum sollte man früh kommen?',
        [
          'Weil der Markt um 8 Uhr schließt.',
          'Weil die Nummern schnell weg sind.',
          'Weil die Reparatur Geld kostet.',
        ],
        'Weil die Nummern schnell weg sind.',
        {
          passageTitle: 'Kurzer Bericht',
          passage:
            'Der Wochenmarkt am Hafenplatz bleibt samstags von 8 bis 13 Uhr. Neu ist ein Repair-Stand: Zwei Rentner reparieren dort kostenlos kleine Geräte wie Toaster und Lampen. Große Geräte nehmen sie nicht an. Wer etwas bringen will, soll eine Nummer ziehen. Letzten Samstag waren schon um 9 Uhr alle Nummern weg.',
          why: 'Um 9 Uhr waren alle Nummern weg. Die Reparatur ist kostenlos, der Markt geht bis 13 Uhr.',
        },
      ),
      choice(
        'a2-1-12',
        lesen,
        'Teil 4',
        'Wer möchte den Park am Abend für alle schließen?',
        ['Herr Kruse', 'Frau Adel', 'Herr Bode'],
        'Frau Adel',
        {
          passageTitle: 'Meinungen: Soll der Stadtpark nach 21 Uhr schließen?',
          passage:
            'Herr Kruse: Ich bin dagegen. Nach der Arbeit ist der Park mein Weg nach Hause, und abends ist es dort ruhig.\nFrau Adel: Ich bin dafür. Nach 21 Uhr wird es laut, und die Anwohner können nicht schlafen.\nHerr Bode: Das kommt darauf an. Am Wochenende ja, unter der Woche soll der Park offen bleiben.',
          why: 'Frau Adel will die Schließung, weil es laut wird. Herr Bode will nur am Wochenende schließen.',
        },
      ),
      choice(
        'a2-1-13',
        lesen,
        'Teil 4',
        'Wer nutzt den Park abends auf dem Weg nach Hause?',
        ['Herr Kruse', 'Frau Adel', 'Herr Bode'],
        'Herr Kruse',
        {
          passageTitle: 'Meinungen: Soll der Stadtpark nach 21 Uhr schließen?',
          passage:
            'Herr Kruse: Ich bin dagegen. Nach der Arbeit ist der Park mein Weg nach Hause, und abends ist es dort ruhig.\nFrau Adel: Ich bin dafür. Nach 21 Uhr wird es laut, und die Anwohner können nicht schlafen.\nHerr Bode: Das kommt darauf an. Am Wochenende ja, unter der Woche soll der Park offen bleiben.',
          why: 'Herr Kruse sagt: Der Park ist sein Weg nach Hause.',
        },
      ),
      choice(
        'a2-1-14',
        lesen,
        'Teil 4',
        'Wer schlägt eine Lösung nur für das Wochenende vor?',
        ['Herr Kruse', 'Frau Adel', 'Herr Bode'],
        'Herr Bode',
        {
          passageTitle: 'Meinungen: Soll der Stadtpark nach 21 Uhr schließen?',
          passage:
            'Herr Kruse: Ich bin dagegen. Nach der Arbeit ist der Park mein Weg nach Hause, und abends ist es dort ruhig.\nFrau Adel: Ich bin dafür. Nach 21 Uhr wird es laut, und die Anwohner können nicht schlafen.\nHerr Bode: Das kommt darauf an. Am Wochenende ja, unter der Woche soll der Park offen bleiben.',
          why: '„Am Wochenende ja, unter der Woche soll der Park offen bleiben.“',
        },
      ),
      open(
        'a2-1-s1',
        schreiben,
        'Teil 1',
        'Sie können am Mittwoch nicht zum Deutschkurs kommen, weil Sie einen Arzttermin haben. Schreiben Sie an Ihre Lehrerin, Frau Berg. 1) Sagen Sie, dass Sie nicht kommen, und warum. 2) Bitten Sie um die Hausaufgaben. 3) Fragen Sie, ob Sie am Freitag in den anderen Kurs kommen dürfen.',
        'Liebe Frau Berg,\nich kann am Mittwoch nicht zum Kurs kommen, weil ich einen Arzttermin habe. Können Sie mir bitte die Hausaufgaben per E-Mail schicken? Darf ich am Freitag in den anderen Kurs kommen?\nViele Grüße\nChidi Okonkwo',
        { why: 'Drei Punkte, ein oder zwei Sätze pro Punkt. Anrede und Gruß gehören dazu.' },
      ),
      open(
        'a2-1-s2',
        schreiben,
        'Teil 2',
        'Schreiben Sie eine kurze Nachricht an Ihren Mitbewohner. Sie kommen heute erst um 21 Uhr nach Hause. Er soll nicht mit dem Essen warten. Sie bringen Brot mit.',
        'Hi,\nich komme heute erst um 21 Uhr. Warte bitte nicht mit dem Essen. Ich bringe Brot mit.\nBis später',
        { why: 'Uhrzeit, nicht warten, Brot. Drei klare Sätze reichen.' },
      ),
      open(
        'a2-1-p1',
        sprechen,
        'Teil 1',
        'Fragen und antworten: Wo wohnen Sie? Was machen Sie beruflich? Was haben Sie am letzten Wochenende gemacht?',
        'Ich wohne in einer WG in der Nähe vom Park. Ich arbeite im Lager. Am Wochenende habe ich meine Schwester besucht und einen Kuchen gebacken.',
        { why: 'Beim dritten Punkt ist Perfekt willkommen: habe … besucht.' },
      ),
      open(
        'a2-1-p2',
        sprechen,
        'Teil 2',
        'Erzählen Sie eine Minute über Ihren Alltag: Arbeit oder Kurs, Essen, Abend.',
        'Ich stehe um 6 Uhr auf. Danach fahre ich zur Arbeit. Mittags esse ich in der Kantine. Am Abend lerne ich Deutsch und koche etwas Einfaches.',
        { why: 'Vier kurze Sätze in der Gegenwart. Eine Uhrzeit macht es konkret.' },
      ),
      open(
        'a2-1-p3',
        sprechen,
        'Teil 3',
        'Planen Sie mit einer Partnerin einen Flohmarkt-Besuch: Tag, Uhrzeit, Treffpunkt, wer die Tasche mitnimmt.',
        'Wollen wir am Sonntag auf den Flohmarkt? Um 11 Uhr passt mir gut. Wir treffen uns am Eingang. Ich nehme eine große Tasche mit.',
        { why: 'Vier Punkte: Tag, Zeit, Ort, Tasche. Eine Frage am Anfang ist gut.' },
      ),
    ],
  },
  {
    id: 'a2-quiz-2',
    level: 'A2',
    title: 'Quiz 2 · A2',
    audience: 'Erwachsene',
    paper: 'Übungssatz',
    questions: [
      choice(
        'a2-2-01',
        lesen,
        'Teil 1',
        'Warum schreibt Frau Holtz?',
        [
          'Sie möchte das Paket schon heute Abend abholen.',
          'Sie kann das Paket heute nicht annehmen und schlägt einen neuen Tag vor.',
          'Sie hat das Paket schon bekommen.',
        ],
        'Sie kann das Paket heute nicht annehmen und schlägt einen neuen Tag vor.',
        {
          passageTitle: 'E-Mail an einen Paketdienst',
          passage:
            'Guten Tag,\nheute zwischen 14 und 16 Uhr bin ich nicht zu Hause, weil ich zum Zahnarzt muss. Bitte bringen Sie das Paket am Donnerstag nach 17 Uhr noch einmal, oder legen Sie es bei Frau Kern in Wohnung 3 ab. Die Wohnung ist im Erdgeschoss links. Ich habe Frau Kern schon gefragt, sie ist einverstanden.\nMit freundlichen Grüßen\nPetra Holtz',
          why: 'Sie ist zwischen 14 und 16 Uhr beim Zahnarzt und nennt zwei Möglichkeiten für das Paket.',
        },
      ),
      tf('a2-2-02', lesen, 'Teil 1', 'Frau Kern wohnt im Erdgeschoss links.', 'Richtig', {
        passageTitle: 'E-Mail an einen Paketdienst',
        passage:
          'Guten Tag,\nheute zwischen 14 und 16 Uhr bin ich nicht zu Hause, weil ich zum Zahnarzt muss. Bitte bringen Sie das Paket am Donnerstag nach 17 Uhr noch einmal, oder legen Sie es bei Frau Kern in Wohnung 3 ab. Die Wohnung ist im Erdgeschoss links. Ich habe Frau Kern schon gefragt, sie ist einverstanden.\nMit freundlichen Grüßen\nPetra Holtz',
        why: 'Wohnung 3, Erdgeschoss links.',
      }),
      tf('a2-2-03', lesen, 'Teil 1', 'Frau Kern weiß noch nichts von dem Paket.', 'Falsch', {
        passageTitle: 'E-Mail an einen Paketdienst',
        passage:
          'Guten Tag,\nheute zwischen 14 und 16 Uhr bin ich nicht zu Hause, weil ich zum Zahnarzt muss. Bitte bringen Sie das Paket am Donnerstag nach 17 Uhr noch einmal, oder legen Sie es bei Frau Kern in Wohnung 3 ab. Die Wohnung ist im Erdgeschoss links. Ich habe Frau Kern schon gefragt, sie ist einverstanden.\nMit freundlichen Grüßen\nPetra Holtz',
        why: 'Frau Holtz hat sie schon gefragt, und Frau Kern ist einverstanden.',
      }),
      choice(
        'a2-2-04',
        lesen,
        'Teil 1',
        'Wann soll der Fahrer es noch einmal versuchen?',
        ['Heute um 15 Uhr', 'Am Donnerstag nach 17 Uhr', 'Am Donnerstag um 14 Uhr'],
        'Am Donnerstag nach 17 Uhr',
        {
          passageTitle: 'E-Mail an einen Paketdienst',
          passage:
            'Guten Tag,\nheute zwischen 14 und 16 Uhr bin ich nicht zu Hause, weil ich zum Zahnarzt muss. Bitte bringen Sie das Paket am Donnerstag nach 17 Uhr noch einmal, oder legen Sie es bei Frau Kern in Wohnung 3 ab. Die Wohnung ist im Erdgeschoss links. Ich habe Frau Kern schon gefragt, sie ist einverstanden.\nMit freundlichen Grüßen\nPetra Holtz',
          why: '„am Donnerstag nach 17 Uhr“.',
        },
      ),
      choice(
        'a2-2-05',
        lesen,
        'Teil 2',
        'Sie möchten am Sonntag einen Kuchen backen und haben kein Blech. Welche Anzeige passt?',
        [
          'a) Nachbarschaftsregal im Hausflur: Backformen zum Ausleihen, Zettel mit Namen',
          'b) Bäckerei an der Ecke: Sonntag geschlossen',
          'c) Kurs „Kuchen backen“ erst im Juni',
        ],
        'a) Nachbarschaftsregal im Hausflur: Backformen zum Ausleihen, Zettel mit Namen',
        { why: 'Sie brauchen heute ein Blech, nicht einen Kurs im Juni.' },
      ),
      choice(
        'a2-2-06',
        lesen,
        'Teil 2',
        'Sie haben am Freitagnachmittag frei und wollen einen Führerschein-Theoriekurs besuchen. Welche Anzeige passt?',
        [
          'a) Fahrschule: Theorie freitags 16–18 Uhr, Anmeldung bis Mittwoch',
          'b) Fahrschule: Theorie nur montags 8 Uhr',
          'c) Fahrradwerkstatt, freitags 16 Uhr',
        ],
        'a) Fahrschule: Theorie freitags 16–18 Uhr, Anmeldung bis Mittwoch',
        { why: 'Freitag 16 Uhr passt zur freien Zeit. Montagmorgen passt nicht.' },
      ),
      choice(
        'a2-2-07',
        lesen,
        'Teil 2',
        'Ihr Kühlschrank ist kaputt. Sie wollen ihn nicht selbst reparieren. Welche Anzeige passt?',
        [
          'a) Elektroservice: Kühlschränke, Termin in 48 Stunden',
          'b) Sperrmüll: Kühlschränke nur nach Anmeldung abholen lassen',
          'c) Möbelhaus: neue Stühle',
        ],
        'a) Elektroservice: Kühlschränke, Termin in 48 Stunden',
        { why: 'Der Service repariert. Der Sperrmüll holt das Gerät nur ab.' },
      ),
      choice(
        'a2-2-08',
        lesen,
        'Teil 2',
        'Sie suchen ein günstiges Zimmer nur für zwei Wochen im August. Welche Anzeige passt?',
        [
          'a) Zwischenmiete 1.–14. August, 250 Euro, möbliert',
          'b) WG-Zimmer ab September, Mindestzeit ein Jahr',
          'c) Hotel, 120 Euro pro Nacht',
        ],
        'a) Zwischenmiete 1.–14. August, 250 Euro, möbliert',
        { why: 'Zwei Wochen im August stehen nur in Anzeige a. Das Hotel ist viel teurer.' },
      ),
      choice(
        'a2-2-09',
        lesen,
        'Teil 3',
        'Was ärgert viele Kundinnen und Kunden?',
        [
          'Dass die Bäckerei sonntags zu hat.',
          'Dass man am Automaten oft länger wartet als an der Theke.',
          'Dass das Brot teurer geworden ist und der Automat oft kein Wechselgeld hat.',
        ],
        'Dass das Brot teurer geworden ist und der Automat oft kein Wechselgeld hat.',
        {
          passageTitle: 'In der Bäckerei',
          passage:
            'Die Bäckerei Sonne hat seit März einen Automaten vor der Tür. Er läuft von 5 bis 22 Uhr, auch sonntags. Viele finden das praktisch, weil sie vor der Arbeit Brötchen holen. Andere ärgern sich: Ein Brötchen kostet am Automaten 20 Cent mehr, und oft gibt es kein Wechselgeld. Die Chefin sagt, der Automat bleibt. Ab Mai soll er auch Karte nehmen.',
          why: 'Teurer und kein Wechselgeld. Sonntags ist der Automat gerade offen.',
        },
      ),
      tf('a2-2-10', lesen, 'Teil 3', 'Der Automat ist auch am Sonntag an.', 'Richtig', {
        passageTitle: 'In der Bäckerei',
        passage:
          'Die Bäckerei Sonne hat seit März einen Automaten vor der Tür. Er läuft von 5 bis 22 Uhr, auch sonntags. Viele finden das praktisch, weil sie vor der Arbeit Brötchen holen. Andere ärgern sich: Ein Brötchen kostet am Automaten 20 Cent mehr, und oft gibt es kein Wechselgeld. Die Chefin sagt, der Automat bleibt. Ab Mai soll er auch Karte nehmen.',
        why: '„auch sonntags“.',
      }),
      tf('a2-2-11', lesen, 'Teil 3', 'Ab Mai kann man am Automaten nur bar zahlen.', 'Falsch', {
        passageTitle: 'In der Bäckerei',
        passage:
          'Die Bäckerei Sonne hat seit März einen Automaten vor der Tür. Er läuft von 5 bis 22 Uhr, auch sonntags. Viele finden das praktisch, weil sie vor der Arbeit Brötchen holen. Andere ärgern sich: Ein Brötchen kostet am Automaten 20 Cent mehr, und oft gibt es kein Wechselgeld. Die Chefin sagt, der Automat bleibt. Ab Mai soll er auch Karte nehmen.',
        why: 'Ab Mai soll er auch Karte nehmen. Bar geht schon jetzt, aber ohne Wechselgeld ist es schwierig.',
      }),
      choice(
        'a2-2-12',
        lesen,
        'Teil 4',
        'Wer kocht unter der Woche fast nie?',
        ['Samir', 'Lena', 'Otto'],
        'Samir',
        {
          passageTitle: 'Forum: Kochen Sie zu Hause?',
          passage:
            'Samir: Unter der Woche esse ich in der Kantine oder hole mir etwas. Ich koche nur am Sonntag, dann für die ganze Woche.\nLena: Ich koche jeden Abend. Es ist billiger, und ich weiß, was drin ist.\nOtto: Ich koche gern, aber nur mit anderen. Allein für eine Person lohnt sich der Abwasch nicht.',
          why: 'Samir kocht unter der Woche nicht, nur am Sonntag.',
        },
      ),
      choice(
        'a2-2-13',
        lesen,
        'Teil 4',
        'Wer nennt den Preis als Grund?',
        ['Samir', 'Lena', 'Otto'],
        'Lena',
        {
          passageTitle: 'Forum: Kochen Sie zu Hause?',
          passage:
            'Samir: Unter der Woche esse ich in der Kantine oder hole mir etwas. Ich koche nur am Sonntag, dann für die ganze Woche.\nLena: Ich koche jeden Abend. Es ist billiger, und ich weiß, was drin ist.\nOtto: Ich koche gern, aber nur mit anderen. Allein für eine Person lohnt sich der Abwasch nicht.',
          why: 'Lena sagt: Es ist billiger.',
        },
      ),
      choice(
        'a2-2-14',
        lesen,
        'Teil 4',
        'Wer kocht ungern allein?',
        ['Samir', 'Lena', 'Otto'],
        'Otto',
        {
          passageTitle: 'Forum: Kochen Sie zu Hause?',
          passage:
            'Samir: Unter der Woche esse ich in der Kantine oder hole mir etwas. Ich koche nur am Sonntag, dann für die ganze Woche.\nLena: Ich koche jeden Abend. Es ist billiger, und ich weiß, was drin ist.\nOtto: Ich koche gern, aber nur mit anderen. Allein für eine Person lohnt sich der Abwasch nicht.',
          why: 'Otto kocht nur mit anderen, weil sich der Abwasch allein nicht lohnt.',
        },
      ),
      open(
        'a2-2-s1',
        schreiben,
        'Teil 1',
        'Sie haben eine Jacke im Kursraum liegen lassen. Schreiben Sie an das Sekretariat der Sprachschule. 1) Was fehlt, und wie sieht es aus? 2) Wann waren Sie im Raum? 3) Wann können Sie die Jacke abholen?',
        'Guten Tag,\nich habe am Dienstag nach dem Kurs um 20 Uhr meine blaue Jacke im Raum 4 liegen lassen. Kann ich sie am Freitag zwischen 10 und 12 Uhr abholen?\nMit freundlichen Grüßen\nPetra Holtz',
        { why: 'Farbe oder Merkmal, Zeitpunkt, Abholzeit. Drei Punkte.' },
      ),
      open(
        'a2-2-s2',
        schreiben,
        'Teil 2',
        'Nachricht an eine Kollegin: Die Besprechung ist nicht um 9 Uhr, sondern um 9:30 Uhr im Raum 2. Sie soll den Ordner mitbringen.',
        'Hallo,\ndie Besprechung beginnt nicht um 9 Uhr, sondern um 9:30 Uhr in Raum 2. Bring bitte den Ordner mit.\nDanke',
        { why: 'Neue Uhrzeit, Raum, Ordner.' },
      ),
      open(
        'a2-2-p1',
        sprechen,
        'Teil 1',
        'Stellen Sie sich vor und sagen Sie, was Sie letzte Woche gemacht haben. Nutzen Sie einmal Perfekt.',
        'Ich heiße Petra Holtz und wohne in Köln. Ich arbeite in einer Bäckerei. Letzte Woche habe ich meine Schwester in Bonn besucht.',
        { why: 'Ein Perfekt-Satz reicht, zum Beispiel „habe … besucht“ oder „bin … gefahren“.' },
      ),
      open(
        'a2-2-p2',
        sprechen,
        'Teil 2',
        'Beschreiben Sie Ihre Wohnung: Zimmer, was Ihnen gefällt, was Sie ändern möchten.',
        'Ich habe ein Zimmer in einer WG. Die Küche ist hell, das gefällt mir. Das Bad ist klein. Ich möchte einen Schreibtisch ans Fenster stellen.',
        { why: 'Zwei positive oder neutrale Sätze und ein Wunsch mit „möchte“.' },
      ),
      open(
        'a2-2-p3',
        sprechen,
        'Teil 3',
        'Planen Sie ein gemeinsames Abendessen: Tag, wer kocht, wer Getränke bringt, wie spät es losgeht.',
        'Sollen wir am Freitag bei mir essen? Ich koche Suppe. Kannst du Getränke mitbringen? Um 19 Uhr ist gut.',
        { why: 'Vier Absprachen. Fragen Sie mindestens einmal nach.' },
      ),
    ],
  },
  {
    id: 'a2-quiz-1-jugend',
    level: 'A2',
    title: 'Quiz 1 · A2',
    audience: 'Jugend',
    paper: 'Modellsatz',
    questions: [
      tf('a2j-1-01', lesen, 'Teil 1', 'Die Fahrt nach Hamburg kostet 20 Euro.', 'Falsch', {
        passageTitle: 'Brief der Schule',
        passage:
          'Liebe Eltern der Klasse 9,\ndie Abschlussfahrt nach Hamburg ist vom 3. bis 5. Juni. Der Bus fährt am 3. Juni um 6:45 Uhr am Schultor. Die Fahrt kostet 85 Euro, das Geld bitte bis zum 10. Mai im Sekretariat einzahlen. Handys sind im Bus erlaubt, im Museum nicht. Wer krank wird, ruft Frau Beck an, nicht die Busfirma.\nMit freundlichen Grüßen\nFrau Beck',
        why: '85 Euro, nicht 20.',
      }),
      tf('a2j-1-02', lesen, 'Teil 1', 'Im Museum darf man das Handy benutzen.', 'Falsch', {
        passageTitle: 'Brief der Schule',
        passage:
          'Liebe Eltern der Klasse 9,\ndie Abschlussfahrt nach Hamburg ist vom 3. bis 5. Juni. Der Bus fährt am 3. Juni um 6:45 Uhr am Schultor. Die Fahrt kostet 85 Euro, das Geld bitte bis zum 10. Mai im Sekretariat einzahlen. Handys sind im Bus erlaubt, im Museum nicht. Wer krank wird, ruft Frau Beck an, nicht die Busfirma.\nMit freundlichen Grüßen\nFrau Beck',
        why: 'Im Bus ja, im Museum nein.',
      }),
      tf('a2j-1-03', lesen, 'Teil 1', 'Bei Krankheit ruft man Frau Beck an.', 'Richtig', {
        passageTitle: 'Brief der Schule',
        passage:
          'Liebe Eltern der Klasse 9,\ndie Abschlussfahrt nach Hamburg ist vom 3. bis 5. Juni. Der Bus fährt am 3. Juni um 6:45 Uhr am Schultor. Die Fahrt kostet 85 Euro, das Geld bitte bis zum 10. Mai im Sekretariat einzahlen. Handys sind im Bus erlaubt, im Museum nicht. Wer krank wird, ruft Frau Beck an, nicht die Busfirma.\nMit freundlichen Grüßen\nFrau Beck',
        why: 'Nicht die Busfirma, sondern Frau Beck.',
      }),
      choice(
        'a2j-1-04',
        lesen,
        'Teil 1',
        'Bis wann muss das Geld da sein?',
        ['Bis zum 3. Juni', 'Bis zum 10. Mai', 'Am Schultor um 6:45 Uhr'],
        'Bis zum 10. Mai',
        {
          passageTitle: 'Brief der Schule',
          passage:
            'Liebe Eltern der Klasse 9,\ndie Abschlussfahrt nach Hamburg ist vom 3. bis 5. Juni. Der Bus fährt am 3. Juni um 6:45 Uhr am Schultor. Die Fahrt kostet 85 Euro, das Geld bitte bis zum 10. Mai im Sekretariat einzahlen. Handys sind im Bus erlaubt, im Museum nicht. Wer krank wird, ruft Frau Beck an, nicht die Busfirma.\nMit freundlichen Grüßen\nFrau Beck',
          why: 'Einzahlen bis 10. Mai. Der 3. Juni ist der Abreisetag.',
        },
      ),
      choice(
        'a2j-1-05',
        lesen,
        'Teil 2',
        'Du suchst ein Ferienjob-Angebot nur am Vormittag. Welche Anzeige passt?',
        [
          'a) Eisdiele: Hilfe im Juli, montags bis freitags 10–13 Uhr',
          'b) Kino: Abendkasse, 18–23 Uhr',
          'c) Nachhilfe am Abend',
        ],
        'a) Eisdiele: Hilfe im Juli, montags bis freitags 10–13 Uhr',
        { why: '10–13 Uhr ist Vormittag. Die anderen Angebote sind abends.' },
      ),
      choice(
        'a2j-1-06',
        lesen,
        'Teil 2',
        'Du möchtest ein gebrauchtes Fahrrad für den Schulweg, höchstens 100 Euro. Welche Anzeige passt?',
        [
          'a) Cityrad, 90 Euro, Licht funktioniert, Abholung nach 16 Uhr',
          'b) Rennrad, 350 Euro',
          'c) Reparatur in der Werkstatt, 40 Euro, das Rad bleibt dort',
        ],
        'a) Cityrad, 90 Euro, Licht funktioniert, Abholung nach 16 Uhr',
        { why: 'Unter 100 Euro und zum Mitnehmen. Die Reparatur ist kein Kauf.' },
      ),
      choice(
        'a2j-1-07',
        lesen,
        'Teil 2',
        'Deine Klasse sucht einen Raum für eine Probe am Freitag nach der Schule. Welche Anzeige passt?',
        [
          'a) Jugendzentrum: Proberaum freitags 15–18 Uhr, kostenlos für Schulen',
          'b) Aula: freitags nur bis 13 Uhr',
          'c) Schwimmbad: Bahnen morgens',
        ],
        'a) Jugendzentrum: Proberaum freitags 15–18 Uhr, kostenlos für Schulen',
        { why: 'Nach der Schule passt 15 Uhr. Die Aula ist dann schon zu.' },
      ),
      choice(
        'a2j-1-08',
        lesen,
        'Teil 3',
        'Warum kommen viele Schüler zu spät?',
        [
          'Weil der Unterricht früher anfängt als der erste Bus.',
          'Weil sie keinen Wecker haben.',
          'Weil die Schule den Bus abgeschafft hat.',
        ],
        'Weil der Unterricht früher anfängt als der erste Bus.',
        {
          passageTitle: 'Schulbus',
          passage:
            'An der Gesamtschule West beginnt der Unterricht seit diesem Monat um 7:40 Uhr. Der erste Bus aus den Dörfern kommt aber oft erst um 7:50 Uhr an. Deshalb fehlen viele in der ersten Stunde oder kommen zu spät. Die Schulleitung hat die Verkehrsbetriebe angeschrieben. Eine Antwort gibt es noch nicht. Bis dahin dürfen Schüler aus den Dörfern ohne Entschuldigung in die erste Stunde, wenn der Bus Verspätung hatte.',
          why: 'Unterricht 7:40, Bus oft 7:50.',
        },
      ),
      tf('a2j-1-09', lesen, 'Teil 3', 'Die Verkehrsbetriebe haben schon geantwortet.', 'Falsch', {
        passageTitle: 'Schulbus',
        passage:
          'An der Gesamtschule West beginnt der Unterricht seit diesem Monat um 7:40 Uhr. Der erste Bus aus den Dörfern kommt aber oft erst um 7:50 Uhr an. Deshalb fehlen viele in der ersten Stunde oder kommen zu spät. Die Schulleitung hat die Verkehrsbetriebe angeschrieben. Eine Antwort gibt es noch nicht. Bis dahin dürfen Schüler aus den Dörfern ohne Entschuldigung in die erste Stunde, wenn der Bus Verspätung hatte.',
        why: 'Eine Antwort gibt es noch nicht.',
      }),
      tf('a2j-1-10', lesen, 'Teil 3', 'Bei Busverspätung brauchen Dorfschüler keine Entschuldigung für die erste Stunde.', 'Richtig', {
        passageTitle: 'Schulbus',
        passage:
          'An der Gesamtschule West beginnt der Unterricht seit diesem Monat um 7:40 Uhr. Der erste Bus aus den Dörfern kommt aber oft erst um 7:50 Uhr an. Deshalb fehlen viele in der ersten Stunde oder kommen zu spät. Die Schulleitung hat die Verkehrsbetriebe angeschrieben. Eine Antwort gibt es noch nicht. Bis dahin dürfen Schüler aus den Dörfern ohne Entschuldigung in die erste Stunde, wenn der Bus Verspätung hatte.',
        why: 'Das gilt nur bei Verspätung und nur für Schüler aus den Dörfern.',
      }),
      choice(
        'a2j-1-11',
        lesen,
        'Teil 4',
        'Wer ist klar gegen Handys im Unterricht?',
        ['Aylin', 'Ben', 'Cem'],
        'Aylin',
        {
          passageTitle: 'Forum: Handys im Unterricht?',
          passage:
            'Aylin: Ich bin dagegen. Wenn das Handy auf dem Tisch liegt, lese ich Nachrichten und höre der Lehrerin nicht zu.\nBen: Ich bin dafür, aber nur als Wörterbuch. Dafür reicht das WLAN der Schule.\nCem: In den Pausen ja, im Unterricht in der Tasche. So ist es bei uns, und es funktioniert.',
          why: 'Aylin sagt, sie hört dann nicht zu. Ben will es als Wörterbuch. Cem trennt Pause und Unterricht.',
        },
      ),
      choice(
        'a2j-1-12',
        lesen,
        'Teil 4',
        'Wer möchte das Handy nur zum Nachschlagen?',
        ['Aylin', 'Ben', 'Cem'],
        'Ben',
        {
          passageTitle: 'Forum: Handys im Unterricht?',
          passage:
            'Aylin: Ich bin dagegen. Wenn das Handy auf dem Tisch liegt, lese ich Nachrichten und höre der Lehrerin nicht zu.\nBen: Ich bin dafür, aber nur als Wörterbuch. Dafür reicht das WLAN der Schule.\nCem: In den Pausen ja, im Unterricht in der Tasche. So ist es bei uns, und es funktioniert.',
          why: '„nur als Wörterbuch“.',
        },
      ),
      choice(
        'a2j-1-13',
        lesen,
        'Teil 4',
        'Wer beschreibt eine Regel, die es schon gibt?',
        ['Aylin', 'Ben', 'Cem'],
        'Cem',
        {
          passageTitle: 'Forum: Handys im Unterricht?',
          passage:
            'Aylin: Ich bin dagegen. Wenn das Handy auf dem Tisch liegt, lese ich Nachrichten und höre der Lehrerin nicht zu.\nBen: Ich bin dafür, aber nur als Wörterbuch. Dafür reicht das WLAN der Schule.\nCem: In den Pausen ja, im Unterricht in der Tasche. So ist es bei uns, und es funktioniert.',
          why: '„So ist es bei uns“ beschreibt die bestehende Regel.',
        },
      ),
      open(
        'a2j-1-s1',
        schreiben,
        'Teil 1',
        'Du kannst am Samstag nicht zum Klassentreffen kommen. Schreib an deine Klassenlehrerin. 1) Du kannst nicht, weil du ein Spiel hast. 2) Frag nach den Infos, die du verpasst. 3) Sag, dass du am Montag da bist.',
        'Liebe Frau Beck,\nich kann am Samstag nicht zum Klassentreffen kommen, weil ich ein Spiel habe. Können Sie mir bitte schreiben, was ich wissen muss? Am Montag bin ich wieder in der Schule.\nViele Grüße\nJonas',
        { why: 'Drei Inhaltspunkte und eine Anrede.' },
      ),
      open(
        'a2j-1-s2',
        schreiben,
        'Teil 2',
        'Nachricht an einen Mitschüler: Die Mathearbeit ist auf Donnerstag verschoben. Er soll das Blatt auf Seite 20 noch einmal üben.',
        'Hi,\ndie Mathearbeit ist nicht am Dienstag, sondern am Donnerstag. Übst du bitte noch einmal das Blatt auf Seite 20?\nBis morgen',
        { why: 'Neuer Tag und die Seite 20.' },
      ),
      open(
        'a2j-1-p1',
        sprechen,
        'Teil 1',
        'Stell dich vor: Wohnort, Schule, Lieblingsfach, was du letztes Wochenende gemacht hast.',
        'Ich wohne in einem Dorf bei Hannover und gehe in die 9. Klasse. Mein Lieblingsfach ist Sport. Am Wochenende habe ich mit meiner Mannschaft trainiert.',
        { why: 'Ein Satz im Perfekt über das Wochenende.' },
      ),
      open(
        'a2j-1-p2',
        sprechen,
        'Teil 2',
        'Erzähl von einem Schultag: Anfang, ein Fach, Pause, Ende.',
        'Ich komme um 7:30 Uhr an. In der ersten Stunde haben wir Mathe. In der großen Pause esse ich mit Freunden. Um 13:20 Uhr fahre ich mit dem Bus nach Hause.',
        { why: 'Vier Stationen, Gegenwart.' },
      ),
      open(
        'a2j-1-p3',
        sprechen,
        'Teil 3',
        'Plant ein Picknick nach der Schule: Tag, Ort, wer Getränke bringt, wer einen Ball mitnimmt.',
        'Wollen wir am Freitag nach der Schule an den See? Ich bringe Wasser mit. Nimmst du den Ball mit? Um 14 Uhr am Tor?',
        { why: 'Vorschlag plus zwei Aufgaben für die Gruppe.' },
      ),
    ],
  },
  {
    id: 'a2-quiz-2-jugend',
    level: 'A2',
    title: 'Quiz 2 · A2',
    audience: 'Jugend',
    paper: 'Übungssatz',
    questions: [
      choice(
        'a2j-2-01',
        lesen,
        'Teil 1',
        'Was soll Lea mitbringen?',
        ['Das Zelt und die Karte', 'Nur die Karte', 'Essen für die ganze Gruppe'],
        'Nur die Karte',
        {
          passageTitle: 'Chat der AG',
          passage:
            'Hi Lea, das Zelt für das Waldwochenende hat Ben schon. Du musst nichts Schweres tragen. Bring bitte die Karte mit, sie liegt bei dir seit Donnerstag. Wir treffen uns am Freitag um 15:30 Uhr an Gleis 2, nicht an Gleis 5. Wenn du den Zug verpasst, nimm den nächsten, der kommt 20 Minuten später. Sag dann Bescheid.\nNoah',
          why: 'Ben hat das Zelt. Lea bringt die Karte.',
        },
      ),
      tf('a2j-2-02', lesen, 'Teil 1', 'Der Treffpunkt ist Gleis 5.', 'Falsch', {
        passageTitle: 'Chat der AG',
        passage:
          'Hi Lea, das Zelt für das Waldwochenende hat Ben schon. Du musst nichts Schweres tragen. Bring bitte die Karte mit, sie liegt bei dir seit Donnerstag. Wir treffen uns am Freitag um 15:30 Uhr an Gleis 2, nicht an Gleis 5. Wenn du den Zug verpasst, nimm den nächsten, der kommt 20 Minuten später. Sag dann Bescheid.\nNoah',
        why: 'Gleis 2, nicht Gleis 5.',
      }),
      tf('a2j-2-03', lesen, 'Teil 1', 'Der nächste Zug kommt 20 Minuten später.', 'Richtig', {
        passageTitle: 'Chat der AG',
        passage:
          'Hi Lea, das Zelt für das Waldwochenende hat Ben schon. Du musst nichts Schweres tragen. Bring bitte die Karte mit, sie liegt bei dir seit Donnerstag. Wir treffen uns am Freitag um 15:30 Uhr an Gleis 2, nicht an Gleis 5. Wenn du den Zug verpasst, nimm den nächsten, der kommt 20 Minuten später. Sag dann Bescheid.\nNoah',
        why: 'Noah schreibt das direkt.',
      }),
      choice(
        'a2j-2-04',
        lesen,
        'Teil 2',
        'Du möchtest am Samstagmorgen ein Instrument ausprobieren, ohne es zu kaufen. Welche Anzeige passt?',
        [
          'a) Musikschule: Schnupperstunde Samstag 10 Uhr, 5 Euro',
          'b) Instrumente zu verkaufen, nur Abholung am Abend',
          'c) Konzert am Samstag um 20 Uhr',
        ],
        'a) Musikschule: Schnupperstunde Samstag 10 Uhr, 5 Euro',
        { why: 'Ausprobieren ist die Schnupperstunde, nicht der Kauf und nicht das Konzert.' },
      ),
      choice(
        'a2j-2-05',
        lesen,
        'Teil 2',
        'Du suchst einen günstigen Ort, um mit drei Freunden zu lernen. Welche Anzeige passt?',
        [
          'a) Bibliothek: Gruppenraum bis 4 Personen, kostenlos, bis 18 Uhr',
          'b) Café: Mindestverzehr 8 Euro pro Person',
          'c) Bibliothek: Einzelplätze, Gruppen verboten',
        ],
        'a) Bibliothek: Gruppenraum bis 4 Personen, kostenlos, bis 18 Uhr',
        { why: 'Vier Personen und kostenlos. Das Café kostet, Anzeige c erlaubt keine Gruppe.' },
      ),
      choice(
        'a2j-2-06',
        lesen,
        'Teil 2',
        'Deine Sportschuhe sind kaputt, du brauchst sie bis Freitag. Welche Anzeige passt?',
        [
          'a) Schuhservice: Sportschuhe in 48 Stunden',
          'b) Schuhservice: nur Lederschuhe, zwei Wochen',
          'c) Neues Paar ab 80 Euro',
        ],
        'a) Schuhservice: Sportschuhe in 48 Stunden',
        { why: '48 Stunden schafft Freitag. Zwei Wochen ist zu lang, und ein neues Paar ist kein Reparieren.' },
      ),
      choice(
        'a2j-2-07',
        lesen,
        'Teil 3',
        'Was hat die Schule geändert?',
        [
          'Es gibt keine Hausaufgaben mehr.',
          'Hausaufgaben gibt es nur noch in zwei Fächern, und sie stehen online.',
          'Alle Aufgaben muss man am Wochenende abgeben.',
        ],
        'Hausaufgaben gibt es nur noch in zwei Fächern, und sie stehen online.',
        {
          passageTitle: 'Hausaufgaben',
          passage:
            'Seit den Herbstferien gibt die Klasse 8 nur noch in Mathe und Deutsch Hausaufgaben. Die anderen Fächer üben in der Stunde. Die Aufgaben stehen jeden Montag bis 16 Uhr im Schulportal, nicht mehr nur an der Tafel. Wer am Montag fehlt, kann sie also trotzdem sehen. Ein Test nach sechs Wochen zeigt: Die meisten geben die Aufgaben öfter ab als vorher. Ein Teil der Klasse findet zwei Fächer aber immer noch zu viel.',
          why: 'Nur Mathe und Deutsch, und online im Portal.',
        },
      ),
      tf('a2j-2-08', lesen, 'Teil 3', 'Wer am Montag fehlt, sieht die Aufgaben nicht.', 'Falsch', {
        passageTitle: 'Hausaufgaben',
        passage:
          'Seit den Herbstferien gibt die Klasse 8 nur noch in Mathe und Deutsch Hausaufgaben. Die anderen Fächer üben in der Stunde. Die Aufgaben stehen jeden Montag bis 16 Uhr im Schulportal, nicht mehr nur an der Tafel. Wer am Montag fehlt, kann sie also trotzdem sehen. Ein Test nach sechs Wochen zeigt: Die meisten geben die Aufgaben öfter ab als vorher. Ein Teil der Klasse findet zwei Fächer aber immer noch zu viel.',
        why: 'Gerade weil sie online stehen, kann man sie auch bei Fehlzeit sehen.',
      }),
      tf('a2j-2-09', lesen, 'Teil 3', 'Alle finden die neue Regel gut.', 'Falsch', {
        passageTitle: 'Hausaufgaben',
        passage:
          'Seit den Herbstferien gibt die Klasse 8 nur noch in Mathe und Deutsch Hausaufgaben. Die anderen Fächer üben in der Stunde. Die Aufgaben stehen jeden Montag bis 16 Uhr im Schulportal, nicht mehr nur an der Tafel. Wer am Montag fehlt, kann sie also trotzdem sehen. Ein Test nach sechs Wochen zeigt: Die meisten geben die Aufgaben öfter ab als vorher. Ein Teil der Klasse findet zwei Fächer aber immer noch zu viel.',
        why: 'Ein Teil der Klasse findet zwei Fächer immer noch zu viel.',
      }),
      choice(
        'a2j-2-10',
        lesen,
        'Teil 4',
        'Wer möchte ein Pflichtpraktikum in Klasse 9?',
        ['Ines', 'Paul', 'Rami'],
        'Ines',
        {
          passageTitle: 'Forum: Praktikum in Klasse 9?',
          passage:
            'Ines: Ich bin dafür, dass alle ein Praktikum machen. Zwei Wochen in einem Betrieb zeigen mehr als ein Vortrag im Klassenzimmer.\nPaul: Ich bin dagegen. Viele Betriebe nehmen keine 15-Jährigen, dann stehen manche ohne Platz da.\nRami: Freiwillig ja. Wer schon weiß, was er werden will, soll gehen. Die anderen brauchen die zwei Wochen für die Prüfungen.',
          why: 'Ines will es für alle. Paul ist dagegen. Rami will es nur freiwillig.',
        },
      ),
      choice(
        'a2j-2-11',
        lesen,
        'Teil 4',
        'Wer hat Angst, dass nicht jeder einen Platz findet?',
        ['Ines', 'Paul', 'Rami'],
        'Paul',
        {
          passageTitle: 'Forum: Praktikum in Klasse 9?',
          passage:
            'Ines: Ich bin dafür, dass alle ein Praktikum machen. Zwei Wochen in einem Betrieb zeigen mehr als ein Vortrag im Klassenzimmer.\nPaul: Ich bin dagegen. Viele Betriebe nehmen keine 15-Jährigen, dann stehen manche ohne Platz da.\nRami: Freiwillig ja. Wer schon weiß, was er werden will, soll gehen. Die anderen brauchen die zwei Wochen für die Prüfungen.',
          why: 'Paul sagt, manche stehen ohne Platz da.',
        },
      ),
      choice(
        'a2j-2-12',
        lesen,
        'Teil 4',
        'Wer denkt an die Zeit für die Prüfungen?',
        ['Ines', 'Paul', 'Rami'],
        'Rami',
        {
          passageTitle: 'Forum: Praktikum in Klasse 9?',
          passage:
            'Ines: Ich bin dafür, dass alle ein Praktikum machen. Zwei Wochen in einem Betrieb zeigen mehr als ein Vortrag im Klassenzimmer.\nPaul: Ich bin dagegen. Viele Betriebe nehmen keine 15-Jährigen, dann stehen manche ohne Platz da.\nRami: Freiwillig ja. Wer schon weiß, was er werden will, soll gehen. Die anderen brauchen die zwei Wochen für die Prüfungen.',
          why: 'Rami sagt, die anderen brauchen die zwei Wochen für die Prüfungen.',
        },
      ),
      open(
        'a2j-2-s1',
        schreiben,
        'Teil 1',
        'Du möchtest an der Theater-AG teilnehmen. Schreib an Herrn Vogt. 1) Stell dich kurz vor (Name, Klasse). 2) Sag, warum du mitmachen willst. 3) Frag, wann die erste Probe ist.',
        'Guten Tag Herr Vogt,\nich heiße Lea und bin in Klasse 8. Ich möchte in der Theater-AG mitmachen, weil ich gern auf der Bühne stehe. Wann ist die erste Probe?\nViele Grüße\nLea',
        { why: 'Name und Klasse, ein Grund, eine Frage nach dem Termin.' },
      ),
      open(
        'a2j-2-s2',
        schreiben,
        'Teil 2',
        'Nachricht an Ben: Du hast die Karte gefunden. Sie liegt jetzt in deinem Rucksack. Er soll sie am Freitag nicht noch einmal suchen.',
        'Hi Ben,\nich habe die Karte gefunden. Sie ist in meinem Rucksack. Du musst am Freitag nicht mehr suchen.\nLea',
        { why: 'Gefunden, Ort, Ben muss nicht suchen.' },
      ),
      open(
        'a2j-2-p1',
        sprechen,
        'Teil 1',
        'Erzähl: Welche Fächer du hast, welches du magst, welches schwer ist, und warum.',
        'Ich habe Mathe, Deutsch, Englisch und Biologie. Biologie mag ich, weil wir viel selbst machen. Mathe ist schwer für mich, weil ich die Textaufgaben langsam lese.',
        { why: 'Zwei Gründe mit „weil“.' },
      ),
      open(
        'a2j-2-p2',
        sprechen,
        'Teil 2',
        'Beschreib einen Ort, an dem du gern lernst: wo, mit wem, wie lange.',
        'Ich lerne gern in der Bibliothek, allein, ungefähr eine Stunde. Dort ist es ruhig, und das WLAN funktioniert.',
        { why: 'Ort, Personen, Dauer.' },
      ),
      open(
        'a2j-2-p3',
        sprechen,
        'Teil 3',
        'Einigt euch auf einen Filmnachmittag: Film oder Art des Films, Uhrzeit, wer Snacks bringt, wo ihr sitzt.',
        'Wollen wir am Sonntag einen Fußballfilm sehen? Um 16 Uhr bei mir. Kannst du Chips mitbringen? Wir sitzen im Wohnzimmer.',
        { why: 'Vier Punkte. Der Filmtitel darf auch allgemein bleiben.' },
      ),
    ],
  },
]
