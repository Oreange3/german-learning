import { choice, open, tf } from './helpers.js'

const lesen = 'Lesen'
const schreiben = 'Schreiben'
const sprechen = 'Sprechen'

const garten =
  'Im Stadtteil Nord gibt es seit zwei Jahren einen Gemeinschaftsgarten auf einer alten Brachfläche. Vierzig Familien teilen sich dreißig Beete. Wer ein Beet möchte, muss einmal im Monat beim gemeinsamen Arbeitstag helfen. Die Stadt stellt das Wasser, die Gruppe kauft Samen selbst. Eine Umfrage zeigt: Die meisten kommen wegen der Nachbarn, nicht wegen des Gemüses. Zwei Beete bleiben dieses Jahr frei, weil zwei Familien weggezogen sind. Anmeldung im Bürgerhaus bis zum 30. April.'

const bibliothek =
  'Die Stadtbibliothek hat im letzten Winter die Öffnungszeiten geprüft. Dienstags und donnerstags bleibt sie jetzt bis 20 Uhr offen, montags schließt sie schon um 16 Uhr, weil dann kaum jemand kam. Am Samstag ist von 10 bis 14 Uhr geöffnet. Sonntags bleibt zu. Die Leitung berichtet, dass abends vor allem Berufstätige und Studierende kommen, vormittags eher Eltern mit kleinen Kindern. Ein neues Angebot, leise Gruppenräume, ist nach zwei Monaten schon oft ausgebucht. Wer einen Raum will, bucht mindestens einen Tag vorher online.'

