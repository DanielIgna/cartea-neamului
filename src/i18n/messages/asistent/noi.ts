import type { Widen } from "../types";
import type { roAsistent } from "./ro";

type A = Widen<typeof roAsistent>;

/** Asistentul arborelui (03.12.2026) în limbile adăugate în noiembrie: pt, el, sv, da, nb, uk, sr, bg, tr. */
export const ptAsistent: Pick<A, "Asistent"> = {
  "Asistent": {
    "label": "Assistente da árvore",
    "title": "Vamos fazer crescer a árvore, passo a passo",
    "intro": "Começamos pelo que sabes. O que não sabes torna-se uma pergunta para a família, não um palpite: nada entra na árvore sem a tua confirmação.",
    "stepOf": "Passo {n} de {total}",
    "back": "Voltar",
    "next": "Seguinte",
    "seeTree": "Ver a árvore",
    "steps": {
      "s1": "Começo pelo que sei",
      "s2": "O apelido e o lugar",
      "s3": "Pistas a verificar",
      "s4": "Acrescento à árvore"
    },
    "who": {
      "title": "Quem és tu na árvore?",
      "text": "Escolhe-te na lista. O assistente parte de ti para os teus pais, avós e bisavós."
    },
    "rel": {
      "eu": "tu",
      "f": "o teu pai",
      "m": "a tua mãe",
      "ff": "o avô paterno",
      "fm": "a avó paterna",
      "mf": "o avô materno",
      "mm": "a avó materna",
      "s3": "{sex, select, M {o bisavô} other {a bisavó}} do lado {side, select, tata {do pai} other {da mãe}}"
    },
    "gen": {
      "g0": "Tu",
      "g1": "Os pais",
      "g2": "Os avós",
      "g3": "Os bisavós"
    },
    "s1": {
      "text": "Isto é o que ainda falta até aos bisavós. Preenche o que sabes; para o resto, pergunta a alguém da família.",
      "done": "Preencheste tudo o que o assistente consegue verificar até aos bisavós. Passa ao apelido e ao lugar da linhagem.",
      "missing": {
        "an": "o ano de nascimento",
        "loc": "o local de nascimento",
        "numeFata": "o apelido de solteira"
      },
      "missingList": "Falta: {list}",
      "noParent": "Falta {sex, select, M {o pai} F {a mãe} other {o pai e a mãe}} de {name} ({rel}).",
      "complete": "Preencho agora",
      "ask": "Não sei, pergunto a alguém",
      "askWho": "Quem pode saber: <b>{name}</b>, a pessoa viva mais velha da árvore.",
      "askNobody": "Pergunta à pessoa mais velha da família: um avô, uma tia, um tio."
    },
    "interview": {
      "title": "Folha de entrevista",
      "text": "Perguntas para um familiar mais velho, escritas a partir do que falta na árvore. Imprime-as, ou põe o telemóvel na mesa e grava as respostas.",
      "q": {
        "an": "Em que ano nasceu {name} ({rel})?",
        "loc": "Em que aldeia ou cidade nasceu {name} ({rel})?",
        "numeFata": "Como se chamava {name} ({rel}) antes de casar?",
        "parinte": "Como se {sex, select, M {chamava o pai} F {chamava a mãe} other {chamavam os pais}} de {name} ({rel})? Sabem quando e onde nasceram?"
      },
      "general": {
        "g1": "O que se dizia na família sobre o nosso apelido e a sua origem?",
        "g2": "De que aldeia vinham os avós e os bisavós, e porque é que se mudaram?",
        "g3": "Onde estão guardados os papéis antigos, as fotografias ou as cartas da família?"
      },
      "print": "Imprimir a folha",
      "pdf": "Descarregar a folha (PDF)",
      "pdfHint": "Na janela que se abre, escolhe “Guardar como PDF” ou imprime diretamente.",
      "pdfPlan": "A folha de entrevista em PDF está incluída nos planos Família e Premium.",
      "pdfUpgrade": "Ver os planos",
      "record": "Gravar as respostas de {name}",
      "tip": "As memórias dos familiares são preciosas, mas a memória pode enganar-se. Anota também quem te contou cada coisa."
    },
    "s2": {
      "text": "De onde vem o apelido e que registos existiam no lugar de origem. Tudo vem das páginas verificadas do site; quando não sabemos, dizemos.",
      "focus": "Em que linhagem estás a trabalhar?",
      "focusTata": "A linhagem do teu pai",
      "focusMama": "A linhagem da tua mãe",
      "spitaNote": "Uma linhagem segue o apelido de pai para filho.",
      "names": "Os apelidos da linhagem",
      "married": "Apelidos que vieram por casamento",
      "noNames": "Ainda não conhecemos os apelidos desta linhagem. Volta ao passo 1 e preenche os pais e os avós.",
      "variants": "Variantes: {list}",
      "tips": "O que procurar",
      "namePage": "A página do apelido {name}",
      "sameName": "O mesmo apelido não quer dizer a mesma família: muitos apelidos surgiram separadamente em aldeias diferentes.",
      "unknown": "Ainda não temos uma explicação verificada para o apelido {name}. Não adivinhamos: anotámo-lo para o escrevermos nós.",
      "suffix": {
        "escu": "A título indicativo: a terminação “-escu” mostra em geral que a família tomou o nome de um antepassado (“os de Popa”, Popescu). Não diz nada de certo sobre a tua família.",
        "eanu": "A título indicativo: a terminação “-eanu” ou “-anu” mostra em geral de onde vinha a família (Munteanu, vindo da montanha). Não diz nada de certo sobre a tua família.",
        "ovici": "A título indicativo: a terminação “-ovici” ou “-evici” quer dizer “filho de” e é mais comum na Moldávia, na Bucovina e no Banato. Não diz nada de certo sobre a tua família."
      },
      "orientativ": "indicativo",
      "verified": "da lista verificada",
      "roOnly": "Por agora, a explicação existe apenas em romeno."
    },
    "place": {
      "title": "O lugar da linhagem",
      "from": "{name} ({rel}) nasceu em {place}.",
      "region": "Região histórica: {regions}.",
      "county": "A página do distrito {county}",
      "noPlace": "Ainda não sabemos de onde vem esta linhagem. O local de nascimento do antepassado mais antigo é o melhor ponto de partida.",
      "unresolved": "Não encontrámos “{place}” no mapa. Verifica a ortografia na ficha: com o nome da aldeia e do distrito é mais fácil.",
      "abroad": "O lugar fica fora da Roménia: procura registos também nesse país e, para a família de antes da partida, a aldeia dela na Roménia.",
      "records": "Que registos existiam lá",
      "expectations": "Expectativas realistas: muitos registos antigos romenos não estão online. Pedem-se em geral ao serviço distrital dos Arquivos Nacionais, à câmara municipal ou à paróquia. As fontes online ajudam sobretudo a saber onde pedir.",
      "sources": "Fontes públicas gratuitas",
      "guides": "Guias úteis"
    },
    "piste": {
      "text": "Uma pista é algo para descobrir ou verificar, não um facto. Fica “a verificar” até que alguém da família ou um documento a confirme.",
      "suggestions": "Sugestões da árvore",
      "sugParent": "Descobre {kind, select, father {quem era o pai} mother {quem era a mãe} other {quem eram os pais}} de {name} ({rel}).",
      "sugDate": "Descobre {list} de {name} ({rel}).",
      "sugSource": "Procura em {source}: os apelidos {names}, {place}.",
      "follow": "Sigo esta pista",
      "found": "Descobri",
      "openSource": "Abrir a fonte",
      "mine": "As pistas da família",
      "none": "Ainda não segues nenhuma pista. Escolhe uma sugestão ou escreve o que ouviste na família.",
      "status": {
        "deVerificat": "A verificar",
        "confirmatFamilie": "Confirmada pela família",
        "confirmatDocument": "Confirmada por um documento",
        "nuSePotriveste": "Não corresponde"
      },
      "evidence": "Prova: {text}",
      "evidenceLabel": "Quem te contou, ou que documento encontraste?",
      "evidenceNeeded": "Escreve quem te contou ou que documento encontraste, para que a árvore guarde de onde se sabe.",
      "confirmFamily": "Confirmada pela família",
      "confirmDoc": "Confirmada por um documento",
      "notMatch": "Não corresponde",
      "reopen": "Reabrir",
      "noteTitle": "Ouvi algo na família",
      "noteLabel": "O que ouviste? (por exemplo: “o avô teria vindo de Bihor nos anos 30”)",
      "add": "Acrescentar a pista",
      "readOnly": "Só quem pode editar a árvore altera as pistas."
    },
    "ciorne": {
      "text": "Escreve a pessoa que descobriste. Fica como rascunho até carregares em “Acrescentar à árvore”. Se ainda não estiver confirmada, entra com a marca “a verificar” na ficha.",
      "form": "Descobri uma pessoa",
      "anchor": "Ao lado de quem?",
      "kind": "Que parentesco tem?",
      "kinds": {
        "father": "o pai",
        "mother": "a mãe",
        "child": "o filho ou a filha",
        "spouse": "o marido ou a mulher",
        "sibling": "o irmão ou a irmã"
      },
      "given": "Nome próprio",
      "surname": "Apelido",
      "birthSurname": "Apelido de solteira, se o souberes",
      "birth": "Ano ou data de nascimento",
      "birthPlace": "Local de nascimento",
      "sex": "É",
      "sexM": "um homem",
      "sexF": "uma mulher",
      "sexU": "não sei",
      "living": "Está vivo",
      "heard": "Como sabes? (quem disse, que documento)",
      "save": "Guardar como rascunho",
      "drafts": "Rascunhos",
      "noDrafts": "Ainda não tens rascunhos. Preenche o formulário acima quando descobrires alguém.",
      "line": "{name}: {kind} de {anchor}",
      "addTree": "Acrescentar à árvore",
      "addUnchecked": "Acrescentar como “a verificar”",
      "added": "{name} já está na árvore.",
      "inTree": "Na árvore",
      "seeProfile": "Ver a ficha",
      "seeTree": "Ver na árvore",
      "room": "Lugares livres na árvore no período gratuito: {left} de {cap}.",
      "full": "A árvore chegou ao limite do período gratuito ({cap} pessoas). Com um plano podes continuar a acrescentar.",
      "errorDraft": "O rascunho não foi guardado: escreve pelo menos o nome próprio e escolhe ao lado de quem fica.",
      "errorAdd": "Não foi possível acrescentar: {msg}",
      "badge": "a verificar",
      "badgeText": "Alguns dados sobre esta pessoa vêm de uma pista ainda não confirmada. Confirma-a no assistente quando tiveres a certeza."
    },
    "welcome": {
      "title": "Assistente da árvore",
      "text": "Ajuda-te passo a passo: o que ainda falta, o que perguntar à família e de onde vem o vosso apelido.",
      "button": "Abrir o assistente"
    }
  }
};

