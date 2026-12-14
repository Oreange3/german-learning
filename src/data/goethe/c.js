import { choice, open } from './helpers.js'

const lesen = 'Lesen'
const schreiben = 'Schreiben'
const sprechen = 'Sprechen'

const reparatur =
  'Ob ein Toaster repariert wird oder im Elektroschrott landet, entscheidet selten der Defekt allein. Häufiger scheitert es am Preis des Ersatzteils, das der Hersteller nur als ganzes Modul verkauft, und an der Zeit, die eine Werkstatt für ein Gerät von dreißig Euro nicht rechnen kann. Kommunale Reparaturcafés fangen einen Teil davon auf, leben aber von Leuten, die abends und samstags unbezahlt löten. Sobald eine Stadt diese Cafés mit einer Stelle fördert, steigt die Zahl der Geräte, die wieder laufen. Gleichzeitig warnen Betriebe, die Stadt subventioniere dann eine Leistung, für die andere eine Rechnung schreiben. Der interessantere Streit ist nicht Romantik gegen Markt, sondern die Frage, welches Wissen eine Stadt im Haus behalten will, wenn die nächste Lieferung Ersatzteile sechs Wochen dauert.'

const sprache =
  'Wer in der Schule nur die Standardvarietät hört und zu Hause eine andere spricht, lernt früh, beide zu trennen. Das ist eine Leistung, keine Störung. Trotzdem taucht in Zeugnissen noch der Satz auf, der Wortschatz sei „eingeschränkt“, wenn ein Kind ein Wort benutzt, das im Klassenzimmer selten ist, im Hof aber alle verstehen. Neuere Empfehlungen raten, solche Wörter im Unterricht sichtbar zu machen, statt sie zu tilgen. Nicht jede Lehrkraft hat dafür Zeit, und nicht jede Familie möchte, dass die häusliche Sprache im Klassenraum verhandelt wird. Der Gewinn liegt trotzdem nicht im Folkloristischen, sondern darin, dass Kinder aufhören, einen Teil ihres Satzbaus an der Tür abzugeben.'

