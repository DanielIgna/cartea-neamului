import type { Widen } from "../types";
import type { roAsistent } from "./ro";

type A = Widen<typeof roAsistent>;

/** Asistentul arborelui (03.12.2026), în engleză. Celelalte limbi îl primesc la lansare; până atunci îl văd în engleză. */
export const enGBAsistent: A = {
  Asistent: {
    label: "Tree assistant",
    title: "Let’s grow your tree, step by step",
    intro: "We start from what you know. What you don’t know becomes a question for your family, not a guess: nothing goes into the tree until you confirm it.",
    beta: "Trial version, visible to administrators only.",
    stepOf: "Step {n} of {total}",
    back: "Back",
    next: "Next",
    seeTree: "See the tree",
    steps: {
      s1: "I start with what I know",
      s2: "The name and the place",
      s3: "Leads to check",
      s4: "Add to the tree",
    },
    who: {
      title: "Who are you in the tree?",
      text: "Pick yourself from the list. The assistant goes from you to your parents, grandparents and great-grandparents.",
    },
    rel: {
      eu: "you",
      f: "your father",
      m: "your mother",
      ff: "your father’s father",
      fm: "your father’s mother",
      mf: "your mother’s father",
      mm: "your mother’s mother",
      s3: "{sex, select, M {great-grandfather} other {great-grandmother}} on your {side, select, tata {father’s} other {mother’s}} side",
    },
    gen: { g0: "You", g1: "Parents", g2: "Grandparents", g3: "Great-grandparents" },
    s1: {
      text: "Here is what is still missing, up to your great-grandparents. Fill in what you know; for the rest, ask someone in the family.",
      done: "You have filled in everything the assistant can check up to your great-grandparents. Go on to the name and the place of your line.",
      missing: { an: "year of birth", loc: "place of birth", numeFata: "maiden name" },
      missingList: "Missing: {list}",
      noParent: "{sex, select, M {The father} F {The mother} other {Both parents}} of {name} ({rel}) {sex, select, M {is} F {is} other {are}} missing.",
      complete: "Fill in now",
      ask: "I don’t know, I’ll ask someone",
      askWho: "Who might know: <b>{name}</b>, the oldest living person in the tree.",
      askNobody: "Ask the oldest person in the family: a grandparent, an aunt, an uncle.",
    },
    interview: {
      title: "Interview sheet",
      text: "Questions for an older relative, written from the gaps in your tree. Print them, or put your phone on the table and record the answers.",
      q: {
        an: "In what year was {name} ({rel}) born?",
        loc: "In which village or town was {name} ({rel}) born?",
        numeFata: "What was {name}’s ({rel}) name before marriage?",
        parinte: "What {sex, select, M {was the name of the father} F {was the name of the mother} other {were the names of the parents}} of {name} ({rel})? Do you know when and where they were born?",
      },
      general: {
        g1: "What did the family say about our surname and where it comes from?",
        g2: "Which village did the grandparents and great-grandparents come from, and why did they move?",
        g3: "Where are old documents, photos or family letters kept?",
      },
      print: "Print the sheet",
      record: "Record {name}’s answers",
      tip: "Relatives’ memories are precious, but memory can be wrong. Write down who told you each thing.",
    },
    s2: {
      text: "Where the name comes from and which records existed in the place of origin. Everything comes from the site’s checked pages; where we don’t know, we say so.",
      focus: "Which line are you working on?",
      focusTata: "Your father’s line",
      focusMama: "Your mother’s line",
      spitaNote: "A line follows the surname from father to son.",
      names: "Names on this line",
      married: "Names that came in by marriage",
      noNames: "We don’t know the names on this line yet. Go back to step 1 and fill in the parents and grandparents.",
      variants: "Variants: {list}",
      tips: "What to look for",
      namePage: "The {name} surname page",
      sameName: "The same name doesn’t mean the same family: many names appeared independently in different villages.",
      unknown: "We don’t have a checked explanation for the name {name} yet. We don’t guess: we’ve noted it so we can write it ourselves.",
      suffix: {
        escu: "Approximate: the ending “-escu” usually shows the family was named after an ancestor (“Popa’s people”, Popescu). It says nothing certain about your family.",
        eanu: "Approximate: the ending “-eanu” or “-anu” usually shows where the family came from (Munteanu, from the mountains). It says nothing certain about your family.",
        ovici: "Approximate: the ending “-ovici” or “-evici” means “son of” and is more common in Moldavia, Bukovina and Banat. It says nothing certain about your family.",
      },
      orientativ: "approximate",
      verified: "from the checked list",
      roOnly: "For now, the explanation is in Romanian only.",
    },
    place: {
      title: "Where the line comes from",
      from: "{name} ({rel}) was born in {place}.",
      region: "Historical region: {regions}.",
      county: "{county} county page",
      noPlace: "We don’t know yet where this line comes from. The birthplace of the oldest ancestor on the line is the best place to start.",
      unresolved: "We couldn’t find “{place}” on the map. Check the spelling on the profile: with the village and county name it is easier to find.",
      abroad: "The place is outside Romania: ask for records in that country too, and for the family before they left, look for their village in Romania.",
      records: "Which records existed there",
      expectations: "Realistic expectations: many old Romanian registers are not online. They are usually requested from the county office of the National Archives, the town hall or the parish. Online sources mostly help you find out where to ask.",
      sources: "Free public sources",
      guides: "Useful guides",
    },
    "piste": {
      "text": "A lead is something to find out or check, not a fact. It stays “to check” until someone in the family or a document confirms it.",
      "suggestions": "Suggestions from the tree",
      "sugParent": "Find out {kind, select, father {who the father was} mother {who the mother was} other {who the parents were}} of {name} ({rel}).",
      "sugDate": "Find out {list} for {name} ({rel}).",
      "sugSource": "Search {source}: the names {names}, {place}.",
      "follow": "Follow",
      "found": "I found out",
      "openSource": "Open the source",
      "mine": "The family’s leads",
      "none": "You are not following any lead yet. Pick one of the suggestions or write down what you heard in the family.",
      "status": {
        "deVerificat": "To check",
        "confirmatFamilie": "Confirmed by family",
        "confirmatDocument": "Confirmed by a document",
        "nuSePotriveste": "Doesn’t match"
      },
      "evidence": "Evidence: {text}",
      "evidenceLabel": "Who told you, or which document did you find?",
      "evidenceNeeded": "Write who told you or which document you found, so the tree keeps how it is known.",
      "confirmFamily": "Confirmed by family",
      "confirmDoc": "Confirmed by a document",
      "notMatch": "Doesn’t match",
      "reopen": "Reopen",
      "noteTitle": "I heard something in the family",
      "noteLabel": "What did you hear? (for example: “grandfather came from Bihor in the 1930s”)",
      "add": "Add the lead",
      "readOnly": "Only people who can edit the tree can change the leads."
    },
    "ciorne": {
      "text": "Write down the person you found out about. It stays a draft until you press “Add to the tree”. If it is not confirmed yet, it gets the “to check” mark on the profile.",
      "form": "I found out about a person",
      "anchor": "Next to whom?",
      "kind": "How are they related?",
      "kinds": {
        "father": "father",
        "mother": "mother",
        "child": "child",
        "spouse": "husband or wife",
        "sibling": "brother or sister"
      },
      "given": "First name",
      "surname": "Surname",
      "birthSurname": "Maiden name, if you know it",
      "birth": "Year or date of birth",
      "birthPlace": "Place of birth",
      "sex": "Is",
      "sexM": "a man",
      "sexF": "a woman",
      "sexU": "I don’t know",
      "living": "Is alive",
      "heard": "How do you know? (who said it, which document)",
      "save": "Keep as a draft",
      "drafts": "Drafts",
      "noDrafts": "No drafts yet. Fill in the form above when you find out about someone.",
      "line": "{name}: {kind} of {anchor}",
      "addTree": "Add to the tree",
      "addUnchecked": "Add as “to check”",
      "added": "{name} is now in the tree.",
      "inTree": "In the tree",
      "seeProfile": "See the profile",
      "seeTree": "See in the tree",
      "room": "Free places in the tree during the free period: {left} of {cap}.",
      "full": "The tree has reached the free period limit ({cap} people). With a plan you can keep adding.",
      "errorDraft": "The draft was not saved: write at least the first name and choose next to whom it goes.",
      "errorAdd": "We couldn’t add it: {msg}",
      "badge": "to check",
      "badgeText": "Some details about this person come from a lead that is not confirmed yet. Confirm it in the assistant when you know for sure."
    },
    soon: {
      title: "Coming in the next stage",
      s3: "Here you will see the leads to check from steps 1 and 2, each with its label: to check, confirmed by family, confirmed by a document, or doesn’t match. Invited relatives will be able to confirm them.",
      s4: "Here you will be able to add the people you found to the tree in one click, with their links and the source of the information, then see them in the tree and on the lines.",
    },
    welcome: {
      title: "Tree assistant",
      text: "It helps you step by step: what is still missing, what to ask your family and where your surname comes from.",
      button: "Open the assistant",
    },
  },
};