export const elAsistent: Pick<A, "Asistent"> = {
  "Asistent": {
    "label": "Βοηθός του δέντρου",
    "title": "Ας μεγαλώσουμε το δέντρο, βήμα βήμα",
    "intro": "Ξεκινάμε από ό,τι ξέρεις. Ό,τι δεν ξέρεις γίνεται ερώτηση για την οικογένεια, όχι εικασία: τίποτα δεν μπαίνει στο δέντρο χωρίς την επιβεβαίωσή σου.",
    "stepOf": "Βήμα {n} από {total}",
    "back": "Πίσω",
    "next": "Επόμενο",
    "seeTree": "Δες το δέντρο",
    "steps": {
      "s1": "Ξεκινώ από ό,τι ξέρω",
      "s2": "Το επώνυμο και ο τόπος",
      "s3": "Ίχνη για έλεγχο",
      "s4": "Προσθέτω στο δέντρο"
    },
    "who": {
      "title": "Ποιος είσαι στο δέντρο;",
      "text": "Διάλεξε τον εαυτό σου από τη λίστα. Ο βοηθός ξεκινά από σένα προς τους γονείς, τους παππούδες και τους προπαππούδες σου."
    },
    "rel": {
      "eu": "εσύ",
      "f": "ο πατέρας σου",
      "m": "η μητέρα σου",
      "ff": "ο παππούς από τον πατέρα",
      "fm": "η γιαγιά από τον πατέρα",
      "mf": "ο παππούς από τη μητέρα",
      "mm": "η γιαγιά από τη μητέρα",
      "s3": "{sex, select, M {ο προπάππους} other {η προγιαγιά}} από την πλευρά {side, select, tata {του πατέρα} other {της μητέρας}}"
    },
    "gen": {
      "g0": "Εσύ",
      "g1": "Οι γονείς",
      "g2": "Οι παππούδες",
      "g3": "Οι προπαππούδες"
    },
    "s1": {
      "text": "Αυτά λείπουν ακόμα μέχρι τους προπαππούδες. Συμπλήρωσε ό,τι ξέρεις· για τα υπόλοιπα, ρώτα κάποιον από την οικογένεια.",
      "done": "Συμπλήρωσες όλα όσα μπορεί να ελέγξει ο βοηθός μέχρι τους προπαππούδες. Πέρασε στο επώνυμο και στον τόπο της γενιάς.",
      "missing": {
        "an": "το έτος γέννησης",
        "loc": "ο τόπος γέννησης",
        "numeFata": "το πατρικό επώνυμο"
      },
      "missingList": "Λείπει: {list}",
      "noParent": "Λείπει {sex, select, M {ο πατέρας} F {η μητέρα} other {και ο πατέρας και η μητέρα}} του/της {name} ({rel}).",
      "complete": "Το συμπληρώνω τώρα",
      "ask": "Δεν ξέρω, θα ρωτήσω κάποιον",
      "askWho": "Ποιος μπορεί να ξέρει: <b>{name}</b>, το μεγαλύτερο εν ζωή άτομο στο δέντρο.",
      "askNobody": "Ρώτα το μεγαλύτερο άτομο της οικογένειας: έναν παππού ή μια γιαγιά, μια θεία, έναν θείο."
    },
    "interview": {
      "title": "Φύλλο συνέντευξης",
      "text": "Ερωτήσεις για έναν μεγαλύτερο συγγενή, γραμμένες από όσα λείπουν στο δέντρο. Τύπωσέ τες ή βάλε το κινητό στο τραπέζι και ηχογράφησε τις απαντήσεις.",
      "q": {
        "an": "Σε ποιο έτος γεννήθηκε ο/η {name} ({rel});",
        "loc": "Σε ποιο χωριό ή πόλη γεννήθηκε ο/η {name} ({rel});",
        "numeFata": "Πώς λεγόταν η {name} ({rel}) πριν παντρευτεί;",
        "parinte": "Πώς {sex, select, M {λεγόταν ο πατέρας} F {λεγόταν η μητέρα} other {λέγονταν οι γονείς}} του/της {name} ({rel}); Ξέρετε πότε και πού γεννήθηκαν;"
      },
      "general": {
        "g1": "Τι έλεγαν στην οικογένεια για το επώνυμό μας και από πού προέρχεται;",
        "g2": "Από ποιο χωριό ήταν οι παππούδες και οι προπαππούδες, και γιατί έφυγαν;",
        "g3": "Πού φυλάγονται τα παλιά χαρτιά, οι φωτογραφίες ή τα γράμματα της οικογένειας;"
      },
      "print": "Τύπωσε το φύλλο",
      "pdf": "Κατέβασε το φύλλο (PDF)",
      "pdfHint": "Στο παράθυρο που ανοίγει, διάλεξε «Αποθήκευση ως PDF» ή τύπωσέ το απευθείας.",
      "pdfPlan": "Το φύλλο συνέντευξης σε PDF περιλαμβάνεται στα πακέτα Οικογένεια και Premium.",
      "pdfUpgrade": "Δες τα πακέτα",
      "record": "Ηχογράφησε τις απαντήσεις του/της {name}",
      "tip": "Οι αναμνήσεις των συγγενών είναι πολύτιμες, αλλά η μνήμη μπορεί να κάνει λάθος. Σημείωσε και ποιος σου είπε το καθένα."
    },
    "s2": {
      "text": "Από πού προέρχεται το επώνυμο και ποια αρχεία υπήρχαν στον τόπο καταγωγής. Όλα προέρχονται από τις ελεγμένες σελίδες του ιστότοπου· όπου δεν ξέρουμε, το λέμε.",
      "focus": "Σε ποια γενιά δουλεύεις;",
      "focusTata": "Η γενιά του πατέρα σου",
      "focusMama": "Η γενιά της μητέρας σου",
      "spitaNote": "Μια γενιά ακολουθεί το επώνυμο από πατέρα σε γιο.",
      "names": "Τα επώνυμα της γενιάς",
      "married": "Επώνυμα που ήρθαν με γάμο",
      "noNames": "Δεν ξέρουμε ακόμα τα επώνυμα αυτής της γενιάς. Γύρνα στο βήμα 1 και συμπλήρωσε τους γονείς και τους παππούδες.",
      "variants": "Παραλλαγές: {list}",
      "tips": "Τι να ψάξεις",
      "namePage": "Η σελίδα του επωνύμου {name}",
      "sameName": "Το ίδιο επώνυμο δεν σημαίνει την ίδια οικογένεια: πολλά επώνυμα εμφανίστηκαν χωριστά σε διαφορετικά χωριά.",
      "unknown": "Δεν έχουμε ακόμα ελεγμένη εξήγηση για το επώνυμο {name}. Δεν μαντεύουμε: το σημειώσαμε για να το γράψουμε εμείς.",
      "suffix": {
        "escu": "Ενδεικτικά: η κατάληξη «-escu» δείχνει συνήθως ότι η οικογένεια πήρε το όνομα ενός προγόνου («οι του Popa», Popescu). Δεν λέει τίποτα βέβαιο για την οικογένειά σου.",
        "eanu": "Ενδεικτικά: η κατάληξη «-eanu» ή «-anu» δείχνει συνήθως από πού ήρθε η οικογένεια (Munteanu, από τα βουνά). Δεν λέει τίποτα βέβαιο για την οικογένειά σου.",
        "ovici": "Ενδεικτικά: η κατάληξη «-ovici» ή «-evici» σημαίνει «γιος του» και είναι πιο συχνή στη Μολδαβία, τη Βουκοβίνα και το Βανάτο. Δεν λέει τίποτα βέβαιο για την οικογένειά σου."
      },
      "orientativ": "ενδεικτικό",
      "verified": "από την ελεγμένη λίστα",
      "roOnly": "Προς το παρόν, η εξήγηση υπάρχει μόνο στα ρουμανικά."
    },
    "place": {
      "title": "Ο τόπος της γενιάς",
      "from": "Ο/Η {name} ({rel}) γεννήθηκε στο {place}.",
      "region": "Ιστορική περιοχή: {regions}.",
      "county": "Η σελίδα του νομού {county}",
      "noPlace": "Δεν ξέρουμε ακόμα από πού προέρχεται αυτή η γενιά. Ο τόπος γέννησης του παλαιότερου προγόνου είναι το καλύτερο σημείο εκκίνησης.",
      "unresolved": "Δεν βρήκαμε το «{place}» στον χάρτη. Έλεγξε την ορθογραφία στην καρτέλα: με το όνομα του χωριού και του νομού είναι πιο εύκολο.",
      "abroad": "Ο τόπος είναι εκτός Ρουμανίας: ζήτα αρχεία και σε εκείνη τη χώρα, και για την οικογένεια πριν φύγει, ψάξε το χωριό της στη Ρουμανία.",
      "records": "Ποια αρχεία υπήρχαν εκεί",
      "expectations": "Ρεαλιστικές προσδοκίες: πολλά παλιά ρουμανικά μητρώα δεν είναι online. Συνήθως ζητούνται από την υπηρεσία του νομού των Εθνικών Αρχείων, το δημαρχείο ή την ενορία. Οι online πηγές βοηθούν κυρίως να μάθεις πού να ρωτήσεις.",
      "sources": "Δωρεάν δημόσιες πηγές",
      "guides": "Χρήσιμοι οδηγοί"
    },
    "piste": {
      "text": "Ένα ίχνος είναι κάτι που πρέπει να μάθεις ή να ελέγξεις, όχι γεγονός. Μένει «για έλεγχο» μέχρι να το επιβεβαιώσει κάποιος από την οικογένεια ή ένα έγγραφο.",
      "suggestions": "Προτάσεις από το δέντρο",
      "sugParent": "Μάθε {kind, select, father {ποιος ήταν ο πατέρας} mother {ποια ήταν η μητέρα} other {ποιοι ήταν οι γονείς}} του/της {name} ({rel}).",
      "sugDate": "Μάθε {list} του/της {name} ({rel}).",
      "sugSource": "Ψάξε στο {source}: τα επώνυμα {names}, {place}.",
      "follow": "Το παρακολουθώ",
      "found": "Το έμαθα",
      "openSource": "Άνοιξε την πηγή",
      "mine": "Τα ίχνη της οικογένειας",
      "none": "Δεν παρακολουθείς ακόμα κανένα ίχνος. Διάλεξε μια πρόταση ή γράψε τι άκουσες στην οικογένεια.",
      "status": {
        "deVerificat": "Για έλεγχο",
        "confirmatFamilie": "Επιβεβαιώθηκε από την οικογένεια",
        "confirmatDocument": "Επιβεβαιώθηκε από έγγραφο",
        "nuSePotriveste": "Δεν ταιριάζει"
      },
      "evidence": "Απόδειξη: {text}",
      "evidenceLabel": "Ποιος σου το είπε ή ποιο έγγραφο βρήκες;",
      "evidenceNeeded": "Γράψε ποιος σου το είπε ή ποιο έγγραφο βρήκες, ώστε το δέντρο να κρατά από πού είναι γνωστό.",
      "confirmFamily": "Επιβεβαιώθηκε από την οικογένεια",
      "confirmDoc": "Επιβεβαιώθηκε από έγγραφο",
      "notMatch": "Δεν ταιριάζει",
      "reopen": "Άνοιξε ξανά",
      "noteTitle": "Άκουσα κάτι στην οικογένεια",
      "noteLabel": "Τι άκουσες; (για παράδειγμα: «ο παππούς ήρθε από το Bihor τη δεκαετία του 30»)",
      "add": "Πρόσθεσε το ίχνος",
      "readOnly": "Μόνο όσοι μπορούν να επεξεργαστούν το δέντρο αλλάζουν τα ίχνη."
    },
    "ciorne": {
      "text": "Γράψε το άτομο που ανακάλυψες. Μένει πρόχειρο μέχρι να πατήσεις «Προσθήκη στο δέντρο». Αν δεν έχει επιβεβαιωθεί ακόμα, μπαίνει με το σημάδι «για έλεγχο» στην καρτέλα του.",
      "form": "Ανακάλυψα ένα άτομο",
      "anchor": "Δίπλα σε ποιον;",
      "kind": "Τι συγγένεια έχει;",
      "kinds": {
        "father": "ο πατέρας",
        "mother": "η μητέρα",
        "child": "το παιδί",
        "spouse": "ο σύζυγος ή η σύζυγος",
        "sibling": "ο αδελφός ή η αδελφή"
      },
      "given": "Όνομα",
      "surname": "Επώνυμο",
      "birthSurname": "Πατρικό επώνυμο, αν το ξέρεις",
      "birth": "Έτος ή ημερομηνία γέννησης",
      "birthPlace": "Τόπος γέννησης",
      "sex": "Είναι",
      "sexM": "άντρας",
      "sexF": "γυναίκα",
      "sexU": "δεν ξέρω",
      "living": "Ζει",
      "heard": "Πώς το ξέρεις; (ποιος το είπε, ποιο έγγραφο)",
      "save": "Κράτα το ως πρόχειρο",
      "drafts": "Πρόχειρα",
      "noDrafts": "Δεν έχεις ακόμα πρόχειρα. Συμπλήρωσε την παραπάνω φόρμα όταν μάθεις για κάποιον.",
      "line": "{name}: {kind} του/της {anchor}",
      "addTree": "Προσθήκη στο δέντρο",
      "addUnchecked": "Προσθήκη ως «για έλεγχο»",
      "added": "Ο/Η {name} είναι τώρα στο δέντρο.",
      "inTree": "Στο δέντρο",
      "seeProfile": "Δες την καρτέλα",
      "seeTree": "Δες στο δέντρο",
      "room": "Ελεύθερες θέσεις στο δέντρο στη δωρεάν περίοδο: {left} από {cap}.",
      "full": "Το δέντρο έφτασε στο όριο της δωρεάν περιόδου ({cap} άτομα). Με ένα πακέτο μπορείς να συνεχίσεις να προσθέτεις.",
      "errorDraft": "Το πρόχειρο δεν αποθηκεύτηκε: γράψε τουλάχιστον το όνομα και διάλεξε δίπλα σε ποιον μπαίνει.",
      "errorAdd": "Δεν ήταν δυνατή η προσθήκη: {msg}",
      "badge": "για έλεγχο",
      "badgeText": "Κάποια στοιχεία για αυτό το άτομο προέρχονται από ίχνος που δεν έχει επιβεβαιωθεί ακόμα. Επιβεβαίωσέ το στον βοηθό όταν είσαι σίγουρος."
    },
    "welcome": {
      "title": "Βοηθός του δέντρου",
      "text": "Σε βοηθά βήμα βήμα: τι λείπει ακόμα, τι να ρωτήσεις στην οικογένεια και από πού προέρχεται το επώνυμό σας.",
      "button": "Άνοιξε τον βοηθό"
    }
  }
};