export const cQuizzes = [
  {
    id: 'c1-quiz-1',
    level: 'C1',
    title: 'Quiz 1 · C1',
    audience: 'Erwachsene',
    paper: 'Modellsatz',
    questions: [
      choice(
        'c1-1-01',
        lesen,
        'Teil 1',
        'Woran entscheidet sich eine Reparatur laut Text meistens?',
        [
          'Am technischen Defekt allein.',
          'Am Preis des Ersatzteils und daran, ob sich die Arbeitszeit lohnt.',
          'Daran, ob ein Café in der Stadt romantisch genug ist.',
        ],
        'Am Preis des Ersatzteils und daran, ob sich die Arbeitszeit lohnt.',
        { passageTitle: 'Reparieren als städtische Frage', passage: reparatur, why: 'Der zweite Satz verschiebt die Ursache vom Defekt auf Modulpreis und nicht rechenbare Arbeitszeit.' },
      ),
      choice(
        'c1-1-02',
        lesen,
        'Teil 1',
        'Wie steht der Text zu einer geförderten Stelle im Reparaturcafé?',
        [
          'Er hält sie für überflüssig, weil Betriebe das besser können.',
          'Er nennt eine Wirkung, die Zahl der laufenden Geräte, und daneben den Einwand der Betriebe.',
          'Er fordert, alle Werkstätten zu schließen.',
        ],
        'Er nennt eine Wirkung, die Zahl der laufenden Geräte, und daneben den Einwand der Betriebe.',
        { passageTitle: 'Reparieren als städtische Frage', passage: reparatur, why: 'Die Stelle lässt mehr Geräte laufen. Der nächste Satz bringt den Einwand der Subvention, ohne ihn schon zu entscheiden.' },
      ),
      choice(
        'c1-1-03',
        lesen,
        'Teil 1',
        'Welchen Streit hält der Text für den interessanteren?',
        [
          'Romantik gegen Markt.',
          'Welches Reparaturwissen eine Stadt selbst vorhalten will.',
          'Ob Toaster überhaupt noch jemand braucht.',
        ],
        'Welches Reparaturwissen eine Stadt selbst vorhalten will.',
        { passageTitle: 'Reparieren als städtische Frage', passage: reparatur, why: 'Der letzte Satz weist den Romantik-Markt-Streit zurück und setzt die Wissensfrage dagegen, inklusive der sechs Wochen Lieferzeit.' },
      ),
      choice(
        'c1-1-04',
        lesen,
        'Teil 2',
        'Welche Überschrift trifft die Funktion von Absatz 1 am besten?',
        ['Ein Defekt, zwei praktische Hürden', 'Die Geschichte des Toasters', 'Warum Cafés abends öffnen'],
        'Ein Defekt, zwei praktische Hürden',
        { passageTitle: 'Reparieren als städtische Frage', passage: reparatur, why: 'Der Anfang stellt den Defekt zurück und nennt Modulpreis und Arbeitszeit als die eigentlichen Hürden.' },
      ),
      choice(
        'c1-1-05',
        lesen,
        'Teil 2',
        'Was leistet der Satz über die sechs Wochen Lieferzeit?',
        [
          'Er gibt ein Rezept fürs Löten.',
          'Er macht die Wissensfrage konkret: Vorhalten lohnt sich, wenn Nachschub dauert.',
          'Er widerruft die Förderung der Stelle.',
        ],
        'Er macht die Wissensfrage konkret: Vorhalten lohnt sich, wenn Nachschub dauert.',
        { passageTitle: 'Reparieren als städtische Frage', passage: reparatur, why: 'Die Lieferzeit ist das Beispiel, an dem „Wissen im Haus behalten“ aufhört, abstrakt zu sein.' },
      ),
      choice(
        'c1-1-06',
        lesen,
        'Teil 3',
        'Wie bewertet der Text das Trennen von häuslicher Sprache und Standard?',
        [
          'Als Störung, die man früh korrigieren muss.',
          'Als Leistung.',
          'Als Zeichen, dass zu Hause zu wenig vorgelesen wird.',
        ],
        'Als Leistung.',
        { passageTitle: 'Zwei Sprachen, ein Zeugnis', passage: sprache, why: '„Das ist eine Leistung, keine Störung.“' },
      ),
      choice(
        'c1-1-07',
        lesen,
        'Teil 3',
        'Was kritisiert der Text an manchen Zeugnissätzen?',
        [
          'Dass sie zu freundlich sind.',
          'Dass ein im Hof verstandenes Wort als eingeschränkter Wortschatz gilt.',
          'Dass sie die Standardvarietät nicht mehr erwähnen.',
        ],
        'Dass ein im Hof verstandenes Wort als eingeschränkter Wortschatz gilt.',
        { passageTitle: 'Zwei Sprachen, ein Zeugnis', passage: sprache, why: 'Der Satz mit „eingeschränkt“ ist der Stein des Anstoßes, nicht das Lob.' },
      ),
      choice(
        'c1-1-08',
        lesen,
        'Teil 3',
        'Wo sieht der Text den Gewinn, Wörter aus der häuslichen Sprache im Unterricht zu zeigen?',
        [
          'Im Folkloristischen.',
          'Darin, dass Kinder einen Teil ihres Satzbaus nicht mehr an der Tür lassen.',
          'Darin, dass alle Familien das ausdrücklich wollen.',
        ],
        'Darin, dass Kinder einen Teil ihres Satzbaus nicht mehr an der Tür lassen.',
        { passageTitle: 'Zwei Sprachen, ein Zeugnis', passage: sprache, why: 'Der letzte Satz weist Folklore zurück und nennt das Nicht-Abgeben des Satzbaus als Gewinn. Die Familien sind ausdrücklich nicht alle einverstanden.' },
      ),
      open(
        'c1-1-s1',
        schreiben,
        'Teil 1',
        'Schreiben Sie einen argumentativen Text von etwa 200 Wörtern. Soll eine Stadt Reparaturcafés mit einer bezahlten Stelle fördern? Nehmen Sie den Einwand der Betriebe auf und beziehen Sie eine Position. Kein reines Für oder Wider ohne Einschränkung.',
        'Eine bezahlte Stelle in einem Reparaturcafé ist dann sinnvoll, wenn sie tut, was Betriebe rechnerisch nicht tun: Geräte reparieren, deren Ersatzteil teurer wäre als das Gerät, und nebenbei zeigen, wie man einen einfachen Defekt selbst findet. Der Einwand, die Stadt subventioniere damit eine marktfähige Leistung, trifft zu, sobald das Café Aufträge annimmt, die eine Werkstatt in derselben Woche auch erledigen würde. Deshalb sollte die Förderung an eine Grenze gebunden sein, etwa Geräte unter einem festen Warenwert oder eine Beratung ohne Rechnung. Was die Stadt damit kauft, ist nicht der billige Toaster, sondern Leute, die eine Lieferlücke von mehreren Wochen überbrücken können, ohne auf ein Modul aus dem Ausland zu warten.',
        { why: 'Position, der Einwand der Betriebe ernst genommen, eine Grenze für die Förderung, ein Schluss, der über „ich finde das gut“ hinausgeht.' },
      ),
      open(
        'c1-1-s2',
        schreiben,
        'Teil 2',
        'Formelle E-Mail an ein Schulamt, etwa 150 Wörter. Sie bitten darum, in Zeugnissen nicht mehr pauschal von „eingeschränktem Wortschatz“ zu sprechen, wenn ein Wort im Stadtteil üblich, im Lehrwerk aber selten ist. Schlagen Sie eine Alternative vor. Anrede und Gruß.',
        'Sehr geehrte Damen und Herren,\nin Zeugnissen unserer Schule taucht noch die Formulierung auf, der Wortschatz sei eingeschränkt, wenn ein Kind ein Wort verwendet, das im Klassenzimmer selten, im Hof aber verständlich ist. Diese Formel verwechselt Register mit Können und ist für die weitere Schullaufbahn missverständlich. Ich bitte Sie, die Formulierung in den Hinweisen für Zeugnisse zu streichen. Als Ersatz schlage ich einen Satz vor, der benennt, in welchem Register ein Kind sicher schreibt, ohne die häusliche Sprache als Defizit zu führen.\nMit freundlichen Grüßen\nLeila Haddad',
        { why: 'Der Anlass, warum die Formel schadet, eine konkrete Ersatzformulierung, formeller Ton ohne Vorwurf an einzelne Lehrkräfte.' },
      ),
      open(
        'c1-1-p1',
        sprechen,
        'Teil 1',
        'Kurzvortrag, etwa drei Minuten: Sollen Städte Reparaturwissen selbst vorhalten? These, ein Beispiel, der Einwand der Betriebe, Ihre Einschränkung.',
        'Ich halte ein kleines, bezahltes Reparaturwissen in der Stadt für nötig, nicht für eine nette Feierabendidee. Wenn ein Ersatzmodul sechs Wochen unterwegs ist, nützt der günstigste Online-Shop nichts, und ein Gerät, das eine Wohnung heizt oder ein Hörgerät lädt, wartet nicht so lange. Betriebe haben recht, wenn sie sagen, die Stadt solle ihnen nicht die Aufträge wegnehmen, die sich rechnen. Deshalb würde ich die öffentliche Stelle auf genau die Fälle begrenzen, die keine Rechnung tragen, und die Betriebe bei größeren Geräten im Boot lassen.',
        { why: 'Beispiel mit Konsequenz, Einwand nicht als Strohmann, am Ende eine Grenze, die Ihre These trägt.' },
      ),
      open(
        'c1-1-p2',
        sprechen,
        'Teil 2',
        'Diskussion. Ihre Gesprächspartnerin sagt, häusliche Sprachen gehörten nicht in den Unterricht, weil die Schule den Standard sichern müsse. Antworten Sie differenziert und stellen Sie eine Frage, die ihre Position nicht nur wiederholt.',
        'Den Standard zu sichern, halte ich für die Aufgabe der Schule, da sind wir nicht auseinander. Ich bestreite, dass man ihn nur sichert, indem man den anderen Satzbau an der Tür abgibt. Wer beide Varietäten trennen kann, zeigt eine Leistung, und die verschwindet, wenn das Zeugnis sie als Mangel verbucht. Meine Frage wäre, an welchem schriftlichen Produkt Sie festmachen, dass ein Kind den Standard nicht kann: an einem Wort aus dem Hof oder an einem Text, der im verlangten Register scheitert?',
        { why: 'Erst die gemeinsame Aufgabe anerkennen, dann den Dissens eng führen, die Frage muss ein Kriterium verlangen.' },
      ),
    ],
  },
  {
    id: 'c2-quiz-1',
    level: 'C2',
    title: 'Quiz 1 · C2',
    audience: 'Erwachsene',
    paper: 'Modellsatz',
    questions: [
      choice(
        'c2-1-01',
        lesen,
        'Teil 1',
        'Welche Haltung nimmt der Text zur „neutralen“ Nachrichtensprache ein?',
        [
          'Er hält sie für erreichbar, wenn die Redaktion nur genau genug arbeitet.',
          'Er behandelt sie als Fiktion, die Auswahl und Reihenfolge schon unterläuft.',
          'Er fordert, Meinungen künftig als Nachrichten zu kennzeichnen.',
        ],
        'Er behandelt sie als Fiktion, die Auswahl und Reihenfolge schon unterläuft.',
        {
          passageTitle: 'Was eine Redaktion nicht loswird',
          passage:
            'Die Sehnsucht nach der Nachricht, die nichts will, überlebt jeden Skandal. Dabei ist schon die Entscheidung, welchen Satz man an den Anfang stellt, eine Gewichtung, und das Weglassen eines Kontextes ist keine Lücke aus Versehen, sondern oft eine aus Platz, manchmal eine aus Scheu. Wer daraus schließt, jede Meldung sei Meinung im Kostüm, macht es sich zu einfach: Es gibt Sätze, die sich prüfen lassen, und Sätze, die eine Lage bewerten. Der Unterschied verschwindet nicht, nur weil beide in derselben Sendung stehen. Schwierig wird es dort, wo die Prüfung selbst umstritten ist, etwa bei Zahlen, die eine Behörde erhebt und eine zweite für unbrauchbar erklärt. Eine Redaktion, die dann „beide Seiten“ gleich lang zu Wort kommen lässt, erzeugt eine Symmetrie, die der Sache nicht zukommt. Ausgewogenheit ist kein Lineal.',
          why: 'Der Text bestreitet die meinungslose Nachricht, warnt aber davor, deshalb alles zur Meinung zu erklären. Die „neutrale“ Sprache ist die Fiktion am Anfang.',
        },
      ),
      choice(
        'c2-1-02',
        lesen,
        'Teil 1',
        'Wogegen grenzt sich der Text ab, wenn er sagt, nicht jede Meldung sei Meinung im Kostüm?',
        [
          'Gegen die Ansicht, Prüfbarkeit und Bewertung fielen ineinander.',
          'Gegen jede Kritik an Behörden.',
          'Gegen das Weglassen aus Platzgründen.',
        ],
        'Gegen die Ansicht, Prüfbarkeit und Bewertung fielen ineinander.',
        {
          passageTitle: 'Was eine Redaktion nicht loswird',
          passage:
            'Die Sehnsucht nach der Nachricht, die nichts will, überlebt jeden Skandal. Dabei ist schon die Entscheidung, welchen Satz man an den Anfang stellt, eine Gewichtung, und das Weglassen eines Kontextes ist keine Lücke aus Versehen, sondern oft eine aus Platz, manchmal eine aus Scheu. Wer daraus schließt, jede Meldung sei Meinung im Kostüm, macht es sich zu einfach: Es gibt Sätze, die sich prüfen lassen, und Sätze, die eine Lage bewerten. Der Unterschied verschwindet nicht, nur weil beide in derselben Sendung stehen. Schwierig wird es dort, wo die Prüfung selbst umstritten ist, etwa bei Zahlen, die eine Behörde erhebt und eine zweite für unbrauchbar erklärt. Eine Redaktion, die dann „beide Seiten“ gleich lang zu Wort kommen lässt, erzeugt eine Symmetrie, die der Sache nicht zukommt. Ausgewogenheit ist kein Lineal.',
          why: 'Der Satz mit „zu einfach“ hält den Unterschied zwischen prüfbaren und bewertenden Sätzen fest.',
        },
      ),
      choice(
        'c2-1-03',
        lesen,
        'Teil 1',
        'Was wirft der Text der Formel „beide Seiten gleich lang“ vor?',
        [
          'Sie sei zu teuer für kleine Sender.',
          'Sie stelle eine Symmetrie her, die der Sache nicht entspricht.',
          'Sie bevorzuge immer die Behörde.',
        ],
        'Sie stelle eine Symmetrie her, die der Sache nicht entspricht.',
        {
          passageTitle: 'Was eine Redaktion nicht loswird',
          passage:
            'Die Sehnsucht nach der Nachricht, die nichts will, überlebt jeden Skandal. Dabei ist schon die Entscheidung, welchen Satz man an den Anfang stellt, eine Gewichtung, und das Weglassen eines Kontextes ist keine Lücke aus Versehen, sondern oft eine aus Platz, manchmal eine aus Scheu. Wer daraus schließt, jede Meldung sei Meinung im Kostüm, macht es sich zu einfach: Es gibt Sätze, die sich prüfen lassen, und Sätze, die eine Lage bewerten. Der Unterschied verschwindet nicht, nur weil beide in derselben Sendung stehen. Schwierig wird es dort, wo die Prüfung selbst umstritten ist, etwa bei Zahlen, die eine Behörde erhebt und eine zweite für unbrauchbar erklärt. Eine Redaktion, die dann „beide Seiten“ gleich lang zu Wort kommen lässt, erzeugt eine Symmetrie, die der Sache nicht zukommt. Ausgewogenheit ist kein Lineal.',
          why: '„Symmetrie, die der Sache nicht zukommt“ und der Schlusssatz „Ausgewogenheit ist kein Lineal“ sagen dasselbe schärfer.',
        },
      ),
      choice(
        'c2-1-04',
        lesen,
        'Teil 2',
        'Welche Funktion hat das Beispiel der zwei Behörden?',
        [
          'Es zeigt einen Fall, in dem schon die Prüfung strittig ist, nicht erst die Bewertung.',
          'Es beweist, dass Behörden grundsätzlich lügen.',
          'Es ist ein Seitenhieb ohne Bezug zur Argumentation.',
        ],
        'Es zeigt einen Fall, in dem schon die Prüfung strittig ist, nicht erst die Bewertung.',
        {
          passageTitle: 'Was eine Redaktion nicht loswird',
          passage:
            'Die Sehnsucht nach der Nachricht, die nichts will, überlebt jeden Skandal. Dabei ist schon die Entscheidung, welchen Satz man an den Anfang stellt, eine Gewichtung, und das Weglassen eines Kontextes ist keine Lücke aus Versehen, sondern oft eine aus Platz, manchmal eine aus Scheu. Wer daraus schließt, jede Meldung sei Meinung im Kostüm, macht es sich zu einfach: Es gibt Sätze, die sich prüfen lassen, und Sätze, die eine Lage bewerten. Der Unterschied verschwindet nicht, nur weil beide in derselben Sendung stehen. Schwierig wird es dort, wo die Prüfung selbst umstritten ist, etwa bei Zahlen, die eine Behörde erhebt und eine zweite für unbrauchbar erklärt. Eine Redaktion, die dann „beide Seiten“ gleich lang zu Wort kommen lässt, erzeugt eine Symmetrie, die der Sache nicht zukommt. Ausgewogenheit ist kein Lineal.',
          why: '„etwa“ leitet das Beispiel für den Fall ein, in dem die Prüfung selbst umstritten ist.',
        },
      ),
      choice(
        'c2-1-05',
        lesen,
        'Teil 3',
        'Der Schlusssatz „Ausgewogenheit ist kein Lineal“ bedeutet am ehesten:',
        [
          'Ausgewogenheit lässt sich in Zentimetern Sendezeit messen.',
          'Gleich lange O-Töne sind kein Maß für eine angemessene Darstellung.',
          'Redaktionen sollen auf Ausgewogenheit verzichten.',
        ],
        'Gleich lange O-Töne sind kein Maß für eine angemessene Darstellung.',
        {
          passageTitle: 'Was eine Redaktion nicht loswird',
          passage:
            'Die Sehnsucht nach der Nachricht, die nichts will, überlebt jeden Skandal. Dabei ist schon die Entscheidung, welchen Satz man an den Anfang stellt, eine Gewichtung, und das Weglassen eines Kontextes ist keine Lücke aus Versehen, sondern oft eine aus Platz, manchmal eine aus Scheu. Wer daraus schließt, jede Meldung sei Meinung im Kostüm, macht es sich zu einfach: Es gibt Sätze, die sich prüfen lassen, und Sätze, die eine Lage bewerten. Der Unterschied verschwindet nicht, nur weil beide in derselben Sendung stehen. Schwierig wird es dort, wo die Prüfung selbst umstritten ist, etwa bei Zahlen, die eine Behörde erhebt und eine zweite für unbrauchbar erklärt. Eine Redaktion, die dann „beide Seiten“ gleich lang zu Wort kommen lässt, erzeugt eine Symmetrie, die der Sache nicht zukommt. Ausgewogenheit ist kein Lineal.',
          why: 'Das Lineal wäre die gleich lange Sendezeit. Der Text verwirft dieses Maß, nicht den Anspruch, eine Sache angemessen zu zeigen.',
        },
      ),
      open(
        'c2-1-s1',
        schreiben,
        'Teil 1',
        'Erörterung, etwa 250 Wörter. „Ausgewogenheit ist kein Lineal.“ Entfalten Sie, wo gleiche Sendezeit einer Sache schadet, und wo der Verzicht auf sie in Beliebigkeit kippt. Schließen Sie mit einer Arbeitsregel für eine Redaktion, nicht mit einem Appell.',
        'Gleiche Sendezeit schadet dort, wo eine Seite eine prüfbare Angabe bestreitet, ohne eine eigene Prüfung vorzulegen. Wer dann beide O-Töne gleich lang stellt, erzeugt den Eindruck, die Angabe und ihre Bestreitung wögen gleich viel. Das ist keine Vorsicht, sondern eine Verschiebung der Beweislast auf das Publikum. Beliebig wird der Verzicht, wenn die Redaktion unter „nicht linear“ alles fasst, was ihr nicht passt, und Gegenrede nur noch als Pflichtzitat am Ende unterbringt. Eine brauchbare Arbeitsregel wäre: Steht die Prüfung, bekommt die Bewertung weniger Raum als der geprüfte Satz. Steht die Prüfung selbst in Streit, werden die Maßstäbe der beiden Seiten genannt, nicht nur ihre Ergebnisse. Die Länge folgt aus diesem Unterschied, nicht aus der Angst, eine Seite könnte sich beschweren.',
        { why: 'Beide Kipppunkte, danach eine Regel, die eine Redaktion am nächsten Morgen anwenden kann. Kein Schluss der Art „die Medien müssen endlich“.' },
      ),
      open(
        'c2-1-s2',
        schreiben,
        'Teil 2',
        'Verfassen Sie ein formelles Schreiben an eine Rundfunkanstalt, etwa 180 Wörter. Sie beanstanden eine Sendung, in der zwei widersprüchliche Amtszahlen ohne Einordnung gleich lang nebeneinanderstanden. Verlangen Sie keine Entschuldigung, sondern eine nachvollziehbare Korrekturpraxis.',
        'Sehr geehrte Damen und Herren,\nin der Sendung vom Dienstag standen zwei widersprüchliche Angaben zur selben Warteliste gleich lang nebeneinander, ohne dass gesagt wurde, welche Behörde nach welchem Stand zählt. Für das Publikum war danach unklar, ob die Liste länger geworden ist oder nur anders geschnitten wurde. Ich bitte nicht um eine Entschuldigung, sondern um eine Korrektur, die den Maßstab beider Zahlen nennt und festhält, welche Angabe die Redaktion derzeit für tragfähig hält. Wenn sie das nicht kann, sollte sie das ausdrücklich sagen, statt die Lücke mit gleich langen O-Tönen zu füllen.\nMit freundlichen Grüßen\nNora Engel',
        { why: 'Der Mangel genau benennen, keine Moral, eine Praxis verlangen, die man in der nächsten Sendung wiedererkennen würde.' },
      ),
      open(
        'c2-1-p1',
        sprechen,
        'Teil 1',
        'Vortrag, etwa vier Minuten. These: Eine Redaktion darf Gewichtung nicht mit Parteilichkeit verwechseln. Führen Sie ein Beispiel aus, in dem Weglassen aus Platz und Weglassen aus Scheu auseinanderfallen, und sagen Sie, woran das Publikum den Unterschied nicht erkennen kann.',
        'Gewichtung ist die Arbeit, Parteilichkeit ist die Ausrede, mit der man sie entweder leugnet oder alles erlaubt. Wenn der Platz nur für einen Kontext reicht und die Redaktion den Satz wählt, ohne den die Zahl missverständlich wird, ist das Gewichtung und oft die richtige. Wenn sie denselben Kontext weglässt, weil eine der beiden Seiten dann ungehalten anruft, ist es Scheu, und sie sieht im Manuskript gleich aus. Das Publikum kann den Unterschied an der Sendung allein nicht erkennen, weil beide Fassungen dieselbe Lücke haben. Erkennen könnte man ihn nur an der Begründung, die selten mitgesendet wird: Warum dieser Satz und nicht der andere. Ohne diese Begründung bleibt jede Kürze verdächtig, auch die nötige.',
        { why: 'Die beiden Arten des Weglassens müssen sich im Beispiel wirklich unterscheiden. Der letzte Punkt ist die Unsichtbarkeit fürs Publikum, nicht ein Medienschelte-Schluss.' },
      ),
      open(
        'c2-1-p2',
        sprechen,
        'Teil 2',
        'Ihre Gesprächspartnerin sagt, wer Auswahl zugibt, gibt den Anspruch auf Wahrheit auf. Halten Sie den Anspruch fest und zeigen Sie, wo ihre Folgerung zu weit geht. Eine Frage am Ende, die ein Kriterium verlangt.',
        'Auswahl zugeben heißt nicht, die Prüfung aufzugeben. Ein Satz kann wahr sein und trotzdem nicht an den Anfang gehören, und ein wahrer Satz kann einen falschen Rahmen bekommen, wenn der nächste fehlt. Ihre Folgerung trägt so weit, wie aus „wir wählen“ stillschweigend „also gilt nichts“ wird. Genau das bestreite ich. Die Frage, die mich interessiert: An welchem Satz in einer Sendung würden Sie festmachen, dass die Auswahl die Prüfung ersetzt hat, und nicht nur die Reihenfolge?',
        { why: 'Nicht „da haben Sie völlig unrecht“. Den wahren Kern begrenzen, dann ein Kriterium verlangen.' },
      ),
    ],
  },
  {
    id: 'c2-quiz-2',
    level: 'C2',
    title: 'Quiz 2 · C2',
    audience: 'Erwachsene',
    paper: 'Übungssatz 01',
    questions: [
      choice(
        'c2-2-01',
        lesen,
        'Teil 1',
        'Was hält der Text von der Rede vom „Ehrenamt als Lückenfüller“?',
        [
          'Er schließt sich ihr an: Ohne Hauptamt ist jedes Ehrenamt Missbrauch.',
          'Er hält sie für halb richtig: Sie trifft die stille Verlagerung von Pflichtaufgaben, nicht jede unbezahlte Stunde.',
          'Er findet Ehrenamt grundsätzlich überflüssig.',
        ],
        'Er hält sie für halb richtig: Sie trifft die stille Verlagerung von Pflichtaufgaben, nicht jede unbezahlte Stunde.',
        {
          passageTitle: 'Die Stunde, die niemand bezahlt',
          passage:
            'Die bequeme Rede, das Ehrenamt fülle nur noch Löcher, die der Staat lässt, stimmt zur Hälfte. Sie stimmt, wo eine Kommune die offene Jugendarbeit streicht und danach dankbar ist, dass dieselben Leute samstags weiter aufschließen. Sie stimmt nicht, wo jemand einen Chor leitet, den keine Satzung verlangt. Beide Fälle als unbezahlte Stunden zu nennen, macht die Kritik stumpf: Man sieht nicht mehr, welche Stunde eine Pflicht ersetzt und welche eine Tätigkeit erfindet, die es sonst nicht gäbe. Heikel wird die Grenze, wenn die erfundene Tätigkeit sich festfrisst. Ein Besuchsdienst, den Nachbarn begonnen haben, wird nach drei Jahren zur einzigen Versorgung am Wochenende, und die Kommune plant ihn schon in die Statistik ein, ohne ihn zu finanzieren. Dann ist aus der Erfindung wieder eine Lücke geworden, nur unsichtbar, weil sie nie eine Stelle war.',
          why: '„stimmt zur Hälfte“ ist die These. Der Chor ist das Gegenbeispiel, die gestrichene Jugendarbeit das treffende.',
        },
      ),
      choice(
        'c2-2-02',
        lesen,
        'Teil 1',
        'Warum nennt der Text die pauschale Kritik stumpf?',
        [
          'Weil Ehrenamtliche sich beleidigt fühlen.',
          'Weil sie Pflicht-Ersatz und erfundene Tätigkeit nicht mehr unterscheidet.',
          'Weil Kommunen dann weniger streichen.',
        ],
        'Weil sie Pflicht-Ersatz und erfundene Tätigkeit nicht mehr unterscheidet.',
        {
          passageTitle: 'Die Stunde, die niemand bezahlt',
          passage:
            'Die bequeme Rede, das Ehrenamt fülle nur noch Löcher, die der Staat lässt, stimmt zur Hälfte. Sie stimmt, wo eine Kommune die offene Jugendarbeit streicht und danach dankbar ist, dass dieselben Leute samstags weiter aufschließen. Sie stimmt nicht, wo jemand einen Chor leitet, den keine Satzung verlangt. Beide Fälle als unbezahlte Stunden zu nennen, macht die Kritik stumpf: Man sieht nicht mehr, welche Stunde eine Pflicht ersetzt und welche eine Tätigkeit erfindet, die es sonst nicht gäbe. Heikel wird die Grenze, wenn die erfundene Tätigkeit sich festfrisst. Ein Besuchsdienst, den Nachbarn begonnen haben, wird nach drei Jahren zur einzigen Versorgung am Wochenende, und die Kommune plant ihn schon in die Statistik ein, ohne ihn zu finanzieren. Dann ist aus der Erfindung wieder eine Lücke geworden, nur unsichtbar, weil sie nie eine Stelle war.',
          why: 'Der Doppelpunkt nach „stumpf“ liefert genau diese Begründung.',
        },
      ),
      choice(
        'c2-2-03',
        lesen,
        'Teil 1',
        'Was ist am Besuchsdienst nach drei Jahren anders als am Anfang?',
        [
          'Er ist endlich eine bezahlte Stelle.',
          'Aus einer erfundenen Tätigkeit ist eine unsichtbare Pflichtlücke geworden.',
          'Die Nachbarn haben ihn aufgegeben.',
        ],
        'Aus einer erfundenen Tätigkeit ist eine unsichtbare Pflichtlücke geworden.',
        {
          passageTitle: 'Die Stunde, die niemand bezahlt',
          passage:
            'Die bequeme Rede, das Ehrenamt fülle nur noch Löcher, die der Staat lässt, stimmt zur Hälfte. Sie stimmt, wo eine Kommune die offene Jugendarbeit streicht und danach dankbar ist, dass dieselben Leute samstags weiter aufschließen. Sie stimmt nicht, wo jemand einen Chor leitet, den keine Satzung verlangt. Beide Fälle als unbezahlte Stunden zu nennen, macht die Kritik stumpf: Man sieht nicht mehr, welche Stunde eine Pflicht ersetzt und welche eine Tätigkeit erfindet, die es sonst nicht gäbe. Heikel wird die Grenze, wenn die erfundene Tätigkeit sich festfrisst. Ein Besuchsdienst, den Nachbarn begonnen haben, wird nach drei Jahren zur einzigen Versorgung am Wochenende, und die Kommune plant ihn schon in die Statistik ein, ohne ihn zu finanzieren. Dann ist aus der Erfindung wieder eine Lücke geworden, nur unsichtbar, weil sie nie eine Stelle war.',
          why: 'Er war nie eine Stelle, steht aber in der Statistik. Deshalb ist die Lücke unsichtbar.',
        },
      ),
      choice(
        'c2-2-04',
        lesen,
        'Teil 2',
        'Welche Rolle spielt der Chor im Argument?',
        [
          'Er ist der Fall, an dem die pauschale Rede scheitert.',
          'Er ist ein Beispiel für gestrichene Jugendarbeit.',
          'Er widerlegt, dass Kommunen kürzen.',
        ],
        'Er ist der Fall, an dem die pauschale Rede scheitert.',
        {
          passageTitle: 'Die Stunde, die niemand bezahlt',
          passage:
            'Die bequeme Rede, das Ehrenamt fülle nur noch Löcher, die der Staat lässt, stimmt zur Hälfte. Sie stimmt, wo eine Kommune die offene Jugendarbeit streicht und danach dankbar ist, dass dieselben Leute samstags weiter aufschließen. Sie stimmt nicht, wo jemand einen Chor leitet, den keine Satzung verlangt. Beide Fälle als unbezahlte Stunden zu nennen, macht die Kritik stumpf: Man sieht nicht mehr, welche Stunde eine Pflicht ersetzt und welche eine Tätigkeit erfindet, die es sonst nicht gäbe. Heikel wird die Grenze, wenn die erfundene Tätigkeit sich festfrisst. Ein Besuchsdienst, den Nachbarn begonnen haben, wird nach drei Jahren zur einzigen Versorgung am Wochenende, und die Kommune plant ihn schon in die Statistik ein, ohne ihn zu finanzieren. Dann ist aus der Erfindung wieder eine Lücke geworden, nur unsichtbar, weil sie nie eine Stelle war.',
          why: '„Sie stimmt nicht, wo…“ führt den Chor als Grenze der bequemen Rede ein.',
        },
      ),
      choice(
        'c2-2-05',
        lesen,
        'Teil 3',
        '„Unsichtbar, weil sie nie eine Stelle war“ zielt darauf, dass …',
        [
          'nur gestrichene Stellen politisch zählen, erfundene Versorgung aber nicht.',
          'der Besuchsdienst illegal ist.',
          'Statistik grundsätzlich lügt.',
        ],
        'nur gestrichene Stellen politisch zählen, erfundene Versorgung aber nicht.',
        {
          passageTitle: 'Die Stunde, die niemand bezahlt',
          passage:
            'Die bequeme Rede, das Ehrenamt fülle nur noch Löcher, die der Staat lässt, stimmt zur Hälfte. Sie stimmt, wo eine Kommune die offene Jugendarbeit streicht und danach dankbar ist, dass dieselben Leute samstags weiter aufschließen. Sie stimmt nicht, wo jemand einen Chor leitet, den keine Satzung verlangt. Beide Fälle als unbezahlte Stunden zu nennen, macht die Kritik stumpf: Man sieht nicht mehr, welche Stunde eine Pflicht ersetzt und welche eine Tätigkeit erfindet, die es sonst nicht gäbe. Heikel wird die Grenze, wenn die erfundene Tätigkeit sich festfrisst. Ein Besuchsdienst, den Nachbarn begonnen haben, wird nach drei Jahren zur einzigen Versorgung am Wochenende, und die Kommune plant ihn schon in die Statistik ein, ohne ihn zu finanzieren. Dann ist aus der Erfindung wieder eine Lücke geworden, nur unsichtbar, weil sie nie eine Stelle war.',
          why: 'Was nie etatisiert war, taucht in der Kürzungsdebatte nicht als Loch auf, obwohl die Kommune es schon einplant.',
        },
      ),
      open(
        'c2-2-s1',
        schreiben,
        'Teil 1',
        'Erörterung, etwa 250 Wörter. Wann wird aus einem frei begonnenen Besuchsdienst eine kommunale Pflicht, und wer muss das aussprechen? Vermeiden Sie die Lösung „einfach alles bezahlen“ ebenso wie „einfach aufhören“.',
        'Ein Besuchsdienst wird zur Pflicht, sobald die Kommune ihn in ihrer Planung als Versorgung führt und es am Wochenende kein anderes Angebot mehr gibt. Bis dahin ist er eine Erfindung von Nachbarn, und die darf enden, ohne dass jemand eine Lücke zu verantworten hat. Danach nicht mehr: Wer die Stunde in der Statistik hat, kann nicht zugleich sagen, sie gehe ihn nichts an. Aussprechen muss das die Stelle, die plant, nicht der Dienst selbst. Die Ehrenamtlichen können kündigen, sie können die Umwandlung nicht beschließen. Eine Verwaltung, die das nicht sagt, hält sich die Leistung warm, ohne sie zu verantworten. Bezahlen ist dabei nicht die einzige Form von Verantwortung. Es kann auch heißen, die Grenzen zu nennen: wie viele Besuche, an welchen Tagen, und was passiert, wenn der Dienst aussetzt. Wer das nicht festlegt, hat nicht nichts entschieden. Er hat entschieden, dass der Ausfall unsichtbar bleibt.',
        { why: 'Eine Schwelle benennen, eine zuständige Stelle, und eine dritte Möglichkeit zwischen Bezahlen und Aufhören.' },
      ),
      open(
        'c2-2-s2',
        schreiben,
        'Teil 2',
        'Formelles Schreiben an eine Kommune, etwa 180 Wörter. Der von Nachbarn getragene Wochenend-Besuchsdienst steht in der Sozialplanung, ist aber nicht finanziert. Bitten Sie nicht um Lob für die Ehrenamtlichen, sondern um eine schriftliche Auskunft, was gilt, wenn der Dienst aussetzt.',
        'Sehr geehrte Damen und Herren,\nder Wochenend-Besuchsdienst, den Nachbarn vor drei Jahren begonnen haben, erscheint in Ihrer Sozialplanung als Versorgung, ohne dass dafür Mittel ausgewiesen sind. Ich bitte nicht um eine Würdigung der Ehrenamtlichen. Ich bitte um eine schriftliche Auskunft, welche Versorgung Sie vorsehen, wenn der Dienst an einem Wochenende aussetzt oder ganz endet. Solange diese Auskunft fehlt, führen Sie eine Leistung, für die niemand zuständig ist, sobald die Nachbarn nicht mehr können.\nMit freundlichen Grüßen\nFarid Noori',
        { why: 'Die Bitte ist eine Auskunft über den Ausfall, nicht ein Dank und nicht sofort ein Haushaltsantrag.' },
      ),
      open(
        'c2-2-p1',
        sprechen,
        'Teil 1',
        'Vortrag, etwa vier Minuten. These: Nicht jede unbezahlte Stunde ist eine versteckte Kürzung. Trennen Sie am Beispiel Chor und Jugendarbeit, und sagen Sie, woran die Grenze im dritten Jahr eines Besuchsdienstes kippt.',
        'Eine unbezahlte Stunde ist erst dann eine versteckte Kürzung, wenn sie eine Aufgabe fortsetzt, die vorher jemand im Dienstplan hatte oder die eine Kommune inzwischen als ihre Versorgung zählt. Ein Chor, den keine Satzung verlangt, ist keine Kürzung, auch wenn niemand ihn bezahlt. Die offene Jugendarbeit, die gestrichen wurde und samstags weiter von denselben Leuten aufschließt, ist eine. Beim Besuchsdienst liegt die Grenze nicht am guten Willen am Anfang, sondern am Moment, in dem die Planung ihn führt und am Wochenende nichts anderes mehr da ist. Ab dann ist der Ausfall ein Loch in der Versorgung, auch wenn nie eine Stelle gestrichen wurde. Wer diesen Moment nicht benennt, lobt die Nachbarn und entlastet sich zugleich.',
        { why: 'Chor und Jugendarbeit müssen als verschiedene Fälle stehen bleiben. Der Kipppunkt braucht ein beobachtbares Merkmal, nicht nur ein Gefühl.' },
      ),
      open(
        'c2-2-p2',
        sprechen,
        'Teil 2',
        'Jemand sagt, wer Ehrenamt kritisiert, wolle den Leuten das Engagement ausreden. Nehmen Sie den möglichen Kern ernst und zeigen Sie, wo der Satz die Kritik verschiebt. Fragen Sie nach einem Fall, nicht nach einer Gesinnung.',
        'Es gibt eine Art von Kritik, die tatsächlich nur das Engagement kleinredet, und die trifft Leute, die samstags etwas tun, das sonst niemand täte. Soweit hat der Satz einen Kern. Er verschiebt die Kritik aber, sobald jede Frage nach einer gestrichenen Stelle als Angriff auf die Helfenden gilt. Dann darf man über den Dienstplan nicht mehr reden, nur noch danken. Mich interessiert ein Fall, keine Gesinnung: Welche Stunde in Ihrer Kommune würden Sie selbst nicht mehr Ehrenamt nennen, weil ohne sie eine zugesagte Versorgung ausfällt?',
        { why: 'Der Kern zuerst, die Verschiebung danach, die Frage auf einen Fall statt auf „sind Sie dafür oder dagegen“.' },
      ),
    ],
  },
]