export const frAsistent: A = {
  Asistent: {
  "label": "Assistant de l’arbre",
  "title": "Faisons grandir l’arbre, pas à pas",
  "intro": "On part de ce que tu sais. Ce que tu ne sais pas devient une question pour la famille, pas une supposition : rien n’entre dans l’arbre sans ta confirmation.",
  "beta": "Version d’essai, visible uniquement par les administrateurs.",
  "stepOf": "Étape {n} sur {total}",
  "back": "Retour",
  "next": "Suivant",
  "seeTree": "Voir l’arbre",
  "steps": {
    "s1": "Je commence par ce que je sais",
    "s2": "Le nom et le lieu",
    "s3": "Pistes à vérifier",
    "s4": "J’ajoute à l’arbre"
  },
  "who": {
    "title": "Qui es-tu dans l’arbre ?",
    "text": "Choisis-toi dans la liste. L’assistant part de toi vers tes parents, grands-parents et arrière-grands-parents."
  },
  "rel": {
    "eu": "toi",
    "f": "ton père",
    "m": "ta mère",
    "ff": "le grand-père paternel",
    "fm": "la grand-mère paternelle",
    "mf": "le grand-père maternel",
    "mm": "la grand-mère maternelle",
    "s3": "{sex, select, M {l’arrière-grand-père} other {l’arrière-grand-mère}} du côté {side, select, tata {paternel} other {maternel}}"
  },
  "gen": {
    "g0": "Toi",
    "g1": "Les parents",
    "g2": "Les grands-parents",
    "g3": "Les arrière-grands-parents"
  },
  "s1": {
    "text": "Voici ce qui manque encore jusqu’aux arrière-grands-parents. Complète ce que tu sais ; pour le reste, demande à quelqu’un de la famille.",
    "done": "Tu as complété tout ce que l’assistant peut vérifier jusqu’aux arrière-grands-parents. Passe au nom et au lieu de la lignée.",
    "missing": {
      "an": "l’année de naissance",
      "loc": "le lieu de naissance",
      "numeFata": "le nom de jeune fille"
    },
    "missingList": "Il manque : {list}",
    "noParent": "Il manque {sex, select, M {le père} F {la mère} other {les deux parents}} de {name} ({rel}).",
    "complete": "Je complète maintenant",
    "ask": "Je ne sais pas, je demande à quelqu’un",
    "askWho": "Qui pourrait savoir : <b>{name}</b>, la personne en vie la plus âgée de l’arbre.",
    "askNobody": "Demande à la personne la plus âgée de la famille : un grand-parent, une tante, un oncle."
  },
  "interview": {
    "title": "Fiche d’entretien",
    "text": "Des questions pour un parent plus âgé, écrites à partir des manques de l’arbre. Imprime-les, ou pose ton téléphone sur la table et enregistre les réponses.",
    "q": {
      "an": "En quelle année est né(e) {name} ({rel}) ?",
      "loc": "Dans quel village ou quelle ville est né(e) {name} ({rel}) ?",
      "numeFata": "Comment s’appelait {name} ({rel}) avant son mariage ?",
      "parinte": "Comment {sex, select, M {s’appelait le père} F {s’appelait la mère} other {s’appelaient les parents}} de {name} ({rel}) ? Savez-vous quand et où ils sont nés ?"
    },
    "general": {
      "g1": "Que racontait-on dans la famille sur notre nom et son origine ?",
      "g2": "De quel village venaient les grands-parents et arrière-grands-parents, et pourquoi sont-ils partis ?",
      "g3": "Où sont gardés les vieux papiers, les photos ou les lettres de famille ?"
    },
    "print": "Imprimer la fiche",
    "record": "Enregistrer les réponses de {name}",
    "tip": "Les souvenirs des proches sont précieux, mais la mémoire peut se tromper. Note aussi de qui tu tiens chaque information."
  },
  "s2": {
    "text": "D’où vient le nom et quels actes existaient dans le lieu d’origine. Tout vient des pages vérifiées du site ; quand on ne sait pas, on le dit.",
    "focus": "Sur quelle lignée travailles-tu ?",
    "focusTata": "La lignée de ton père",
    "focusMama": "La lignée de ta mère",
    "spitaNote": "Une lignée suit le nom de famille de père en fils.",
    "names": "Les noms de la lignée",
    "married": "Noms venus par mariage",
    "noNames": "On ne connaît pas encore les noms de cette lignée. Reviens à l’étape 1 et complète les parents et grands-parents.",
    "variants": "Variantes : {list}",
    "tips": "Quoi chercher",
    "namePage": "La page du nom {name}",
    "sameName": "Le même nom ne veut pas dire la même famille : beaucoup de noms sont apparus séparément dans des villages différents.",
    "unknown": "Nous n’avons pas encore d’explication vérifiée pour le nom {name}. Nous ne devinons pas : nous l’avons noté pour l’écrire nous-mêmes.",
    "suffix": {
      "escu": "À titre indicatif : la terminaison « -escu » montre en général que la famille était nommée d’après un ancêtre (« ceux de Popa », Popescu). Cela ne dit rien de certain sur ta famille.",
      "eanu": "À titre indicatif : la terminaison « -eanu » ou « -anu » montre en général d’où venait la famille (Munteanu, venu de la montagne). Cela ne dit rien de certain sur ta famille.",
      "ovici": "À titre indicatif : la terminaison « -ovici » ou « -evici » veut dire « fils de » et se rencontre surtout en Moldavie, en Bucovine et dans le Banat. Cela ne dit rien de certain sur ta famille."
    },
    "orientativ": "indicatif",
    "verified": "de la liste vérifiée",
    "roOnly": "Pour l’instant, l’explication est seulement en roumain."
  },
  "place": {
    "title": "Le lieu de la lignée",
    "from": "{name} ({rel}) est né(e) à {place}.",
    "region": "Région historique : {regions}.",
    "county": "La page du département {county}",
    "noPlace": "On ne sait pas encore d’où vient la lignée. Le lieu de naissance de l’ancêtre le plus ancien est le meilleur point de départ.",
    "unresolved": "Nous n’avons pas trouvé « {place} » sur la carte. Vérifie l’orthographe sur la fiche : avec le nom du village et du département, c’est plus facile.",
    "abroad": "Le lieu est hors de Roumanie : cherche aussi des actes dans ce pays, et pour la famille d’avant le départ, son village en Roumanie.",
    "records": "Quels actes existaient là-bas",
    "expectations": "Des attentes réalistes : beaucoup d’anciens registres roumains ne sont pas en ligne. On les demande en général au service départemental des Archives nationales, à la mairie ou à la paroisse. Les sources en ligne servent surtout à savoir où demander.",
    "sources": "Sources publiques gratuites",
    "guides": "Guides utiles"
  },
  "piste": {
    "text": "Une piste est quelque chose à découvrir ou à vérifier, pas un fait. Elle reste « à vérifier » jusqu’à ce que quelqu’un de la famille ou un document la confirme.",
    "suggestions": "Suggestions tirées de l’arbre",
    "sugParent": "Découvre {kind, select, father {qui était le père} mother {qui était la mère} other {qui étaient les parents}} de {name} ({rel}).",
    "sugDate": "Découvre {list} de {name} ({rel}).",
    "sugSource": "Cherche dans {source} : les noms {names}, {place}.",
    "follow": "Je suis cette piste",
    "found": "J’ai trouvé",
    "openSource": "Ouvrir la source",
    "mine": "Les pistes de la famille",
    "none": "Tu ne suis encore aucune piste. Choisis une suggestion ou écris ce que tu as entendu dans la famille.",
    "status": {
      "deVerificat": "À vérifier",
      "confirmatFamilie": "Confirmée par la famille",
      "confirmatDocument": "Confirmée par un document",
      "nuSePotriveste": "Ne correspond pas"
    },
    "evidence": "Preuve : {text}",
    "evidenceLabel": "Qui te l’a dit, ou quel document as-tu trouvé ?",
    "evidenceNeeded": "Écris qui te l’a dit ou quel document tu as trouvé, pour que l’arbre garde d’où on le sait.",
    "confirmFamily": "Confirmée par la famille",
    "confirmDoc": "Confirmée par un document",
    "notMatch": "Ne correspond pas",
    "reopen": "Rouvrir",
    "noteTitle": "J’ai entendu quelque chose dans la famille",
    "noteLabel": "Qu’as-tu entendu ? (par exemple : « le grand-père serait venu du Bihor dans les années 30 »)",
    "add": "Ajouter la piste",
    "readOnly": "Seules les personnes qui peuvent modifier l’arbre changent les pistes."
  },
  "ciorne": {
    "text": "Écris la personne que tu as découverte. Elle reste un brouillon jusqu’à ce que tu appuies sur « Ajouter à l’arbre ». Si elle n’est pas encore confirmée, elle reçoit la mention « à vérifier » sur sa fiche.",
    "form": "J’ai découvert une personne",
    "anchor": "À côté de qui ?",
    "kind": "Quel lien ?",
    "kinds": {
      "father": "le père",
      "mother": "la mère",
      "child": "l’enfant",
      "spouse": "l’époux ou l’épouse",
      "sibling": "le frère ou la sœur"
    },
    "given": "Prénom",
    "surname": "Nom de famille",
    "birthSurname": "Nom de jeune fille, si tu le connais",
    "birth": "Année ou date de naissance",
    "birthPlace": "Lieu de naissance",
    "sex": "C’est",
    "sexM": "un homme",
    "sexF": "une femme",
    "sexU": "je ne sais pas",
    "living": "Est en vie",
    "heard": "Comment le sais-tu ? (qui l’a dit, quel document)",
    "save": "Garder comme brouillon",
    "drafts": "Brouillons",
    "noDrafts": "Pas encore de brouillon. Remplis le formulaire ci-dessus quand tu découvres quelqu’un.",
    "line": "{name} : {kind} de {anchor}",
    "addTree": "Ajouter à l’arbre",
    "addUnchecked": "Ajouter « à vérifier »",
    "added": "{name} est maintenant dans l’arbre.",
    "inTree": "Dans l’arbre",
    "seeProfile": "Voir la fiche",
    "seeTree": "Voir dans l’arbre",
    "room": "Places libres dans l’arbre pendant la période gratuite : {left} sur {cap}.",
    "full": "L’arbre a atteint la limite de la période gratuite ({cap} personnes). Avec une formule, tu peux continuer à ajouter.",
    "errorDraft": "Le brouillon n’a pas été enregistré : écris au moins le prénom et choisis à côté de qui le placer.",
    "errorAdd": "Impossible d’ajouter : {msg}",
    "badge": "à vérifier",
    "badgeText": "Certaines informations sur cette personne viennent d’une piste pas encore confirmée. Confirme-la dans l’assistant quand tu en es sûr."
  },
  "soon": {
    "title": "Prévu à la prochaine étape",
    "s3": "Ici apparaîtront les pistes à vérifier des étapes 1 et 2, chacune avec son étiquette : à vérifier, confirmée par la famille, confirmée par un document, ou ne correspond pas. Les proches invités pourront les confirmer.",
    "s4": "Ici, tu pourras ajouter à l’arbre en un clic les personnes trouvées, avec leurs liens et la source de l’information, puis les voir dans l’arbre et sur les lignées."
  },
  "welcome": {
    "title": "Assistant de l’arbre",
    "text": "Il t’aide pas à pas : ce qui manque encore, quoi demander à la famille et d’où vient votre nom.",
    "button": "Ouvrir l’assistant"
  }
},
};