export const svAsistent: Pick<A, "Asistent"> = {
  "Asistent": {
    "label": "Trädassistenten",
    "title": "Låt oss få trädet att växa, steg för steg",
    "intro": "Vi börjar med det du vet. Det du inte vet blir en fråga till släkten, inte en gissning: inget hamnar i trädet utan att du bekräftar det.",
    "stepOf": "Steg {n} av {total}",
    "back": "Tillbaka",
    "next": "Nästa",
    "seeTree": "Se trädet",
    "steps": {
      "s1": "Jag börjar med det jag vet",
      "s2": "Efternamnet och platsen",
      "s3": "Spår att kontrollera",
      "s4": "Jag lägger till i trädet"
    },
    "who": {
      "title": "Vem är du i trädet?",
      "text": "Välj dig själv i listan. Assistenten utgår från dig till dina föräldrar, far- och morföräldrar och gammelföräldrar."
    },
    "rel": {
      "eu": "du",
      "f": "din pappa",
      "m": "din mamma",
      "ff": "farfar",
      "fm": "farmor",
      "mf": "morfar",
      "mm": "mormor",
      "s3": "{sex, select, M {gammelfar} other {gammelmor}} på {side, select, tata {pappas} other {mammas}} sida"
    },
    "gen": {
      "g0": "Du",
      "g1": "Föräldrarna",
      "g2": "Far- och morföräldrarna",
      "g3": "Gammelföräldrarna"
    },
    "s1": {
      "text": "Det här saknas fortfarande fram till gammelföräldrarna. Fyll i det du vet; fråga någon i släkten om resten.",
      "done": "Du har fyllt i allt som assistenten kan kontrollera fram till gammelföräldrarna. Gå vidare till släktlinjens namn och plats.",
      "missing": {
        "an": "födelseåret",
        "loc": "födelseorten",
        "numeFata": "flicknamnet"
      },
      "missingList": "Saknas: {list}",
      "noParent": "{sex, select, M {Pappan} F {Mamman} other {Båda föräldrarna}} till {name} ({rel}) saknas.",
      "complete": "Fyll i nu",
      "ask": "Jag vet inte, jag frågar någon",
      "askWho": "Vem som kan veta: <b>{name}</b>, den äldsta levande personen i trädet.",
      "askNobody": "Fråga den äldsta i släkten: en far- eller morförälder, en faster eller moster, en farbror eller morbror."
    },
    "interview": {
      "title": "Intervjublad",
      "text": "Frågor till en äldre släkting, skrivna utifrån det som saknas i trädet. Skriv ut dem, eller lägg telefonen på bordet och spela in svaren.",
      "q": {
        "an": "Vilket år föddes {name} ({rel})?",
        "loc": "I vilken by eller stad föddes {name} ({rel})?",
        "numeFata": "Vad hette {name} ({rel}) innan hon gifte sig?",
        "parinte": "Vad {sex, select, M {hette pappan} F {hette mamman} other {hette föräldrarna}} till {name} ({rel})? Vet ni när och var de föddes?"
      },
      "general": {
        "g1": "Vad sa man i släkten om vårt efternamn och var det kommer ifrån?",
        "g2": "Från vilken by kom far- och morföräldrarna och gammelföräldrarna, och varför flyttade de?",
        "g3": "Var förvaras gamla papper, foton eller släktbrev?"
      },
      "print": "Skriv ut bladet",
      "pdf": "Ladda ner bladet (PDF)",
      "pdfHint": "I fönstret som öppnas väljer du ”Spara som PDF” eller skriver ut direkt.",
      "pdfPlan": "Intervjubladet som PDF ingår i planerna Familj och Premium.",
      "pdfUpgrade": "Se planerna",
      "record": "Spela in svaren från {name}",
      "tip": "Släktingars minnen är värdefulla, men minnet kan ta fel. Skriv också ner vem som berättade vad."
    },
    "s2": {
      "text": "Var efternamnet kommer ifrån och vilka register som fanns på ursprungsorten. Allt kommer från webbplatsens kontrollerade sidor; när vi inte vet säger vi det.",
      "focus": "Vilken släktlinje arbetar du med?",
      "focusTata": "Din pappas linje",
      "focusMama": "Din mammas linje",
      "spitaNote": "En släktlinje följer efternamnet från far till son.",
      "names": "Namnen i släktlinjen",
      "married": "Namn som kom genom giftermål",
      "noNames": "Vi känner inte till namnen i den här linjen ännu. Gå tillbaka till steg 1 och fyll i föräldrar och far- och morföräldrar.",
      "variants": "Varianter: {list}",
      "tips": "Vad du ska leta efter",
      "namePage": "Sidan om efternamnet {name}",
      "sameName": "Samma efternamn betyder inte samma släkt: många namn uppstod var för sig i olika byar.",
      "unknown": "Vi har ännu ingen kontrollerad förklaring till efternamnet {name}. Vi gissar inte: vi har antecknat det för att skriva den själva.",
      "suffix": {
        "escu": "Ungefärligt: ändelsen ”-escu” visar oftast att släkten fick namn efter en förfader (”Popas folk”, Popescu). Den säger inget säkert om din släkt.",
        "eanu": "Ungefärligt: ändelsen ”-eanu” eller ”-anu” visar oftast var släkten kom ifrån (Munteanu, från bergen). Den säger inget säkert om din släkt.",
        "ovici": "Ungefärligt: ändelsen ”-ovici” eller ”-evici” betyder ”son till” och är vanligare i Moldavien, Bukovina och Banatet. Den säger inget säkert om din släkt."
      },
      "orientativ": "ungefärligt",
      "verified": "från den kontrollerade listan",
      "roOnly": "Tills vidare finns förklaringen bara på rumänska."
    },
    "place": {
      "title": "Släktlinjens plats",
      "from": "{name} ({rel}) föddes i {place}.",
      "region": "Historisk region: {regions}.",
      "county": "Sidan om länet {county}",
      "noPlace": "Vi vet ännu inte var den här linjen kommer ifrån. Födelseorten för den äldsta förfadern är den bästa startpunkten.",
      "unresolved": "Vi hittade inte ”{place}” på kartan. Kontrollera stavningen på personkortet: med byns och länets namn är det lättare.",
      "abroad": "Platsen ligger utanför Rumänien: leta efter register även i det landet, och för släkten före flytten, efter deras by i Rumänien.",
      "records": "Vilka register som fanns där",
      "expectations": "Realistiska förväntningar: många gamla rumänska register finns inte på nätet. De begärs oftast från Nationalarkivets länskontor, kommunen eller församlingen. Källorna på nätet hjälper mest till att ta reda på var man ska fråga.",
      "sources": "Fria offentliga källor",
      "guides": "Användbara guider"
    },
    "piste": {
      "text": "Ett spår är något att ta reda på eller kontrollera, inte ett faktum. Det förblir ”att kontrollera” tills någon i släkten eller ett dokument bekräftar det.",
      "suggestions": "Förslag från trädet",
      "sugParent": "Ta reda på {kind, select, father {vem pappan var} mother {vem mamman var} other {vilka föräldrarna var}} till {name} ({rel}).",
      "sugDate": "Ta reda på {list} för {name} ({rel}).",
      "sugSource": "Sök i {source}: namnen {names}, {place}.",
      "follow": "Jag följer detta",
      "found": "Jag har tagit reda på det",
      "openSource": "Öppna källan",
      "mine": "Släktens spår",
      "none": "Du följer inget spår ännu. Välj ett förslag eller skriv ner vad du har hört i släkten.",
      "status": {
        "deVerificat": "Att kontrollera",
        "confirmatFamilie": "Bekräftat av släkten",
        "confirmatDocument": "Bekräftat av ett dokument",
        "nuSePotriveste": "Stämmer inte"
      },
      "evidence": "Belägg: {text}",
      "evidenceLabel": "Vem berättade det, eller vilket dokument hittade du?",
      "evidenceNeeded": "Skriv vem som berättade det eller vilket dokument du hittade, så att trädet minns hur man vet det.",
      "confirmFamily": "Bekräftat av släkten",
      "confirmDoc": "Bekräftat av ett dokument",
      "notMatch": "Stämmer inte",
      "reopen": "Öppna igen",
      "noteTitle": "Jag hörde något i släkten",
      "noteLabel": "Vad hörde du? (till exempel: ”farfar ska ha kommit från Bihor på 30-talet”)",
      "add": "Lägg till spåret",
      "readOnly": "Bara de som får redigera trädet kan ändra spåren."
    },
    "ciorne": {
      "text": "Skriv personen du fick veta om. Det blir ett utkast tills du trycker på ”Lägg till i trädet”. Om det inte är bekräftat än får personkortet märket ”att kontrollera”.",
      "form": "Jag fick veta om en person",
      "anchor": "Bredvid vem?",
      "kind": "Hur är ni släkt?",
      "kinds": {
        "father": "pappan",
        "mother": "mamman",
        "child": "barnet",
        "spouse": "maken eller makan",
        "sibling": "brodern eller systern"
      },
      "given": "Förnamn",
      "surname": "Efternamn",
      "birthSurname": "Flicknamn, om du vet det",
      "birth": "Födelseår eller födelsedatum",
      "birthPlace": "Födelseort",
      "sex": "Är",
      "sexM": "en man",
      "sexF": "en kvinna",
      "sexU": "vet inte",
      "living": "Lever",
      "heard": "Hur vet du det? (vem som sa det, vilket dokument)",
      "save": "Spara som utkast",
      "drafts": "Utkast",
      "noDrafts": "Inga utkast ännu. Fyll i formuläret ovan när du får veta om någon.",
      "line": "{name}: {kind} till {anchor}",
      "addTree": "Lägg till i trädet",
      "addUnchecked": "Lägg till som ”att kontrollera”",
      "added": "{name} finns nu i trädet.",
      "inTree": "I trädet",
      "seeProfile": "Se personkortet",
      "seeTree": "Se i trädet",
      "room": "Lediga platser i trädet under gratisperioden: {left} av {cap}.",
      "full": "Trädet har nått gränsen för gratisperioden ({cap} personer). Med en plan kan du fortsätta lägga till.",
      "errorDraft": "Utkastet sparades inte: skriv åtminstone förnamnet och välj bredvid vem det hör hemma.",
      "errorAdd": "Det gick inte att lägga till: {msg}",
      "badge": "att kontrollera",
      "badgeText": "Vissa uppgifter om den här personen kommer från ett spår som inte är bekräftat ännu. Bekräfta det i assistenten när du vet säkert."
    },
    "welcome": {
      "title": "Trädassistenten",
      "text": "Den hjälper dig steg för steg: vad som saknas, vad du kan fråga släkten och var ert efternamn kommer ifrån.",
      "button": "Öppna assistenten"
    }
  }
};