export const b1Quizzes = [
  {
    id: 'b1-quiz-1',
    level: 'B1',
    title: 'Quiz 1 · B1',
    audience: 'Erwachsene',
    paper: 'Modellsatz',
    questions: [
      tf('b1-1-01', lesen, 'Teil 1', 'Jonas kann im Mai an zwei Samstagen nicht in der Bibliothek helfen.', 'Richtig', {
        passageTitle: 'E-Mail an die Bibliothek',
        passage:
          'Sehr geehrte Frau Lehmann,\nich helfe samstags in der Stadtbibliothek und kann am 4. und am 11. Mai leider nicht kommen, weil meine Eltern zu Besuch sind. Danach bin ich wieder da. Bitte schreiben Sie mir, ob ich stattdessen an einem Mittwoch die Spätschicht übernehmen kann. Außerdem möchte ich fragen, ob die Einführung am 18. Mai noch freie Plätze hat.\nMit freundlichen Grüßen\nJonas Weber',
        why: 'Er nennt den 4. und den 11. Mai.',
      }),
      tf('b1-1-02', lesen, 'Teil 1', 'Jonas hört ganz mit der Bibliothek auf.', 'Falsch', {
        passageTitle: 'E-Mail an die Bibliothek',
        passage:
          'Sehr geehrte Frau Lehmann,\nich helfe samstags in der Stadtbibliothek und kann am 4. und am 11. Mai leider nicht kommen, weil meine Eltern zu Besuch sind. Danach bin ich wieder da. Bitte schreiben Sie mir, ob ich stattdessen an einem Mittwoch die Spätschicht übernehmen kann. Außerdem möchte ich fragen, ob die Einführung am 18. Mai noch freie Plätze hat.\nMit freundlichen Grüßen\nJonas Weber',
        why: 'Er schreibt: Danach bin ich wieder da. Er will nur tauschen.',
      }),
      tf('b1-1-03', lesen, 'Teil 1', 'Jonas fragt nach zwei verschiedenen Dingen.', 'Richtig', {
        passageTitle: 'E-Mail an die Bibliothek',
        passage:
          'Sehr geehrte Frau Lehmann,\nich helfe samstags in der Stadtbibliothek und kann am 4. und am 11. Mai leider nicht kommen, weil meine Eltern zu Besuch sind. Danach bin ich wieder da. Bitte schreiben Sie mir, ob ich stattdessen an einem Mittwoch die Spätschicht übernehmen kann. Außerdem möchte ich fragen, ob die Einführung am 18. Mai noch freie Plätze hat.\nMit freundlichen Grüßen\nJonas Weber',
        why: 'Erstens die Mittwochsschicht, zweitens die Einführung am 18. Mai.',
      }),
      choice('b1-1-04', lesen, 'Teil 2', 'Was bezahlt die Stadt für den Garten?', ['Das Wasser', 'Die Samen', 'Die Familien'], 'Das Wasser', {
        passageTitle: 'Gemeinschaftsgarten',
        passage: garten,
        why: 'Die Stadt stellt das Wasser. Samen kauft die Gruppe selbst.',
      }),
      choice(
        'b1-1-05',
        lesen,
        'Teil 2',
        'Warum machen die meisten mit?',
        ['Weil das Gemüse teuer ist.', 'Wegen der Nachbarn.', 'Weil die Stadt die Arbeit bezahlt.'],
        'Wegen der Nachbarn.',
        {
          passageTitle: 'Gemeinschaftsgarten',
          passage: garten,
          why: 'Die Umfrage sagt: wegen der Nachbarn, nicht wegen des Gemüses.',
        },
      ),
      choice(
        'b1-1-06',
        lesen,
        'Teil 2',
        'Warum sind zwei Beete frei?',
        ['Die Anmeldung ist vorbei.', 'Zwei Familien sind weggezogen.', 'Es gibt zu wenig Wasser.'],
        'Zwei Familien sind weggezogen.',
        { passageTitle: 'Gemeinschaftsgarten', passage: garten, why: 'Der letzte Satz nennt den Grund.' },
      ),
      choice(
        'b1-1-07',
        lesen,
        'Teil 3',
        'Sie möchten abends Deutsch sprechen, nicht Grammatik üben. Welche Anzeige passt?',
        [
          'a) Gesprächsrunde dienstags 19 Uhr im Café, kostenlos',
          'b) Grammatikintensiv, samstags 9 Uhr, 120 Euro',
          'c) Kinderkurs mittwochs 15 Uhr',
        ],
        'a) Gesprächsrunde dienstags 19 Uhr im Café, kostenlos',
        { why: 'Abends und Sprechen, ohne Kursgebühr. Der Grammatikkurs ist das Gegenteil.' },
      ),
      choice(
        'b1-1-08',
        lesen,
        'Teil 3',
        'Sie brauchen einen Schreibtisch, dürfen aber höchstens 40 Euro ausgeben. Welche Anzeige passt?',
        [
          'a) Schreibtisch, stabil, 35 Euro, selbst abholen',
          'b) Neuer Schreibtisch, Lieferung, 180 Euro',
          'c) Stuhl ohne Tisch, 15 Euro',
        ],
        'a) Schreibtisch, stabil, 35 Euro, selbst abholen',
        { why: '35 Euro liegt unter 40. Der neue Tisch ist zu teuer, der Stuhl ist kein Tisch.' },
      ),
      choice(
        'b1-1-09',
        lesen,
        'Teil 3',
        'Sie wollen eine funktionierende Waschmaschine verschenken, nicht verkaufen. Welche Anzeige passt?',
        [
          'a) Zu verschenken: Waschmaschine, läuft, Abholung bis Sonntag',
          'b) Waschmaschine, 200 Euro, Garantie',
          'c) Reparatur von Waschmaschinen, Anfahrt 30 Euro',
        ],
        'a) Zu verschenken: Waschmaschine, läuft, Abholung bis Sonntag',
        { why: 'Nur Anzeige a ist ein Geschenk.' },
      ),
      choice('b1-1-10', lesen, 'Teil 4', 'Wer ist klar dafür, dass Azubis weniger zahlen?', ['Mara', 'Sven', 'Tarik'], 'Mara', {
        passageTitle: 'Forum: Soll das Kantinenessen für Azubis billiger sein?',
        passage:
          'Mara: Ja. Azubis verdienen wenig, und ein teures Mittagessen frisst den halben Taglohn. Die Firma kann das tragen.\nSven: Nein. Wenn eine Gruppe weniger zahlt, wird das Essen für alle schlechter oder die anderen zahlen mehr. Das ist ungerecht.\nTarik: Ein Kompromiss: ein günstiges Menü am Mittwoch, der Rest zum normalen Preis. So bleibt die Qualität, und Azubis haben einen festen billigen Tag.',
        why: 'Mara sagt Ja und begründet es mit dem kleinen Lohn.',
      }),
      choice('b1-1-11', lesen, 'Teil 4', 'Wer lehnt einen Sonderpreis ab?', ['Mara', 'Sven', 'Tarik'], 'Sven', {
        passageTitle: 'Forum: Soll das Kantinenessen für Azubis billiger sein?',
        passage:
          'Mara: Ja. Azubis verdienen wenig, und ein teures Mittagessen frisst den halben Taglohn. Die Firma kann das tragen.\nSven: Nein. Wenn eine Gruppe weniger zahlt, wird das Essen für alle schlechter oder die anderen zahlen mehr. Das ist ungerecht.\nTarik: Ein Kompromiss: ein günstiges Menü am Mittwoch, der Rest zum normalen Preis. So bleibt die Qualität, und Azubis haben einen festen billigen Tag.',
        why: 'Sven sagt Nein und nennt es ungerecht.',
      }),
      choice('b1-1-12', lesen, 'Teil 4', 'Wer schlägt einen Mittelweg vor?', ['Mara', 'Sven', 'Tarik'], 'Tarik', {
        passageTitle: 'Forum: Soll das Kantinenessen für Azubis billiger sein?',
        passage:
          'Mara: Ja. Azubis verdienen wenig, und ein teures Mittagessen frisst den halben Taglohn. Die Firma kann das tragen.\nSven: Nein. Wenn eine Gruppe weniger zahlt, wird das Essen für alle schlechter oder die anderen zahlen mehr. Das ist ungerecht.\nTarik: Ein Kompromiss: ein günstiges Menü am Mittwoch, der Rest zum normalen Preis. So bleibt die Qualität, und Azubis haben einen festen billigen Tag.',
        why: 'Tarik nennt seinen Vorschlag selbst einen Kompromiss.',
      }),
      choice(
        'b1-1-13',
        lesen,
        'Teil 5',
        'Um 22:30 Uhr duschen. Ist das erlaubt?',
        ['Ja, bis 23 Uhr ist alles erlaubt.', 'Nein, ab 22 Uhr soll es im Bad leise sein.', 'Nur am Wochenende.'],
        'Nein, ab 22 Uhr soll es im Bad leise sein.',
        {
          passageTitle: 'Hausordnung',
          passage:
            'Ruhe von 22 bis 7 Uhr, auch im Bad. Gäste dürfen übernachten, wenn die Mitbewohner am selben Tag zustimmen. Müll wird getrennt. Restmüll kommt dienstags vor 7 Uhr an die Straße, nicht am Abend davor.',
          why: 'Ab 22 Uhr gilt Ruhe, ausdrücklich auch im Bad.',
        },
      ),
      choice(
        'b1-1-14',
        lesen,
        'Teil 5',
        'Wann darf der Restmüll vor die Tür?',
        ['Am Montagabend', 'Dienstags vor 7 Uhr', 'Jeden Abend'],
        'Dienstags vor 7 Uhr',
        {
          passageTitle: 'Hausordnung',
          passage:
            'Ruhe von 22 bis 7 Uhr, auch im Bad. Gäste dürfen übernachten, wenn die Mitbewohner am selben Tag zustimmen. Müll wird getrennt. Restmüll kommt dienstags vor 7 Uhr an die Straße, nicht am Abend davor.',
          why: 'Nicht am Abend davor, sondern dienstags vor 7 Uhr.',
        },
      ),
      open(
        'b1-1-s1',
        schreiben,
        'Aufgabe 1',
        'Schreiben Sie an Frau Lehmann von der Stadtbibliothek. Sie können am 4. und 11. Mai nicht helfen, weil Ihre Eltern zu Besuch sind. Fragen Sie, ob eine Mittwochsschicht möglich ist und ob die Einführung am 18. Mai noch Platz hat. Formell, etwa 60–80 Wörter.',
        'Sehr geehrte Frau Lehmann,\nich helfe samstags in der Bibliothek und muss die Schichten am 4. und 11. Mai leider absagen, weil meine Eltern zu Besuch sind. Danach stehe ich wieder zur Verfügung. Bitte teilen Sie mir mit, ob ich stattdessen an einem Mittwoch die Spätschicht übernehmen kann. Außerdem möchte ich fragen, ob bei der Einführung am 18. Mai noch ein Platz frei ist.\nMit freundlichen Grüßen\nJonas Weber',
        { why: 'Anrede, beide Daten, der Grund, zwei Bitten, Gruß. „Sehr geehrte …“ und „Mit freundlichen Grüßen“.' },
      ),
      open(
        'b1-1-s2',
        schreiben,
        'Aufgabe 2',
        'Forumsbeitrag: „Soll das Kantinenessen für Azubis billiger sein?“ Schreiben Sie 80–100 Wörter. Nennen Sie Ihre Meinung, zwei Gründe und einen Kompromiss.',
        'Ich finde einen kleinen Rabatt sinnvoll. Azubis verdienen im ersten Jahr wenig, und ein Mittagessen für acht Euro ist dann viel Geld. Außerdem essen sie sonst unterwegs ungesünder. Trotzdem soll das Essen für alle gut bleiben. Ein billiges Menü an einem festen Tag wäre ein fairer Kompromiss, der Rest bleibt zum normalen Preis.',
        { why: 'Meinung, zwei Gründe, ein Kompromiss. Keine Anrede nötig, es ist ein Forum.' },
      ),
      open(
        'b1-1-p1',
        sprechen,
        'Teil 1',
        'Planen Sie mit Ihrer Partnerin einen Ausflug an den See: Tag, Anfahrt, Essen, wer was mitbringt.',
        'Wollen wir am Sonntag an den See fahren? Mit dem Rad sind es zwanzig Minuten. Ich mache belegte Brote. Kannst du etwas zu trinken mitbringen?',
        { why: 'Fragen Sie nach, und verteilen Sie mindestens zwei Aufgaben.' },
      ),
      open(
        'b1-1-p2',
        sprechen,
        'Teil 2',
        'Halten Sie einen kurzen Vortrag zum Thema „Kochen in der WG“: ein Vorteil, ein Problem, ein Tipp. Etwa eine Minute.',
        'In einer WG lohnt sich gemeinsames Kochen, weil es billiger ist und man sich sieht. Ein Problem ist der Abwasch, wenn niemand zuständig ist. Mein Tipp: ein fester Plan an der Kühlschranktür.',
        { why: 'Drei Teile: Vorteil, Problem, Tipp. Nicht nur Stichwörter.' },
      ),
      open(
        'b1-1-p3',
        sprechen,
        'Teil 3',
        'Reagieren Sie auf den Vortrag Ihrer Partnerin. Sagen Sie, ob Sie zustimmen, und stellen Sie eine Frage.',
        'Das fand ich einleuchtend, vor allem den Punkt mit dem Plan. Ich sehe das ähnlich, weil bei uns auch oft das Geschirr stehen bleibt. Eine Frage: Wer kontrolliert, ob sich alle an den Plan halten?',
        { why: 'Zustimmung oder Widerspruch mit Grund, plus eine echte Frage.' },
      ),
    ],
  },
  {
    id: 'b1-quiz-2',
    level: 'B1',
    title: 'Quiz 2 · B1',
    audience: 'Erwachsene',
    paper: 'Übungssatz',
    questions: [
      tf('b1-2-01', lesen, 'Teil 1', 'Die Heizung war nur an einem Tag kaputt.', 'Falsch', {
        passageTitle: 'E-Mail an die Hausverwaltung',
        passage:
          'Sehr geehrte Damen und Herren,\nseit Montag ist die Heizung in Wohnung 4 kalt, also inzwischen seit drei Tagen. Ich habe schon zweimal im Büro angerufen, leider ohne Rückruf. Bitte schicken Sie diese Woche noch eine Firma. Ich arbeite bis 15 Uhr und bin danach zu Hause. Wenn niemand kommt, muss ich mich an die Mieterberatung wenden.\nMit freundlichen Grüßen\nSara Lind',
        why: 'Seit Montag, drei Tage. Nicht nur ein Tag.',
      }),
      tf('b1-2-02', lesen, 'Teil 1', 'Sara war bisher nur einmal im Büro.', 'Falsch', {
        passageTitle: 'E-Mail an die Hausverwaltung',
        passage:
          'Sehr geehrte Damen und Herren,\nseit Montag ist die Heizung in Wohnung 4 kalt, also inzwischen seit drei Tagen. Ich habe schon zweimal im Büro angerufen, leider ohne Rückruf. Bitte schicken Sie diese Woche noch eine Firma. Ich arbeite bis 15 Uhr und bin danach zu Hause. Wenn niemand kommt, muss ich mich an die Mieterberatung wenden.\nMit freundlichen Grüßen\nSara Lind',
        why: 'Sie hat zweimal angerufen.',
      }),
      tf('b1-2-03', lesen, 'Teil 1', 'Nach 15 Uhr ist Sara zu Hause.', 'Richtig', {
        passageTitle: 'E-Mail an die Hausverwaltung',
        passage:
          'Sehr geehrte Damen und Herren,\nseit Montag ist die Heizung in Wohnung 4 kalt, also inzwischen seit drei Tagen. Ich habe schon zweimal im Büro angerufen, leider ohne Rückruf. Bitte schicken Sie diese Woche noch eine Firma. Ich arbeite bis 15 Uhr und bin danach zu Hause. Wenn niemand kommt, muss ich mich an die Mieterberatung wenden.\nMit freundlichen Grüßen\nSara Lind',
        why: 'Sie arbeitet bis 15 Uhr und ist danach zu Hause.',
      }),
      choice(
        'b1-2-04',
        lesen,
        'Teil 2',
        'Wann hat die Bibliothek jetzt länger offen?',
        ['Montags', 'Dienstags und donnerstags', 'Sonntags'],
        'Dienstags und donnerstags',
        { passageTitle: 'Stadtbibliothek', passage: bibliothek, why: 'Bis 20 Uhr an diesen beiden Tagen. Montag schließt sie früher.' },
      ),
      choice(
        'b1-2-05',
        lesen,
        'Teil 2',
        'Wer kommt vor allem abends?',
        ['Eltern mit kleinen Kindern', 'Berufstätige und Studierende', 'Nur die Mitarbeiter'],
        'Berufstätige und Studierende',
        { passageTitle: 'Stadtbibliothek', passage: bibliothek, why: 'Vormittags eher die Eltern, abends Berufstätige und Studierende.' },
      ),
      choice(
        'b1-2-06',
        lesen,
        'Teil 2',
        'Was gilt für die Gruppenräume?',
        ['Man kann sofort ohne Anmeldung hineingehen.', 'Man bucht mindestens einen Tag vorher.', 'Sie sind immer frei.'],
        'Man bucht mindestens einen Tag vorher.',
        { passageTitle: 'Stadtbibliothek', passage: bibliothek, why: 'Sie sind oft ausgebucht, Buchung online einen Tag vorher.' },
      ),
      choice(
        'b1-2-07',
        lesen,
        'Teil 3',
        'Sie suchen einen Abendkurs, der auch ohne Vorkenntnisse geht. Welche Anzeige passt?',
        [
          'a) Töpfern, donnerstags 18:30 Uhr, Anfänger willkommen, 60 Euro für sechs Abende',
          'b) Töpfern für Fortgeschrittene, eigene Drehscheibe nötig',
          'c) Tageskurs dienstags 10 Uhr',
        ],
        'a) Töpfern, donnerstags 18:30 Uhr, Anfänger willkommen, 60 Euro für sechs Abende',
        { why: 'Abend und Anfänger. Der Fortgeschrittenenkurs und der Tageskurs passen nicht.' },
      ),
      choice(
        'b1-2-08',
        lesen,
        'Teil 3',
        'Sie wollen am Samstag ein gebrauchtes Kinderfahrrad kaufen und es gleich mitnehmen. Welche Anzeige passt?',
        [
          'a) Flohmarkt Samstag 9–14 Uhr, Fahrräder in Reihe C, nur Barzahlung',
          'b) Online-Shop, Lieferung in drei Wochen',
          'c) Werkstatt repariert Räder, verkauft keine',
        ],
        'a) Flohmarkt Samstag 9–14 Uhr, Fahrräder in Reihe C, nur Barzahlung',
        { why: 'Samstag und sofort mitnehmen. Der Shop liefert erst in drei Wochen.' },
      ),
      choice(
        'b1-2-09',
        lesen,
        'Teil 3',
        'Sie möchten jemandem beim Deutschlernen helfen, unbezahlt. Welche Anzeige passt?',
        [
          'a) Sprachcafé sucht Freiwillige, einmal die Woche, keine Bezahlung',
          'b) Nachhilfeschule sucht Lehrkräfte, 18 Euro die Stunde',
          'c) Kurs für Freiwillige kostet 40 Euro',
        ],
        'a) Sprachcafé sucht Freiwillige, einmal die Woche, keine Bezahlung',
        { why: 'Unbezahlt und helfen. Die Nachhilfeschule bezahlt, Anzeige c kostet Geld.' },
      ),
      choice('b1-2-10', lesen, 'Teil 4', 'Wer will den Sonntag ganz ohne Verkauf?', ['Elif', 'Markus', 'Nora'], 'Elif', {
        passageTitle: 'Forum: Sollen Bäckereien am Sonntag öffnen?',
        passage:
          'Elif: Nein. Sonntag ist der einzige Tag, an dem auch Verkäuferinnen frei haben. Brötchen kann man am Samstag kaufen.\nMarkus: Ja, aber nur bis 12 Uhr. Viele arbeiten samstags und wollen sonntags in Ruhe einkaufen.\nNora: Mir ist das egal, solange niemand dazu gezwungen wird. Wer arbeiten will, soll arbeiten, die anderen bleiben zu Hause.',
        why: 'Elif sagt Nein und denkt an den freien Tag des Personals.',
      }),
      choice('b1-2-11', lesen, 'Teil 4', 'Wer will eine begrenzte Öffnung?', ['Elif', 'Markus', 'Nora'], 'Markus', {
        passageTitle: 'Forum: Sollen Bäckereien am Sonntag öffnen?',
        passage:
          'Elif: Nein. Sonntag ist der einzige Tag, an dem auch Verkäuferinnen frei haben. Brötchen kann man am Samstag kaufen.\nMarkus: Ja, aber nur bis 12 Uhr. Viele arbeiten samstags und wollen sonntags in Ruhe einkaufen.\nNora: Mir ist das egal, solange niemand dazu gezwungen wird. Wer arbeiten will, soll arbeiten, die anderen bleiben zu Hause.',
        why: 'Markus sagt Ja, aber nur bis 12 Uhr.',
      }),
      choice('b1-2-12', lesen, 'Teil 4', 'Wem ist die Öffnung selbst nicht wichtig?', ['Elif', 'Markus', 'Nora'], 'Nora', {
        passageTitle: 'Forum: Sollen Bäckereien am Sonntag öffnen?',
        passage:
          'Elif: Nein. Sonntag ist der einzige Tag, an dem auch Verkäuferinnen frei haben. Brötchen kann man am Samstag kaufen.\nMarkus: Ja, aber nur bis 12 Uhr. Viele arbeiten samstags und wollen sonntags in Ruhe einkaufen.\nNora: Mir ist das egal, solange niemand dazu gezwungen wird. Wer arbeiten will, soll arbeiten, die anderen bleiben zu Hause.',
        why: 'Nora sagt: Mir ist das egal. Ihr Punkt ist der Zwang, nicht die Öffnung.',
      }),
      choice(
        'b1-2-13',
        lesen,
        'Teil 5',
        'Sie kommen um 22:30 Uhr ohne Schlüssel. Was gilt?',
        [
          'Der Hausmeister öffnet die ganze Nacht kostenlos.',
          'Nach 22 Uhr öffnet nur der Schlüsseldienst, und Sie zahlen selbst.',
          'Die Tür bleibt immer offen.',
        ],
        'Nach 22 Uhr öffnet nur der Schlüsseldienst, und Sie zahlen selbst.',
        {
          passageTitle: 'Aushang im Hausflur',
          passage:
            'Die Haustür schließt um 22 Uhr. Wer danach ohne Schlüssel kommt, ruft den Schlüsseldienst und trägt die Kosten selbst. Fahrräder stehen im Hof, nicht im Flur. Musik so, dass die Nachbarn sie nicht hören.',
          why: 'Nach 22 Uhr öffnet niemand vom Haus. Den Schlüsseldienst bezahlt man selbst.',
        },
      ),
      choice(
        'b1-2-14',
        lesen,
        'Teil 5',
        'Wo stehen Fahrräder?',
        ['Im Flur', 'Im Hof', 'Vor der Wohnungstür'],
        'Im Hof',
        {
          passageTitle: 'Aushang im Hausflur',
          passage:
            'Die Haustür schließt um 22 Uhr. Wer danach ohne Schlüssel kommt, ruft den Schlüsseldienst und trägt die Kosten selbst. Fahrräder stehen im Hof, nicht im Flur. Musik so, dass die Nachbarn sie nicht hören.',
          why: 'Im Hof, nicht im Flur.',
        },
      ),
      open(
        'b1-2-s1',
        schreiben,
        'Aufgabe 1',
        'Schreiben Sie an Ihre Hausverwaltung. Die Heizung in Wohnung 4 ist seit Montag kalt. Sie haben zweimal angerufen. Bitten Sie um eine Firma noch diese Woche und sagen Sie, dass Sie nach 15 Uhr zu Hause sind. Formell.',
        'Sehr geehrte Damen und Herren,\nseit Montag ist die Heizung in Wohnung 4 kalt. Ich habe bereits zweimal im Büro angerufen und bisher keinen Rückruf bekommen. Bitte schicken Sie noch in dieser Woche eine Firma. Nach 15 Uhr bin ich zu Hause und kann jemanden hereinlassen.\nMit freundlichen Grüßen\nSara Lind',
        { why: 'Sachlich bleiben. Datum, zwei Anrufe, Bitte, Erreichbarkeit.' },
      ),
      open(
        'b1-2-s2',
        schreiben,
        'Aufgabe 2',
        'Forum: „Sollen Bäckereien am Sonntag öffnen?“ 80–100 Wörter. Meinung, ein Argument für das Personal, ein Argument für die Kunden, am Ende ein eigener Vorschlag.',
        'Ich bin nur für eine kurze Öffnung. Verkäuferinnen brauchen einen gemeinsamen freien Tag, sonst sehen sie ihre Familie kaum. Auf der anderen Seite arbeiten viele Kunden am Samstag und kommen unter der Woche nicht zum Einkaufen. Deshalb wäre 8 bis 11 Uhr ein guter Kompromiss: genug Zeit für Brötchen, und der Nachmittag bleibt frei.',
        { why: 'Beide Seiten kommen vor, danach ein konkreter Vorschlag mit Uhrzeit.' },
      ),
      open(
        'b1-2-p1',
        sprechen,
        'Teil 1',
        'Planen Sie eine Wohnungsbesichtigung zu zweit: Uhrzeit, wer Fragen stellt, worauf Sie achten, wie Sie hinkommen.',
        'Treffen wir uns um 17:45 Uhr vor dem Haus? Ich frage nach den Nebenkosten. Achte du bitte auf das Bad. Wir fahren mit der Straßenbahn, Linie 4.',
        { why: 'Vier konkrete Punkte, nicht nur „das sehen wir dann“.' },
      ),
      open(
        'b1-2-p2',
        sprechen,
        'Teil 2',
        'Vortrag „Mülltrennung im Haus“, etwa eine Minute: warum sie wichtig ist, was schiefgeht, was Sie vorschlagen.',
        'Mülltrennung spart Kosten und ist im Haus Pflicht. Das Problem ist, dass neue Mitbewohner die Regeln nicht kennen und alles in den Restmüll werfen. Ich schlage Bilder an den Tonnen vor, auf Deutsch und mit einfachen Symbolen.',
        { why: 'Problem und Vorschlag müssen zusammenpassen.' },
      ),
      open(
        'b1-2-p3',
        sprechen,
        'Teil 3',
        'Sie sind nicht ganz einverstanden mit dem Vortrag. Sagen Sie das höflich und stellen Sie eine Frage.',
        'Den Vorschlag mit den Bildern finde ich gut. Beim Punkt Kosten sehe ich das anders, weil die Gebühren bei uns schon sinken. Eine Frage: Wer hängt die Bilder auf, die Verwaltung oder die Mieter?',
        { why: 'Erst etwas Positives, dann der Widerspruch mit Grund, dann die Frage.' },
      ),
    ],
  },
  {
    id: 'b1-quiz-1-jugend',
    level: 'B1',
    title: 'Quiz 1 · B1',
    audience: 'Jugend',
    paper: 'Modellsatz',
    questions: [
      tf('b1j-1-01', lesen, 'Teil 1', 'Die Klasse soll die Poster bis Freitag abgeben.', 'Richtig', {
        passageTitle: 'E-Mail der Lehrerin',
        passage:
          'Liebe Klasse 10,\ndas Projekt „Unsere Stadt in 20 Jahren“ stellen wir am 20. Mai vor, nicht am 18. Die Poster müssen aber schon am Freitag, dem 15. Mai, im Fach liegen, weil ich sie am Wochenende aufhänge. Wer am Freitag fehlt, schickt mir ein Foto der Arbeit bis 18 Uhr. Den Vortrag hält jede Gruppe selbst, drei Minuten, ohne vom Blatt zu lesen.\nViele Grüße\nFrau Kröger',
        why: 'Poster am 15. Mai ins Fach. Der Vortrag ist erst am 20.',
      }),
      tf('b1j-1-02', lesen, 'Teil 1', 'Der Vortrag ist am 18. Mai.', 'Falsch', {
        passageTitle: 'E-Mail der Lehrerin',
        passage:
          'Liebe Klasse 10,\ndas Projekt „Unsere Stadt in 20 Jahren“ stellen wir am 20. Mai vor, nicht am 18. Die Poster müssen aber schon am Freitag, dem 15. Mai, im Fach liegen, weil ich sie am Wochenende aufhänge. Wer am Freitag fehlt, schickt mir ein Foto der Arbeit bis 18 Uhr. Den Vortrag hält jede Gruppe selbst, drei Minuten, ohne vom Blatt zu lesen.\nViele Grüße\nFrau Kröger',
        why: 'Am 20. Mai, ausdrücklich nicht am 18.',
      }),
      tf('b1j-1-03', lesen, 'Teil 1', 'Man darf den Vortrag vorlesen.', 'Falsch', {
        passageTitle: 'E-Mail der Lehrerin',
        passage:
          'Liebe Klasse 10,\ndas Projekt „Unsere Stadt in 20 Jahren“ stellen wir am 20. Mai vor, nicht am 18. Die Poster müssen aber schon am Freitag, dem 15. Mai, im Fach liegen, weil ich sie am Wochenende aufhänge. Wer am Freitag fehlt, schickt mir ein Foto der Arbeit bis 18 Uhr. Den Vortrag hält jede Gruppe selbst, drei Minuten, ohne vom Blatt zu lesen.\nViele Grüße\nFrau Kröger',
        why: 'Drei Minuten, ohne vom Blatt zu lesen.',
      }),
      choice(
        'b1j-1-04',
        lesen,
        'Teil 2',
        'Was ist der Auslöser für die neue Pausenzeiten?',
        ['Die Mensa war zu leer.', 'In der langen Pause war der Schulhof überfüllt und es gab Streit.', 'Die Lehrer wollen länger arbeiten.'],
        'In der langen Pause war der Schulhof überfüllt und es gab Streit.',
        {
          passageTitle: 'Pausen an der Gesamtschule',
          passage:
            'Nach mehreren Streitfällen auf dem Schulhof hat die Gesamtschule die große Pause geteilt. Die Klassen 5 bis 7 gehen um 9:40 Uhr hinaus, die älteren um 10:05 Uhr. Beide Gruppen haben zwanzig Minuten. Die Schulleitung hofft, dass der Hof so ruhiger wird. Die Schülervertretung ist nur zum Teil einverstanden: Jüngere finden es gut, viele aus der Oberstufe sagen, sie sehen ihre jüngeren Geschwister jetzt gar nicht mehr. Eine Auswertung gibt es nach den Sommerferien.',
          why: 'Der erste Satz nennt die Streitfälle als Grund.',
        },
      ),
      choice(
        'b1j-1-05',
        lesen,
        'Teil 2',
        'Wie reagiert die Schülervertretung?',
        ['Alle sind dagegen.', 'Nur zum Teil einverstanden.', 'Sie hat den Plan selbst geschrieben.'],
        'Nur zum Teil einverstanden.',
        {
          passageTitle: 'Pausen an der Gesamtschule',
          passage:
            'Nach mehreren Streitfällen auf dem Schulhof hat die Gesamtschule die große Pause geteilt. Die Klassen 5 bis 7 gehen um 9:40 Uhr hinaus, die älteren um 10:05 Uhr. Beide Gruppen haben zwanzig Minuten. Die Schulleitung hofft, dass der Hof so ruhiger wird. Die Schülervertretung ist nur zum Teil einverstanden: Jüngere finden es gut, viele aus der Oberstufe sagen, sie sehen ihre jüngeren Geschwister jetzt gar nicht mehr. Eine Auswertung gibt es nach den Sommerferien.',
          why: 'Die Jüngeren finden es gut, die Oberstufe vermisst die Geschwister.',
        },
      ),
      choice(
        'b1j-1-06',
        lesen,
        'Teil 2',
        'Wann weiß man, ob der Plan bleibt?',
        ['Schon diese Woche', 'Nach den Sommerferien', 'Das steht nicht im Text, man weiß es nie'],
        'Nach den Sommerferien',
        {
          passageTitle: 'Pausen an der Gesamtschule',
          passage:
            'Nach mehreren Streitfällen auf dem Schulhof hat die Gesamtschule die große Pause geteilt. Die Klassen 5 bis 7 gehen um 9:40 Uhr hinaus, die älteren um 10:05 Uhr. Beide Gruppen haben zwanzig Minuten. Die Schulleitung hofft, dass der Hof so ruhiger wird. Die Schülervertretung ist nur zum Teil einverstanden: Jüngere finden es gut, viele aus der Oberstufe sagen, sie sehen ihre jüngeren Geschwister jetzt gar nicht mehr. Eine Auswertung gibt es nach den Sommerferien.',
          why: 'Die Auswertung kommt nach den Sommerferien.',
        },
      ),
      choice(
        'b1j-1-07',
        lesen,
        'Teil 3',
        'Du suchst ein Praktikum in einer Werkstatt, zwei Wochen im Juli. Welche Anzeige passt?',
        [
          'a) Fahrradwerkstatt: Schülerpraktikum 7.–18. Juli, ab 15 Jahren',
          'b) Büropraktikum im Dezember',
          'c) Ferienjob als Aufsicht, kein Einblick in die Arbeit',
        ],
        'a) Fahrradwerkstatt: Schülerpraktikum 7.–18. Juli, ab 15 Jahren',
        { why: 'Zwei Wochen im Juli und eine Werkstatt. Dezember passt nicht.' },
      ),
      choice(
        'b1j-1-08',
        lesen,
        'Teil 3',
        'Deine Gruppe braucht ein Mikrofon nur für einen Abend. Welche Anzeige passt?',
        [
          'a) Stadtjugendring verleiht Technik, Abholung am selben Tag, kostenlos für Schulen',
          'b) Mikrofon zu verkaufen, 90 Euro',
          'c) Tonstudio, 80 Euro die Stunde',
        ],
        'a) Stadtjugendring verleiht Technik, Abholung am selben Tag, kostenlos für Schulen',
        { why: 'Leihen für einen Abend, nicht kaufen und nicht ein Studio mieten.' },
      ),
      choice(
        'b1j-1-09',
        lesen,
        'Teil 3',
        'Du willst am Samstag anderen bei den Hausaufgaben helfen. Welche Anzeige passt?',
        [
          'a) Hausaufgabenhilfe im Jugendclub, Samstag 11 Uhr, Helfer ab Klasse 9 gesucht',
          'b) Nachhilfe, die du selbst bezahlen musst',
          'c) Hausaufgabenfrei-Tag der Schule',
        ],
        'a) Hausaufgabenhilfe im Jugendclub, Samstag 11 Uhr, Helfer ab Klasse 9 gesucht',
        { why: 'Du willst helfen, nicht selbst Nachhilfe nehmen.' },
      ),
      choice('b1j-1-10', lesen, 'Teil 4', 'Wer will Noten für Mitarbeit im Unterricht abschaffen?', ['Helena', 'Joris', 'Pia'], 'Helena', {
        passageTitle: 'Forum: Noten für mündliche Mitarbeit?',
        passage:
          'Helena: Weg damit. Wer ruhig ist, bekommt eine schlechte Note, obwohl die schriftlichen Arbeiten gut sind. Das misst kein Können.\nJoris: Ich bin dafür. Sonst sagen manche nie etwas, und die anderen machen die ganze Stunde.\nPia: Einmal im Monat eine kurze Rückmeldung ohne Note würde mir reichen. Eine Ziffer jeden Tag macht nur Stress.',
        why: 'Helena will die Note weg. Joris will sie behalten. Pia will Rückmeldung ohne Note.',
      }),
      choice('b1j-1-11', lesen, 'Teil 4', 'Wer findet die Note gerecht, weil sonst wenige reden?', ['Helena', 'Joris', 'Pia'], 'Joris', {
        passageTitle: 'Forum: Noten für mündliche Mitarbeit?',
        passage:
          'Helena: Weg damit. Wer ruhig ist, bekommt eine schlechte Note, obwohl die schriftlichen Arbeiten gut sind. Das misst kein Können.\nJoris: Ich bin dafür. Sonst sagen manche nie etwas, und die anderen machen die ganze Stunde.\nPia: Einmal im Monat eine kurze Rückmeldung ohne Note würde mir reichen. Eine Ziffer jeden Tag macht nur Stress.',
        why: 'Joris sorgt sich, dass sonst immer dieselben reden.',
      }),
      choice('b1j-1-12', lesen, 'Teil 4', 'Wer will Feedback, aber keine Ziffer?', ['Helena', 'Joris', 'Pia'], 'Pia', {
        passageTitle: 'Forum: Noten für mündliche Mitarbeit?',
        passage:
          'Helena: Weg damit. Wer ruhig ist, bekommt eine schlechte Note, obwohl die schriftlichen Arbeiten gut sind. Das misst kein Können.\nJoris: Ich bin dafür. Sonst sagen manche nie etwas, und die anderen machen die ganze Stunde.\nPia: Einmal im Monat eine kurze Rückmeldung ohne Note würde mir reichen. Eine Ziffer jeden Tag macht nur Stress.',
        why: 'Pia sagt: Rückmeldung ohne Note.',
      }),
      choice(
        'b1j-1-13',
        lesen,
        'Teil 5',
        'Darf die Klasse 10 in der Mittagspause das Schulgelände verlassen?',
        ['Nein, niemand darf gehen.', 'Ja, mit der Karte der Klasse 10.', 'Nur mit einer Lehrkraft.'],
        'Ja, mit der Karte der Klasse 10.',
        {
          passageTitle: 'Pausenregeln',
          passage:
            'Klassen 5 bis 7 bleiben auf dem Gelände. Ab Klasse 8 darf man in der Mittagspause mit der Jahrgangskarte zum Bäcker gegenüber gehen, nicht weiter. Fahrräder stehen in den Ständern. Der Hintereingang ist ab 8 Uhr zu.',
          why: 'Ab Klasse 8, also auch Klasse 10, mit der Jahrgangskarte, nur bis zum Bäcker.',
        },
      ),
      choice(
        'b1j-1-14',
        lesen,
        'Teil 5',
        'Was gilt für den Hintereingang?',
        ['Er ist der ganze Tag offen.', 'Ab 8 Uhr ist er zu.', 'Nur Eltern dürfen ihn nutzen.'],
        'Ab 8 Uhr ist er zu.',
        {
          passageTitle: 'Pausenregeln',
          passage:
            'Klassen 5 bis 7 bleiben auf dem Gelände. Ab Klasse 8 darf man in der Mittagspause mit der Jahrgangskarte zum Bäcker gegenüber gehen, nicht weiter. Fahrräder stehen in den Ständern. Der Hintereingang ist ab 8 Uhr zu.',
          why: 'Der letzte Satz.',
        },
      ),
      open(
        'b1j-1-s1',
        schreiben,
        'Aufgabe 1',
        'Schreib an Frau Kröger. Deine Gruppe kann das Poster erst am Montag abgeben, weil die Druckerei am Freitag zu hatte. Frag, ob das noch geht, und bestätige, dass der Vortrag am 20. Mai drei Minuten dauert. Höflich, nicht zu formell.',
        'Liebe Frau Kröger,\nunser Poster liegt noch in der Druckerei, die am Freitag geschlossen war. Dürfen wir es am Montag ins Fach legen? Den Vortrag am 20. Mai halten wir selbst, drei Minuten und frei.\nViele Grüße\nHelena',
        { why: 'Grund, Bitte, Bestätigung der Vortragsregeln.' },
      ),
      open(
        'b1j-1-s2',
        schreiben,
        'Aufgabe 2',
        'Forum: „Noten für mündliche Mitarbeit?“ 80–100 Wörter. Sag, was du davon hältst, nimm eine ruhige und eine sehr aktive Person in den Blick, und mach einen Vorschlag.',
        'Ich finde eine tägliche Mitarbeitsnote ungerecht. Ruhige Leute beherrschen den Stoff oft gut und sagen trotzdem wenig. Wer oft redet, bekommt leicht eine bessere Note, auch wenn der Inhalt dünn ist. Besser wäre eine kurze Rückmeldung einmal im Monat, plus eine Note nur dann, wenn jemand einen kleinen Vortrag hält.',
        { why: 'Beide Typen kommen vor. Der Vorschlag muss zu deiner Meinung passen.' },
      ),
      open(
        'b1j-1-p1',
        sprechen,
        'Teil 1',
        'Plant eine Projektpräsentation: wer das Poster hält, wer spricht, wie lange, wo ihr übt.',
        'Ich halte das Poster, du sprichst die drei Minuten. Wir üben am Donnerstag in der Bibliothek, einmal laut. Wenn wir zu lang sind, streichen wir das Beispiel mit dem Bus.',
        { why: 'Aufgaben verteilen und einen Ort zum Üben nennen.' },
      ),
      open(
        'b1j-1-p2',
        sprechen,
        'Teil 2',
        'Vortrag „Pausen auf dem Schulhof“: Situation, Problem, Idee. Eine Minute.',
        'Bei uns ist der Hof in der großen Pause sehr voll. Es gibt Streit um die Bänke und den Ballplatz. Meine Idee: zwei Pausengruppen, oder einfach mehr Bänke an der Seite, damit nicht alle in der Mitte stehen.',
        { why: 'Ein konkretes Bild vom Hof, dann eine Idee, die dazu passt.' },
      ),
      open(
        'b1j-1-p3',
        sprechen,
        'Teil 3',
        'Frag nach einem Detail aus dem Vortrag und sag, ob du die Idee an deiner Schule auch willst.',
        'Du hast mehr Bänke vorgeschlagen. Eine Frage: Wer bezahlt die? Ich würde das bei uns auch wollen, weil bei uns dieselben drei Bänke immer belegt sind.',
        { why: 'Eine echte Frage, dann die eigene Schule als Vergleich.' },
      ),
    ],
  },
  {
    id: 'b1-quiz-2-jugend',
    level: 'B1',
    title: 'Quiz 2 · B1',
    audience: 'Jugend',
    paper: 'Übungssatz',
    questions: [
      tf('b1j-2-01', lesen, 'Teil 1', 'Das Zelt ist schon bezahlt.', 'Falsch', {
        passageTitle: 'E-Mail an den Jugendherbergsverband',
        passage:
          'Sehr geehrte Damen und Herren,\nunsere Klasse 9, 18 Personen plus zwei Lehrkräfte, möchte vom 12. bis 14. Juni in Ihrer Jugendherberge übernachten. Wir brauchen zehn Zimmer, keine Einzelzimmer. Bitte schicken Sie uns einen Kostenplan und sagen Sie, ob wir selbst kochen dürfen. Die Anzahlung können wir erst nach dem Elternabend am 2. Mai überweisen.\nMit freundlichen Grüßen\nTom Berger, Klassensprecher',
        why: 'Die Anzahlung kommt erst nach dem 2. Mai. Noch ist nichts bezahlt.',
      }),
      tf('b1j-2-02', lesen, 'Teil 1', 'Die Klasse möchte selbst kochen dürfen.', 'Richtig', {
        passageTitle: 'E-Mail an den Jugendherbergsverband',
        passage:
          'Sehr geehrte Damen und Herren,\nunsere Klasse 9, 18 Personen plus zwei Lehrkräfte, möchte vom 12. bis 14. Juni in Ihrer Jugendherberge übernachten. Wir brauchen zehn Zimmer, keine Einzelzimmer. Bitte schicken Sie uns einen Kostenplan und sagen Sie, ob wir selbst kochen dürfen. Die Anzahlung können wir erst nach dem Elternabend am 2. Mai überweisen.\nMit freundlichen Grüßen\nTom Berger, Klassensprecher',
        why: 'Tom fragt ausdrücklich, ob die Klasse selbst kochen darf.',
      }),
      tf('b1j-2-03', lesen, 'Teil 1', 'Es fahren 18 Personen insgesamt.', 'Falsch', {
        passageTitle: 'E-Mail an den Jugendherbergsverband',
        passage:
          'Sehr geehrte Damen und Herren,\nunsere Klasse 9, 18 Personen plus zwei Lehrkräfte, möchte vom 12. bis 14. Juni in Ihrer Jugendherberge übernachten. Wir brauchen zehn Zimmer, keine Einzelzimmer. Bitte schicken Sie uns einen Kostenplan und sagen Sie, ob wir selbst kochen dürfen. Die Anzahlung können wir erst nach dem Elternabend am 2. Mai überweisen.\nMit freundlichen Grüßen\nTom Berger, Klassensprecher',
        why: '18 plus zwei Lehrkräfte, also 20.',
      }),
      choice(
        'b1j-2-04',
        lesen,
        'Teil 2',
        'Was ist das Ziel des neuen Wahlfachs?',
        ['Noten in Mathe verbessern.', 'Schüler sollen ein Gerät selbst reparieren können, bevor sie es wegwerfen.', 'Die Schule will Werkzeug verkaufen.'],
        'Schüler sollen ein Gerät selbst reparieren können, bevor sie es wegwerfen.',
        {
          passageTitle: 'Reparieren statt wegwerfen',
          passage:
            'An drei Schulen im Landkreis gibt es seit Herbst das Wahlfach „Reparieren“. In neunzig Minuten pro Woche öffnen die Jugendlichen alte Toaster, Kopfhörer und Schultaschen. Eine Werklehrerin zeigt die ersten Schritte, danach arbeiten sie zu zweit. Ersatzteile bis fünf Euro zahlt die Schule, teurere Teile die Familie. Nach einem Halbjahr hatten 26 von 30 Geräten wieder funktioniert. Die Schulen wollen das Fach im nächsten Jahr auch in Klasse 8 anbieten, bisher ist es nur Klasse 9 und 10.',
          why: 'Der Kurs heißt Reparieren, und der Text stellt das dem Wegwerfen gegenüber.',
        },
      ),
      choice(
        'b1j-2-05',
        lesen,
        'Teil 2',
        'Wer zahlt ein Ersatzteil für 12 Euro?',
        ['Immer die Schule', 'Die Familie', 'Der Hersteller'],
        'Die Familie',
        {
          passageTitle: 'Reparieren statt wegwerfen',
          passage:
            'An drei Schulen im Landkreis gibt es seit Herbst das Wahlfach „Reparieren“. In neunzig Minuten pro Woche öffnen die Jugendlichen alte Toaster, Kopfhörer und Schultaschen. Eine Werklehrerin zeigt die ersten Schritte, danach arbeiten sie zu zweit. Ersatzteile bis fünf Euro zahlt die Schule, teurere Teile die Familie. Nach einem Halbjahr hatten 26 von 30 Geräten wieder funktioniert. Die Schulen wollen das Fach im nächsten Jahr auch in Klasse 8 anbieten, bisher ist es nur Klasse 9 und 10.',
          why: 'Bis fünf Euro die Schule, darüber die Familie. 12 Euro ist darüber.',
        },
      ),
      choice(
        'b1j-2-06',
        lesen,
        'Teil 2',
        'Für wen gibt es das Fach bisher?',
        ['Nur Klasse 8', 'Klasse 9 und 10', 'Die ganze Schule'],
        'Klasse 9 und 10',
        {
          passageTitle: 'Reparieren statt wegwerfen',
          passage:
            'An drei Schulen im Landkreis gibt es seit Herbst das Wahlfach „Reparieren“. In neunzig Minuten pro Woche öffnen die Jugendlichen alte Toaster, Kopfhörer und Schultaschen. Eine Werklehrerin zeigt die ersten Schritte, danach arbeiten sie zu zweit. Ersatzteile bis fünf Euro zahlt die Schule, teurere Teile die Familie. Nach einem Halbjahr hatten 26 von 30 Geräten wieder funktioniert. Die Schulen wollen das Fach im nächsten Jahr auch in Klasse 8 anbieten, bisher ist es nur Klasse 9 und 10.',
          why: 'Klasse 8 ist erst der Plan fürs nächste Jahr.',
        },
      ),
      choice(
        'b1j-2-07',
        lesen,
        'Teil 3',
        'Du suchst ein Zelt für vier Personen, nur für ein Wochenende. Welche Anzeige passt?',
        [
          'a) Verleih im Jugendzentrum: Zelte bis 4 Personen, 8 Euro das Wochenende',
          'b) Zelt zu verkaufen, 150 Euro',
          'c) Campingplatz, eigenes Zelt mitbringen',
        ],
        'a) Verleih im Jugendzentrum: Zelte bis 4 Personen, 8 Euro das Wochenende',
        { why: 'Leihen für ein Wochenende. Kaufen ist teurer, der Platz leiht nichts.' },
      ),
      choice(
        'b1j-2-08',
        lesen,
        'Teil 3',
        'Ihr braucht jemanden, der am Elternabend die Kasse macht. Welche Anzeige passt?',
        [
          'a) Elternbeirat sucht zwei Schüler für die Abendkasse, 18–20 Uhr, kleine Aufwandsentschädigung',
          'b) Kassenjob im Supermarkt, 20 Stunden die Woche',
          'c) Mathe-AG am Vormittag',
        ],
        'a) Elternbeirat sucht zwei Schüler für die Abendkasse, 18–20 Uhr, kleine Aufwandsentschädigung',
        { why: 'Ein Abend, nicht ein Wochenjob.' },
      ),
      choice(
        'b1j-2-09',
        lesen,
        'Teil 3',
        'Du willst alte Kopfhörer loswerden, die noch gehen. Welche Anzeige passt?',
        [
          'a) Sammelbox im Foyer: funktionierende Kleingeräte für das Reparaturfach',
          'b) Restmüll, alles Elektronische verboten',
          'c) Pfandautomat nur für Flaschen',
        ],
        'a) Sammelbox im Foyer: funktionierende Kleingeräte für das Reparaturfach',
        { why: 'Funktionierende Kleingeräte gehören in die Box, nicht in den Restmüll.' },
      ),
      choice('b1j-2-10', lesen, 'Teil 4', 'Wer will, dass alle beim Ausflug dasselbe zahlen?', ['Kim', 'Lars', 'Noor'], 'Kim', {
        passageTitle: 'Forum: Soll die Klasse teure Ausflüge mitfinanzieren?',
        passage:
          'Kim: Ja, eine Kasse für alle. Wer mehr hat, legt etwas mehr hinein, damit niemand zu Hause bleibt, weil das Ticket zu teuer ist.\nLars: Nein. Jeder zahlt sein Ticket selbst. Eine Kasse wird immer ungerecht, weil niemand kontrollieren will, wer wirklich wenig hat.\nNoor: Die Schule soll einen festen Zuschuss geben, und der Rest wird geteilt. Dann hängt es nicht an einzelnen Familien.',
        why: 'Kim will eine gemeinsame Kasse, damit niemand fehlt.',
      }),
      choice('b1j-2-11', lesen, 'Teil 4', 'Wer traut der gemeinsamen Kasse nicht?', ['Kim', 'Lars', 'Noor'], 'Lars', {
        passageTitle: 'Forum: Soll die Klasse teure Ausflüge mitfinanzieren?',
        passage:
          'Kim: Ja, eine Kasse für alle. Wer mehr hat, legt etwas mehr hinein, damit niemand zu Hause bleibt, weil das Ticket zu teuer ist.\nLars: Nein. Jeder zahlt sein Ticket selbst. Eine Kasse wird immer ungerecht, weil niemand kontrollieren will, wer wirklich wenig hat.\nNoor: Die Schule soll einen festen Zuschuss geben, und der Rest wird geteilt. Dann hängt es nicht an einzelnen Familien.',
        why: 'Lars sagt, niemand will kontrollieren, wer wenig hat.',
      }),
      choice('b1j-2-12', lesen, 'Teil 4', 'Wer holt die Schule mit ins Boot?', ['Kim', 'Lars', 'Noor'], 'Noor', {
        passageTitle: 'Forum: Soll die Klasse teure Ausflüge mitfinanzieren?',
        passage:
          'Kim: Ja, eine Kasse für alle. Wer mehr hat, legt etwas mehr hinein, damit niemand zu Hause bleibt, weil das Ticket zu teuer ist.\nLars: Nein. Jeder zahlt sein Ticket selbst. Eine Kasse wird immer ungerecht, weil niemand kontrollieren will, wer wirklich wenig hat.\nNoor: Die Schule soll einen festen Zuschuss geben, und der Rest wird geteilt. Dann hängt es nicht an einzelnen Familien.',
        why: 'Noor will einen Zuschuss der Schule, nicht nur Geld aus der Klasse.',
      }),
      choice(
        'b1j-2-13',
        lesen,
        'Teil 5',
        'Darf man im Aufenthaltsraum essen?',
        ['Ja, wenn man danach den Tisch putzt.', 'Nein, Essen nur in der Küche.', 'Nur kalte Getränke, kein Essen.'],
        'Ja, wenn man danach den Tisch putzt.',
        {
          passageTitle: 'Regeln der Jugendherberge',
          passage:
            'Essen im Aufenthaltsraum ist erlaubt, Tische danach abwischen. Die Küche ist ab 21 Uhr zu. Nachtruhe ab 22 Uhr, Duschen bis 22:30 Uhr nur leise. WLAN im Flur, nicht zuverlässig auf den Zimmern.',
          why: 'Erlaubt, mit der Pflicht, den Tisch abzuwischen.',
        },
      ),
      choice(
        'b1j-2-14',
        lesen,
        'Teil 5',
        'Wo ist das WLAN verlässlich?',
        ['Auf jedem Zimmer', 'Im Flur', 'Nur in der Küche'],
        'Im Flur',
        {
          passageTitle: 'Regeln der Jugendherberge',
          passage:
            'Essen im Aufenthaltsraum ist erlaubt, Tische danach abwischen. Die Küche ist ab 21 Uhr zu. Nachtruhe ab 22 Uhr, Duschen bis 22:30 Uhr nur leise. WLAN im Flur, nicht zuverlässig auf den Zimmern.',
          why: 'Im Flur ja, auf den Zimmern nicht zuverlässig. Die Küche wird nicht genannt.',
        },
      ),
      open(
        'b1j-2-s1',
        schreiben,
        'Aufgabe 1',
        'Schreib als Klassensprecher an eine Jugendherberge. 18 Schüler und 2 Lehrkräfte, 12.–14. Juni, zehn Zimmer. Bitte um einen Kostenplan und um die Erlaubnis, selbst zu kochen. Die Anzahlung geht erst nach dem 2. Mai raus. Formell.',
        'Sehr geehrte Damen und Herren,\nunsere Klasse 9, 18 Schülerinnen und Schüler sowie zwei Lehrkräfte, möchte vom 12. bis 14. Juni bei Ihnen übernachten. Wir brauchen zehn Mehrbettzimmer. Bitte schicken Sie uns einen Kostenplan und teilen Sie uns mit, ob wir selbst kochen dürfen. Die Anzahlung können wir erst nach dem Elternabend am 2. Mai überweisen.\nMit freundlichen Grüßen\nTom Berger',
        { why: 'Zahlen, Datum, Zimmer, zwei Bitten, der spätere Zahlungstermin.' },
      ),
      open(
        'b1j-2-s2',
        schreiben,
        'Aufgabe 2',
        'Forum: „Soll die Klasse teure Ausflüge mitfinanzieren?“ 80–100 Wörter. Nimm Stellung, nenn ein Risiko und einen konkreten Vorschlag.',
        'Ich bin für eine kleine Klassenkasse, aber nicht ohne Regeln. Sonst zahlt am Ende immer dieselbe Gruppe, und andere sagen nur, sie hätten nichts. Ein Risiko ist, dass sich niemand traut zu sagen, dass das Geld knapp ist. Deshalb soll die Schule einen Grundzuschuss geben, und wer kann, legt freiwillig etwas dazu. So muss niemand seinen Kontostand erklären.',
        { why: 'Meinung, Risiko, Vorschlag. Ungefähr 80 Wörter, nicht eine einzelne Zeile.' },
      ),
      open(
        'b1j-2-p1',
        sprechen,
        'Teil 1',
        'Plant das Kochen in der Jugendherberge: wer einkauft, was es gibt, wie viel Geld, wer abwäscht.',
        'Wir kochen am ersten Abend Nudeln, das ist billig für zwanzig Leute. Zwei Personen kaufen ein, Budget 60 Euro. Nach dem Essen wäscht eine andere Gruppe ab, damit nicht immer dieselben dran sind.',
        { why: 'Essen, Geld und die Aufgaben auf verschiedene Leute verteilen.' },
      ),
      open(
        'b1j-2-p2',
        sprechen,
        'Teil 2',
        'Vortrag „Ein Reparaturfach an der Schule“: warum, wie es ablaufen könnte, welches Problem bleiben kann.',
        'Viele werfen Geräte weg, die man in einer Stunde reparieren könnte. Ein Wahlfach mit einer Werklehrerin und einem festen Budget für Kleinteile würde reichen. Ein Problem bleibt: Nicht jede Schule hat den Raum oder das Werkzeug.',
        { why: 'Nicht nur „das wäre cool“. Ein organisatorisches Problem nennen.' },
      ),
      open(
        'b1j-2-p3',
        sprechen,
        'Teil 3',
        'Stimmt teilweise zu und frag nach, wer das Werkzeug bezahlen soll.',
        'Das Fach finde ich sinnvoll, weil auch ich schon Kopfhörer weggeworfen habe. Beim Werkzeug bin ich unsicher. Wer zahlt das am Anfang, die Schule oder ein Sponsor?',
        { why: 'Teilweise zustimmen heißt: einen Punkt halten, einen offen lassen, dann fragen.' },
      ),
    ],
  },
]