export const esAsistent: A = {
  Asistent: {
  "label": "Asistente del árbol",
  "title": "Hagamos crecer el árbol, paso a paso",
  "intro": "Empezamos por lo que sabes. Lo que no sabes se convierte en una pregunta para la familia, no en una suposición: nada entra en el árbol sin que lo confirmes.",
  "beta": "Versión de prueba, visible solo para administradores.",
  "stepOf": "Paso {n} de {total}",
  "back": "Atrás",
  "next": "Siguiente",
  "seeTree": "Ver el árbol",
  "steps": {
    "s1": "Empiezo por lo que sé",
    "s2": "El apellido y el lugar",
    "s3": "Pistas por comprobar",
    "s4": "Añado al árbol"
  },
  "who": {
    "title": "¿Quién eres tú en el árbol?",
    "text": "Elígete en la lista. El asistente parte de ti hacia tus padres, abuelos y bisabuelos."
  },
  "rel": {
    "eu": "tú",
    "f": "tu padre",
    "m": "tu madre",
    "ff": "el abuelo paterno",
    "fm": "la abuela paterna",
    "mf": "el abuelo materno",
    "mm": "la abuela materna",
    "s3": "{sex, select, M {el bisabuelo} other {la bisabuela}} por parte de {side, select, tata {padre} other {madre}}"
  },
  "gen": {
    "g0": "Tú",
    "g1": "Los padres",
    "g2": "Los abuelos",
    "g3": "Los bisabuelos"
  },
  "s1": {
    "text": "Esto es lo que aún falta hasta los bisabuelos. Completa lo que sabes; para lo demás, pregunta a alguien de la familia.",
    "done": "Has completado todo lo que el asistente puede comprobar hasta los bisabuelos. Pasa al apellido y al lugar de la línea.",
    "missing": {
      "an": "el año de nacimiento",
      "loc": "el lugar de nacimiento",
      "numeFata": "el apellido de soltera"
    },
    "missingList": "Falta: {list}",
    "noParent": "{sex, select, M {Falta el padre} F {Falta la madre} other {Faltan los dos padres}} de {name} ({rel}).",
    "complete": "Lo completo ahora",
    "ask": "No lo sé, pregunto a alguien",
    "askWho": "Quién podría saberlo: <b>{name}</b>, la persona viva de más edad del árbol.",
    "askNobody": "Pregunta a la persona de más edad de la familia: un abuelo, una tía, un tío."
  },
  "interview": {
    "title": "Hoja de entrevista",
    "text": "Preguntas para un familiar mayor, escritas a partir de lo que falta en el árbol. Imprímelas o deja el teléfono en la mesa y graba las respuestas.",
    "q": {
      "an": "¿En qué año nació {name} ({rel})?",
      "loc": "¿En qué pueblo o ciudad nació {name} ({rel})?",
      "numeFata": "¿Cómo se llamaba {name} ({rel}) antes de casarse?",
      "parinte": "¿Cómo {sex, select, M {se llamaba el padre} F {se llamaba la madre} other {se llamaban los padres}} de {name} ({rel})? ¿Sabéis cuándo y dónde nacieron?"
    },
    "general": {
      "g1": "¿Qué se contaba en la familia sobre nuestro apellido y de dónde viene?",
      "g2": "¿De qué pueblo salieron los abuelos y bisabuelos, y por qué se mudaron?",
      "g3": "¿Dónde se guardan papeles antiguos, fotos o cartas de la familia?"
    },
    "print": "Imprimir la hoja",
    "record": "Grabar las respuestas de {name}",
    "tip": "Los recuerdos de los familiares son valiosos, pero la memoria a veces se equivoca. Anota también quién te contó cada cosa."
  },
  "s2": {
    "text": "De dónde viene el apellido y qué actas existían en el lugar de origen. Todo sale de las páginas comprobadas del sitio; cuando no lo sabemos, lo decimos.",
    "focus": "¿En qué línea trabajas?",
    "focusTata": "La línea de tu padre",
    "focusMama": "La línea de tu madre",
    "spitaNote": "Una línea sigue el apellido de padre a hijo.",
    "names": "Los apellidos de la línea",
    "married": "Apellidos llegados por matrimonio",
    "noNames": "Aún no conocemos los apellidos de esta línea. Vuelve al paso 1 y completa los padres y abuelos.",
    "variants": "Variantes: {list}",
    "tips": "Qué buscar",
    "namePage": "La página del apellido {name}",
    "sameName": "El mismo apellido no significa la misma familia: muchos apellidos surgieron por separado en pueblos distintos.",
    "unknown": "Aún no tenemos una explicación comprobada para el apellido {name}. No adivinamos: lo hemos anotado para escribirla nosotros.",
    "suffix": {
      "escu": "Orientativo: la terminación «-escu» suele indicar que la familia se llamaba por un antepasado («los de Popa», Popescu). No dice nada seguro sobre tu familia.",
      "eanu": "Orientativo: la terminación «-eanu» o «-anu» suele indicar de dónde venía la familia (Munteanu, venido de la montaña). No dice nada seguro sobre tu familia.",
      "ovici": "Orientativo: la terminación «-ovici» o «-evici» significa «hijo de» y es más frecuente en Moldavia, Bucovina y el Banato. No dice nada seguro sobre tu familia."
    },
    "orientativ": "orientativo",
    "verified": "de la lista comprobada",
    "roOnly": "Por ahora, la explicación solo está en rumano."
  },
  "place": {
    "title": "El lugar de la línea",
    "from": "{name} ({rel}) nació en {place}.",
    "region": "Región histórica: {regions}.",
    "county": "La página del distrito {county}",
    "noPlace": "Aún no sabemos de dónde viene la línea. El lugar de nacimiento del antepasado más antiguo es el mejor punto de partida.",
    "unresolved": "No hemos encontrado «{place}» en el mapa. Revisa cómo está escrito en la ficha: con el nombre del pueblo y del distrito es más fácil.",
    "abroad": "El lugar está fuera de Rumanía: busca actas también en ese país y, para la familia de antes de emigrar, su pueblo en Rumanía.",
    "records": "Qué actas existían allí",
    "expectations": "Expectativas realistas: muchos registros antiguos de Rumanía no están en internet. Normalmente se piden al servicio de distrito de los Archivos Nacionales, al ayuntamiento o a la parroquia. Las fuentes en línea sirven sobre todo para saber dónde preguntar.",
    "sources": "Fuentes públicas gratuitas",
    "guides": "Guías útiles"
  },
  "piste": {
    "text": "Una pista es algo por averiguar o comprobar, no un hecho. Sigue “por comprobar” hasta que alguien de la familia o un documento la confirme.",
    "suggestions": "Sugerencias del árbol",
    "sugParent": "Averigua {kind, select, father {quién fue el padre} mother {quién fue la madre} other {quiénes fueron los padres}} de {name} ({rel}).",
    "sugDate": "Averigua {list} de {name} ({rel}).",
    "sugSource": "Busca en {source}: los apellidos {names}, {place}.",
    "follow": "Sigo esta pista",
    "found": "Lo he averiguado",
    "openSource": "Abrir la fuente",
    "mine": "Las pistas de la familia",
    "none": "Aún no sigues ninguna pista. Elige una sugerencia o escribe lo que has oído en la familia.",
    "status": {
      "deVerificat": "Por comprobar",
      "confirmatFamilie": "Confirmada por la familia",
      "confirmatDocument": "Confirmada por un documento",
      "nuSePotriveste": "No coincide"
    },
    "evidence": "Prueba: {text}",
    "evidenceLabel": "¿Quién te lo dijo o qué documento encontraste?",
    "evidenceNeeded": "Escribe quién te lo dijo o qué documento encontraste, para que el árbol guarde de dónde se sabe.",
    "confirmFamily": "Confirmada por la familia",
    "confirmDoc": "Confirmada por un documento",
    "notMatch": "No coincide",
    "reopen": "Reabrir",
    "noteTitle": "He oído algo en la familia",
    "noteLabel": "¿Qué has oído? (por ejemplo: “el abuelo habría venido de Bihor en los años 30”)",
    "add": "Añadir la pista",
    "readOnly": "Solo quienes pueden editar el árbol cambian las pistas."
  },
  "ciorne": {
    "text": "Escribe la persona que has descubierto. Queda como borrador hasta que pulses “Añadir al árbol”. Si aún no está confirmada, entra con la marca “por comprobar” en su ficha.",
    "form": "He descubierto a una persona",
    "anchor": "¿Junto a quién?",
    "kind": "¿Qué parentesco tiene?",
    "kinds": {
      "father": "el padre",
      "mother": "la madre",
      "child": "el hijo o la hija",
      "spouse": "el esposo o la esposa",
      "sibling": "el hermano o la hermana"
    },
    "given": "Nombre",
    "surname": "Apellido",
    "birthSurname": "Apellido de soltera, si lo sabes",
    "birth": "Año o fecha de nacimiento",
    "birthPlace": "Lugar de nacimiento",
    "sex": "Es",
    "sexM": "hombre",
    "sexF": "mujer",
    "sexU": "no lo sé",
    "living": "Está con vida",
    "heard": "¿Cómo lo sabes? (quién lo dijo, qué documento)",
    "save": "Guardar como borrador",
    "drafts": "Borradores",
    "noDrafts": "Aún no tienes borradores. Rellena el formulario de arriba cuando descubras a alguien.",
    "line": "{name}: {kind} de {anchor}",
    "addTree": "Añadir al árbol",
    "addUnchecked": "Añadir “por comprobar”",
    "added": "{name} ya está en el árbol.",
    "inTree": "En el árbol",
    "seeProfile": "Ver la ficha",
    "seeTree": "Ver en el árbol",
    "room": "Plazas libres en el árbol durante el periodo gratuito: {left} de {cap}.",
    "full": "El árbol ha llegado al límite del periodo gratuito ({cap} personas). Con un plan puedes seguir añadiendo.",
    "errorDraft": "El borrador no se guardó: escribe al menos el nombre y elige junto a quién va.",
    "errorAdd": "No hemos podido añadirla: {msg}",
    "badge": "por comprobar",
    "badgeText": "Algunos datos de esta persona vienen de una pista aún no confirmada. Confírmala en el asistente cuando lo sepas seguro."
  },
  "soon": {
    "title": "Llega en la próxima etapa",
    "s3": "Aquí aparecerán las pistas por comprobar de los pasos 1 y 2, cada una con su etiqueta: por comprobar, confirmada por la familia, confirmada por un documento o no coincide. Los familiares invitados podrán confirmarlas.",
    "s4": "Aquí podrás añadir al árbol con un clic las personas encontradas, con sus vínculos y la fuente de la información, y luego verlas en el árbol y en las líneas."
  },
  "welcome": {
    "title": "Asistente del árbol",
    "text": "Te ayuda paso a paso: qué falta todavía, qué preguntar en la familia y de dónde viene vuestro apellido.",
    "button": "Abrir el asistente"
  }
},
};