export const daAsistent: Pick<A, "Asistent"> = {
  "Asistent": {
    "label": "Træassistenten",
    "title": "Lad os få træet til at vokse, trin for trin",
    "intro": "Vi begynder med det, du ved. Det, du ikke ved, bliver et spørgsmål til familien, ikke et gæt: intet kommer i træet, uden at du bekræfter det.",
    "stepOf": "Trin {n} af {total}",
    "back": "Tilbage",
    "next": "Næste",
    "seeTree": "Se træet",
    "steps": {
      "s1": "Jeg begynder med det, jeg ved",
      "s2": "Efternavnet og stedet",
      "s3": "Spor at tjekke",
      "s4": "Jeg tilføjer til træet"
    },
    "who": {
      "title": "Hvem er du i træet?",
      "text": "Vælg dig selv på listen. Assistenten går fra dig til dine forældre, bedsteforældre og oldeforældre."
    },
    "rel": {
      "eu": "dig",
      "f": "din far",
      "m": "din mor",
      "ff": "farfar",
      "fm": "farmor",
      "mf": "morfar",
      "mm": "mormor",
      "s3": "{sex, select, M {oldefar} other {oldemor}} på {side, select, tata {fars} other {mors}} side"
    },
    "gen": {
      "g0": "Dig",
      "g1": "Forældrene",
      "g2": "Bedsteforældrene",
      "g3": "Oldeforældrene"
    },
    "s1": {
      "text": "Det her mangler stadig op til oldeforældrene. Udfyld det, du ved; spørg nogen i familien om resten.",
      "done": "Du har udfyldt alt, hvad assistenten kan tjekke op til oldeforældrene. Gå videre til slægtslinjens navn og sted.",
      "missing": {
        "an": "fødselsåret",
        "loc": "fødestedet",
        "numeFata": "pigenavnet"
      },
      "missingList": "Mangler: {list}",
      "noParent": "{sex, select, M {Faren} F {Moren} other {Begge forældre}} til {name} ({rel}) mangler.",
      "complete": "Udfyld nu",
      "ask": "Jeg ved det ikke, jeg spørger nogen",
      "askWho": "Hvem kan vide det: <b>{name}</b>, den ældste levende person i træet.",
      "askNobody": "Spørg den ældste i familien: en bedsteforælder, en tante, en onkel."
    },
    "interview": {
      "title": "Interviewark",
      "text": "Spørgsmål til en ældre slægtning, skrevet ud fra det, der mangler i træet. Print dem, eller læg telefonen på bordet og optag svarene.",
      "q": {
        "an": "Hvilket år blev {name} ({rel}) født?",
        "loc": "I hvilken landsby eller by blev {name} ({rel}) født?",
        "numeFata": "Hvad hed {name} ({rel}), før hun blev gift?",
        "parinte": "Hvad {sex, select, M {hed faren} F {hed moren} other {hed forældrene}} til {name} ({rel})? Ved I, hvornår og hvor de blev født?"
      },
      "general": {
        "g1": "Hvad sagde man i familien om vores efternavn, og hvor det kommer fra?",
        "g2": "Hvilken landsby kom bedsteforældrene og oldeforældrene fra, og hvorfor flyttede de?",
        "g3": "Hvor opbevares gamle papirer, fotos eller familiebreve?"
      },
      "print": "Print arket",
      "pdf": "Hent arket (PDF)",
      "pdfHint": "I vinduet, der åbner, vælger du ”Gem som PDF” eller printer direkte.",
      "pdfPlan": "Interviewarket som PDF er med i planerne Familie og Premium.",
      "pdfUpgrade": "Se planerne",
      "record": "Optag svarene fra {name}",
      "tip": "Slægtninges minder er værdifulde, men hukommelsen kan tage fejl. Skriv også ned, hvem der fortalte hvad."
    },
    "s2": {
      "text": "Hvor efternavnet kommer fra, og hvilke registre der fandtes på oprindelsesstedet. Alt kommer fra sidens tjekkede sider; når vi ikke ved det, siger vi det.",
      "focus": "Hvilken slægtslinje arbejder du på?",
      "focusTata": "Din fars linje",
      "focusMama": "Din mors linje",
      "spitaNote": "En slægtslinje følger efternavnet fra far til søn.",
      "names": "Navnene i slægtslinjen",
      "married": "Navne, der kom til ved ægteskab",
      "noNames": "Vi kender endnu ikke navnene i denne linje. Gå tilbage til trin 1 og udfyld forældre og bedsteforældre.",
      "variants": "Varianter: {list}",
      "tips": "Hvad du skal lede efter",
      "namePage": "Siden om efternavnet {name}",
      "sameName": "Samme efternavn betyder ikke samme familie: mange navne opstod hver for sig i forskellige landsbyer.",
      "unknown": "Vi har endnu ingen tjekket forklaring på efternavnet {name}. Vi gætter ikke: vi har noteret det, så vi selv kan skrive den.",
      "suffix": {
        "escu": "Vejledende: endelsen ”-escu” viser som regel, at familien blev opkaldt efter en forfader (”Popas folk”, Popescu). Den siger intet sikkert om din familie.",
        "eanu": "Vejledende: endelsen ”-eanu” eller ”-anu” viser som regel, hvor familien kom fra (Munteanu, fra bjergene). Den siger intet sikkert om din familie.",
        "ovici": "Vejledende: endelsen ”-ovici” eller ”-evici” betyder ”søn af” og er mest almindelig i Moldavien, Bukovina og Banat. Den siger intet sikkert om din familie."
      },
      "orientativ": "vejledende",
      "verified": "fra den tjekkede liste",
      "roOnly": "Indtil videre findes forklaringen kun på rumænsk."
    },
    "place": {
      "title": "Slægtslinjens sted",
      "from": "{name} ({rel}) blev født i {place}.",
      "region": "Historisk region: {regions}.",
      "county": "Siden om amtet {county}",
      "noPlace": "Vi ved endnu ikke, hvor denne linje kommer fra. Fødestedet for den ældste forfader er det bedste sted at begynde.",
      "unresolved": "Vi fandt ikke ”{place}” på kortet. Tjek stavemåden på personkortet: med landsbyens og amtets navn er det lettere.",
      "abroad": "Stedet ligger uden for Rumænien: søg også efter registre i det land, og for familien før de rejste, efter deres landsby i Rumænien.",
      "records": "Hvilke registre der fandtes der",
      "expectations": "Realistiske forventninger: mange gamle rumænske registre er ikke online. De bestilles som regel hos Nationalarkivets amtskontor, rådhuset eller sognet. Kilderne online hjælper mest med at finde ud af, hvor man skal spørge.",
      "sources": "Gratis offentlige kilder",
      "guides": "Nyttige vejledninger"
    },
    "piste": {
      "text": "Et spor er noget, du skal finde ud af eller tjekke, ikke en kendsgerning. Det forbliver ”at tjekke”, indtil nogen i familien eller et dokument bekræfter det.",
      "suggestions": "Forslag fra træet",
      "sugParent": "Find ud af, {kind, select, father {hvem faren var} mother {hvem moren var} other {hvem forældrene var}} til {name} ({rel}).",
      "sugDate": "Find {list} for {name} ({rel}).",
      "sugSource": "Søg i {source}: navnene {names}, {place}.",
      "follow": "Jeg følger det",
      "found": "Jeg fandt ud af det",
      "openSource": "Åbn kilden",
      "mine": "Familiens spor",
      "none": "Du følger ikke noget spor endnu. Vælg et forslag, eller skriv ned, hvad du har hørt i familien.",
      "status": {
        "deVerificat": "At tjekke",
        "confirmatFamilie": "Bekræftet af familien",
        "confirmatDocument": "Bekræftet af et dokument",
        "nuSePotriveste": "Passer ikke"
      },
      "evidence": "Belæg: {text}",
      "evidenceLabel": "Hvem fortalte det, eller hvilket dokument fandt du?",
      "evidenceNeeded": "Skriv, hvem der fortalte det, eller hvilket dokument du fandt, så træet husker, hvordan det vides.",
      "confirmFamily": "Bekræftet af familien",
      "confirmDoc": "Bekræftet af et dokument",
      "notMatch": "Passer ikke",
      "reopen": "Åbn igen",
      "noteTitle": "Jeg hørte noget i familien",
      "noteLabel": "Hvad hørte du? (for eksempel: ”farfar skulle være kommet fra Bihor i 30’erne”)",
      "add": "Tilføj sporet",
      "readOnly": "Kun dem, der må redigere træet, kan ændre sporene."
    },
    "ciorne": {
      "text": "Skriv den person, du fandt ud af. Det forbliver et udkast, indtil du trykker på ”Tilføj til træet”. Hvis det ikke er bekræftet endnu, får personkortet mærket ”at tjekke”.",
      "form": "Jeg fandt ud af en person",
      "anchor": "Ved siden af hvem?",
      "kind": "Hvordan er I i familie?",
      "kinds": {
        "father": "faren",
        "mother": "moren",
        "child": "barnet",
        "spouse": "manden eller konen",
        "sibling": "broren eller søsteren"
      },
      "given": "Fornavn",
      "surname": "Efternavn",
      "birthSurname": "Pigenavn, hvis du kender det",
      "birth": "Fødselsår eller fødselsdato",
      "birthPlace": "Fødested",
      "sex": "Er",
      "sexM": "en mand",
      "sexF": "en kvinde",
      "sexU": "ved ikke",
      "living": "Lever",
      "heard": "Hvordan ved du det? (hvem sagde det, hvilket dokument)",
      "save": "Gem som udkast",
      "drafts": "Udkast",
      "noDrafts": "Ingen udkast endnu. Udfyld formularen ovenfor, når du finder ud af noget om nogen.",
      "line": "{name}: {kind} til {anchor}",
      "addTree": "Tilføj til træet",
      "addUnchecked": "Tilføj som ”at tjekke”",
      "added": "{name} er nu i træet.",
      "inTree": "I træet",
      "seeProfile": "Se personkortet",
      "seeTree": "Se i træet",
      "room": "Ledige pladser i træet i gratisperioden: {left} af {cap}.",
      "full": "Træet har nået grænsen for gratisperioden ({cap} personer). Med en plan kan du blive ved med at tilføje.",
      "errorDraft": "Udkastet blev ikke gemt: skriv mindst fornavnet, og vælg, ved siden af hvem det skal stå.",
      "errorAdd": "Det kunne ikke tilføjes: {msg}",
      "badge": "at tjekke",
      "badgeText": "Nogle oplysninger om denne person kommer fra et spor, der ikke er bekræftet endnu. Bekræft det i assistenten, når du ved det med sikkerhed."
    },
    "welcome": {
      "title": "Træassistenten",
      "text": "Den hjælper dig trin for trin: hvad der mangler, hvad du kan spørge familien om, og hvor jeres efternavn kommer fra.",
      "button": "Åbn assistenten"
    }
  }
};

