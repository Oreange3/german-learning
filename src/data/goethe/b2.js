import { choice, open } from './helpers.js'

const lesen = 'Lesen'
const schreiben = 'Schreiben'
const sprechen = 'Sprechen'

const baeume =
  'Viele Städte pflanzen neue Straßenbäume, weil die Sommer heißer werden. Die jungen Bäume brauchen in den ersten drei Jahren jede Woche Wasser, sonst vertrocknen sie im Juli. ___ (1) Ältere Bäume kühlen die Straße stärker, brauchen aber Platz für die Wurzeln, und der fehlt oft unter dem Asphalt. ___ (2) Ein Versuch in Leipzig gießt die jungen Bäume mit Wasser, das die Straßenbahn beim Waschen übrig lässt.'

const gartenSchule =
  'Seit die Schule den alten Parkplatz hinter der Turnhalle zum Garten gemacht hat, essen zwei Klassen einmal im Monat, was sie selbst angebaut haben. ___ (1) Nicht jede Pflanze schafft das Schuljahr: In den Ferien gießt ein festes Team, sonst ist im August alles vertrocknet. ___ (2) Die Schulleitung will als Nächstes einen Wassertank, damit das Team nicht mehr mit Gießkannen vom Hausmeisterraum laufen muss.'

export const b2Quizzes = [
  {
    id: 'b2-quiz-1',
    level: 'B2',
    title: 'Quiz 1 · B2',
    audience: 'Erwachsene',
    paper: 'Modellsatz',
    questions: [
      choice('b2-1-01', lesen, 'Teil 1', 'Wer würde die Vier-Tage-Woche nur ausprobieren, wenn das Gehalt gleich bleibt?', ['Aylin', 'Bernd', 'Clara', 'Denis'], 'Aylin', {
        passageTitle: 'Vier Stimmen zur Vier-Tage-Woche',
        passage:
          'Aylin: Ich mache mit, aber nur bei gleichem Gehalt. Ein freier Tag, für den ich auf Geld verzichte, ist kein Gewinn.\nBernd: Bei uns in der Pflege geht das nicht. Die Schichten müssen besetzt sein, sonst fehlt am Bett jemand.\nClara: Ich habe es ein Jahr lang gemacht. Ich war erholter, aber die Meetings haben sich auf die vier Tage gestapelt.\nDenis: Für kreative Arbeit ja, für den Empfang nein. Dort muss von Montag bis Freitag jemand sitzen.',
        why: 'Aylin macht die Bedingung „gleiches Gehalt“ ausdrücklich.',
      }),
      choice('b2-1-02', lesen, 'Teil 1', 'Wer hält das Modell in seinem Beruf für kaum machbar?', ['Aylin', 'Bernd', 'Clara', 'Denis'], 'Bernd', {
        passageTitle: 'Vier Stimmen zur Vier-Tage-Woche',
        passage:
          'Aylin: Ich mache mit, aber nur bei gleichem Gehalt. Ein freier Tag, für den ich auf Geld verzichte, ist kein Gewinn.\nBernd: Bei uns in der Pflege geht das nicht. Die Schichten müssen besetzt sein, sonst fehlt am Bett jemand.\nClara: Ich habe es ein Jahr lang gemacht. Ich war erholter, aber die Meetings haben sich auf die vier Tage gestapelt.\nDenis: Für kreative Arbeit ja, für den Empfang nein. Dort muss von Montag bis Freitag jemand sitzen.',
        why: 'Bernd sagt, in der Pflege geht es nicht, weil Schichten besetzt sein müssen.',
      }),
      choice('b2-1-03', lesen, 'Teil 1', 'Wer hat das Modell schon selbst ein Jahr lang ausprobiert?', ['Aylin', 'Bernd', 'Clara', 'Denis'], 'Clara', {
        passageTitle: 'Vier Stimmen zur Vier-Tage-Woche',
        passage:
          'Aylin: Ich mache mit, aber nur bei gleichem Gehalt. Ein freier Tag, für den ich auf Geld verzichte, ist kein Gewinn.\nBernd: Bei uns in der Pflege geht das nicht. Die Schichten müssen besetzt sein, sonst fehlt am Bett jemand.\nClara: Ich habe es ein Jahr lang gemacht. Ich war erholter, aber die Meetings haben sich auf die vier Tage gestapelt.\nDenis: Für kreative Arbeit ja, für den Empfang nein. Dort muss von Montag bis Freitag jemand sitzen.',
        why: 'Nur Clara spricht aus einem abgeschlossenen Jahr.',
      }),
      choice('b2-1-04', lesen, 'Teil 1', 'Wer unterscheidet nach Art der Tätigkeit?', ['Aylin', 'Bernd', 'Clara', 'Denis'], 'Denis', {
        passageTitle: 'Vier Stimmen zur Vier-Tage-Woche',
        passage:
          'Aylin: Ich mache mit, aber nur bei gleichem Gehalt. Ein freier Tag, für den ich auf Geld verzichte, ist kein Gewinn.\nBernd: Bei uns in der Pflege geht das nicht. Die Schichten müssen besetzt sein, sonst fehlt am Bett jemand.\nClara: Ich habe es ein Jahr lang gemacht. Ich war erholter, aber die Meetings haben sich auf die vier Tage gestapelt.\nDenis: Für kreative Arbeit ja, für den Empfang nein. Dort muss von Montag bis Freitag jemand sitzen.',
        why: 'Denis sagt Ja für kreative Arbeit und Nein für den Empfang.',
      }),
      choice(
        'b2-1-05',
        lesen,
        'Teil 2',
        'Welcher Satz füllt Lücke (1)?',
        [
          'Deshalb organisieren Nachbarschaften Gießdienste und teilen sich die Routen.',
          'Deshalb fallen die Bäume im Winter von allein um.',
          'Deshalb braucht niemand mehr junges Grün.',
        ],
        'Deshalb organisieren Nachbarschaften Gießdienste und teilen sich die Routen.',
        {
          passageTitle: 'Straßenbäume',
          passage: baeume,
          why: 'Direkt vor der Lücke steht, dass junge Bäume jede Woche Wasser brauchen. Der Gießdienst schließt daran an.',
        },
      ),
      choice(
        'b2-1-06',
        lesen,
        'Teil 2',
        'Welcher Satz füllt Lücke (2)?',
        [
          'Die Stadt prüft deshalb, ob schmalere Wurzelschutzkörbe unter den Gehweg passen.',
          'Die Stadt hat das Pflanzen deshalb eingestellt.',
          'Wurzeln brauchen keinen Platz, wenn man oft gießt.',
        ],
        'Die Stadt prüft deshalb, ob schmalere Wurzelschutzkörbe unter den Gehweg passen.',
        {
          passageTitle: 'Straßenbäume',
          passage: baeume,
          why: 'Vor der Lücke fehlt Platz für die Wurzeln unter dem Asphalt. Die Körbe antworten auf genau dieses Problem.',
        },
      ),
      choice(
        'b2-1-07',
        lesen,
        'Teil 3',
        'Woran scheitert die Reparatur vieler Altbauwohnungen laut Text?',
        [
          'Es gibt keine Handwerker mehr im Land.',
          'Eigentümer scheuen die Kosten, und die Mieter dürfen nicht selbst beauftragen.',
          'Die Wohnungen sind schon saniert.',
        ],
        'Eigentümer scheuen die Kosten, und die Mieter dürfen nicht selbst beauftragen.',
        {
          passageTitle: 'Reparaturstau',
          passage:
            'In vielen Altbauten warten Fenster und Steigleitungen seit Jahren auf eine Reparatur. Handwerksbetriebe hätten Kapazität, oft aber erst in einigen Monaten. Der eigentliche Stau entsteht vorher: Eigentümer schieben teure Arbeiten auf, und Mieter dürfen die Firma nicht selbst beauftragen, wenn sie die Kosten erstattet haben wollen. Ein Modellprojekt in Bremen erlaubt Mieterinnen, kleinere Arbeiten bis 400 Euro nach Absprache in Auftrag zu geben und mit der nächsten Miete zu verrechnen. Größere Sanierungen bleiben bei der Eigentümerseite.',
          why: 'Der Text sagt ausdrücklich, der Stau entsteht vor der fehlenden Kapazität: Kosten und das Verbot, selbst zu beauftragen.',
        },
      ),
      choice(
        'b2-1-08',
        lesen,
        'Teil 3',
        'Was dürfen Mieter im Bremer Modell?',
        [
          'Die ganze Sanierung allein bezahlen.',
          'Kleinere Arbeiten bis 400 Euro nach Absprache veranlassen.',
          'Die Miete selbst festsetzen.',
        ],
        'Kleinere Arbeiten bis 400 Euro nach Absprache veranlassen.',
        {
          passageTitle: 'Reparaturstau',
          passage:
            'In vielen Altbauten warten Fenster und Steigleitungen seit Jahren auf eine Reparatur. Handwerksbetriebe hätten Kapazität, oft aber erst in einigen Monaten. Der eigentliche Stau entsteht vorher: Eigentümer schieben teure Arbeiten auf, und Mieter dürfen die Firma nicht selbst beauftragen, wenn sie die Kosten erstattet haben wollen. Ein Modellprojekt in Bremen erlaubt Mieterinnen, kleinere Arbeiten bis 400 Euro nach Absprache in Auftrag zu geben und mit der nächsten Miete zu verrechnen. Größere Sanierungen bleiben bei der Eigentümerseite.',
          why: 'Bis 400 Euro, nach Absprache, Verrechnung mit der Miete. Große Sanierungen nicht.',
        },
      ),
      choice(
        'b2-1-09',
        lesen,
        'Teil 3',
        'Was bleibt bei größeren Arbeiten?',
        ['Die Mieter entscheiden allein.', 'Die Eigentümerseite bleibt zuständig.', 'Die Firma arbeitet ohne Auftrag.'],
        'Die Eigentümerseite bleibt zuständig.',
        {
          passageTitle: 'Reparaturstau',
          passage:
            'In vielen Altbauten warten Fenster und Steigleitungen seit Jahren auf eine Reparatur. Handwerksbetriebe hätten Kapazität, oft aber erst in einigen Monaten. Der eigentliche Stau entsteht vorher: Eigentümer schieben teure Arbeiten auf, und Mieter dürfen die Firma nicht selbst beauftragen, wenn sie die Kosten erstattet haben wollen. Ein Modellprojekt in Bremen erlaubt Mieterinnen, kleinere Arbeiten bis 400 Euro nach Absprache in Auftrag zu geben und mit der nächsten Miete zu verrechnen. Größere Sanierungen bleiben bei der Eigentümerseite.',
          why: 'Der letzte Satz zieht die Grenze.',
        },
      ),
      choice('b2-1-10', lesen, 'Teil 4', 'Welche Überschrift passt zu Kommentar 1?', ['Der Tagesausflug verdrängt die Anwohner', 'Mehr Busse, nicht weniger Gäste', 'Ein festes Besucherlimit'], 'Der Tagesausflug verdrängt die Anwohner', {
        passageTitle: 'Kommentare zu einem vollen Ausflugsort',
        passage:
          '1) Am Samstag komme ich mit dem Rad nicht mehr durch die Gasse. Die Cafés stellen Tische bis auf die Fahrbahn, und wer hier wohnt, kauft sein Brot im Nachbarort.\n2) Ein Verbot bringt nichts. Wenn die Bahn alle dreißig Minuten käme, verteilten sich die Leute, statt um 11 Uhr alle auf einmal da zu sein.\n3) Ich würde die Zahl der Tagestickets für den Ort deckeln. Wer zu spät ist, fährt ein anderes Ziel an. Das ist klarer als Appelle.',
        why: 'Kommentar 1 beschreibt, wie der Andrang den Alltag der Anwohner verdrängt.',
      }),
      choice('b2-1-11', lesen, 'Teil 4', 'Welche Überschrift passt zu Kommentar 2?', ['Der Tagesausflug verdrängt die Anwohner', 'Mehr Busse, nicht weniger Gäste', 'Ein festes Besucherlimit'], 'Mehr Busse, nicht weniger Gäste', {
        passageTitle: 'Kommentare zu einem vollen Ausflugsort',
        passage:
          '1) Am Samstag komme ich mit dem Rad nicht mehr durch die Gasse. Die Cafés stellen Tische bis auf die Fahrbahn, und wer hier wohnt, kauft sein Brot im Nachbarort.\n2) Ein Verbot bringt nichts. Wenn die Bahn alle dreißig Minuten käme, verteilten sich die Leute, statt um 11 Uhr alle auf einmal da zu sein.\n3) Ich würde die Zahl der Tagestickets für den Ort deckeln. Wer zu spät ist, fährt ein anderes Ziel an. Das ist klarer als Appelle.',
        why: 'Kommentar 2 will die Bahn verdichten, nicht die Gäste aussperren.',
      }),
      choice('b2-1-12', lesen, 'Teil 4', 'Welche Überschrift passt zu Kommentar 3?', ['Der Tagesausflug verdrängt die Anwohner', 'Mehr Busse, nicht weniger Gäste', 'Ein festes Besucherlimit'], 'Ein festes Besucherlimit', {
        passageTitle: 'Kommentare zu einem vollen Ausflugsort',
        passage:
          '1) Am Samstag komme ich mit dem Rad nicht mehr durch die Gasse. Die Cafés stellen Tische bis auf die Fahrbahn, und wer hier wohnt, kauft sein Brot im Nachbarort.\n2) Ein Verbot bringt nichts. Wenn die Bahn alle dreißig Minuten käme, verteilten sich die Leute, statt um 11 Uhr alle auf einmal da zu sein.\n3) Ich würde die Zahl der Tagestickets für den Ort deckeln. Wer zu spät ist, fährt ein anderes Ziel an. Das ist klarer als Appelle.',
        why: 'Deckelung der Tagestickets ist ein festes Limit.',
      }),
      choice(
        'b2-1-13',
        lesen,
        'Teil 5',
        'Welche Überschrift passt zu Absatz A?',
        ['Gäste und Nachtruhe', 'Werkstatt und Haftung', 'Kündigung des Platzes'],
        'Gäste und Nachtruhe',
        {
          passageTitle: 'Ordnung der Werkstatt-WG',
          passage:
            'A) Übernachtungsgäste sind zwei Nächte im Monat möglich. Ab 22 Uhr ist im Flur leise zu sprechen, auch wenn die Werkstatt unten noch offen ist.\nB) Maschinen benutzt nur, wer die Einweisung hatte. Schäden an geliehenem Werkzeug trägt die Person, die es ausgeliehen hat, nicht die ganze WG.',
          why: 'Absatz A regelt Gäste und die Ruhe ab 22 Uhr.',
        },
      ),
      choice(
        'b2-1-14',
        lesen,
        'Teil 5',
        'Welche Überschrift passt zu Absatz B?',
        ['Gäste und Nachtruhe', 'Werkstatt und Haftung', 'Kündigung des Platzes'],
        'Werkstatt und Haftung',
        {
          passageTitle: 'Ordnung der Werkstatt-WG',
          passage:
            'A) Übernachtungsgäste sind zwei Nächte im Monat möglich. Ab 22 Uhr ist im Flur leise zu sprechen, auch wenn die Werkstatt unten noch offen ist.\nB) Maschinen benutzt nur, wer die Einweisung hatte. Schäden an geliehenem Werkzeug trägt die Person, die es ausgeliehen hat, nicht die ganze WG.',
          why: 'Absatz B geht um Benutzung und darum, wer einen Schaden zahlt.',
        },
      ),
      open(
        'b2-1-s1',
        schreiben,
        'Teil 1',
        'Forum, etwa 150 Wörter. Thema: Vier-Tage-Woche. Gehen Sie auf die Lage ein, nennen Sie Ihre Meinung, einen Vorteil, ein Risiko für Berufe mit Schichten, und einen Vorschlag für Ihren eigenen Arbeitsplatz oder Kurs.',
        'Ich lese die Beiträge und halte die Vier-Tage-Woche für einen guten Versuch, aber nicht für ein Modell für alle. Ein freier Tag bei gleichem Gehalt gibt Zeit für Pflege, Amt und Erholung, ohne dass der Lohn sinkt. In der Pflege und an jedem Empfang muss der Dienst trotzdem besetzt sein. Dort würde ein freier Tag nur die anderen stärker belasten. An meinem Arbeitsplatz würde ich die Woche deshalb nicht für alle verkürzen, sondern einen rotierenden freien Nachmittag einführen, sodass der Tresen offen bleibt.',
        { why: 'Meinung, Vorteil, das Schicht-Problem, ein konkreter Vorschlag. Anrede ist im Forum unüblich.' },
      ),
      open(
        'b2-1-s2',
        schreiben,
        'Teil 2',
        'Schreiben Sie eine formelle E-Mail an Ihre Hausverwaltung, etwa 100 Wörter. In Wohnung 4 tropft seit einer Woche die Leitung. Sie haben es schon gemeldet. Bitten Sie um einen Termin in den nächsten zehn Tagen und sagen Sie, wann Sie zu Hause sind. Anrede und Gruß.',
        'Sehr geehrte Damen und Herren,\nseit einer Woche tropft in Wohnung 4 die Leitung unter dem Waschbecken. Ich hatte den Schaden bereits gemeldet, bisher aber keinen Termin erhalten. Bitte nennen Sie mir einen Termin in den nächsten zehn Tagen. Nach 16 Uhr bin ich zu Hause und kann die Firma hineinlassen.\nMit freundlichen Grüßen\nAylin Demir',
        { why: 'Sachlich, ein Zeitraum, Erreichbarkeit, formelle Anrede.' },
      ),
      open(
        'b2-1-p1',
        sprechen,
        'Teil 1',
        'Halten Sie einen Kurzvortrag, etwa zwei Minuten: „Sollen Städte Straßenbäume auch dann pflanzen, wenn das Gießen aufwendig ist?“ These, ein Argument, ein Einwand, ein Schluss.',
        'Ich finde, die Städte sollen trotzdem pflanzen. Ein Argument ist die Hitze: Ein ausgewachsener Baum kühlt die Straße, ein weiterer Sommer ohne Schatten trifft vor allem ältere Leute. Der Einwand ist der Aufwand in den ersten Jahren, weil ohne Gießdienst die jungen Bäume vertrocknen. Deshalb sollte die Stadt nur so viele Bäume setzen, wie ein fester Gießplan trägt, und nicht mehr versprechen, als die Nachbarschaft halten kann.',
        { why: 'These, Argument, Einwand, Schluss. Der Einwand darf Ihre These eingrenzen, aber nicht einfach löschen.' },
      ),
      open(
        'b2-1-p2',
        sprechen,
        'Teil 2',
        'Reagieren Sie auf einen Vortrag, der die Vier-Tage-Woche rundweg ablehnt. Stimmen Sie in einem Punkt zu, widersprechen Sie in einem anderen, und stellen Sie eine Frage.',
        'Dass Schichtdienste nicht einfach einen Tag wegnehmen können, sehe ich auch so. Ich widerspreche aber, wenn daraus wird, das Modell tauge nirgends. In Büros mit klaren Aufgaben geht ein freier Tag oft ohne Qualitätsverlust. Meine Frage: Haben Sie ein Beispiel aus einem Betrieb, der es versucht und wieder aufgehört hat?',
        { why: 'Zustimmung und Widerspruch müssen verschiedene Punkte treffen. Die Frage soll neu sein, nicht die These wiederholen.' },
      ),
    ],
  },
  {
    id: 'b2-quiz-1-jugend',
    level: 'B2',
    title: 'Quiz 1 · B2',
    audience: 'Jugend',
    paper: 'Modellsatz',
    questions: [
      choice('b2j-1-01', lesen, 'Teil 1', 'Wer hält ein Pflichtpraktikum für die falsche Antwort auf Orientierungslosigkeit?', ['Mira', 'Jonas', 'Leila', 'Farid'], 'Jonas', {
        passageTitle: 'Soll Klasse 10 ein Pflichtpraktikum machen?',
        passage:
          'Mira: Ja. Zwei Wochen in einem Betrieb zeigen mehr als ein Berufstest am Computer, und manche merken erst dort, dass ihnen die Arbeit liegt.\nJonas: Nein. Wer noch keine Idee hat, landet beim Betrieb der Eltern oder gar nicht. Das sortiert aus, statt zu orientieren.\nLeila: Nur freiwillig, und die Schule muss Plätze für die bereithalten, deren Eltern keine Firma kennen.\nFarid: Ich war in einer Druckerei und danach sicherer, was ich nicht werden will. Auch das ist ein Ergebnis.',
        why: 'Jonas sagt, das Praktikum sortiere aus, statt zu orientieren.',
      }),
      choice('b2j-1-02', lesen, 'Teil 1', 'Wer verlangt, dass die Schule Plätze mitliefert?', ['Mira', 'Jonas', 'Leila', 'Farid'], 'Leila', {
        passageTitle: 'Soll Klasse 10 ein Pflichtpraktikum machen?',
        passage:
          'Mira: Ja. Zwei Wochen in einem Betrieb zeigen mehr als ein Berufstest am Computer, und manche merken erst dort, dass ihnen die Arbeit liegt.\nJonas: Nein. Wer noch keine Idee hat, landet beim Betrieb der Eltern oder gar nicht. Das sortiert aus, statt zu orientieren.\nLeila: Nur freiwillig, und die Schule muss Plätze für die bereithalten, deren Eltern keine Firma kennen.\nFarid: Ich war in einer Druckerei und danach sicherer, was ich nicht werden will. Auch das ist ein Ergebnis.',
        why: 'Leila bindet das freiwillige Praktikum an Plätze, die die Schule besorgt.',
      }),
      choice('b2j-1-03', lesen, 'Teil 1', 'Wer wertet auch ein negatives Ergebnis als Erfolg?', ['Mira', 'Jonas', 'Leila', 'Farid'], 'Farid', {
        passageTitle: 'Soll Klasse 10 ein Pflichtpraktikum machen?',
        passage:
          'Mira: Ja. Zwei Wochen in einem Betrieb zeigen mehr als ein Berufstest am Computer, und manche merken erst dort, dass ihnen die Arbeit liegt.\nJonas: Nein. Wer noch keine Idee hat, landet beim Betrieb der Eltern oder gar nicht. Das sortiert aus, statt zu orientieren.\nLeila: Nur freiwillig, und die Schule muss Plätze für die bereithalten, deren Eltern keine Firma kennen.\nFarid: Ich war in einer Druckerei und danach sicherer, was ich nicht werden will. Auch das ist ein Ergebnis.',
        why: 'Farid weiß danach genauer, was er nicht werden will, und nennt das ein Ergebnis.',
      }),
      choice(
        'b2j-1-04',
        lesen,
        'Teil 2',
        'Welcher Satz füllt Lücke (1)?',
        [
          'Der Salat aus dem eigenen Beet landet dann in der Mensa, nicht im Biomüll.',
          'Deshalb wurde der Parkplatz wieder für Autos freigegeben.',
          'Die Klassen essen deshalb nur noch in der Stadt.',
        ],
        'Der Salat aus dem eigenen Beet landet dann in der Mensa, nicht im Biomüll.',
        {
          passageTitle: 'Schulgarten',
          passage: gartenSchule,
          why: 'Der Satz davor sagt, dass zwei Klassen essen, was sie angebaut haben. Der Salat in der Mensa führt das aus.',
        },
      ),
      choice(
        'b2j-1-05',
        lesen,
        'Teil 2',
        'Welcher Satz füllt Lücke (2)?',
        [
          'Ohne diesen Dienst wäre der Garten nach sechs Wochen Ferien nur noch braun.',
          'In den Ferien wächst alles von allein.',
          'Das Team gießt nur, wenn es regnet.',
        ],
        'Ohne diesen Dienst wäre der Garten nach sechs Wochen Ferien nur noch braun.',
        {
          passageTitle: 'Schulgarten',
          passage: gartenSchule,
          why: 'Direkt vor der Lücke steht: In den Ferien gießt ein festes Team, sonst ist im August alles vertrocknet.',
        },
      ),
      choice(
        'b2j-1-06',
        lesen,
        'Teil 3',
        'Was kritisiert der Text an der Sportförderung?',
        [
          'Dass es zu viele Hallen gibt.',
          'Dass Geld oft an Vereine mit schon guten Bedingungen geht und Schulteams leer ausgehen.',
          'Dass Jugendliche keinen Sport mehr wollen.',
        ],
        'Dass Geld oft an Vereine mit schon guten Bedingungen geht und Schulteams leer ausgehen.',
        {
          passageTitle: 'Geld für den Sport',
          passage:
            'Ein Bericht des Landkreises zeigt: Von den Fördermitteln für Jugendsport ging im letzten Jahr der größte Teil an drei Vereine, die schon eine eigene Halle haben. Schulteams, die auf die städtische Halle um 21 Uhr ausweichen, bekamen kaum etwas. Die Verfasser schlagen eine Quote vor. Mindestens ein Drittel der Summe soll an Gruppen gehen, die keine eigene Halle besitzen. Die Vereine warnen, dann könnten sie ihre Trainerstellen nicht halten. Eine Entscheidung fällt im Kreistag im Juni.',
          why: 'Der Gegensatz ist: Vereine mit Halle bekommen viel, Schulteams fast nichts.',
        },
      ),
      choice(
        'b2j-1-07',
        lesen,
        'Teil 3',
        'Was schlagen die Verfasser vor?',
        [
          'Die Vereine sollen die Hallen verkaufen.',
          'Mindestens ein Drittel für Gruppen ohne eigene Halle.',
          'Kein Geld mehr für Trainer.',
        ],
        'Mindestens ein Drittel für Gruppen ohne eigene Halle.',
        {
          passageTitle: 'Geld für den Sport',
          passage:
            'Ein Bericht des Landkreises zeigt: Von den Fördermitteln für Jugendsport ging im letzten Jahr der größte Teil an drei Vereine, die schon eine eigene Halle haben. Schulteams, die auf die städtische Halle um 21 Uhr ausweichen, bekamen kaum etwas. Die Verfasser schlagen eine Quote vor. Mindestens ein Drittel der Summe soll an Gruppen gehen, die keine eigene Halle besitzen. Die Vereine warnen, dann könnten sie ihre Trainerstellen nicht halten. Eine Entscheidung fällt im Kreistag im Juni.',
          why: 'Die Quote ist das Drittel. Die Trainerstellen sind die Sorge der Vereine, nicht der Vorschlag.',
        },
      ),
      choice(
        'b2j-1-08',
        lesen,
        'Teil 3',
        'Wovor warnen die Vereine?',
        ['Vor leeren Schulteams', 'Davor, ihre Trainerstellen nicht halten zu können', 'Vor zu langen Hallenzeiten am Morgen'],
        'Davor, ihre Trainerstellen nicht halten zu können',
        {
          passageTitle: 'Geld für den Sport',
          passage:
            'Ein Bericht des Landkreises zeigt: Von den Fördermitteln für Jugendsport ging im letzten Jahr der größte Teil an drei Vereine, die schon eine eigene Halle haben. Schulteams, die auf die städtische Halle um 21 Uhr ausweichen, bekamen kaum etwas. Die Verfasser schlagen eine Quote vor. Mindestens ein Drittel der Summe soll an Gruppen gehen, die keine eigene Halle besitzen. Die Vereine warnen, dann könnten sie ihre Trainerstellen nicht halten. Eine Entscheidung fällt im Kreistag im Juni.',
          why: 'Der Satz mit „warnen“ nennt die Trainerstellen.',
        },
      ),
      choice('b2j-1-09', lesen, 'Teil 4', 'Welche Überschrift passt zu Kommentar 1?', ['Notenstress vor dem Abistreich', 'Der Abistreich geht vor', 'Ein Kompromiss mit der Schulleitung'], 'Notenstress vor dem Abistreich', {
        passageTitle: 'Kommentare: Abistreich in der Prüfungsphase?',
        passage:
          '1) Wer in derselben Woche Klausuren schreibt, kann nicht bis Mitternacht Deko schleppen. Der Streich wird dann nur von denen organisiert, die schon sicher sind.\n2) Der letzte gemeinsame Abend ist genau deshalb wichtig. Die Noten sind danach auch noch da, dieser Jahrgang nicht.\n3) Wir haben den Streich auf den Samstag nach der letzten Klausur gelegt und der Schulleitung den Plan vorher gezeigt. Das war weniger romantisch, aber alle konnten kommen.',
        why: 'Kommentar 1 sorgt sich, dass der Streich mit den Klausuren kollidiert und Leute ausschließt.',
      }),
      choice('b2j-1-10', lesen, 'Teil 4', 'Welche Überschrift passt zu Kommentar 2?', ['Notenstress vor dem Abistreich', 'Der Abistreich geht vor', 'Ein Kompromiss mit der Schulleitung'], 'Der Abistreich geht vor', {
        passageTitle: 'Kommentare: Abistreich in der Prüfungsphase?',
        passage:
          '1) Wer in derselben Woche Klausuren schreibt, kann nicht bis Mitternacht Deko schleppen. Der Streich wird dann nur von denen organisiert, die schon sicher sind.\n2) Der letzte gemeinsame Abend ist genau deshalb wichtig. Die Noten sind danach auch noch da, dieser Jahrgang nicht.\n3) Wir haben den Streich auf den Samstag nach der letzten Klausur gelegt und der Schulleitung den Plan vorher gezeigt. Das war weniger romantisch, aber alle konnten kommen.',
        why: 'Kommentar 2 stellt den gemeinsamen Abend über die Noten.',
      }),
      choice('b2j-1-11', lesen, 'Teil 4', 'Welche Überschrift passt zu Kommentar 3?', ['Notenstress vor dem Abistreich', 'Der Abistreich geht vor', 'Ein Kompromiss mit der Schulleitung'], 'Ein Kompromiss mit der Schulleitung', {
        passageTitle: 'Kommentare: Abistreich in der Prüfungsphase?',
        passage:
          '1) Wer in derselben Woche Klausuren schreibt, kann nicht bis Mitternacht Deko schleppen. Der Streich wird dann nur von denen organisiert, die schon sicher sind.\n2) Der letzte gemeinsame Abend ist genau deshalb wichtig. Die Noten sind danach auch noch da, dieser Jahrgang nicht.\n3) Wir haben den Streich auf den Samstag nach der letzten Klausur gelegt und der Schulleitung den Plan vorher gezeigt. Das war weniger romantisch, aber alle konnten kommen.',
        why: 'Ein späterer Termin plus Plan an die Schulleitung ist der Kompromiss.',
      }),
      choice(
        'b2j-1-12',
        lesen,
        'Teil 5',
        'Welche Überschrift passt zu Absatz A?',
        ['Ausleihe und Haftung', 'Ruhe und Gäste', 'Reinigung am Freitag'],
        'Ausleihe und Haftung',
        {
          passageTitle: 'Ordnung des Schülercafés',
          passage:
            'A) Wer die Kaffeemaschine ausleiht, trägt Schäden selbst, auch wenn die ganze Gruppe mitgetrunken hat. Die Ausleihe endet am selben Tag um 18 Uhr.\nB) Nach 16 Uhr ist im Café nur noch leise Musik erlaubt, weil darüber der Kursraum liegt. Externe Gäste nur mit einer Person aus der Schule.',
          why: 'Absatz A regelt, wer zahlt und bis wann die Maschine zurück ist.',
        },
      ),
      choice(
        'b2j-1-13',
        lesen,
        'Teil 5',
        'Welche Überschrift passt zu Absatz B?',
        ['Ausleihe und Haftung', 'Ruhe und Gäste', 'Reinigung am Freitag'],
        'Ruhe und Gäste',
        {
          passageTitle: 'Ordnung des Schülercafés',
          passage:
            'A) Wer die Kaffeemaschine ausleiht, trägt Schäden selbst, auch wenn die ganze Gruppe mitgetrunken hat. Die Ausleihe endet am selben Tag um 18 Uhr.\nB) Nach 16 Uhr ist im Café nur noch leise Musik erlaubt, weil darüber der Kursraum liegt. Externe Gäste nur mit einer Person aus der Schule.',
          why: 'Musik und wer als Gast mitdarf.',
        },
      ),
      open(
        'b2j-1-s1',
        schreiben,
        'Teil 1',
        'Forum, etwa 150 Wörter. „Pflichtpraktikum in Klasse 10?“ Geh auf die Beiträge ein. Sag deine Meinung, ein Argument für Leute ohne Kontakte, ein Risiko, und einen Vorschlag, wie die Schule Plätze vergeben soll.',
        'Ein Pflichtpraktikum finde ich nur dann sinnvoll, wenn die Schule die Plätze mitliefert. Sonst landen wieder dieselben bei den Firmen ihrer Eltern, und der Rest sucht bis April. Zwei Wochen können zeigen, ob einem eine Arbeit liegt oder gerade nicht, das ist beides nützlich. Das Risiko ist, dass Betriebe 15-Jährige gar nicht nehmen und die Pflicht dann zur Strafe wird. Ich würde die Plätze verlosen, nachdem jede Person zwei Wunschbranchen genannt hat, und Restplätze über die Schule vergeben.',
        { why: 'Meinung, der Punkt ohne Kontakte, ein Risiko, ein Verfahren für die Vergabe.' },
      ),
      open(
        'b2j-1-s2',
        schreiben,
        'Teil 2',
        'Formelle E-Mail an die Schulleitung, etwa 100 Wörter. Die Sport-AG hat um 21 Uhr keine Bahn mehr in der Halle. Bittet um einen früheren Termin oder um Unterstützung beim Antrag auf Fördermittel. Anrede und Gruß.',
        'Sehr geehrte Frau Rektorin,\ndie Sport-AG weicht seit diesem Halbjahr auf 21 Uhr in der städtischen Halle aus, weil frühere Bahnen belegt sind. Für viele aus den Dörfern ist der letzte Bus dann weg. Bitte prüfen Sie, ob mittwochs um 16 Uhr eine Bahn in der Schulhalle frei werden kann. Falls das nicht geht, bitten wir um Unterstützung für einen Antrag auf Fördermittel, damit wir eine externe Stunde früher mieten können.\nMit freundlichen Grüßen\nMira Solmaz, Sport-AG',
        { why: 'Das Problem, die Folge für die Dorfschüler, zwei konkrete Bitten, formeller Schluss.' },
      ),
      open(
        'b2j-1-p1',
        sprechen,
        'Teil 1',
        'Kurzvortrag, etwa zwei Minuten: „Soll eine Schule einen Garten betreiben?“ These, Aufwand, was die Schüler davon haben, eine Grenze.',
        'Ich bin dafür, aber nur mit einem festen Gießteam in den Ferien. Der Aufwand ist real: Ohne dieses Team ist der Garten im August braun, und die Arbeit des Jahres war umsonst. Die Schüler lernen dabei planen, und das Essen in der Mensa wird konkret. Die Grenze ist die Pflege in den Ferien. Wenn die niemand übernimmt, sollte die Schule keinen Garten anfangen.',
        { why: 'Die Grenze am Ende zeigt, dass du den Einwand ernst nimmst.' },
      ),
      open(
        'b2j-1-p2',
        sprechen,
        'Teil 2',
        'Dein Partner will das Pflichtpraktikum abschaffen. Geh auf ein Argument ein, setz ein anderes dagegen, und frag nach einem konkreten Betrieb.',
        'Dass manche keinen Platz finden, ist ein starkes Argument, das würde ich nicht wegwischen. Trotzdem halte ich zwei Wochen für mehr wert als einen Test am Computer, wenn die Schule die Plätze sichert. In welchem Betrieb warst du, und hat der dich wirklich arbeiten lassen oder nur zuschauen?',
        { why: 'Erst das fremde Argument anerkennen, dann das eigene, dann eine Frage, die eine Erfahrung meint.' },
      ),
    ],
  },
]