export const itAsistent: A = {
  Asistent: {
  "label": "Assistente dell’albero",
  "title": "Facciamo crescere l’albero, passo dopo passo",
  "intro": "Partiamo da ciò che sai. Ciò che non sai diventa una domanda per la famiglia, non un’ipotesi: niente entra nell’albero senza la tua conferma.",
  "beta": "Versione di prova, visibile solo agli amministratori.",
  "stepOf": "Passo {n} di {total}",
  "back": "Indietro",
  "next": "Avanti",
  "seeTree": "Vedi l’albero",
  "steps": {
    "s1": "Comincio da ciò che so",
    "s2": "Il cognome e il luogo",
    "s3": "Piste da verificare",
    "s4": "Aggiungo all’albero"
  },
  "who": {
    "title": "Chi sei tu nell’albero?",
    "text": "Scegli te stesso nella lista. L’assistente parte da te verso genitori, nonni e bisnonni."
  },
  "rel": {
    "eu": "tu",
    "f": "tuo padre",
    "m": "tua madre",
    "ff": "il nonno paterno",
    "fm": "la nonna paterna",
    "mf": "il nonno materno",
    "mm": "la nonna materna",
    "s3": "{sex, select, M {il bisnonno} other {la bisnonna}} da parte di {side, select, tata {padre} other {madre}}"
  },
  "gen": {
    "g0": "Tu",
    "g1": "I genitori",
    "g2": "I nonni",
    "g3": "I bisnonni"
  },
  "s1": {
    "text": "Ecco cosa manca ancora fino ai bisnonni. Completa ciò che sai; per il resto, chiedi a qualcuno della famiglia.",
    "done": "Hai completato tutto ciò che l’assistente può verificare fino ai bisnonni. Passa al cognome e al luogo della linea.",
    "missing": {
      "an": "l’anno di nascita",
      "loc": "il luogo di nascita",
      "numeFata": "il cognome da nubile"
    },
    "missingList": "Manca: {list}",
    "noParent": "{sex, select, M {Manca il padre} F {Manca la madre} other {Mancano entrambi i genitori}} di {name} ({rel}).",
    "complete": "Completo ora",
    "ask": "Non lo so, chiedo a qualcuno",
    "askWho": "Chi potrebbe saperlo: <b>{name}</b>, la persona in vita più anziana dell’albero.",
    "askNobody": "Chiedi alla persona più anziana della famiglia: un nonno, una zia, uno zio."
  },
  "interview": {
    "title": "Scheda per l’intervista",
    "text": "Domande per un parente anziano, scritte a partire da ciò che manca nell’albero. Stampale, oppure appoggia il telefono sul tavolo e registra le risposte.",
    "q": {
      "an": "In che anno è nato/a {name} ({rel})?",
      "loc": "In quale paese o città è nato/a {name} ({rel})?",
      "numeFata": "Come si chiamava {name} ({rel}) prima del matrimonio?",
      "parinte": "Come {sex, select, M {si chiamava il padre} F {si chiamava la madre} other {si chiamavano i genitori}} di {name} ({rel})? Sapete quando e dove sono nati?"
    },
    "general": {
      "g1": "Cosa si raccontava in famiglia sul nostro cognome e sulla sua origine?",
      "g2": "Da quale paese sono partiti i nonni e i bisnonni, e perché si sono trasferiti?",
      "g3": "Dove si conservano vecchi documenti, foto o lettere di famiglia?"
    },
    "print": "Stampa la scheda",
    "record": "Registra le risposte di {name}",
    "tip": "I ricordi dei parenti sono preziosi, ma la memoria a volte sbaglia. Annota anche da chi hai saputo ogni cosa."
  },
  "s2": {
    "text": "Da dove viene il cognome e quali atti esistevano nel luogo d’origine. Tutto viene dalle pagine verificate del sito; quando non lo sappiamo, lo diciamo.",
    "focus": "Su quale linea lavori?",
    "focusTata": "La linea di tuo padre",
    "focusMama": "La linea di tua madre",
    "spitaNote": "Una linea segue il cognome di padre in figlio.",
    "names": "I cognomi della linea",
    "married": "Cognomi arrivati con il matrimonio",
    "noNames": "Non conosciamo ancora i cognomi di questa linea. Torna al passo 1 e completa genitori e nonni.",
    "variants": "Varianti: {list}",
    "tips": "Cosa cercare",
    "namePage": "La pagina del cognome {name}",
    "sameName": "Lo stesso cognome non vuol dire la stessa famiglia: molti cognomi sono nati separatamente in paesi diversi.",
    "unknown": "Non abbiamo ancora una spiegazione verificata per il cognome {name}. Non tiriamo a indovinare: l’abbiamo annotato per scriverla noi.",
    "suffix": {
      "escu": "Indicativo: la desinenza «-escu» di solito indica che la famiglia prendeva il nome da un antenato («quelli di Popa», Popescu). Non dice nulla di certo sulla tua famiglia.",
      "eanu": "Indicativo: la desinenza «-eanu» o «-anu» di solito indica da dove veniva la famiglia (Munteanu, venuto dalla montagna). Non dice nulla di certo sulla tua famiglia.",
      "ovici": "Indicativo: la desinenza «-ovici» o «-evici» significa «figlio di» ed è più frequente in Moldavia, Bucovina e Banato. Non dice nulla di certo sulla tua famiglia."
    },
    "orientativ": "indicativo",
    "verified": "dalla lista verificata",
    "roOnly": "Per ora la spiegazione è solo in rumeno."
  },
  "place": {
    "title": "Il luogo della linea",
    "from": "{name} ({rel}) è nato/a a {place}.",
    "region": "Regione storica: {regions}.",
    "county": "La pagina del distretto {county}",
    "noPlace": "Non sappiamo ancora da dove viene la linea. Il luogo di nascita dell’antenato più antico è il miglior punto di partenza.",
    "unresolved": "Non abbiamo trovato «{place}» sulla mappa. Controlla come è scritto nella scheda: con il nome del paese e del distretto è più facile.",
    "abroad": "Il luogo è fuori dalla Romania: cerca gli atti anche in quel paese e, per la famiglia di prima della partenza, il suo paese in Romania.",
    "records": "Quali atti esistevano lì",
    "expectations": "Aspettative realistiche: molti vecchi registri romeni non sono online. Di solito si chiedono all’ufficio distrettuale degli Archivi Nazionali, al municipio o alla parrocchia. Le fonti online servono soprattutto a capire dove chiedere.",
    "sources": "Fonti pubbliche gratuite",
    "guides": "Guide utili"
  },
  "piste": {
    "text": "Una pista è qualcosa da scoprire o da verificare, non un fatto. Resta “da verificare” finché qualcuno della famiglia o un documento la conferma.",
    "suggestions": "Suggerimenti dall’albero",
    "sugParent": "Scopri {kind, select, father {chi era il padre} mother {chi era la madre} other {chi erano i genitori}} di {name} ({rel}).",
    "sugDate": "Scopri {list} di {name} ({rel}).",
    "sugSource": "Cerca in {source}: i cognomi {names}, {place}.",
    "follow": "Seguo questa pista",
    "found": "L’ho scoperto",
    "openSource": "Apri la fonte",
    "mine": "Le piste della famiglia",
    "none": "Non segui ancora nessuna pista. Scegli un suggerimento o scrivi ciò che hai sentito in famiglia.",
    "status": {
      "deVerificat": "Da verificare",
      "confirmatFamilie": "Confermata dalla famiglia",
      "confirmatDocument": "Confermata da un documento",
      "nuSePotriveste": "Non corrisponde"
    },
    "evidence": "Prova: {text}",
    "evidenceLabel": "Chi te l’ha detto o quale documento hai trovato?",
    "evidenceNeeded": "Scrivi chi te l’ha detto o quale documento hai trovato, così l’albero ricorda da dove si sa.",
    "confirmFamily": "Confermata dalla famiglia",
    "confirmDoc": "Confermata da un documento",
    "notMatch": "Non corrisponde",
    "reopen": "Riapri",
    "noteTitle": "Ho sentito qualcosa in famiglia",
    "noteLabel": "Che cosa hai sentito? (per esempio: “il nonno sarebbe venuto dal Bihor negli anni 30”)",
    "add": "Aggiungi la pista",
    "readOnly": "Solo chi può modificare l’albero cambia le piste."
  },
  "ciorne": {
    "text": "Scrivi la persona che hai scoperto. Resta una bozza finché non premi “Aggiungi all’albero”. Se non è ancora confermata, entra con il segno “da verificare” sulla scheda.",
    "form": "Ho scoperto una persona",
    "anchor": "Accanto a chi?",
    "kind": "Che parentela ha?",
    "kinds": {
      "father": "il padre",
      "mother": "la madre",
      "child": "il figlio o la figlia",
      "spouse": "il marito o la moglie",
      "sibling": "il fratello o la sorella"
    },
    "given": "Nome",
    "surname": "Cognome",
    "birthSurname": "Cognome da nubile, se lo sai",
    "birth": "Anno o data di nascita",
    "birthPlace": "Luogo di nascita",
    "sex": "È",
    "sexM": "un uomo",
    "sexF": "una donna",
    "sexU": "non lo so",
    "living": "È in vita",
    "heard": "Come lo sai? (chi l’ha detto, quale documento)",
    "save": "Salva come bozza",
    "drafts": "Bozze",
    "noDrafts": "Non hai ancora bozze. Compila il modulo qui sopra quando scopri qualcuno.",
    "line": "{name}: {kind} di {anchor}",
    "addTree": "Aggiungi all’albero",
    "addUnchecked": "Aggiungi “da verificare”",
    "added": "{name} ora è nell’albero.",
    "inTree": "Nell’albero",
    "seeProfile": "Vedi la scheda",
    "seeTree": "Vedi nell’albero",
    "room": "Posti liberi nell’albero nel periodo gratuito: {left} su {cap}.",
    "full": "L’albero ha raggiunto il limite del periodo gratuito ({cap} persone). Con un piano puoi continuare ad aggiungere.",
    "errorDraft": "La bozza non è stata salvata: scrivi almeno il nome e scegli accanto a chi va.",
    "errorAdd": "Non è stato possibile aggiungerla: {msg}",
    "badge": "da verificare",
    "badgeText": "Alcuni dati su questa persona vengono da una pista non ancora confermata. Confermala nell’assistente quando ne sei sicuro."
  },
  "soon": {
    "title": "In arrivo nella prossima fase",
    "s3": "Qui compariranno le piste da verificare dei passi 1 e 2, ognuna con la sua etichetta: da verificare, confermata dalla famiglia, confermata da un documento o non corrisponde. I parenti invitati potranno confermarle.",
    "s4": "Qui potrai aggiungere all’albero con un clic le persone trovate, con i loro legami e la fonte dell’informazione, e poi vederle nell’albero e sulle linee."
  },
  "welcome": {
    "title": "Assistente dell’albero",
    "text": "Ti aiuta passo dopo passo: cosa manca ancora, cosa chiedere in famiglia e da dove viene il vostro cognome.",
    "button": "Apri l’assistente"
  }
},
};