export const nbAsistent: Pick<A, "Asistent"> = {
  "Asistent": {
    "label": "Treassistenten",
    "title": "La oss få treet til å vokse, steg for steg",
    "intro": "Vi begynner med det du vet. Det du ikke vet, blir et spørsmål til familien, ikke en gjetning: ingenting havner i treet uten at du bekrefter det.",
    "stepOf": "Steg {n} av {total}",
    "back": "Tilbake",
    "next": "Neste",
    "seeTree": "Se treet",
    "steps": {
      "s1": "Jeg begynner med det jeg vet",
      "s2": "Etternavnet og stedet",
      "s3": "Spor å sjekke",
      "s4": "Jeg legger til i treet"
    },
    "who": {
      "title": "Hvem er du i treet?",
      "text": "Velg deg selv i listen. Assistenten går fra deg til foreldrene, besteforeldrene og oldeforeldrene dine."
    },
    "rel": {
      "eu": "deg",
      "f": "faren din",
      "m": "moren din",
      "ff": "farfar",
      "fm": "farmor",
      "mf": "morfar",
      "mm": "mormor",
      "s3": "{sex, select, M {oldefar} other {oldemor}} på {side, select, tata {farens} other {morens}} side"
    },
    "gen": {
      "g0": "Deg",
      "g1": "Foreldrene",
      "g2": "Besteforeldrene",
      "g3": "Oldeforeldrene"
    },
    "s1": {
      "text": "Dette mangler fortsatt opp til oldeforeldrene. Fyll inn det du vet; spør noen i familien om resten.",
      "done": "Du har fylt inn alt assistenten kan sjekke opp til oldeforeldrene. Gå videre til slektslinjens navn og sted.",
      "missing": {
        "an": "fødselsåret",
        "loc": "fødestedet",
        "numeFata": "pikenavnet"
      },
      "missingList": "Mangler: {list}",
      "noParent": "{sex, select, M {Faren} F {Moren} other {Begge foreldrene}} til {name} ({rel}) mangler.",
      "complete": "Fyll inn nå",
      "ask": "Jeg vet ikke, jeg spør noen",
      "askWho": "Hvem som kan vite det: <b>{name}</b>, den eldste levende personen i treet.",
      "askNobody": "Spør den eldste i familien: en besteforelder, en tante, en onkel."
    },
    "interview": {
      "title": "Intervjuark",
      "text": "Spørsmål til en eldre slektning, skrevet ut fra det som mangler i treet. Skriv dem ut, eller legg telefonen på bordet og ta opp svarene.",
      "q": {
        "an": "Hvilket år ble {name} ({rel}) født?",
        "loc": "I hvilken landsby eller by ble {name} ({rel}) født?",
        "numeFata": "Hva het {name} ({rel}) før hun giftet seg?",
        "parinte": "Hva {sex, select, M {het faren} F {het moren} other {het foreldrene}} til {name} ({rel})? Vet dere når og hvor de ble født?"
      },
      "general": {
        "g1": "Hva sa man i familien om etternavnet vårt og hvor det kommer fra?",
        "g2": "Fra hvilken landsby kom besteforeldrene og oldeforeldrene, og hvorfor flyttet de?",
        "g3": "Hvor oppbevares gamle papirer, bilder eller familiebrev?"
      },
      "print": "Skriv ut arket",
      "pdf": "Last ned arket (PDF)",
      "pdfHint": "I vinduet som åpnes, velger du «Lagre som PDF» eller skriver ut direkte.",
      "pdfPlan": "Intervjuarket som PDF er med i planene Familie og Premium.",
      "pdfUpgrade": "Se planene",
      "record": "Ta opp svarene fra {name}",
      "tip": "Slektningers minner er verdifulle, men hukommelsen kan ta feil. Skriv også ned hvem som fortalte hva."
    },
    "s2": {
      "text": "Hvor etternavnet kommer fra og hvilke registre som fantes på opprinnelsesstedet. Alt kommer fra nettstedets kontrollerte sider; når vi ikke vet, sier vi det.",
      "focus": "Hvilken slektslinje jobber du med?",
      "focusTata": "Farens linje",
      "focusMama": "Morens linje",
      "spitaNote": "En slektslinje følger etternavnet fra far til sønn.",
      "names": "Navnene i slektslinjen",
      "married": "Navn som kom inn ved ekteskap",
      "noNames": "Vi kjenner ennå ikke navnene i denne linjen. Gå tilbake til steg 1 og fyll inn foreldre og besteforeldre.",
      "variants": "Varianter: {list}",
      "tips": "Hva du skal se etter",
      "namePage": "Siden om etternavnet {name}",
      "sameName": "Samme etternavn betyr ikke samme familie: mange navn oppsto hver for seg i forskjellige landsbyer.",
      "unknown": "Vi har ennå ingen kontrollert forklaring på etternavnet {name}. Vi gjetter ikke: vi har notert det for å skrive den selv.",
      "suffix": {
        "escu": "Veiledende: endelsen «-escu» viser som regel at familien ble oppkalt etter en stamfar («Popas folk», Popescu). Den sier ingenting sikkert om familien din.",
        "eanu": "Veiledende: endelsen «-eanu» eller «-anu» viser som regel hvor familien kom fra (Munteanu, fra fjellene). Den sier ingenting sikkert om familien din.",
        "ovici": "Veiledende: endelsen «-ovici» eller «-evici» betyr «sønn av» og er vanligst i Moldavia, Bukovina og Banat. Den sier ingenting sikkert om familien din."
      },
      "orientativ": "veiledende",
      "verified": "fra den kontrollerte listen",
      "roOnly": "Foreløpig finnes forklaringen bare på rumensk."
    },
    "place": {
      "title": "Slektslinjens sted",
      "from": "{name} ({rel}) ble født i {place}.",
      "region": "Historisk region: {regions}.",
      "county": "Siden om fylket {county}",
      "noPlace": "Vi vet ennå ikke hvor denne linjen kommer fra. Fødestedet til den eldste stamfaren er det beste stedet å begynne.",
      "unresolved": "Vi fant ikke «{place}» på kartet. Sjekk stavemåten på personkortet: med navnet på landsbyen og fylket er det lettere.",
      "abroad": "Stedet ligger utenfor Romania: let etter registre også i det landet, og for familien før de dro, etter landsbyen deres i Romania.",
      "records": "Hvilke registre som fantes der",
      "expectations": "Realistiske forventninger: mange gamle rumenske registre er ikke på nett. De bestilles som regel fra Nasjonalarkivets fylkeskontor, rådhuset eller menigheten. Kildene på nett hjelper mest med å finne ut hvor man skal spørre.",
      "sources": "Gratis offentlige kilder",
      "guides": "Nyttige veiledninger"
    },
    "piste": {
      "text": "Et spor er noe å finne ut av eller sjekke, ikke et faktum. Det forblir «å sjekke» til noen i familien eller et dokument bekrefter det.",
      "suggestions": "Forslag fra treet",
      "sugParent": "Finn ut {kind, select, father {hvem faren var} mother {hvem moren var} other {hvem foreldrene var}} til {name} ({rel}).",
      "sugDate": "Finn ut {list} for {name} ({rel}).",
      "sugSource": "Søk i {source}: navnene {names}, {place}.",
      "follow": "Jeg følger dette",
      "found": "Jeg fant det ut",
      "openSource": "Åpne kilden",
      "mine": "Familiens spor",
      "none": "Du følger ikke noe spor ennå. Velg et forslag eller skriv ned hva du har hørt i familien.",
      "status": {
        "deVerificat": "Å sjekke",
        "confirmatFamilie": "Bekreftet av familien",
        "confirmatDocument": "Bekreftet av et dokument",
        "nuSePotriveste": "Stemmer ikke"
      },
      "evidence": "Belegg: {text}",
      "evidenceLabel": "Hvem fortalte det, eller hvilket dokument fant du?",
      "evidenceNeeded": "Skriv hvem som fortalte det eller hvilket dokument du fant, slik at treet husker hvordan man vet det.",
      "confirmFamily": "Bekreftet av familien",
      "confirmDoc": "Bekreftet av et dokument",
      "notMatch": "Stemmer ikke",
      "reopen": "Åpne igjen",
      "noteTitle": "Jeg hørte noe i familien",
      "noteLabel": "Hva hørte du? (for eksempel: «farfar skal ha kommet fra Bihor på 30-tallet»)",
      "add": "Legg til sporet",
      "readOnly": "Bare de som kan redigere treet, kan endre sporene."
    },
    "ciorne": {
      "text": "Skriv personen du fant ut om. Det forblir et utkast til du trykker på «Legg til i treet». Hvis det ikke er bekreftet ennå, får personkortet merket «å sjekke».",
      "form": "Jeg fant ut om en person",
      "anchor": "Ved siden av hvem?",
      "kind": "Hvordan er dere i slekt?",
      "kinds": {
        "father": "faren",
        "mother": "moren",
        "child": "barnet",
        "spouse": "mannen eller kona",
        "sibling": "broren eller søsteren"
      },
      "given": "Fornavn",
      "surname": "Etternavn",
      "birthSurname": "Pikenavn, hvis du vet det",
      "birth": "Fødselsår eller fødselsdato",
      "birthPlace": "Fødested",
      "sex": "Er",
      "sexM": "en mann",
      "sexF": "en kvinne",
      "sexU": "vet ikke",
      "living": "Lever",
      "heard": "Hvordan vet du det? (hvem sa det, hvilket dokument)",
      "save": "Lagre som utkast",
      "drafts": "Utkast",
      "noDrafts": "Ingen utkast ennå. Fyll inn skjemaet ovenfor når du finner ut om noen.",
      "line": "{name}: {kind} til {anchor}",
      "addTree": "Legg til i treet",
      "addUnchecked": "Legg til som «å sjekke»",
      "added": "{name} er nå i treet.",
      "inTree": "I treet",
      "seeProfile": "Se personkortet",
      "seeTree": "Se i treet",
      "room": "Ledige plasser i treet i gratisperioden: {left} av {cap}.",
      "full": "Treet har nådd grensen for gratisperioden ({cap} personer). Med en plan kan du fortsette å legge til.",
      "errorDraft": "Utkastet ble ikke lagret: skriv minst fornavnet og velg ved siden av hvem det skal stå.",
      "errorAdd": "Kunne ikke legge til: {msg}",
      "badge": "å sjekke",
      "badgeText": "Noen opplysninger om denne personen kommer fra et spor som ikke er bekreftet ennå. Bekreft det i assistenten når du vet det sikkert."
    },
    "welcome": {
      "title": "Treassistenten",
      "text": "Den hjelper deg steg for steg: hva som mangler, hva du kan spørre familien om og hvor etternavnet deres kommer fra.",
      "button": "Åpne assistenten"
    }
  }
};

export const ukAsistent: Pick<A, "Asistent"> = {
  "Asistent": {
    "label": "Помічник дерева",
    "title": "Розгортаймо дерево крок за кроком",
    "intro": "Починаємо з того, що ти знаєш. Те, чого не знаєш, стає запитанням до родини, а не здогадкою: нічого не потрапляє в дерево без твого підтвердження.",
    "stepOf": "Крок {n} з {total}",
    "back": "Назад",
    "next": "Далі",
    "seeTree": "Переглянути дерево",
    "steps": {
      "s1": "Починаю з того, що знаю",
      "s2": "Прізвище й місце",
      "s3": "Сліди для перевірки",
      "s4": "Додаю до дерева"
    },
    "who": {
      "title": "Хто ти в дереві?",
      "text": "Обери себе у списку. Помічник іде від тебе до твоїх батьків, дідусів і бабусь, прадідів і прабабусь."
    },
    "rel": {
      "eu": "ти",
      "f": "твій батько",
      "m": "твоя мати",
      "ff": "дідусь по батьковій лінії",
      "fm": "бабуся по батьковій лінії",
      "mf": "дідусь по материній лінії",
      "mm": "бабуся по материній лінії",
      "s3": "{sex, select, M {прадід} other {прабабуся}} по {side, select, tata {батьковій} other {материній}} лінії"
    },
    "gen": {
      "g0": "Ти",
      "g1": "Батьки",
      "g2": "Дідусі й бабусі",
      "g3": "Прадіди й прабабусі"
    },
    "s1": {
      "text": "Ось чого ще бракує до прадідів. Заповни те, що знаєш; про решту запитай когось із родини.",
      "done": "Ти заповнив усе, що помічник може перевірити до прадідів. Переходь до прізвища й місця роду.",
      "missing": {
        "an": "рік народження",
        "loc": "місце народження",
        "numeFata": "дівоче прізвище"
      },
      "missingList": "Бракує: {list}",
      "noParent": "Бракує {sex, select, M {батька} F {матері} other {обох батьків}} для {name} ({rel}).",
      "complete": "Заповню зараз",
      "ask": "Не знаю, запитаю когось",
      "askWho": "Хто може знати: <b>{name}</b>, найстарша жива людина в дереві.",
      "askNobody": "Запитай найстаршу людину в родині: дідуся чи бабусю, тітку, дядька."
    },
    "interview": {
      "title": "Аркуш для розмови",
      "text": "Запитання до старшого родича, складені з того, чого бракує в дереві. Роздрукуй їх або поклади телефон на стіл і запиши відповіді.",
      "q": {
        "an": "У якому році народився/народилася {name} ({rel})?",
        "loc": "У якому селі чи місті народився/народилася {name} ({rel})?",
        "numeFata": "Яке прізвище мала {name} ({rel}) до шлюбу?",
        "parinte": "Як {sex, select, M {звали батька} F {звали матір} other {звали батьків}} {name} ({rel})? Чи знаєте, коли й де вони народилися?"
      },
      "general": {
        "g1": "Що в родині казали про наше прізвище і звідки воно походить?",
        "g2": "З якого села походили дідусі й бабусі та прадіди, і чому вони переїхали?",
        "g3": "Де зберігаються старі документи, фотографії чи родинні листи?"
      },
      "print": "Роздрукувати аркуш",
      "pdf": "Завантажити аркуш (PDF)",
      "pdfHint": "У вікні, що відкриється, обери «Зберегти як PDF» або одразу роздрукуй.",
      "pdfPlan": "Аркуш для розмови у PDF входить до планів Родина і Преміум.",
      "pdfUpgrade": "Переглянути плани",
      "record": "Записати відповіді: {name}",
      "tip": "Спогади родичів дуже цінні, але пам’ять може помилятися. Записуй також, хто тобі що розповів."
    },
    "s2": {
      "text": "Звідки походить прізвище і які записи існували в місці походження. Усе береться з перевірених сторінок сайту; коли не знаємо, так і кажемо.",
      "focus": "Над яким родом ти працюєш?",
      "focusTata": "Рід твого батька",
      "focusMama": "Рід твоєї матері",
      "spitaNote": "Рід іде за прізвищем від батька до сина.",
      "names": "Прізвища роду",
      "married": "Прізвища, що прийшли через шлюб",
      "noNames": "Ми ще не знаємо прізвищ цього роду. Повернися до кроку 1 і заповни батьків, дідусів і бабусь.",
      "variants": "Варіанти: {list}",
      "tips": "Що шукати",
      "namePage": "Сторінка прізвища {name}",
      "sameName": "Однакове прізвище не означає одну родину: багато прізвищ виникли окремо в різних селах.",
      "unknown": "Ми ще не маємо перевіреного пояснення прізвища {name}. Ми не вгадуємо: ми його записали, щоб написати самим.",
      "suffix": {
        "escu": "Орієнтовно: закінчення «-escu» зазвичай показує, що родину назвали за предком («ті, що від Popa», Popescu). Воно нічого певного не каже про твою родину.",
        "eanu": "Орієнтовно: закінчення «-eanu» або «-anu» зазвичай показує, звідки прийшла родина (Munteanu, з гір). Воно нічого певного не каже про твою родину.",
        "ovici": "Орієнтовно: закінчення «-ovici» або «-evici» означає «син такого-то» і частіше трапляється в Молдові, на Буковині та в Банаті. Воно нічого певного не каже про твою родину."
      },
      "orientativ": "орієнтовно",
      "verified": "з перевіреного списку",
      "roOnly": "Поки що пояснення є лише румунською."
    },
    "place": {
      "title": "Місце роду",
      "from": "{name} ({rel}) народився/народилася в {place}.",
      "region": "Історичний регіон: {regions}.",
      "county": "Сторінка повіту {county}",
      "noPlace": "Ми ще не знаємо, звідки походить цей рід. Місце народження найстаршого предка — найкраща точка, щоб почати.",
      "unresolved": "Ми не знайшли «{place}» на мапі. Перевір написання в картці: з назвою села й повіту знайти легше.",
      "abroad": "Місце поза Румунією: шукай записи і в тій країні, а для родини до від’їзду — її село в Румунії.",
      "records": "Які записи там існували",
      "expectations": "Реалістичні очікування: багато старих румунських метричних книг немає в інтернеті. Їх зазвичай запитують у повітовій службі Національного архіву, у мерії чи в парафії. Джерела в інтернеті здебільшого допомагають дізнатися, куди звертатися.",
      "sources": "Безкоштовні відкриті джерела",
      "guides": "Корисні путівники"
    },
    "piste": {
      "text": "Слід — це те, що треба з’ясувати чи перевірити, а не факт. Він лишається «для перевірки», доки його не підтвердить хтось із родини або документ.",
      "suggestions": "Пропозиції з дерева",
      "sugParent": "З’ясуй, {kind, select, father {хто був батьком} mother {хто була матір’ю} other {хто були батьками}} {name} ({rel}).",
      "sugDate": "З’ясуй {list} для {name} ({rel}).",
      "sugSource": "Пошукай у {source}: прізвища {names}, {place}.",
      "follow": "Стежу",
      "found": "Я дізнався",
      "openSource": "Відкрити джерело",
      "mine": "Сліди родини",
      "none": "Ти ще не стежиш за жодним слідом. Обери пропозицію або запиши, що чув у родині.",
      "status": {
        "deVerificat": "Для перевірки",
        "confirmatFamilie": "Підтверджено родиною",
        "confirmatDocument": "Підтверджено документом",
        "nuSePotriveste": "Не збігається"
      },
      "evidence": "Доказ: {text}",
      "evidenceLabel": "Хто тобі розповів, або який документ ти знайшов?",
      "evidenceNeeded": "Напиши, хто розповів або який документ ти знайшов, щоб дерево пам’ятало, звідки це відомо.",
      "confirmFamily": "Підтверджено родиною",
      "confirmDoc": "Підтверджено документом",
      "notMatch": "Не збігається",
      "reopen": "Відкрити знову",
      "noteTitle": "Я чув дещо в родині",
      "noteLabel": "Що ти чув? (наприклад: «дідусь нібито приїхав із Біхора в 30-х роках»)",
      "add": "Додати слід",
      "readOnly": "Змінювати сліди можуть лише ті, хто може редагувати дерево."
    },
    "ciorne": {
      "text": "Запиши людину, про яку дізнався. Вона лишається чернеткою, доки не натиснеш «Додати до дерева». Якщо її ще не підтверджено, у картці з’явиться позначка «для перевірки».",
      "form": "Я дізнався про людину",
      "anchor": "Поруч із ким?",
      "kind": "Ким доводиться?",
      "kinds": {
        "father": "батько",
        "mother": "мати",
        "child": "дитина",
        "spouse": "чоловік або дружина",
        "sibling": "брат або сестра"
      },
      "given": "Ім’я",
      "surname": "Прізвище",
      "birthSurname": "Дівоче прізвище, якщо знаєш",
      "birth": "Рік або дата народження",
      "birthPlace": "Місце народження",
      "sex": "Стать",
      "sexM": "чоловік",
      "sexF": "жінка",
      "sexU": "не знаю",
      "living": "Живий",
      "heard": "Звідки ти знаєш? (хто сказав, який документ)",
      "save": "Зберегти як чернетку",
      "drafts": "Чернетки",
      "noDrafts": "Чернеток ще немає. Заповни форму вище, коли дізнаєшся про когось.",
      "line": "{name}: {kind} для {anchor}",
      "addTree": "Додати до дерева",
      "addUnchecked": "Додати як «для перевірки»",
      "added": "{name} тепер у дереві.",
      "inTree": "У дереві",
      "seeProfile": "Переглянути картку",
      "seeTree": "Переглянути в дереві",
      "room": "Вільні місця в дереві в безкоштовний період: {left} з {cap}.",
      "full": "Дерево досягло межі безкоштовного періоду ({cap} людей). З планом можна додавати далі.",
      "errorDraft": "Чернетку не збережено: напиши принаймні ім’я й обери, поруч із ким вона стоїть.",
      "errorAdd": "Не вдалося додати: {msg}",
      "badge": "для перевірки",
      "badgeText": "Деякі дані про цю людину походять зі сліду, який ще не підтверджено. Підтверди його в помічнику, коли знатимеш напевно."
    },
    "welcome": {
      "title": "Помічник дерева",
      "text": "Допомагає крок за кроком: чого ще бракує, про що запитати родину і звідки походить ваше прізвище.",
      "button": "Відкрити помічника"
    }
  }
};

export const srAsistent: Pick<A, "Asistent"> = {
  "Asistent": {
    "label": "Asistent za stablo",
    "title": "Hajde da razgranamo stablo, korak po korak",
    "intro": "Počinjemo od onoga što znaš. Ono što ne znaš postaje pitanje za porodicu, a ne nagađanje: ništa ne ulazi u stablo bez tvoje potvrde.",
    "stepOf": "Korak {n} od {total}",
    "back": "Nazad",
    "next": "Dalje",
    "seeTree": "Pogledaj stablo",
    "steps": {
      "s1": "Počinjem od onoga što znam",
      "s2": "Prezime i mesto",
      "s3": "Tragovi za proveru",
      "s4": "Dodajem u stablo"
    },
    "who": {
      "title": "Ko si ti u stablu?",
      "text": "Izaberi sebe sa spiska. Asistent ide od tebe ka roditeljima, babama i dedama, pradedama i prababama."
    },
    "rel": {
      "eu": "ti",
      "f": "tvoj otac",
      "m": "tvoja majka",
      "ff": "deda po ocu",
      "fm": "baba po ocu",
      "mf": "deda po majci",
      "mm": "baba po majci",
      "s3": "{sex, select, M {pradeda} other {prababa}} po {side, select, tata {ocu} other {majci}}"
    },
    "gen": {
      "g0": "Ti",
      "g1": "Roditelji",
      "g2": "Babe i dede",
      "g3": "Pradede i prababe"
    },
    "s1": {
      "text": "Evo šta još nedostaje do pradedova. Popuni ono što znaš; za ostalo pitaj nekoga iz porodice.",
      "done": "Popunio si sve što asistent može da proveri do pradedova. Pređi na prezime i mesto loze.",
      "missing": {
        "an": "godina rođenja",
        "loc": "mesto rođenja",
        "numeFata": "devojačko prezime"
      },
      "missingList": "Nedostaje: {list}",
      "noParent": "Nedostaje {sex, select, M {otac} F {majka} other {oba roditelja}} za {name} ({rel}).",
      "complete": "Popuniću sada",
      "ask": "Ne znam, pitaću nekoga",
      "askWho": "Ko bi mogao da zna: <b>{name}</b>, najstarija živa osoba u stablu.",
      "askNobody": "Pitaj najstariju osobu u porodici: babu ili dedu, tetku, ujaka ili strica."
    },
    "interview": {
      "title": "List za razgovor",
      "text": "Pitanja za starijeg rođaka, sastavljena od onoga što nedostaje u stablu. Odštampaj ih ili stavi telefon na sto i snimi odgovore.",
      "q": {
        "an": "Koje godine je rođen/rođena {name} ({rel})?",
        "loc": "U kom selu ili gradu je rođen/rođena {name} ({rel})?",
        "numeFata": "Kako se zvala {name} ({rel}) pre udaje?",
        "parinte": "Kako {sex, select, M {se zvao otac} F {se zvala majka} other {su se zvali roditelji}} za {name} ({rel})? Znate li kada i gde su rođeni?"
      },
      "general": {
        "g1": "Šta se u porodici pričalo o našem prezimenu i odakle potiče?",
        "g2": "Iz kog sela su bili babe i dede i pradede, i zašto su se odselili?",
        "g3": "Gde se čuvaju stari papiri, fotografije ili porodična pisma?"
      },
      "print": "Odštampaj list",
      "pdf": "Preuzmi list (PDF)",
      "pdfHint": "U prozoru koji se otvori izaberi „Sačuvaj kao PDF” ili odmah odštampaj.",
      "pdfPlan": "List za razgovor kao PDF uključen je u planove Porodica i Premium.",
      "pdfUpgrade": "Pogledaj planove",
      "record": "Snimi odgovore: {name}",
      "tip": "Sećanja rođaka su dragocena, ali sećanje može da prevari. Zapiši i ko ti je šta ispričao."
    },
    "s2": {
      "text": "Odakle potiče prezime i koje su matične knjige postojale u mestu porekla. Sve dolazi sa proverenih stranica sajta; kad ne znamo, kažemo.",
      "focus": "Na kojoj lozi radiš?",
      "focusTata": "Loza tvog oca",
      "focusMama": "Loza tvoje majke",
      "spitaNote": "Loza prati prezime od oca na sina.",
      "names": "Prezimena loze",
      "married": "Prezimena koja su došla brakom",
      "noNames": "Još ne znamo prezimena ove loze. Vrati se na korak 1 i popuni roditelje, babe i dede.",
      "variants": "Varijante: {list}",
      "tips": "Šta da tražiš",
      "namePage": "Stranica prezimena {name}",
      "sameName": "Isto prezime ne znači istu porodicu: mnoga prezimena su nastala odvojeno u različitim selima.",
      "unknown": "Još nemamo provereno objašnjenje za prezime {name}. Ne nagađamo: zabeležili smo ga da bismo ga sami napisali.",
      "suffix": {
        "escu": "Okvirno: nastavak „-escu” obično pokazuje da je porodica dobila ime po pretku („Popini”, Popescu). Ne govori ništa sigurno o tvojoj porodici.",
        "eanu": "Okvirno: nastavak „-eanu” ili „-anu” obično pokazuje odakle je porodica došla (Munteanu, iz planina). Ne govori ništa sigurno o tvojoj porodici.",
        "ovici": "Okvirno: nastavak „-ovici” ili „-evici” znači „sin od” i češći je u Moldaviji, Bukovini i Banatu. Ne govori ništa sigurno o tvojoj porodici."
      },
      "orientativ": "okvirno",
      "verified": "sa proverenog spiska",
      "roOnly": "Za sada je objašnjenje samo na rumunskom."
    },
    "place": {
      "title": "Mesto loze",
      "from": "{name} ({rel}) je rođen/rođena u mestu {place}.",
      "region": "Istorijska oblast: {regions}.",
      "county": "Stranica okruga {county}",
      "noPlace": "Još ne znamo odakle potiče ova loza. Mesto rođenja najstarijeg pretka je najbolje mesto za početak.",
      "unresolved": "Nismo pronašli „{place}” na mapi. Proveri pisanje na kartici: sa imenom sela i okruga lakše je.",
      "abroad": "Mesto je van Rumunije: traži matične knjige i u toj zemlji, a za porodicu pre odlaska — njeno selo u Rumuniji.",
      "records": "Koje su matične knjige tamo postojale",
      "expectations": "Realna očekivanja: mnoge stare rumunske matične knjige nisu na internetu. Obično se traže od okružne službe Nacionalnog arhiva, opštine ili parohije. Izvori na internetu uglavnom pomažu da saznaš gde da pitaš.",
      "sources": "Besplatni javni izvori",
      "guides": "Korisni vodiči"
    },
    "piste": {
      "text": "Trag je nešto što treba saznati ili proveriti, a ne činjenica. Ostaje „za proveru” dok ga ne potvrdi neko iz porodice ili dokument.",
      "suggestions": "Predlozi iz stabla",
      "sugParent": "Saznaj {kind, select, father {ko je bio otac} mother {ko je bila majka} other {ko su bili roditelji}} za {name} ({rel}).",
      "sugDate": "Saznaj {list} za {name} ({rel}).",
      "sugSource": "Traži u {source}: prezimena {names}, {place}.",
      "follow": "Pratim",
      "found": "Saznao sam",
      "openSource": "Otvori izvor",
      "mine": "Tragovi porodice",
      "none": "Još ne pratiš nijedan trag. Izaberi predlog ili zapiši šta si čuo u porodici.",
      "status": {
        "deVerificat": "Za proveru",
        "confirmatFamilie": "Potvrdila porodica",
        "confirmatDocument": "Potvrđeno dokumentom",
        "nuSePotriveste": "Ne poklapa se"
      },
      "evidence": "Dokaz: {text}",
      "evidenceLabel": "Ko ti je rekao, ili koji si dokument našao?",
      "evidenceNeeded": "Napiši ko ti je rekao ili koji si dokument našao, da stablo pamti odakle se to zna.",
      "confirmFamily": "Potvrdila porodica",
      "confirmDoc": "Potvrđeno dokumentom",
      "notMatch": "Ne poklapa se",
      "reopen": "Ponovo otvori",
      "noteTitle": "Čuo sam nešto u porodici",
      "noteLabel": "Šta si čuo? (na primer: „deda je navodno došao iz Bihora tridesetih godina”)",
      "add": "Dodaj trag",
      "readOnly": "Tragove menjaju samo oni koji mogu da uređuju stablo."
    },
    "ciorne": {
      "text": "Zapiši osobu za koju si saznao. Ostaje nacrt dok ne pritisneš „Dodaj u stablo”. Ako još nije potvrđena, na kartici dobija oznaku „za proveru”.",
      "form": "Saznao sam za jednu osobu",
      "anchor": "Pored koga?",
      "kind": "Kakav je odnos?",
      "kinds": {
        "father": "otac",
        "mother": "majka",
        "child": "dete",
        "spouse": "muž ili žena",
        "sibling": "brat ili sestra"
      },
      "given": "Ime",
      "surname": "Prezime",
      "birthSurname": "Devojačko prezime, ako ga znaš",
      "birth": "Godina ili datum rođenja",
      "birthPlace": "Mesto rođenja",
      "sex": "Je",
      "sexM": "muškarac",
      "sexF": "žena",
      "sexU": "ne znam",
      "living": "Živ je",
      "heard": "Kako znaš? (ko je rekao, koji dokument)",
      "save": "Sačuvaj kao nacrt",
      "drafts": "Nacrti",
      "noDrafts": "Još nemaš nacrte. Popuni obrazac iznad kad saznaš za nekoga.",
      "line": "{name}: {kind} za {anchor}",
      "addTree": "Dodaj u stablo",
      "addUnchecked": "Dodaj kao „za proveru”",
      "added": "{name} je sada u stablu.",
      "inTree": "U stablu",
      "seeProfile": "Pogledaj karticu",
      "seeTree": "Pogledaj u stablu",
      "room": "Slobodna mesta u stablu u besplatnom periodu: {left} od {cap}.",
      "full": "Stablo je stiglo do granice besplatnog perioda ({cap} osoba). Sa planom možeš da dodaješ dalje.",
      "errorDraft": "Nacrt nije sačuvan: napiši bar ime i izaberi pored koga ide.",
      "errorAdd": "Dodavanje nije uspelo: {msg}",
      "badge": "za proveru",
      "badgeText": "Neki podaci o ovoj osobi potiču iz traga koji još nije potvrđen. Potvrdi ga u asistentu kad budeš siguran."
    },
    "welcome": {
      "title": "Asistent za stablo",
      "text": "Pomaže ti korak po korak: šta još nedostaje, šta da pitaš porodicu i odakle potiče vaše prezime.",
      "button": "Otvori asistenta"
    }
  }
};