export const deAsistent: A = {
  Asistent: {
  "label": "Stammbaum-Assistent",
  "title": "Lass uns den Stammbaum Schritt für Schritt wachsen lassen",
  "intro": "Wir beginnen mit dem, was du weißt. Was du nicht weißt, wird zu einer Frage an die Familie, nicht zu einer Vermutung: Nichts kommt ohne deine Bestätigung in den Stammbaum.",
  "beta": "Testversion, nur für Administratoren sichtbar.",
  "stepOf": "Schritt {n} von {total}",
  "back": "Zurück",
  "next": "Weiter",
  "seeTree": "Stammbaum ansehen",
  "steps": {
    "s1": "Ich beginne mit dem, was ich weiß",
    "s2": "Der Name und der Ort",
    "s3": "Spuren zum Prüfen",
    "s4": "In den Stammbaum aufnehmen"
  },
  "who": {
    "title": "Wer bist du im Stammbaum?",
    "text": "Wähle dich aus der Liste. Der Assistent geht von dir zu deinen Eltern, Großeltern und Urgroßeltern."
  },
  "rel": {
    "eu": "du",
    "f": "dein Vater",
    "m": "deine Mutter",
    "ff": "der Großvater väterlicherseits",
    "fm": "die Großmutter väterlicherseits",
    "mf": "der Großvater mütterlicherseits",
    "mm": "die Großmutter mütterlicherseits",
    "s3": "{sex, select, M {der Urgroßvater} other {die Urgroßmutter}} {side, select, tata {väterlicherseits} other {mütterlicherseits}}"
  },
  "gen": {
    "g0": "Du",
    "g1": "Die Eltern",
    "g2": "Die Großeltern",
    "g3": "Die Urgroßeltern"
  },
  "s1": {
    "text": "Das fehlt noch bis zu den Urgroßeltern. Trag ein, was du weißt; für den Rest frag jemanden aus der Familie.",
    "done": "Du hast alles eingetragen, was der Assistent bis zu den Urgroßeltern prüfen kann. Weiter zum Namen und Ort der Linie.",
    "missing": {
      "an": "Geburtsjahr",
      "loc": "Geburtsort",
      "numeFata": "Mädchenname"
    },
    "missingList": "Es fehlt: {list}",
    "noParent": "{sex, select, M {Der Vater} F {Die Mutter} other {Beide Eltern}} von {name} ({rel}) {sex, select, M {fehlt} F {fehlt} other {fehlen}}.",
    "complete": "Jetzt eintragen",
    "ask": "Weiß ich nicht, ich frage jemanden",
    "askWho": "Wer es wissen könnte: <b>{name}</b>, der älteste lebende Mensch im Stammbaum.",
    "askNobody": "Frag den ältesten Menschen in der Familie: Großeltern, eine Tante, einen Onkel."
  },
  "interview": {
    "title": "Interviewbogen",
    "text": "Fragen für einen älteren Verwandten, geschrieben aus den Lücken im Stammbaum. Druck sie aus oder leg das Handy auf den Tisch und nimm die Antworten auf.",
    "q": {
      "an": "In welchem Jahr wurde {name} ({rel}) geboren?",
      "loc": "In welchem Dorf oder welcher Stadt wurde {name} ({rel}) geboren?",
      "numeFata": "Wie hieß {name} ({rel}) vor der Heirat?",
      "parinte": "Wie {sex, select, M {hieß der Vater} F {hieß die Mutter} other {hießen die Eltern}} von {name} ({rel})? Wisst ihr, wann und wo sie geboren wurden?"
    },
    "general": {
      "g1": "Was erzählte man in der Familie über unseren Namen und seine Herkunft?",
      "g2": "Aus welchem Dorf kamen die Großeltern und Urgroßeltern, und warum sind sie weggezogen?",
      "g3": "Wo werden alte Dokumente, Fotos oder Familienbriefe aufbewahrt?"
    },
    "print": "Bogen drucken",
    "record": "Antworten von {name} aufnehmen",
    "tip": "Erinnerungen der Verwandten sind kostbar, aber das Gedächtnis kann sich irren. Notiere auch, von wem du jede Angabe hast."
  },
  "s2": {
    "text": "Woher der Name kommt und welche Urkunden es am Herkunftsort gab. Alles stammt aus den geprüften Seiten der Website; wo wir es nicht wissen, sagen wir es.",
    "focus": "An welcher Linie arbeitest du?",
    "focusTata": "Die Linie deines Vaters",
    "focusMama": "Die Linie deiner Mutter",
    "spitaNote": "Eine Linie folgt dem Familiennamen vom Vater zum Sohn.",
    "names": "Die Namen der Linie",
    "married": "Durch Heirat dazugekommene Namen",
    "noNames": "Wir kennen die Namen dieser Linie noch nicht. Geh zurück zu Schritt 1 und trag Eltern und Großeltern ein.",
    "variants": "Varianten: {list}",
    "tips": "Wonach du suchen kannst",
    "namePage": "Die Seite zum Namen {name}",
    "sameName": "Gleicher Name heißt nicht gleiche Familie: Viele Namen sind unabhängig voneinander in verschiedenen Dörfern entstanden.",
    "unknown": "Für den Namen {name} haben wir noch keine geprüfte Erklärung. Wir raten nicht: Wir haben ihn notiert, um sie selbst zu schreiben.",
    "suffix": {
      "escu": "Ungefähr: Die Endung „-escu“ zeigt meist, dass die Familie nach einem Vorfahren benannt wurde („die von Popa“, Popescu). Über deine Familie sagt das nichts Sicheres.",
      "eanu": "Ungefähr: Die Endung „-eanu“ oder „-anu“ zeigt meist, woher die Familie kam (Munteanu, aus den Bergen). Über deine Familie sagt das nichts Sicheres.",
      "ovici": "Ungefähr: Die Endung „-ovici“ oder „-evici“ bedeutet „Sohn des“ und kommt häufiger in der Moldau, der Bukowina und im Banat vor. Über deine Familie sagt das nichts Sicheres."
    },
    "orientativ": "ungefähr",
    "verified": "aus der geprüften Liste",
    "roOnly": "Die Erklärung gibt es vorerst nur auf Rumänisch."
  },
  "place": {
    "title": "Der Ort der Linie",
    "from": "{name} ({rel}) wurde in {place} geboren.",
    "region": "Historische Region: {regions}.",
    "county": "Seite des Kreises {county}",
    "noPlace": "Wir wissen noch nicht, woher die Linie kommt. Der Geburtsort des ältesten Vorfahren ist der beste Ausgangspunkt.",
    "unresolved": "Wir haben „{place}“ nicht auf der Karte gefunden. Prüf die Schreibweise im Profil: Mit Dorf- und Kreisnamen geht es leichter.",
    "abroad": "Der Ort liegt außerhalb Rumäniens: Such auch in diesem Land nach Urkunden und für die Familie vor der Auswanderung nach ihrem Dorf in Rumänien.",
    "records": "Welche Urkunden es dort gab",
    "expectations": "Realistische Erwartungen: Viele alte rumänische Register sind nicht online. Man bekommt sie meist bei der Kreisstelle des Nationalarchivs, beim Rathaus oder bei der Pfarrei. Online-Quellen helfen vor allem herauszufinden, wo man fragen kann.",
    "sources": "Kostenlose öffentliche Quellen",
    "guides": "Passende Ratgeber"
  },
  "piste": {
    "text": "Eine Spur ist etwas, das man herausfinden oder prüfen muss, keine Tatsache. Sie bleibt „zu prüfen“, bis jemand aus der Familie oder ein Dokument sie bestätigt.",
    "suggestions": "Vorschläge aus dem Stammbaum",
    "sugParent": "Finde heraus, {kind, select, father {wer der Vater} mother {wer die Mutter} other {wer die Eltern}} von {name} ({rel}) {kind, select, father {war} mother {war} other {waren}}.",
    "sugDate": "Finde {list} von {name} ({rel}) heraus.",
    "sugSource": "Suche in {source}: die Namen {names}, {place}.",
    "follow": "Ich verfolge das",
    "found": "Ich habe es erfahren",
    "openSource": "Quelle öffnen",
    "mine": "Die Spuren der Familie",
    "none": "Du verfolgst noch keine Spur. Wähle einen Vorschlag oder schreib auf, was du in der Familie gehört hast.",
    "status": {
      "deVerificat": "Zu prüfen",
      "confirmatFamilie": "Von der Familie bestätigt",
      "confirmatDocument": "Durch ein Dokument bestätigt",
      "nuSePotriveste": "Passt nicht"
    },
    "evidence": "Nachweis: {text}",
    "evidenceLabel": "Wer hat es dir erzählt, oder welches Dokument hast du gefunden?",
    "evidenceNeeded": "Schreib auf, wer es dir erzählt hat oder welches Dokument du gefunden hast, damit der Stammbaum festhält, woher man es weiß.",
    "confirmFamily": "Von der Familie bestätigt",
    "confirmDoc": "Durch ein Dokument bestätigt",
    "notMatch": "Passt nicht",
    "reopen": "Wieder öffnen",
    "noteTitle": "Ich habe in der Familie etwas gehört",
    "noteLabel": "Was hast du gehört? (zum Beispiel: „der Großvater soll in den 30er-Jahren aus dem Bihor gekommen sein“)",
    "add": "Spur hinzufügen",
    "readOnly": "Nur wer den Stammbaum bearbeiten darf, kann die Spuren ändern."
  },
  "ciorne": {
    "text": "Schreib die Person auf, von der du erfahren hast. Sie bleibt ein Entwurf, bis du „In den Stammbaum“ drückst. Ist sie noch nicht bestätigt, bekommt sie auf ihrem Profil das Zeichen „zu prüfen“.",
    "form": "Ich habe von einer Person erfahren",
    "anchor": "Neben wem?",
    "kind": "Wie verwandt?",
    "kinds": {
      "father": "der Vater",
      "mother": "die Mutter",
      "child": "das Kind",
      "spouse": "der Ehemann oder die Ehefrau",
      "sibling": "der Bruder oder die Schwester"
    },
    "given": "Vorname",
    "surname": "Familienname",
    "birthSurname": "Geburtsname, falls bekannt",
    "birth": "Geburtsjahr oder -datum",
    "birthPlace": "Geburtsort",
    "sex": "Ist",
    "sexM": "ein Mann",
    "sexF": "eine Frau",
    "sexU": "weiß nicht",
    "living": "Lebt noch",
    "heard": "Woher weißt du es? (wer es gesagt hat, welches Dokument)",
    "save": "Als Entwurf behalten",
    "drafts": "Entwürfe",
    "noDrafts": "Noch keine Entwürfe. Füll das Formular oben aus, wenn du von jemandem erfährst.",
    "line": "{name}: {kind} von {anchor}",
    "addTree": "In den Stammbaum",
    "addUnchecked": "Als „zu prüfen“ hinzufügen",
    "added": "{name} ist jetzt im Stammbaum.",
    "inTree": "Im Stammbaum",
    "seeProfile": "Profil ansehen",
    "seeTree": "Im Stammbaum ansehen",
    "room": "Freie Plätze im Stammbaum in der Gratiszeit: {left} von {cap}.",
    "full": "Der Stammbaum hat die Grenze der Gratiszeit erreicht ({cap} Personen). Mit einem Tarif kannst du weiter hinzufügen.",
    "errorDraft": "Der Entwurf wurde nicht gespeichert: schreib mindestens den Vornamen und wähle, neben wem er steht.",
    "errorAdd": "Hinzufügen nicht möglich: {msg}",
    "badge": "zu prüfen",
    "badgeText": "Einige Angaben zu dieser Person stammen aus einer noch nicht bestätigten Spur. Bestätige sie im Assistenten, wenn du dir sicher bist."
  },
  "soon": {
    "title": "Kommt in der nächsten Stufe",
    "s3": "Hier erscheinen die Spuren zum Prüfen aus den Schritten 1 und 2, jede mit ihrem Etikett: zu prüfen, von der Familie bestätigt, durch ein Dokument bestätigt oder passt nicht. Eingeladene Verwandte können sie bestätigen.",
    "s4": "Hier kannst du die gefundenen Personen mit einem Klick in den Stammbaum aufnehmen, mit ihren Verbindungen und der Quelle der Angabe, und sie dann im Stammbaum und in den Linien sehen."
  },
  "welcome": {
    "title": "Stammbaum-Assistent",
    "text": "Er hilft dir Schritt für Schritt: was noch fehlt, was du in der Familie fragen kannst und woher euer Name kommt.",
    "button": "Assistent öffnen"
  }
},
};

export const nlAsistent: A = {
  Asistent: {
  "label": "Stamboomassistent",
  "title": "Laten we de stamboom stap voor stap laten groeien",
  "intro": "We beginnen met wat je weet. Wat je niet weet, wordt een vraag voor de familie, geen gok: niets komt in de stamboom zonder jouw bevestiging.",
  "beta": "Proefversie, alleen zichtbaar voor beheerders.",
  "stepOf": "Stap {n} van {total}",
  "back": "Terug",
  "next": "Verder",
  "seeTree": "Bekijk de stamboom",
  "steps": {
    "s1": "Ik begin met wat ik weet",
    "s2": "De naam en de plaats",
    "s3": "Sporen om te controleren",
    "s4": "Toevoegen aan de stamboom"
  },
  "who": {
    "title": "Wie ben jij in de stamboom?",
    "text": "Kies jezelf in de lijst. De assistent gaat van jou naar je ouders, grootouders en overgrootouders."
  },
  "rel": {
    "eu": "jij",
    "f": "je vader",
    "m": "je moeder",
    "ff": "de opa van vaderskant",
    "fm": "de oma van vaderskant",
    "mf": "de opa van moederskant",
    "mm": "de oma van moederskant",
    "s3": "{sex, select, M {de overgrootvader} other {de overgrootmoeder}} van {side, select, tata {vaderskant} other {moederskant}}"
  },
  "gen": {
    "g0": "Jij",
    "g1": "De ouders",
    "g2": "De grootouders",
    "g3": "De overgrootouders"
  },
  "s1": {
    "text": "Dit ontbreekt nog tot aan de overgrootouders. Vul in wat je weet; vraag de rest aan iemand uit de familie.",
    "done": "Je hebt alles ingevuld wat de assistent kan controleren tot aan de overgrootouders. Ga verder met de naam en de plaats van de lijn.",
    "missing": {
      "an": "geboortejaar",
      "loc": "geboorteplaats",
      "numeFata": "meisjesnaam"
    },
    "missingList": "Ontbreekt: {list}",
    "noParent": "{sex, select, M {De vader} F {De moeder} other {Beide ouders}} van {name} ({rel}) {sex, select, M {ontbreekt} F {ontbreekt} other {ontbreken}}.",
    "complete": "Nu invullen",
    "ask": "Weet ik niet, ik vraag het iemand",
    "askWho": "Wie het zou kunnen weten: <b>{name}</b>, de oudste nog levende persoon in de stamboom.",
    "askNobody": "Vraag het aan de oudste persoon in de familie: een grootouder, een tante, een oom."
  },
  "interview": {
    "title": "Interviewblad",
    "text": "Vragen voor een ouder familielid, geschreven vanuit de gaten in de stamboom. Print ze, of leg je telefoon op tafel en neem de antwoorden op.",
    "q": {
      "an": "In welk jaar is {name} ({rel}) geboren?",
      "loc": "In welk dorp of welke stad is {name} ({rel}) geboren?",
      "numeFata": "Hoe heette {name} ({rel}) voor het huwelijk?",
      "parinte": "Hoe {sex, select, M {heette de vader} F {heette de moeder} other {heetten de ouders}} van {name} ({rel})? Weten jullie wanneer en waar ze geboren zijn?"
    },
    "general": {
      "g1": "Wat werd er in de familie verteld over onze naam en waar die vandaan komt?",
      "g2": "Uit welk dorp kwamen de grootouders en overgrootouders, en waarom zijn ze verhuisd?",
      "g3": "Waar worden oude papieren, foto’s of familiebrieven bewaard?"
    },
    "print": "Blad printen",
    "record": "Antwoorden van {name} opnemen",
    "tip": "Herinneringen van familieleden zijn kostbaar, maar het geheugen kan zich vergissen. Noteer ook van wie je elk gegeven hebt."
  },
  "s2": {
    "text": "Waar de naam vandaan komt en welke akten er op de plaats van herkomst bestonden. Alles komt uit de gecontroleerde pagina’s van de site; wat we niet weten, zeggen we.",
    "focus": "Aan welke lijn werk je?",
    "focusTata": "De lijn van je vader",
    "focusMama": "De lijn van je moeder",
    "spitaNote": "Een lijn volgt de achternaam van vader op zoon.",
    "names": "De namen van de lijn",
    "married": "Namen die door een huwelijk kwamen",
    "noNames": "We kennen de namen van deze lijn nog niet. Ga terug naar stap 1 en vul de ouders en grootouders in.",
    "variants": "Varianten: {list}",
    "tips": "Waar je naar kunt zoeken",
    "namePage": "De pagina van de naam {name}",
    "sameName": "Dezelfde naam betekent niet dezelfde familie: veel namen zijn los van elkaar in verschillende dorpen ontstaan.",
    "unknown": "We hebben nog geen gecontroleerde uitleg voor de naam {name}. We gokken niet: we hebben hem genoteerd om de uitleg zelf te schrijven.",
    "suffix": {
      "escu": "Bij benadering: de uitgang „-escu” laat meestal zien dat de familie naar een voorouder genoemd werd („die van Popa”, Popescu). Het zegt niets zekers over jouw familie.",
      "eanu": "Bij benadering: de uitgang „-eanu” of „-anu” laat meestal zien waar de familie vandaan kwam (Munteanu, uit de bergen). Het zegt niets zekers over jouw familie.",
      "ovici": "Bij benadering: de uitgang „-ovici” of „-evici” betekent „zoon van” en komt vaker voor in Moldavië, de Boekovina en het Banaat. Het zegt niets zekers over jouw familie."
    },
    "orientativ": "bij benadering",
    "verified": "uit de gecontroleerde lijst",
    "roOnly": "De uitleg is voorlopig alleen in het Roemeens."
  },
  "place": {
    "title": "De plaats van de lijn",
    "from": "{name} ({rel}) is geboren in {place}.",
    "region": "Historische regio: {regions}.",
    "county": "De pagina van district {county}",
    "noPlace": "We weten nog niet waar de lijn vandaan komt. De geboorteplaats van de oudste voorouder is het beste beginpunt.",
    "unresolved": "We hebben „{place}” niet op de kaart gevonden. Controleer de spelling op de kaart van de persoon: met dorp en district is het makkelijker.",
    "abroad": "De plaats ligt buiten Roemenië: zoek ook in dat land naar akten, en voor de familie van voor het vertrek naar hun dorp in Roemenië.",
    "records": "Welke akten er daar bestonden",
    "expectations": "Realistische verwachtingen: veel oude Roemeense registers staan niet online. Je vraagt ze meestal op bij de districtsdienst van het Nationaal Archief, het gemeentehuis of de parochie. Onlinebronnen helpen vooral om te weten waar je moet vragen.",
    "sources": "Gratis openbare bronnen",
    "guides": "Handige gidsen"
  },
  "piste": {
    "text": "Een spoor is iets om uit te zoeken of te controleren, geen feit. Het blijft „te controleren” tot iemand uit de familie of een document het bevestigt.",
    "suggestions": "Suggesties uit de stamboom",
    "sugParent": "Zoek uit {kind, select, father {wie de vader was} mother {wie de moeder was} other {wie de ouders waren}} van {name} ({rel}).",
    "sugDate": "Zoek {list} van {name} ({rel}) uit.",
    "sugSource": "Zoek in {source}: de namen {names}, {place}.",
    "follow": "Ik volg dit",
    "found": "Ik weet het nu",
    "openSource": "Bron openen",
    "mine": "De sporen van de familie",
    "none": "Je volgt nog geen spoor. Kies een suggestie of schrijf op wat je in de familie hebt gehoord.",
    "status": {
      "deVerificat": "Te controleren",
      "confirmatFamilie": "Bevestigd door familie",
      "confirmatDocument": "Bevestigd door een document",
      "nuSePotriveste": "Klopt niet"
    },
    "evidence": "Bewijs: {text}",
    "evidenceLabel": "Wie heeft het je verteld, of welk document heb je gevonden?",
    "evidenceNeeded": "Schrijf op wie het je vertelde of welk document je vond, zodat de stamboom bewaart waar het vandaan komt.",
    "confirmFamily": "Bevestigd door familie",
    "confirmDoc": "Bevestigd door een document",
    "notMatch": "Klopt niet",
    "reopen": "Heropenen",
    "noteTitle": "Ik hoorde iets in de familie",
    "noteLabel": "Wat heb je gehoord? (bijvoorbeeld: „opa zou in de jaren 30 uit Bihor zijn gekomen”)",
    "add": "Spoor toevoegen",
    "readOnly": "Alleen wie de stamboom mag bewerken, kan de sporen wijzigen."
  },
  "ciorne": {
    "text": "Schrijf de persoon op over wie je iets te weten kwam. Het blijft een concept tot je op „Toevoegen aan de stamboom” drukt. Is het nog niet bevestigd, dan krijgt de kaart het teken „te controleren”.",
    "form": "Ik kwam iemand op het spoor",
    "anchor": "Naast wie?",
    "kind": "Welke band?",
    "kinds": {
      "father": "de vader",
      "mother": "de moeder",
      "child": "het kind",
      "spouse": "de man of vrouw",
      "sibling": "de broer of zus"
    },
    "given": "Voornaam",
    "surname": "Achternaam",
    "birthSurname": "Meisjesnaam, als je die weet",
    "birth": "Geboortejaar of -datum",
    "birthPlace": "Geboorteplaats",
    "sex": "Is",
    "sexM": "een man",
    "sexF": "een vrouw",
    "sexU": "weet ik niet",
    "living": "Leeft nog",
    "heard": "Hoe weet je het? (wie het zei, welk document)",
    "save": "Bewaren als concept",
    "drafts": "Concepten",
    "noDrafts": "Nog geen concepten. Vul het formulier hierboven in als je over iemand hoort.",
    "line": "{name}: {kind} van {anchor}",
    "addTree": "Toevoegen aan de stamboom",
    "addUnchecked": "Toevoegen als „te controleren”",
    "added": "{name} staat nu in de stamboom.",
    "inTree": "In de stamboom",
    "seeProfile": "Kaart bekijken",
    "seeTree": "Bekijken in de stamboom",
    "room": "Vrije plaatsen in de stamboom tijdens de gratis periode: {left} van {cap}.",
    "full": "De stamboom heeft de grens van de gratis periode bereikt ({cap} personen). Met een abonnement kun je verder toevoegen.",
    "errorDraft": "Het concept is niet bewaard: schrijf minstens de voornaam en kies naast wie het komt.",
    "errorAdd": "Toevoegen lukte niet: {msg}",
    "badge": "te controleren",
    "badgeText": "Sommige gegevens over deze persoon komen uit een spoor dat nog niet is bevestigd. Bevestig het in de assistent zodra je het zeker weet."
  },
  "soon": {
    "title": "Komt in de volgende fase",
    "s3": "Hier verschijnen de sporen om te controleren uit stap 1 en 2, elk met een label: te controleren, bevestigd door familie, bevestigd door een document of klopt niet. Uitgenodigde familieleden kunnen ze bevestigen.",
    "s4": "Hier kun je de gevonden personen met één klik aan de stamboom toevoegen, met hun banden en de bron van de informatie, en ze daarna in de stamboom en de lijnen zien."
  },
  "welcome": {
    "title": "Stamboomassistent",
    "text": "Hij helpt je stap voor stap: wat nog ontbreekt, wat je in de familie kunt vragen en waar jullie naam vandaan komt.",
    "button": "Open de assistent"
  }
},
};