export const bgAsistent: Pick<A, "Asistent"> = {
  "Asistent": {
    "label": "Асистент за дървото",
    "title": "Да разклоним дървото, стъпка по стъпка",
    "intro": "Започваме от това, което знаеш. Това, което не знаеш, става въпрос към семейството, а не догадка: нищо не влиза в дървото без твое потвърждение.",
    "stepOf": "Стъпка {n} от {total}",
    "back": "Назад",
    "next": "Напред",
    "seeTree": "Виж дървото",
    "steps": {
      "s1": "Започвам от това, което знам",
      "s2": "Фамилията и мястото",
      "s3": "Следи за проверка",
      "s4": "Добавям в дървото"
    },
    "who": {
      "title": "Кой си ти в дървото?",
      "text": "Избери себе си от списъка. Асистентът тръгва от теб към родителите, бабите и дядовците, прабабите и прадядовците ти."
    },
    "rel": {
      "eu": "ти",
      "f": "баща ти",
      "m": "майка ти",
      "ff": "дядото по бащина линия",
      "fm": "бабата по бащина линия",
      "mf": "дядото по майчина линия",
      "mm": "бабата по майчина линия",
      "s3": "{sex, select, M {прадядото} other {прабабата}} по {side, select, tata {бащина} other {майчина}} линия"
    },
    "gen": {
      "g0": "Ти",
      "g1": "Родителите",
      "g2": "Бабите и дядовците",
      "g3": "Прабабите и прадядовците"
    },
    "s1": {
      "text": "Ето какво още липсва до прадядовците. Попълни каквото знаеш; за останалото попитай някого от семейството.",
      "done": "Попълни всичко, което асистентът може да провери до прадядовците. Продължи към фамилията и мястото на рода.",
      "missing": {
        "an": "годината на раждане",
        "loc": "мястото на раждане",
        "numeFata": "моминското име"
      },
      "missingList": "Липсва: {list}",
      "noParent": "Липсва {sex, select, M {бащата} F {майката} other {и двамата родители}} на {name} ({rel}).",
      "complete": "Попълвам сега",
      "ask": "Не знам, ще попитам някого",
      "askWho": "Кой може да знае: <b>{name}</b>, най-възрастният жив човек в дървото.",
      "askNobody": "Попитай най-възрастния в семейството: баба или дядо, леля, чичо."
    },
    "interview": {
      "title": "Лист за разговор",
      "text": "Въпроси към по-възрастен роднина, съставени от това, което липсва в дървото. Разпечатай ги или сложи телефона на масата и запиши отговорите.",
      "q": {
        "an": "През коя година е роден/родена {name} ({rel})?",
        "loc": "В кое село или град е роден/родена {name} ({rel})?",
        "numeFata": "Как се е казвала {name} ({rel}) преди да се омъжи?",
        "parinte": "Как {sex, select, M {се е казвал бащата} F {се е казвала майката} other {са се казвали родителите}} на {name} ({rel})? Знаете ли кога и къде са родени?"
      },
      "general": {
        "g1": "Какво се разказваше в семейството за фамилията ни и откъде идва?",
        "g2": "От кое село са били бабите и дядовците и прадядовците и защо са се преместили?",
        "g3": "Къде се пазят старите документи, снимки или семейни писма?"
      },
      "print": "Разпечатай листа",
      "pdf": "Изтегли листа (PDF)",
      "pdfHint": "В прозореца, който се отваря, избери „Запази като PDF“ или разпечатай директно.",
      "pdfPlan": "Листът за разговор като PDF е включен в плановете Семейство и Премиум.",
      "pdfUpgrade": "Виж плановете",
      "record": "Запиши отговорите на {name}",
      "tip": "Спомените на роднините са ценни, но паметта може да греши. Записвай и кой какво ти е казал."
    },
    "s2": {
      "text": "Откъде идва фамилията и какви регистри е имало в мястото на произхода. Всичко идва от проверените страници на сайта; когато не знаем, го казваме.",
      "focus": "Върху кой род работиш?",
      "focusTata": "Родът на баща ти",
      "focusMama": "Родът на майка ти",
      "spitaNote": "Родът следва фамилията от баща на син.",
      "names": "Фамилиите в рода",
      "married": "Фамилии, дошли чрез брак",
      "noNames": "Още не знаем фамилиите в този род. Върни се на стъпка 1 и попълни родителите, бабите и дядовците.",
      "variants": "Варианти: {list}",
      "tips": "Какво да търсиш",
      "namePage": "Страницата на фамилията {name}",
      "sameName": "Една и съща фамилия не значи едно и също семейство: много фамилии са възникнали отделно в различни села.",
      "unknown": "Още нямаме проверено обяснение за фамилията {name}. Не гадаем: записахме я, за да го напишем сами.",
      "suffix": {
        "escu": "Ориентировъчно: окончанието „-escu“ обикновено показва, че семейството е получило името си от предък („тези на Popa“, Popescu). То не казва нищо сигурно за твоето семейство.",
        "eanu": "Ориентировъчно: окончанието „-eanu“ или „-anu“ обикновено показва откъде е дошло семейството (Munteanu, от планината). То не казва нищо сигурно за твоето семейство.",
        "ovici": "Ориентировъчно: окончанието „-ovici“ или „-evici“ значи „син на“ и е по-често в Молдова, Буковина и Банат. То не казва нищо сигурно за твоето семейство."
      },
      "orientativ": "ориентировъчно",
      "verified": "от проверения списък",
      "roOnly": "Засега обяснението е само на румънски."
    },
    "place": {
      "title": "Мястото на рода",
      "from": "{name} ({rel}) е роден/родена в {place}.",
      "region": "Историческа област: {regions}.",
      "county": "Страницата на окръг {county}",
      "noPlace": "Още не знаем откъде идва този род. Мястото на раждане на най-стария предък е най-доброто място за начало.",
      "unresolved": "Не намерихме „{place}“ на картата. Провери изписването в картичката: с името на селото и окръга е по-лесно.",
      "abroad": "Мястото е извън Румъния: търси регистри и в онази държава, а за семейството преди заминаването — селото му в Румъния.",
      "records": "Какви регистри е имало там",
      "expectations": "Реалистични очаквания: много стари румънски регистри не са онлайн. Обикновено се искат от окръжната служба на Националния архив, кметството или енорията. Онлайн източниците помагат най-вече да разбереш къде да питаш.",
      "sources": "Безплатни публични източници",
      "guides": "Полезни ръководства"
    },
    "piste": {
      "text": "Следата е нещо, което трябва да се разбере или провери, а не факт. Остава „за проверка“, докато някой от семейството или документ не я потвърди.",
      "suggestions": "Предложения от дървото",
      "sugParent": "Разбери {kind, select, father {кой е бил бащата} mother {коя е била майката} other {кои са били родителите}} на {name} ({rel}).",
      "sugDate": "Разбери {list} на {name} ({rel}).",
      "sugSource": "Търси в {source}: фамилиите {names}, {place}.",
      "follow": "Следя това",
      "found": "Разбрах",
      "openSource": "Отвори източника",
      "mine": "Следите на семейството",
      "none": "Още не следиш нито една следа. Избери предложение или запиши какво си чул в семейството.",
      "status": {
        "deVerificat": "За проверка",
        "confirmatFamilie": "Потвърдено от семейството",
        "confirmatDocument": "Потвърдено с документ",
        "nuSePotriveste": "Не съвпада"
      },
      "evidence": "Доказателство: {text}",
      "evidenceLabel": "Кой ти каза, или какъв документ намери?",
      "evidenceNeeded": "Напиши кой ти каза или какъв документ намери, за да помни дървото откъде се знае.",
      "confirmFamily": "Потвърдено от семейството",
      "confirmDoc": "Потвърдено с документ",
      "notMatch": "Не съвпада",
      "reopen": "Отвори отново",
      "noteTitle": "Чух нещо в семейството",
      "noteLabel": "Какво чу? (например: „дядо уж дошъл от Бихор през 30-те години“)",
      "add": "Добави следата",
      "readOnly": "Следите се променят само от хората, които могат да редактират дървото."
    },
    "ciorne": {
      "text": "Запиши човека, за когото разбра. Остава чернова, докато не натиснеш „Добави в дървото“. Ако още не е потвърден, в картичката му се появява знакът „за проверка“.",
      "form": "Разбрах за човек",
      "anchor": "До кого?",
      "kind": "Каква е връзката?",
      "kinds": {
        "father": "бащата",
        "mother": "майката",
        "child": "детето",
        "spouse": "съпругът или съпругата",
        "sibling": "братът или сестрата"
      },
      "given": "Име",
      "surname": "Фамилия",
      "birthSurname": "Моминско име, ако го знаеш",
      "birth": "Година или дата на раждане",
      "birthPlace": "Място на раждане",
      "sex": "Е",
      "sexM": "мъж",
      "sexF": "жена",
      "sexU": "не знам",
      "living": "Жив е",
      "heard": "Откъде знаеш? (кой каза, какъв документ)",
      "save": "Запази като чернова",
      "drafts": "Чернови",
      "noDrafts": "Още нямаш чернови. Попълни формуляра по-горе, когато разбереш за някого.",
      "line": "{name}: {kind} на {anchor}",
      "addTree": "Добави в дървото",
      "addUnchecked": "Добави като „за проверка“",
      "added": "{name} вече е в дървото.",
      "inTree": "В дървото",
      "seeProfile": "Виж картичката",
      "seeTree": "Виж в дървото",
      "room": "Свободни места в дървото в безплатния период: {left} от {cap}.",
      "full": "Дървото стигна границата на безплатния период ({cap} души). С план можеш да продължиш да добавяш.",
      "errorDraft": "Черновата не беше запазена: напиши поне името и избери до кого стои.",
      "errorAdd": "Не успяхме да добавим: {msg}",
      "badge": "за проверка",
      "badgeText": "Някои данни за този човек идват от следа, която още не е потвърдена. Потвърди я в асистента, когато си сигурен."
    },
    "welcome": {
      "title": "Асистент за дървото",
      "text": "Помага ти стъпка по стъпка: какво още липсва, какво да попиташ в семейството и откъде идва фамилията ви.",
      "button": "Отвори асистента"
    }
  }
};