export const huAsistent: A = {
  Asistent: {
  "label": "Családfa-asszisztens",
  "title": "Építsük a családfát lépésről lépésre",
  "intro": "Abból indulunk ki, amit tudsz. Amit nem tudsz, az kérdés lesz a családnak, nem találgatás: semmi nem kerül a családfába a megerősítésed nélkül.",
  "beta": "Próbaváltozat, csak az adminisztrátorok látják.",
  "stepOf": "{n}. lépés / {total}",
  "back": "Vissza",
  "next": "Tovább",
  "seeTree": "A családfa megtekintése",
  "steps": {
    "s1": "Azzal kezdem, amit tudok",
    "s2": "A név és a hely",
    "s3": "Ellenőrizendő nyomok",
    "s4": "Hozzáadás a családfához"
  },
  "who": {
    "title": "Ki vagy te a családfában?",
    "text": "Válaszd ki magad a listából. Az asszisztens tőled indul a szüleid, nagyszüleid és dédszüleid felé."
  },
  "rel": {
    "eu": "te",
    "f": "az apád",
    "m": "az anyád",
    "ff": "apai nagyapa",
    "fm": "apai nagyanya",
    "mf": "anyai nagyapa",
    "mm": "anyai nagyanya",
    "s3": "{side, select, tata {apai} other {anyai}} {sex, select, M {dédapa} other {dédanya}}"
  },
  "gen": {
    "g0": "Te",
    "g1": "A szülők",
    "g2": "A nagyszülők",
    "g3": "A dédszülők"
  },
  "s1": {
    "text": "Ez hiányzik még a dédszülőkig. Töltsd ki, amit tudsz; a többit kérdezd meg valakitől a családban.",
    "done": "Mindent kitöltöttél, amit az asszisztens a dédszülőkig ellenőrizni tud. Lépj tovább az ág nevére és helyére.",
    "missing": {
      "an": "születési év",
      "loc": "születési hely",
      "numeFata": "lánykori név"
    },
    "missingList": "Hiányzik: {list}",
    "noParent": "Hiányzik {name} ({rel}) {sex, select, M {apja} F {anyja} other {mindkét szülője}}.",
    "complete": "Kitöltöm most",
    "ask": "Nem tudom, megkérdezek valakit",
    "askWho": "Aki tudhatja: <b>{name}</b>, a családfa legidősebb élő tagja.",
    "askNobody": "Kérdezd meg a család legidősebb tagját: egy nagyszülőt, nagynénit, nagybácsit."
  },
  "interview": {
    "title": "Interjúlap",
    "text": "Kérdések egy idősebb rokonnak, a családfa hiányaiból összeállítva. Nyomtasd ki, vagy tedd az asztalra a telefonod, és vedd fel a válaszokat.",
    "q": {
      "an": "Melyik évben született {name} ({rel})?",
      "loc": "Melyik faluban vagy városban született {name} ({rel})?",
      "numeFata": "Mi volt {name} ({rel}) neve a házassága előtt?",
      "parinte": "Hogy hívták {name} ({rel}) {sex, select, M {apját} F {anyját} other {szüleit}}? Tudjátok, mikor és hol születtek?"
    },
    "general": {
      "g1": "Mit meséltek a családban a nevünkről és arról, honnan ered?",
      "g2": "Melyik faluból jöttek a nagyszülők és dédszülők, és miért költöztek el?",
      "g3": "Hol őrzik a régi iratokat, fényképeket vagy családi leveleket?"
    },
    "print": "Lap nyomtatása",
    "record": "{name} válaszainak felvétele",
    "tip": "A rokonok emlékei értékesek, de az emlékezet tévedhet. Jegyezd fel azt is, kitől tudod az egyes dolgokat."
  },
  "s2": {
    "text": "Honnan ered a név, és milyen iratok voltak a származási helyen. Minden az oldal ellenőrzött lapjairól származik; amit nem tudunk, azt kimondjuk.",
    "focus": "Melyik ágon dolgozol?",
    "focusTata": "Apai ág",
    "focusMama": "Anyai ág",
    "spitaNote": "Egy ág a családnevet követi apáról fiúra.",
    "names": "Az ág nevei",
    "married": "Házassággal érkezett nevek",
    "noNames": "Még nem ismerjük ennek az ágnak a neveit. Térj vissza az 1. lépéshez, és töltsd ki a szülőket és nagyszülőket.",
    "variants": "Változatok: {list}",
    "tips": "Mit keress",
    "namePage": "A(z) {name} név oldala",
    "sameName": "Az azonos név nem jelent azonos családot: sok név egymástól függetlenül alakult ki különböző falvakban.",
    "unknown": "A(z) {name} névre még nincs ellenőrzött magyarázatunk. Nem találgatunk: feljegyeztük, hogy mi magunk írjuk meg.",
    "suffix": {
      "escu": "Tájékoztató jelleggel: az „-escu” végződés általában azt mutatja, hogy a családot egy ősről nevezték el („Popa népe”, Popescu). A te családodról semmi biztosat nem mond.",
      "eanu": "Tájékoztató jelleggel: az „-eanu” vagy „-anu” végződés általában azt mutatja, honnan jött a család (Munteanu, a hegyekből jött). A te családodról semmi biztosat nem mond.",
      "ovici": "Tájékoztató jelleggel: az „-ovici” vagy „-evici” végződés jelentése „valakinek a fia”, és gyakoribb Moldvában, Bukovinában és a Bánságban. A te családodról semmi biztosat nem mond."
    },
    "orientativ": "tájékoztató",
    "verified": "az ellenőrzött listából",
    "roOnly": "A magyarázat egyelőre csak románul olvasható."
  },
  "place": {
    "title": "Az ág helye",
    "from": "{name} ({rel}) születési helye: {place}.",
    "region": "Történelmi régió: {regions}.",
    "county": "{county} megye oldala",
    "noPlace": "Még nem tudjuk, honnan ered az ág. A legidősebb ős születési helye a legjobb kiindulópont.",
    "unresolved": "Nem találtuk meg a térképen ezt: „{place}”. Ellenőrizd az írásmódot az adatlapon: a falu és a megye nevével könnyebb.",
    "abroad": "A hely Románián kívül van: abban az országban is keress iratokat, a kivándorlás előtti családnak pedig a romániai faluját.",
    "records": "Milyen iratok voltak ott",
    "expectations": "Reális elvárások: sok régi romániai anyakönyv nincs fent az interneten. Általában a Nemzeti Levéltár megyei hivatalától, a polgármesteri hivataltól vagy a plébániától kérhetők. Az online források főleg abban segítenek, hogy tudd, hol érdeklődj.",
    "sources": "Ingyenes nyilvános források",
    "guides": "Hasznos útmutatók"
  },
  "piste": {
    "text": "A nyom valami, amit ki kell deríteni vagy ellenőrizni, nem tény. „Ellenőrizendő” marad, amíg valaki a családból vagy egy irat meg nem erősíti.",
    "suggestions": "Javaslatok a családfából",
    "sugParent": "Derítsd ki, {kind, select, father {ki volt az apja} mother {ki volt az anyja} other {kik voltak a szülei}}: {name} ({rel}).",
    "sugDate": "Derítsd ki: {list} – {name} ({rel}).",
    "sugSource": "Keress itt: {source}. Nevek: {names}, {place}.",
    "follow": "Követem",
    "found": "Megtudtam",
    "openSource": "Forrás megnyitása",
    "mine": "A család nyomai",
    "none": "Még nem követsz egy nyomot sem. Válassz egy javaslatot, vagy írd le, amit a családban hallottál.",
    "status": {
      "deVerificat": "Ellenőrizendő",
      "confirmatFamilie": "A család megerősítette",
      "confirmatDocument": "Irat erősítette meg",
      "nuSePotriveste": "Nem egyezik"
    },
    "evidence": "Bizonyíték: {text}",
    "evidenceLabel": "Kitől hallottad, vagy milyen iratot találtál?",
    "evidenceNeeded": "Írd le, kitől hallottad vagy milyen iratot találtál, hogy a családfa megőrizze, honnan tudjuk.",
    "confirmFamily": "A család megerősítette",
    "confirmDoc": "Irat erősítette meg",
    "notMatch": "Nem egyezik",
    "reopen": "Újranyitás",
    "noteTitle": "Hallottam valamit a családban",
    "noteLabel": "Mit hallottál? (például: „a nagyapa a 30-as években Biharból jött”)",
    "add": "Nyom hozzáadása",
    "readOnly": "A nyomokat csak azok módosíthatják, akik szerkeszthetik a családfát."
  },
  "ciorne": {
    "text": "Írd le a személyt, akiről tudomást szereztél. Piszkozat marad, amíg meg nem nyomod a „Hozzáadás a családfához” gombot. Ha még nincs megerősítve, az adatlapján „ellenőrizendő” jelet kap.",
    "form": "Tudomást szereztem valakiről",
    "anchor": "Ki mellé?",
    "kind": "Milyen rokon?",
    "kinds": {
      "father": "apa",
      "mother": "anya",
      "child": "gyermek",
      "spouse": "férj vagy feleség",
      "sibling": "testvér"
    },
    "given": "Keresztnév",
    "surname": "Vezetéknév",
    "birthSurname": "Leánykori név, ha tudod",
    "birth": "Születési év vagy dátum",
    "birthPlace": "Születési hely",
    "sex": "Neme",
    "sexM": "férfi",
    "sexF": "nő",
    "sexU": "nem tudom",
    "living": "Él",
    "heard": "Honnan tudod? (ki mondta, milyen irat)",
    "save": "Megtartom piszkozatként",
    "drafts": "Piszkozatok",
    "noDrafts": "Még nincs piszkozatod. Töltsd ki a fenti űrlapot, ha megtudsz valakiről valamit.",
    "line": "{name}: {anchor} – {kind}",
    "addTree": "Hozzáadás a családfához",
    "addUnchecked": "Hozzáadás „ellenőrizendőként”",
    "added": "{name} most már a családfában van.",
    "inTree": "A családfában",
    "seeProfile": "Adatlap",
    "seeTree": "Megnézem a családfában",
    "room": "Szabad helyek a családfában az ingyenes időszakban: {left} / {cap}.",
    "full": "A családfa elérte az ingyenes időszak határát ({cap} személy). Előfizetéssel tovább bővítheted.",
    "errorDraft": "A piszkozat nem mentődött: írd be legalább a keresztnevet, és válaszd ki, ki mellé kerül.",
    "errorAdd": "Nem sikerült hozzáadni: {msg}",
    "badge": "ellenőrizendő",
    "badgeText": "A személy néhány adata még meg nem erősített nyomból származik. Erősítsd meg az asszisztensben, amikor biztosan tudod."
  },
  "soon": {
    "title": "A következő szakaszban jön",
    "s3": "Itt jelennek meg az 1. és 2. lépés ellenőrizendő nyomai, mindegyik a saját címkéjével: ellenőrizendő, a család megerősítette, irat erősítette meg, vagy nem egyezik. A meghívott rokonok is megerősíthetik őket.",
    "s4": "Itt egy kattintással felveheted a családfába a megtalált személyeket, a kapcsolataikkal és az adat forrásával, majd megnézheted őket a családfában és az ágakon."
  },
  "welcome": {
    "title": "Családfa-asszisztens",
    "text": "Lépésről lépésre segít: mi hiányzik még, mit kérdezz a családban, és honnan ered a nevetek.",
    "button": "Az asszisztens megnyitása"
  }
},
};