export const trAsistent: Pick<A, "Asistent"> = {
  "Asistent": {
    "label": "Ağaç asistanı",
    "title": "Ağacı adım adım büyütelim",
    "intro": "Bildiklerinden başlıyoruz. Bilmediğin şey bir tahmin değil, aileye sorulacak bir soru olur: senin onayın olmadan ağaca hiçbir şey girmez.",
    "stepOf": "Adım {n} / {total}",
    "back": "Geri",
    "next": "İleri",
    "seeTree": "Ağacı gör",
    "steps": {
      "s1": "Bildiklerimle başlıyorum",
      "s2": "Soyadı ve yer",
      "s3": "Doğrulanacak ipuçları",
      "s4": "Ağaca ekliyorum"
    },
    "who": {
      "title": "Ağaçta sen kimsin?",
      "text": "Listeden kendini seç. Asistan senden başlayarak annene babana, büyükannelerine büyükbabalarına ve onların anne babalarına gider."
    },
    "rel": {
      "eu": "sen",
      "f": "baban",
      "m": "annen",
      "ff": "baba tarafından deden",
      "fm": "baba tarafından büyükannen",
      "mf": "anne tarafından deden",
      "mm": "anne tarafından büyükannen",
      "s3": "{side, select, tata {baba} other {anne}} tarafından {sex, select, M {büyük deden} other {büyük ninen}}"
    },
    "gen": {
      "g0": "Sen",
      "g1": "Anne baba",
      "g2": "Büyükanneler ve büyükbabalar",
      "g3": "Büyük dedeler ve nineler"
    },
    "s1": {
      "text": "Büyük dedelere kadar hâlâ eksik olanlar bunlar. Bildiklerini doldur; geri kalanı aileden birine sor.",
      "done": "Asistanın büyük dedelere kadar kontrol edebildiği her şeyi doldurdun. Soyun adına ve yerine geç.",
      "missing": {
        "an": "doğum yılı",
        "loc": "doğum yeri",
        "numeFata": "kızlık soyadı"
      },
      "missingList": "Eksik: {list}",
      "noParent": "{name} ({rel}) için {sex, select, M {baba} F {anne} other {anne ve baba}} eksik.",
      "complete": "Şimdi dolduruyorum",
      "ask": "Bilmiyorum, birine soracağım",
      "askWho": "Kim bilebilir: <b>{name}</b>, ağaçta hayatta olan en yaşlı kişi.",
      "askNobody": "Ailenin en yaşlısına sor: bir büyükanneye ya da büyükbabaya, bir teyzeye, bir amcaya."
    },
    "interview": {
      "title": "Görüşme sayfası",
      "text": "Ağaçta eksik olanlardan yazılmış, yaşlı bir akrabaya sorulacak sorular. Yazdır ya da telefonu masaya koyup cevapları kaydet.",
      "q": {
        "an": "{name} ({rel}) hangi yıl doğdu?",
        "loc": "{name} ({rel}) hangi köyde ya da şehirde doğdu?",
        "numeFata": "{name} ({rel}) evlenmeden önce hangi soyadını taşıyordu?",
        "parinte": "{name} ({rel}) için {sex, select, M {babanın adı neydi} F {annenin adı neydi} other {anne ve babanın adları neydi}}? Ne zaman ve nerede doğduklarını biliyor musunuz?"
      },
      "general": {
        "g1": "Ailede soyadımız ve nereden geldiği hakkında ne anlatılırdı?",
        "g2": "Büyükanneler, büyükbabalar ve onların anne babaları hangi köydendi, neden taşındılar?",
        "g3": "Eski belgeler, fotoğraflar ya da aile mektupları nerede saklanıyor?"
      },
      "print": "Sayfayı yazdır",
      "pdf": "Sayfayı indir (PDF)",
      "pdfHint": "Açılan pencerede “PDF olarak kaydet”i seç ya da doğrudan yazdır.",
      "pdfPlan": "PDF olarak görüşme sayfası Aile ve Premium planlarına dahildir.",
      "pdfUpgrade": "Planları gör",
      "record": "{name} cevaplarını kaydet",
      "tip": "Akrabaların anıları değerlidir ama hafıza yanılabilir. Her şeyi kimin anlattığını da not et."
    },
    "s2": {
      "text": "Soyadının nereden geldiği ve köken yerinde hangi kayıtların bulunduğu. Her şey sitenin kontrol edilmiş sayfalarından gelir; bilmediğimizde bunu söyleriz.",
      "focus": "Hangi soy üzerinde çalışıyorsun?",
      "focusTata": "Babanın soyu",
      "focusMama": "Annenin soyu",
      "spitaNote": "Bir soy, soyadını babadan oğula izler.",
      "names": "Soydaki soyadları",
      "married": "Evlilikle gelen soyadları",
      "noNames": "Bu soyun soyadlarını henüz bilmiyoruz. 1. adıma dön ve anne babayı, büyükanne ve büyükbabaları doldur.",
      "variants": "Varyantlar: {list}",
      "tips": "Neye bakmalı",
      "namePage": "{name} soyadı sayfası",
      "sameName": "Aynı soyadı aynı aile demek değildir: birçok soyadı farklı köylerde birbirinden bağımsız ortaya çıktı.",
      "unknown": "{name} soyadı için henüz kontrol edilmiş bir açıklamamız yok. Tahmin etmiyoruz: kendimiz yazmak için not aldık.",
      "suffix": {
        "escu": "Yaklaşık olarak: “-escu” eki genellikle ailenin bir atadan ad aldığını gösterir (“Popa’nınkiler”, Popescu). Ailen hakkında kesin bir şey söylemez.",
        "eanu": "Yaklaşık olarak: “-eanu” ya da “-anu” eki genellikle ailenin nereden geldiğini gösterir (Munteanu, dağdan gelen). Ailen hakkında kesin bir şey söylemez.",
        "ovici": "Yaklaşık olarak: “-ovici” ya da “-evici” eki “oğlu” anlamına gelir ve Moldova, Bukovina ve Banat’ta daha sık görülür. Ailen hakkında kesin bir şey söylemez."
      },
      "orientativ": "yaklaşık",
      "verified": "kontrol edilmiş listeden",
      "roOnly": "Şimdilik açıklama yalnızca Rumence."
    },
    "place": {
      "title": "Soyun yeri",
      "from": "{name} ({rel}) {place} yerinde doğdu.",
      "region": "Tarihî bölge: {regions}.",
      "county": "{county} ili sayfası",
      "noPlace": "Bu soyun nereden geldiğini henüz bilmiyoruz. En eski atanın doğum yeri başlamak için en iyi yerdir.",
      "unresolved": "Haritada “{place}” bulunamadı. Kişi kartındaki yazımı kontrol et: köy ve il adıyla bulmak daha kolay.",
      "abroad": "Yer Romanya dışında: o ülkede de kayıt ara; ayrılmadan önceki aile için de Romanya’daki köyüne bak.",
      "records": "Orada hangi kayıtlar vardı",
      "expectations": "Gerçekçi beklentiler: eski Rumen kayıtlarının çoğu internette değil. Genellikle Ulusal Arşivlerin il müdürlüğünden, belediyeden ya da kiliseden istenir. İnternetteki kaynaklar çoğunlukla nereye sorman gerektiğini bulmana yardım eder.",
      "sources": "Ücretsiz kamu kaynakları",
      "guides": "Yararlı rehberler"
    },
    "piste": {
      "text": "İpucu, öğrenilmesi ya da doğrulanması gereken bir şeydir, bir gerçek değildir. Aileden biri ya da bir belge doğrulayana kadar “doğrulanacak” olarak kalır.",
      "suggestions": "Ağaçtan öneriler",
      "sugParent": "{name} ({rel}) için {kind, select, father {babanın kim olduğunu} mother {annenin kim olduğunu} other {anne babanın kim olduğunu}} öğren.",
      "sugDate": "{name} ({rel}) için {list} bilgisini öğren.",
      "sugSource": "{source} içinde ara: {names} soyadları, {place}.",
      "follow": "Takip ediyorum",
      "found": "Öğrendim",
      "openSource": "Kaynağı aç",
      "mine": "Ailenin ipuçları",
      "none": "Henüz hiçbir ipucunu takip etmiyorsun. Bir öneri seç ya da ailede duyduğunu yaz.",
      "status": {
        "deVerificat": "Doğrulanacak",
        "confirmatFamilie": "Aile doğruladı",
        "confirmatDocument": "Bir belge doğruladı",
        "nuSePotriveste": "Uymuyor"
      },
      "evidence": "Kanıt: {text}",
      "evidenceLabel": "Sana kim anlattı, ya da hangi belgeyi buldun?",
      "evidenceNeeded": "Kimin anlattığını ya da hangi belgeyi bulduğunu yaz, böylece ağaç bunun nereden bilindiğini saklar.",
      "confirmFamily": "Aile doğruladı",
      "confirmDoc": "Bir belge doğruladı",
      "notMatch": "Uymuyor",
      "reopen": "Yeniden aç",
      "noteTitle": "Ailede bir şey duydum",
      "noteLabel": "Ne duydun? (örneğin: “dedemin 30’larda Bihor’dan geldiği söylenir”)",
      "add": "İpucunu ekle",
      "readOnly": "İpuçlarını yalnızca ağacı düzenleyebilenler değiştirebilir."
    },
    "ciorne": {
      "text": "Öğrendiğin kişiyi yaz. “Ağaca ekle”ye basana kadar taslak olarak kalır. Henüz doğrulanmadıysa kartında “doğrulanacak” işareti olur.",
      "form": "Bir kişiyi öğrendim",
      "anchor": "Kimin yanına?",
      "kind": "Yakınlığı ne?",
      "kinds": {
        "father": "baba",
        "mother": "anne",
        "child": "çocuk",
        "spouse": "eş",
        "sibling": "kardeş"
      },
      "given": "Ad",
      "surname": "Soyadı",
      "birthSurname": "Kızlık soyadı, biliyorsan",
      "birth": "Doğum yılı ya da tarihi",
      "birthPlace": "Doğum yeri",
      "sex": "Cinsiyet",
      "sexM": "erkek",
      "sexF": "kadın",
      "sexU": "bilmiyorum",
      "living": "Hayatta",
      "heard": "Nereden biliyorsun? (kim söyledi, hangi belge)",
      "save": "Taslak olarak sakla",
      "drafts": "Taslaklar",
      "noDrafts": "Henüz taslağın yok. Birini öğrendiğinde yukarıdaki formu doldur.",
      "line": "{name}: {anchor} kişisinin {kind}",
      "addTree": "Ağaca ekle",
      "addUnchecked": "“Doğrulanacak” olarak ekle",
      "added": "{name} artık ağaçta.",
      "inTree": "Ağaçta",
      "seeProfile": "Kartı gör",
      "seeTree": "Ağaçta gör",
      "room": "Ücretsiz dönemde ağaçtaki boş yerler: {left} / {cap}.",
      "full": "Ağaç ücretsiz dönem sınırına ulaştı ({cap} kişi). Bir planla eklemeye devam edebilirsin.",
      "errorDraft": "Taslak kaydedilmedi: en azından adı yaz ve kimin yanına geleceğini seç.",
      "errorAdd": "Eklenemedi: {msg}",
      "badge": "doğrulanacak",
      "badgeText": "Bu kişiyle ilgili bazı bilgiler henüz doğrulanmamış bir ipucundan geliyor. Emin olduğunda asistanda doğrula."
    },
    "welcome": {
      "title": "Ağaç asistanı",
      "text": "Sana adım adım yardım eder: neyin eksik olduğu, ailene ne sorabileceğin ve soyadınızın nereden geldiği.",
      "button": "Asistanı aç"
    }
  }
};