export const heAsistent: A = {
  Asistent: {
  "label": "עוזר העץ",
  "title": "בואו נגדל את העץ, צעד אחר צעד",
  "intro": "מתחילים ממה שאתה יודע. מה שלא ידוע הופך לשאלה למשפחה, לא לניחוש: שום דבר לא נכנס לעץ בלי שתאשר.",
  "beta": "גרסת ניסיון, גלויה למנהלים בלבד.",
  "stepOf": "שלב {n} מתוך {total}",
  "back": "חזרה",
  "next": "הלאה",
  "seeTree": "לצפייה בעץ",
  "steps": {
    "s1": "מתחיל ממה שאני יודע",
    "s2": "השם והמקום",
    "s3": "כיוונים לבדיקה",
    "s4": "הוספה לעץ"
  },
  "who": {
    "title": "מי אתה בעץ?",
    "text": "בחר את עצמך מהרשימה. העוזר יוצא ממך אל ההורים, הסבים והסבים רבא."
  },
  "rel": {
    "eu": "אתה",
    "f": "אביך",
    "m": "אמך",
    "ff": "הסבא מצד האב",
    "fm": "הסבתא מצד האב",
    "mf": "הסבא מצד האם",
    "mm": "הסבתא מצד האם",
    "s3": "{sex, select, M {סבא רבא} other {סבתא רבא}} מצד {side, select, tata {האב} other {האם}}"
  },
  "gen": {
    "g0": "אתה",
    "g1": "ההורים",
    "g2": "הסבים",
    "g3": "הסבים רבא"
  },
  "s1": {
    "text": "זה מה שעוד חסר עד הסבים רבא. מלא מה שאתה יודע; את השאר שאל מישהו מהמשפחה.",
    "done": "מילאת את כל מה שהעוזר יכול לבדוק עד הסבים רבא. המשך לשם ולמקום של השושלת.",
    "missing": {
      "an": "שנת לידה",
      "loc": "מקום לידה",
      "numeFata": "שם נעורים"
    },
    "missingList": "חסר: {list}",
    "noParent": "{sex, select, M {חסר האב} F {חסרה האם} other {חסרים שני ההורים}} של {name} ({rel}).",
    "complete": "אמלא עכשיו",
    "ask": "לא יודע, אשאל מישהו",
    "askWho": "מי שעשוי לדעת: <b>{name}</b>, האדם החי המבוגר ביותר בעץ.",
    "askNobody": "שאל את האדם המבוגר ביותר במשפחה: סבא או סבתא, דודה, דוד."
  },
  "interview": {
    "title": "דף ראיון",
    "text": "שאלות לקרוב משפחה מבוגר, שנכתבו מתוך החסרים בעץ. הדפס אותן, או הנח את הטלפון על השולחן והקלט את התשובות.",
    "q": {
      "an": "באיזו שנה נולד/ה {name} ({rel})?",
      "loc": "באיזה כפר או עיר נולד/ה {name} ({rel})?",
      "numeFata": "איך קראו ל{name} ({rel}) לפני הנישואים?",
      "parinte": "איך קראו {sex, select, M {לאב} F {לאם} other {להורים}} של {name} ({rel})? אתם יודעים מתי ואיפה נולדו?"
    },
    "general": {
      "g1": "מה סיפרו במשפחה על שם המשפחה שלנו ומאיפה הוא בא?",
      "g2": "מאיזה כפר יצאו הסבים והסבים רבא, ולמה עברו?",
      "g3": "איפה שמורים מסמכים ישנים, תמונות או מכתבים משפחתיים?"
    },
    "print": "הדפסת הדף",
    "record": "הקלטת התשובות של {name}",
    "tip": "הזיכרונות של הקרובים יקרים, אבל הזיכרון יכול לטעות. רשום גם ממי שמעת כל דבר."
  },
  "s2": {
    "text": "מאיפה בא השם ואילו רישומים היו במקום המוצא. הכול מגיע מהעמודים שנבדקו באתר; כשאיננו יודעים, אנחנו אומרים זאת.",
    "focus": "על איזו שושלת אתה עובד?",
    "focusTata": "השושלת של אביך",
    "focusMama": "השושלת של אמך",
    "spitaNote": "שושלת עוקבת אחרי שם המשפחה מאב לבן.",
    "names": "שמות השושלת",
    "married": "שמות שנכנסו בנישואים",
    "noNames": "עדיין איננו יודעים את השמות בשושלת הזו. חזור לשלב 1 ומלא את ההורים והסבים.",
    "variants": "גרסאות: {list}",
    "tips": "מה לחפש",
    "namePage": "העמוד של השם {name}",
    "sameName": "אותו שם אינו אומר אותה משפחה: שמות רבים נוצרו בנפרד בכפרים שונים.",
    "unknown": "עדיין אין לנו הסבר שנבדק לשם {name}. איננו מנחשים: רשמנו אותו כדי לכתוב את ההסבר בעצמנו.",
    "suffix": {
      "escu": "בקירוב: הסיומת ‎-escu מראה בדרך כלל שהמשפחה נקראה על שם אב קדמון (״אלה של פּוֹפָּה״, Popescu). זה לא אומר דבר ודאי על המשפחה שלך.",
      "eanu": "בקירוב: הסיומת ‎-eanu או ‎-anu מראה בדרך כלל מאיפה באה המשפחה (Munteanu, מן ההרים). זה לא אומר דבר ודאי על המשפחה שלך.",
      "ovici": "בקירוב: הסיומת ‎-ovici או ‎-evici פירושה ״בן של״ והיא נפוצה יותר במולדובה, בבוקובינה ובבנאט. זה לא אומר דבר ודאי על המשפחה שלך."
    },
    "orientativ": "בקירוב",
    "verified": "מהרשימה שנבדקה",
    "roOnly": "בינתיים ההסבר זמין ברומנית בלבד."
  },
  "place": {
    "title": "המקום של השושלת",
    "from": "{name} ({rel}) נולד/ה ב{place}.",
    "region": "אזור היסטורי: {regions}.",
    "county": "העמוד של מחוז {county}",
    "noPlace": "עדיין איננו יודעים מאיפה באה השושלת. מקום הלידה של האב הקדמון הוותיק ביותר הוא נקודת ההתחלה הטובה ביותר.",
    "unresolved": "לא מצאנו את ״{place}״ במפה. בדוק את האיות בכרטיס: עם שם הכפר והמחוז קל יותר למצוא.",
    "abroad": "המקום נמצא מחוץ לרומניה: חפש רישומים גם במדינה ההיא, ולמשפחה שלפני ההגירה, את הכפר שלה ברומניה.",
    "records": "אילו רישומים היו שם",
    "expectations": "ציפיות מציאותיות: רבים מהרישומים הישנים ברומניה אינם ברשת. בדרך כלל מבקשים אותם מהסניף המחוזי של הארכיון הלאומי, מהעירייה או מהקהילה הדתית. מקורות ברשת עוזרים בעיקר לדעת איפה לשאול.",
    "sources": "מקורות ציבוריים חינמיים",
    "guides": "מדריכים מתאימים"
  },
  "piste": {
    "text": "כיוון הוא משהו שצריך לברר או לבדוק, לא עובדה. הוא נשאר „לבדיקה” עד שמישהו מהמשפחה או מסמך מאשרים אותו.",
    "suggestions": "הצעות מתוך העץ",
    "sugParent": "ברר {kind, select, father {מי היה האב} mother {מי הייתה האם} other {מי היו ההורים}} של {name} ({rel}).",
    "sugDate": "ברר את {list} של {name} ({rel}).",
    "sugSource": "חפש ב־{source}: השמות {names}, {place}.",
    "follow": "אני עוקב",
    "found": "גיליתי",
    "openSource": "פתח את המקור",
    "mine": "הכיוונים של המשפחה",
    "none": "עדיין אינך עוקב אחר אף כיוון. בחר אחת ההצעות או כתוב מה שמעת במשפחה.",
    "status": {
      "deVerificat": "לבדיקה",
      "confirmatFamilie": "אושר על ידי המשפחה",
      "confirmatDocument": "אושר במסמך",
      "nuSePotriveste": "לא מתאים"
    },
    "evidence": "הוכחה: {text}",
    "evidenceLabel": "ממי שמעת, או איזה מסמך מצאת?",
    "evidenceNeeded": "כתוב ממי שמעת או איזה מסמך מצאת, כדי שהעץ ישמור מאיפה זה ידוע.",
    "confirmFamily": "אושר על ידי המשפחה",
    "confirmDoc": "אושר במסמך",
    "notMatch": "לא מתאים",
    "reopen": "פתח מחדש",
    "noteTitle": "שמעתי משהו במשפחה",
    "noteLabel": "מה שמעת? (לדוגמה: „סבא הגיע מביהור בשנות ה־30”)",
    "add": "הוסף כיוון",
    "readOnly": "רק מי שיכול לערוך את העץ משנה את הכיוונים."
  },
  "ciorne": {
    "text": "כתוב את האדם שגילית עליו. הוא נשאר טיוטה עד שתלחץ „הוסף לעץ”. אם עדיין לא אושר, יופיע בכרטיס שלו הסימן „לבדיקה”.",
    "form": "גיליתי על אדם",
    "anchor": "ליד מי?",
    "kind": "מה הקשר?",
    "kinds": {
      "father": "האב",
      "mother": "האם",
      "child": "הילד",
      "spouse": "בן או בת הזוג",
      "sibling": "האח או האחות"
    },
    "given": "שם פרטי",
    "surname": "שם משפחה",
    "birthSurname": "שם נעורים, אם ידוע לך",
    "birth": "שנת או תאריך לידה",
    "birthPlace": "מקום לידה",
    "sex": "מין",
    "sexM": "גבר",
    "sexF": "אישה",
    "sexU": "לא ידוע לי",
    "living": "בחיים",
    "heard": "מאיפה אתה יודע? (מי אמר, איזה מסמך)",
    "save": "שמור כטיוטה",
    "drafts": "טיוטות",
    "noDrafts": "אין עדיין טיוטות. מלא את הטופס למעלה כשתגלה על מישהו.",
    "line": "{name}: {kind} של {anchor}",
    "addTree": "הוסף לעץ",
    "addUnchecked": "הוסף כ„לבדיקה”",
    "added": "{name} נמצא עכשיו בעץ.",
    "inTree": "בעץ",
    "seeProfile": "צפה בכרטיס",
    "seeTree": "צפה בעץ",
    "room": "מקומות פנויים בעץ בתקופה החינמית: {left} מתוך {cap}.",
    "full": "העץ הגיע למגבלת התקופה החינמית ({cap} אנשים). עם מנוי אפשר להמשיך להוסיף.",
    "errorDraft": "הטיוטה לא נשמרה: כתוב לפחות שם פרטי ובחר ליד מי היא.",
    "errorAdd": "לא הצלחנו להוסיף: {msg}",
    "badge": "לבדיקה",
    "badgeText": "חלק מהפרטים על אדם זה מגיעים מכיוון שעדיין לא אושר. אשר אותו בעוזר כשתדע בוודאות."
  },
  "soon": {
    "title": "יגיע בשלב הבא",
    "s3": "כאן יופיעו הכיוונים לבדיקה משלבים 1 ו־2, כל אחד עם התווית שלו: לבדיקה, אושר על ידי המשפחה, אושר במסמך, או לא מתאים. קרובים שהוזמנו יוכלו לאשר אותם.",
    "s4": "כאן תוכל להוסיף לעץ בלחיצה אחת את האנשים שנמצאו, עם הקשרים שלהם ומקור המידע, ואז לראות אותם בעץ ובשושלות."
  },
  "welcome": {
    "title": "עוזר העץ",
    "text": "הוא עוזר צעד אחר צעד: מה עוד חסר, מה לשאול במשפחה ומאיפה בא שם המשפחה שלכם.",
    "button": "פתיחת העוזר"
  }
},
};
