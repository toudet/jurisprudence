(function () {
  'use strict';

  var ARRETS_DE_REFERENCE = [
    {
      id: 'cc-1982-01-16-81132dc',
      nom: 'Loi de nationalisation',
      kind: 'Décision',
      court: 'Conseil constitutionnel',
      courtShort: 'CC',
      date: '16 janvier 1982',
      dateISO: '1982-01-16',
      numero: 'n° 81-132 DC',
      matiere: 'Droit constitutionnel',
      matiereKey: 'constitutionnel',
      titre: 'Nationalisations : le contrôle constitutionnel de la loi',
      faits: 'Le Parlement adopte une loi nationalisant plusieurs groupes bancaires et industriels. Des parlementaires saisissent le Conseil constitutionnel, notamment sur les conditions de transfert de propriété et l’indemnisation des actionnaires.',
      probleme: 'À quelles conditions une loi de nationalisation respecte-t-elle les exigences constitutionnelles relatives à la propriété et à l’indemnisation ?',
      solution: 'Le Conseil constitutionnel juge que le législateur peut décider des nationalisations, mais que l’indemnisation doit être juste. Les dispositions d’indemnisation étant inséparables du reste de la loi, il déclare l’ensemble de la loi non conforme à la Constitution.',
      notions: [
        { terme: 'Contrôle de constitutionnalité', definition: 'Contrôle de la conformité d’une loi à la Constitution et aux normes auxquelles renvoie son Préambule.' },
        { terme: 'Droit de propriété', definition: 'Droit protégé par la Déclaration de 1789, dont les atteintes doivent répondre aux conditions constitutionnelles.' },
        { terme: 'Nationalisation', definition: 'Transfert d’une entreprise du secteur privé au secteur public selon les règles fixées par la loi.' }
      ],
      portee: 'La décision illustre le contrôle des lois économiques et la protection constitutionnelle de la propriété lors des nationalisations.',
      quiz: {
        question: 'Quel enjeu constitutionnel majeur le Conseil examine-t-il dans cette décision ?',
        options: ['La conformité des nationalisations, notamment au regard de la propriété et de son indemnisation', 'La compétence des juridictions pénales pour contrôler les décrets', 'Le droit de grève dans les entreprises publiques'],
        bonne: 0,
        explication: 'Le Conseil contrôle les conditions de nationalisation et les garanties offertes aux actionnaires.'
      },
      source: { label: 'Texte intégral — Conseil constitutionnel', url: 'https://www.conseil-constitutionnel.fr/decision/1982/81132DC.htm' }
    },
    {
      id: 'tc-1921-01-22-00706',
      nom: 'Bac d’Eloka',
      kind: 'Arrêt',
      court: 'Tribunal des conflits',
      courtShort: 'TC',
      date: '22 janvier 1921',
      dateISO: '1921-01-22',
      numero: 'n° 00706',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Service public industriel et commercial : le juge compétent',
      faits: 'Un bac exploité contre rémunération par la colonie de Côte-d’Ivoire fait naufrage et endommage un véhicule. La société propriétaire saisit le juge judiciaire pour obtenir réparation.',
      probleme: 'Quel ordre de juridiction juge les dommages causés par un service public exploité dans les mêmes conditions qu’une entreprise privée ?',
      solution: 'Le Tribunal des conflits relève que le bac assure un service de transport rémunéré dans des conditions comparables à celles d’un industriel ordinaire. Le litige relève donc du juge judiciaire.',
      notions: [
        { terme: 'SPIC', definition: 'Service public industriel et commercial, dont l’activité et le fonctionnement se rapprochent de ceux d’une entreprise privée.' },
        { terme: 'Compétence juridictionnelle', definition: 'Répartition des litiges entre les ordres administratif et judiciaire.' }
      ],
      portee: 'L’arrêt fonde la distinction entre services publics administratifs et industriels et commerciaux, ainsi que ses conséquences sur la compétence du juge.',
      quiz: {
        question: 'Pourquoi le juge judiciaire est-il compétent dans l’affaire du bac d’Eloka ?',
        options: ['Le bac fournit, contre rémunération, un service de transport exploité comme une entreprise ordinaire', 'Tout dommage causé par une personne publique relève du juge judiciaire', 'La société a choisi librement l’ordre de juridiction'],
        bonne: 0,
        explication: 'Le service de transport était exploité dans les mêmes conditions qu’un industriel ordinaire.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/TC/decision/1921-01-22/00706' }
    },
    {
      id: 'ce-1903-02-06-07496',
      nom: 'Terrier',
      kind: 'Arrêt',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '6 février 1903',
      dateISO: '1903-02-06',
      numero: 'n° 7496',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Service public départemental et compétence administrative',
      faits: 'Un particulier réclame au département la rémunération promise pour la destruction d’animaux nuisibles. L’administration refuse de lui verser la somme demandée.',
      probleme: 'Le litige relatif à l’exécution d’une mission départementale de service public relève-t-il du juge administratif ?',
      solution: 'Le Conseil d’État se reconnaît compétent pour connaître du litige, qui porte sur l’exécution d’un service public organisé par le département.',
      notions: [
        { terme: 'Service public', definition: 'Activité d’intérêt général assumée ou contrôlée par une personne publique.' },
        { terme: 'Compétence administrative', definition: 'Compétence du juge administratif pour connaître, en principe, des litiges liés à l’action administrative.' }
      ],
      portee: 'Dans le prolongement de Blanco, l’arrêt rattache la compétence administrative à l’existence d’un service public départemental.',
      quiz: {
        question: 'Quel élément fonde la compétence du Conseil d’État dans Terrier ?',
        options: ['Le litige concerne l’exécution d’un service public départemental', 'Le contrat a été conclu entre deux sociétés commerciales', 'Le demandeur est un agent de l’État'],
        bonne: 0,
        explication: 'Le litige porte sur une activité de service public organisée par le département.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/1903-02-06/7496' }
    },
    {
      id: 'ce-1936-02-07-43321',
      nom: 'Jamart',
      kind: 'Arrêt',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '7 février 1936',
      dateISO: '1936-02-07',
      numero: 'n° 43321',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le pouvoir réglementaire des chefs de service',
      faits: 'Le ministre des Pensions interdit au médecin Jamart l’accès aux centres de réforme, où il assistait des anciens militaires. Le médecin conteste cette interdiction devant le Conseil d’État.',
      probleme: 'Jusqu’où un ministre peut-il limiter l’accès d’un professionnel aux locaux d’un service pour en assurer le bon fonctionnement ?',
      solution: 'Le Conseil d’État rappelle que les ministres, comme chefs de service, peuvent prendre les mesures nécessaires au fonctionnement de l’administration. Toutefois, l’interdiction nominative, générale et sans limitation de durée prononcée contre Jamart excède ce pouvoir, faute de circonstances exceptionnelles.',
      notions: [
        { terme: 'Chef de service', definition: 'Autorité responsable de l’organisation et du fonctionnement d’un service administratif.' },
        { terme: 'Pouvoir réglementaire', definition: 'Pouvoir d’édicter des règles générales et impersonnelles dans les limites fixées par les normes supérieures.' }
      ],
      portee: 'Jamart consacre le pouvoir d’organisation des chefs de service, tout en soumettant ses mesures au contrôle du juge.',
      quiz: {
        question: 'Quel pouvoir l’arrêt Jamart reconnaît-il aux ministres ?',
        options: ['Prendre les mesures nécessaires au bon fonctionnement de leurs services, dans les limites du droit', 'Interdire sans limite toute activité professionnelle dans un service', 'Écarter le contrôle du juge administratif'],
        bonne: 0,
        explication: 'Le ministre peut organiser son service, mais les restrictions individuelles doivent être justifiées et proportionnées.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1936-02-07/43321' }
    },
    {
      id: 'ce-1950-02-17-86949',
      nom: 'Dame Lamotte',
      kind: 'Arrêt',
      court: 'Conseil d’État, Assemblée',
      courtShort: 'CE, Ass.',
      date: '17 février 1950',
      dateISO: '1950-02-17',
      numero: 'n° 86949',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le recours pour excès de pouvoir ouvert même sans texte',
      faits: 'Une loi prévoit qu’une concession de terres ne peut faire l’objet d’aucun recours. Dame Lamotte demande néanmoins au Conseil d’État l’annulation de la concession.',
      probleme: 'Une formule législative générale excluant « tout recours » supprime-t-elle nécessairement le recours pour excès de pouvoir ?',
      solution: 'Le Conseil d’État juge que le recours pour excès de pouvoir est ouvert, même sans texte, contre tout acte administratif. La loi ne l’a pas écarté de manière suffisamment explicite.',
      notions: [
        { terme: 'Recours pour excès de pouvoir', definition: 'Recours visant à obtenir l’annulation d’un acte administratif illégal.' },
        { terme: 'Principe général du droit', definition: 'Règle jurisprudentielle que l’administration doit respecter, même sans texte législatif exprès.' }
      ],
      portee: 'L’arrêt garantit un recours juridictionnel de principe contre les actes administratifs.',
      quiz: {
        question: 'Quelle règle centrale ressort de l’arrêt Dame Lamotte ?',
        options: ['Le recours pour excès de pouvoir est ouvert même sans texte contre tout acte administratif', 'Toute décision administrative est insusceptible de recours', 'Un recours n’est recevable qu’avec l’accord de l’administration'],
        bonne: 0,
        explication: 'Le recours pour excès de pouvoir demeure ouvert, sauf exclusion législative explicite.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1950-02-17/86949' }
    },
    {
      id: 'ce-2007-02-22-264541',
      nom: 'APREI',
      kind: 'Décision',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '22 février 2007',
      dateISO: '2007-02-22',
      numero: 'n° 264541',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Une personne privée peut-elle gérer un service public ?',
      faits: 'Une association privée gère un établissement d’aide par le travail. La question se pose de savoir si cette activité constitue un service public et entraîne des obligations de communication de documents.',
      probleme: 'À quelles conditions une activité exercée par une personne privée peut-elle être qualifiée de service public ?',
      solution: 'Le Conseil d’État rappelle qu’une personne privée peut gérer un service public. Il recherche notamment l’intention de la personne publique, les conditions de création et de fonctionnement de l’activité, les obligations imposées et le contrôle exercé.',
      notions: [
        { terme: 'Personne privée', definition: 'Personne physique ou morale de droit privé, distincte d’une personne publique.' },
        { terme: 'Service public', definition: 'Activité d’intérêt général assumée ou contrôlée par une personne publique, y compris lorsqu’elle est confiée à un organisme privé.' }
      ],
      portee: 'APREI précise les critères de qualification d’un service public géré par une personne privée.',
      quiz: {
        question: 'La gestion d’un service public est-elle réservée aux personnes publiques ?',
        options: ['Non, une personne privée peut aussi en être chargée', 'Oui, sans exception', 'Oui, sauf si l’activité est rémunérée'],
        bonne: 0,
        explication: 'Une personne privée peut gérer un service public si les critères dégagés par la jurisprudence sont réunis.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/2007-02-22/264541' }
    },
    {
      id: 'ce-1910-03-04-29373',
      nom: 'Thérond',
      kind: 'Arrêt',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '4 mars 1910',
      dateISO: '1910-03-04',
      numero: 'n° 29373',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Contrat communal et exécution d’un service public',
      faits: 'La ville de Montpellier confie à M. Thérond la capture des animaux errants et l’enlèvement des animaux morts. Un désaccord survient sur l’exécution et la rémunération de cette mission.',
      probleme: 'Le contrat conclu par une commune pour répondre à un besoin d’intérêt général relève-t-il du juge administratif ?',
      solution: 'Le Conseil d’État rattache le contrat à l’exécution d’un service public communal et se reconnaît compétent pour trancher le litige.',
      notions: [
        { terme: 'Contrat administratif', definition: 'Contrat soumis au droit administratif en raison notamment de son objet, de ses clauses ou de la qualité des parties.' },
        { terme: 'Service public communal', definition: 'Activité d’intérêt général organisée ou prise en charge par une commune.' }
      ],
      portee: 'Thérond illustre le lien entre l’exécution d’un service public local et la qualification administrative du contrat.',
      quiz: {
        question: 'Pourquoi le contrat Thérond relève-t-il du juge administratif ?',
        options: ['Il confie une mission liée à un service public communal', 'Il concerne exclusivement deux personnes privées', 'Il porte sur un bail d’habitation ordinaire'],
        bonne: 0,
        explication: 'Le contrat porte sur une mission d’intérêt général organisée par la commune.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1910-03-04/29373' }
    },
    {
      id: 'cjce-1978-03-09-106-77',
      nom: 'Simmenthal',
      kind: 'Arrêt',
      court: 'Cour de justice des Communautés européennes',
      courtShort: 'CJCE',
      date: '9 mars 1978',
      dateISO: '1978-03-09',
      numero: 'aff. 106/77',
      matiere: 'Droit européen',
      matiereKey: 'europeen',
      titre: 'Le juge national écarte la loi contraire au droit de l’Union',
      faits: 'Une société conteste des frais sanitaires perçus lors de l’importation de viande en Italie. Une loi nationale postérieure prévoit un régime incompatible avec le droit communautaire applicable.',
      probleme: 'Le juge national doit-il attendre l’abrogation ou l’invalidation d’une loi nationale contraire au droit communautaire ?',
      solution: 'La Cour juge que le juge national doit assurer immédiatement le plein effet du droit communautaire et laisser inappliquée toute disposition nationale contraire, même postérieure.',
      notions: [
        { terme: 'Primauté', definition: 'Principe selon lequel le droit de l’Union applicable prévaut sur les règles nationales incompatibles.' },
        { terme: 'Juge national', definition: 'Juridiction d’un État membre chargée d’appliquer le droit de l’Union dans les litiges dont elle est saisie.' }
      ],
      portee: 'Simmenthal précise que chaque juge national doit garantir l’effectivité du droit de l’Union dans son litige.',
      quiz: {
        question: 'Que doit faire le juge national face à une loi incompatible avec une règle de l’Union applicable ?',
        options: ['Laisser la loi inappliquée dans le litige', 'Attendre obligatoirement que le Parlement l’abroge', 'Saisir systématiquement la Cour de justice avant de statuer'],
        bonne: 0,
        explication: 'Le juge doit assurer immédiatement le plein effet du droit de l’Union.'
      },
      source: { label: 'Texte intégral — EUR-Lex', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:61977CJ0106' }
    },
    {
      id: 'ce-2006-03-24-288460',
      nom: 'Société KPMG',
      kind: 'Décision',
      court: 'Conseil d’État, Assemblée',
      courtShort: 'CE, Ass.',
      date: '24 mars 2006',
      dateISO: '2006-03-24',
      numero: 'n° 288460',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Sécurité juridique : prévoir des mesures transitoires',
      faits: 'Une nouvelle réglementation modifie les conditions applicables aux intermédiaires d’assurance. Des professionnels contestent son application immédiate à des situations en cours.',
      probleme: 'Le principe de sécurité juridique peut-il obliger le pouvoir réglementaire à prévoir une période de transition ?',
      solution: 'Le Conseil d’État consacre le principe de sécurité juridique et juge que des mesures transitoires sont nécessaires lorsque l’application immédiate de nouvelles règles porterait une atteinte excessive aux situations en cours.',
      notions: [
        { terme: 'Sécurité juridique', definition: 'Exigence de prévisibilité et de stabilité raisonnable des règles de droit.' },
        { terme: 'Mesures transitoires', definition: 'Dispositions qui aménagent le passage d’un ancien régime juridique à un nouveau.' }
      ],
      portee: 'KPMG impose au pouvoir réglementaire d’anticiper les effets excessifs d’un changement immédiat de réglementation.',
      quiz: {
        question: 'Quand des mesures transitoires peuvent-elles être nécessaires ?',
        options: ['Lorsque l’application immédiate d’une nouvelle règle porte une atteinte excessive aux situations en cours', 'À chaque modification d’un règlement', 'Uniquement si le Parlement le demande'],
        bonne: 0,
        explication: 'La sécurité juridique peut exiger une transition adaptée à la situation des personnes concernées.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/2006-03-24/288460' }
    },
    {
      id: 'ce-1901-03-29-94580',
      nom: 'Casanova',
      kind: 'Arrêt',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '29 mars 1901',
      dateISO: '1901-03-29',
      numero: 'n° 94580',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le contribuable communal peut contester une dépense locale',
      faits: 'Un contribuable de la commune de L… conteste une délibération municipale qui engage des dépenses au profit d’un médecin. Il soutient que la dépense porte atteinte aux intérêts financiers de la commune.',
      probleme: 'Un contribuable communal peut-il agir contre une décision qui entraîne une dépense pour la commune ?',
      solution: 'Le Conseil d’État admet qu’un contribuable communal justifiant d’un intérêt suffisant peut demander l’annulation d’une décision ayant des conséquences sur les finances de la commune.',
      notions: [
        { terme: 'Intérêt à agir', definition: 'Lien suffisamment direct entre le requérant et l’acte contesté, nécessaire pour saisir le juge.' },
        { terme: 'Contribuable communal', definition: 'Personne qui contribue aux finances d’une commune par les impositions locales.' }
      ],
      portee: 'Casanova ouvre une voie de recours aux contribuables locaux pour défendre les finances de leur collectivité.',
      quiz: {
        question: 'Quel intérêt peut permettre au contribuable communal d’agir ?',
        options: ['L’incidence de la décision contestée sur les finances de la commune', 'Un désaccord politique sans lien avec la commune', 'La seule qualité d’électeur national'],
        bonne: 0,
        explication: 'Le contribuable doit justifier d’un intérêt lié aux finances communales.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1901-03-29/94580' }
    },
    {
      id: 'ce-2014-04-04-358994',
      nom: 'Département de Tarn-et-Garonne',
      kind: 'Décision',
      court: 'Conseil d’État, Assemblée',
      courtShort: 'CE, Ass.',
      date: '4 avril 2014',
      dateISO: '2014-04-04',
      numero: 'n° 358994',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Les tiers peuvent contester la validité d’un contrat public',
      faits: 'Un département conclut un contrat avec une société. Un tiers estime que la passation ou les clauses du contrat lèsent ses intérêts et demande au juge d’en contrôler la validité.',
      probleme: 'Un tiers lésé peut-il saisir directement le juge du contrat pour contester sa validité ?',
      solution: 'Le Conseil d’État ouvre aux tiers susceptibles d’être lésés de façon suffisamment directe et certaine un recours de pleine juridiction contre le contrat ou certaines de ses clauses.',
      notions: [
        { terme: 'Recours de pleine juridiction', definition: 'Recours donnant au juge des pouvoirs étendus, notamment pour maintenir, modifier, résilier ou annuler un contrat.' },
        { terme: 'Tiers au contrat', definition: 'Personne qui n’est pas partie au contrat mais dont les intérêts peuvent être lésés par sa passation ou ses clauses.' }
      ],
      portee: 'La décision réorganise le contentieux des contrats administratifs en ouvrant une voie de recours directe aux tiers lésés.',
      quiz: {
        question: 'Quel tiers peut contester directement un contrat administratif ?',
        options: ['Celui qui justifie d’une atteinte suffisamment directe et certaine à ses intérêts', 'Toute personne, sans condition d’intérêt', 'Uniquement une partie signataire du contrat'],
        bonne: 0,
        explication: 'Le recours est ouvert aux tiers susceptibles d’être lésés de manière suffisamment directe et certaine.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/2014-04-04/358994' }
    },
    {
      id: 'ce-1956-04-20-98637',
      nom: 'Époux Bertin',
      kind: 'Arrêt',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '20 avril 1956',
      dateISO: '1956-04-20',
      numero: 'n° 98637',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le contrat confiant l’exécution même du service public',
      faits: 'Les époux Bertin s’engagent à nourrir des ressortissants soviétiques hébergés dans un centre de rapatriement. L’administration refuse de leur verser la somme prévue au contrat.',
      probleme: 'Un contrat conclu avec une personne publique est-il administratif lorsqu’il confie au cocontractant l’exécution même du service public ?',
      solution: 'Le Conseil d’État juge que le contrat est administratif parce qu’il a pour objet de confier aux époux Bertin l’exécution même du service public de rapatriement.',
      notions: [
        { terme: 'Contrat administratif', definition: 'Contrat soumis au droit administratif selon les critères tenant notamment à son objet ou à ses clauses.' },
        { terme: 'Exécution du service public', definition: 'Participation directe du cocontractant à la réalisation de la mission de service public.' }
      ],
      portee: 'Époux Bertin confirme qu’un contrat peut être administratif en raison de son objet, sans qu’une clause exorbitante soit nécessaire.',
      quiz: {
        question: 'Pourquoi le contrat des époux Bertin est-il administratif ?',
        options: ['Il leur confie l’exécution même du service public', 'Il prévoit nécessairement une clause exorbitante', 'Il a été signé par deux personnes privées'],
        bonne: 0,
        explication: 'Le critère déterminant est l’objet du contrat : participer à l’exécution même du service public.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1956-04-20/98637' }
    },
    {
      id: 'cass-civ1-2000-05-03-98-11-381',
      nom: 'Baldus',
      kind: 'Arrêt',
      court: 'Cour de cassation, première chambre civile',
      courtShort: 'Cass. 1re civ.',
      date: '3 mai 2000',
      dateISO: '2000-05-03',
      numero: 'n° 98-11.381',
      matiere: 'Droit civil',
      matiereKey: 'civil',
      titre: 'L’acheteur n’est pas tenu de révéler la valeur du bien',
      faits: 'Une vendeuse cède des photographies au même acheteur à plusieurs reprises. Elle apprend ensuite que les clichés avaient une valeur bien supérieure au prix payé et demande l’annulation de la vente pour réticence dolosive.',
      probleme: 'L’acheteur doit-il informer le vendeur de la valeur exacte du bien qu’il acquiert ?',
      solution: 'La Cour de cassation juge que l’acheteur n’est pas tenu d’informer le vendeur de la valeur des photographies. Le silence sur cette valeur ne constitue pas, à lui seul, une réticence dolosive.',
      notions: [
        { terme: 'Dol', definition: 'Manœuvre ou dissimulation intentionnelle ayant déterminé le consentement d’une partie.' },
        { terme: 'Obligation précontractuelle d’information', definition: 'Devoir légal d’informer l’autre partie sur les éléments déterminants du consentement, sous certaines conditions.' }
      ],
      portee: 'Baldus distingue la dissimulation d’une information due de la simple absence de révélation de la valeur d’un bien.',
      quiz: {
        question: 'L’acheteur devait-il révéler au vendeur la valeur des photographies ?',
        options: ['Non, pas dans les circonstances de l’espèce', 'Oui, toute différence de valeur constitue un dol', 'Oui, dès que le vendeur est un particulier'],
        bonne: 0,
        explication: 'La Cour juge que l’acheteur n’avait pas à informer le vendeur de la valeur exacte des photographies.'
      },
      source: { label: 'Texte intégral — Légifrance', url: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007043587' }
    },
    {
      id: 'ce-2004-05-11-255886',
      nom: 'Association AC !',
      kind: 'Décision',
      court: 'Conseil d’État, Assemblée',
      courtShort: 'CE, Ass.',
      date: '11 mai 2004',
      dateISO: '2004-05-11',
      numero: 'n° 255886',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le juge peut moduler les effets d’une annulation',
      faits: 'Des associations demandent l’annulation de dispositions réglementaires relatives à l’assurance chômage. Une annulation rétroactive immédiate risquerait de bouleverser les situations constituées sous leur empire.',
      probleme: 'Le juge administratif peut-il limiter dans le temps les effets d’une annulation contentieuse ?',
      solution: 'Le Conseil d’État reconnaît qu’à titre exceptionnel, après avoir recueilli les observations des parties et examiné les conséquences de la rétroactivité, il peut moduler dans le temps les effets de l’annulation.',
      notions: [
        { terme: 'Annulation contentieuse', definition: 'Décision du juge qui fait disparaître rétroactivement un acte administratif illégal.' },
        { terme: 'Modulation dans le temps', definition: 'Limitation par le juge des effets temporels d’une annulation afin d’éviter des conséquences excessives.' }
      ],
      portee: 'Association AC ! permet au juge de concilier le principe de rétroactivité de l’annulation avec la sécurité juridique.',
      quiz: {
        question: 'Dans quel cas le juge peut-il moduler les effets d’une annulation ?',
        options: ['À titre exceptionnel, si la rétroactivité entraîne des conséquences manifestement excessives', 'Chaque fois que l’administration le demande', 'Jamais : toute annulation est nécessairement rétroactive sans exception'],
        bonne: 0,
        explication: 'La modulation est exceptionnelle et suppose une appréciation concrète des conséquences de la rétroactivité.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/2004-05-11/255886' }
    },
    {
      id: 'cass-mixte-1975-05-24-73-13-556',
      nom: 'Jacques Vabre',
      kind: 'Arrêt',
      court: 'Cour de cassation, chambre mixte',
      courtShort: 'Cass. ch. mixte',
      date: '24 mai 1975',
      dateISO: '1975-05-24',
      numero: 'n° 73-13.556',
      matiere: 'Droit européen',
      matiereKey: 'europeen',
      titre: 'Le juge judiciaire contrôle la conformité de la loi aux traités',
      faits: 'Des sociétés contestent une taxation appliquée à du café soluble importé d’un autre État membre. Elles soutiennent que la taxe est incompatible avec le traité instituant la Communauté économique européenne.',
      probleme: 'Le juge judiciaire peut-il écarter une loi française incompatible avec un traité international ?',
      solution: 'La Cour de cassation accepte de contrôler la compatibilité de la loi avec le traité et d’écarter la loi nationale incompatible dans le litige.',
      notions: [
        { terme: 'Contrôle de conventionnalité', definition: 'Vérification de la compatibilité d’une loi avec un traité international applicable.' },
        { terme: 'Primauté du traité', definition: 'En cas de conflit, le traité régulièrement introduit dans l’ordre interne prévaut sur la loi dans les conditions prévues par la Constitution.' }
      ],
      portee: 'Jacques Vabre marque l’acceptation par le juge judiciaire du contrôle de conventionnalité des lois.',
      quiz: {
        question: 'Que peut faire le juge judiciaire lorsqu’une loi est incompatible avec un traité applicable ?',
        options: ['Écarter la loi dans le litige dont il est saisi', 'Annuler la loi pour tous les justiciables', 'Refuser d’examiner l’argument tiré du traité'],
        bonne: 0,
        explication: 'Le juge judiciaire peut écarter la loi incompatible dans le litige, sans l’abroger.'
      },
      source: { label: 'Texte intégral — Cour de cassation', url: 'https://www.courdecassation.fr/decision/60793aab9ba5988459c3c298' }
    },
    {
      id: 'ce-1954-05-28-barel',
      nom: 'Barel',
      kind: 'Arrêt',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '28 mai 1954',
      dateISO: '1954-05-28',
      numero: 'n° 28238 et autres',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'L’égalité d’accès aux emplois publics',
      faits: 'Plusieurs candidats sont écartés du concours d’entrée à l’ENA. Le Conseil d’État recherche si leur exclusion repose uniquement sur leurs opinions politiques.',
      probleme: 'L’administration peut-elle écarter un candidat d’un concours public en raison de ses opinions politiques ?',
      solution: 'Le Conseil d’État rappelle le principe d’égalité d’accès aux emplois publics et juge illégal d’écarter un candidat sur le seul fondement de ses opinions politiques.',
      notions: [
        { terme: 'Égalité d’accès aux emplois publics', definition: 'Principe interdisant les discriminations illégales entre candidats aux emplois et fonctions publics.' },
        { terme: 'Contrôle du juge', definition: 'Examen de la légalité des motifs retenus par l’administration pour prendre sa décision.' }
      ],
      portee: 'Barel protège l’égal accès aux concours et illustre le contrôle du juge sur les motifs d’une décision administrative.',
      quiz: {
        question: 'Quel motif ne peut pas, à lui seul, justifier l’exclusion d’un candidat d’un concours public ?',
        options: ['Ses opinions politiques', 'L’absence d’une condition de diplôme légalement requise', 'Une épreuve non réussie selon les règles du concours'],
        bonne: 0,
        explication: 'L’exclusion fondée exclusivement sur les opinions politiques méconnaît l’égalité d’accès aux emplois publics.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1954-05-28/28238' }
    },
    {
      id: 'ce-1959-06-26-92099',
      nom: 'Syndicat général des ingénieurs-conseils',
      kind: 'Arrêt',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '26 juin 1959',
      dateISO: '1959-06-26',
      numero: 'n° 92099',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Les principes généraux du droit s’imposent au pouvoir réglementaire',
      faits: 'Un syndicat conteste un décret réglementant la profession d’architecte dans les territoires d’outre-mer. Le décret a été pris dans le domaine du pouvoir réglementaire autonome.',
      probleme: 'Le pouvoir réglementaire autonome doit-il respecter les principes généraux du droit en l’absence de loi ?',
      solution: 'Le Conseil d’État juge que toute autorité réglementaire, y compris lorsqu’elle agit dans le domaine autonome, doit respecter les principes généraux du droit.',
      notions: [
        { terme: 'Pouvoir réglementaire autonome', definition: 'Pouvoir du Gouvernement d’édicter des règlements dans les matières qui ne relèvent pas du domaine de la loi.' },
        { terme: 'Principes généraux du droit', definition: 'Règles dégagées par le juge que l’administration doit respecter, même sans texte législatif exprès.' }
      ],
      portee: 'La décision soumet l’ensemble du pouvoir réglementaire au respect des principes généraux du droit.',
      quiz: {
        question: 'Le pouvoir réglementaire autonome est-il dispensé de respecter les principes généraux du droit ?',
        options: ['Non, ils s’imposent à toute autorité réglementaire', 'Oui, dès lors qu’aucune loi ne s’applique', 'Oui, sauf en matière d’architecture'],
        bonne: 0,
        explication: 'Le Conseil d’État affirme que les principes généraux du droit s’imposent à toute autorité réglementaire.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1959-06-26/92099' }
    },
    {
      id: 'ce-1950-07-07-01645',
      nom: 'Dehaene',
      kind: 'Arrêt',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '7 juillet 1950',
      dateISO: '1950-07-07',
      numero: 'n° 01645',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le droit de grève dans les services publics',
      faits: 'Un agent public est sanctionné après avoir participé à une grève. Il conteste la sanction en invoquant le droit de grève reconnu par le Préambule de 1946.',
      probleme: 'Comment concilier le droit de grève des agents publics avec la continuité du service public ?',
      solution: 'Le Conseil d’État reconnaît le droit de grève, tout en admettant que les autorités responsables du service en réglementent l’exercice pour assurer la continuité du service public.',
      notions: [
        { terme: 'Droit de grève', definition: 'Droit reconnu aux travailleurs, dont l’exercice peut être encadré par la loi et les nécessités du service public.' },
        { terme: 'Continuité du service public', definition: 'Principe exigeant que les services publics fonctionnent de manière régulière.' }
      ],
      portee: 'Dehaene organise la conciliation entre deux exigences constitutionnelles et administratives : grève et continuité.',
      quiz: {
        question: 'Quelle exigence peut justifier l’encadrement du droit de grève dans un service public ?',
        options: ['La continuité du service public', 'La préférence personnelle du chef de service', 'La seule demande des usagers'],
        bonne: 0,
        explication: 'L’exercice du droit de grève peut être encadré pour assurer la continuité du service public.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1950-07-07/01645' }
    },
    {
      id: 'ce-1919-08-08-56377',
      nom: 'Labonne',
      kind: 'Arrêt',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '8 août 1919',
      dateISO: '1919-08-08',
      numero: 'n° 56377',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le pouvoir de police générale à l’échelle nationale',
      faits: 'Un automobiliste conteste une mesure nationale de police de la circulation prise par le chef de l’État. Le litige porte sur l’autorité compétente pour adopter une telle réglementation.',
      probleme: 'Le chef de l’État peut-il édicter des mesures de police applicables sur l’ensemble du territoire ?',
      solution: 'Le Conseil d’État reconnaît au chef de l’État un pouvoir de police générale à l’échelle nationale, sous réserve du respect des textes et des compétences locales.',
      notions: [
        { terme: 'Police administrative', definition: 'Activité visant à prévenir les troubles à l’ordre public.' },
        { terme: 'Pouvoir de police générale', definition: 'Compétence permettant d’édicter des mesures générales de prévention des troubles à l’ordre public.' }
      ],
      portee: 'Labonne est un arrêt de référence sur l’existence d’un pouvoir national de police générale.',
      quiz: {
        question: 'Quelle compétence Labonne reconnaît-il au chef de l’État ?',
        options: ['Édicter des mesures nationales de police générale', 'Juger les infractions routières', 'Annuler les arrêtés municipaux sans contrôle'],
        bonne: 0,
        explication: 'L’arrêt admet un pouvoir national de police générale.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1919-08-08/56377' }
    },
    {
      id: 'ce-1962-10-19-58502',
      nom: 'Canal, Robin et Godot',
      kind: 'Arrêt',
      court: 'Conseil d’État, Assemblée',
      courtShort: 'CE, Ass.',
      date: '19 octobre 1962',
      dateISO: '1962-10-19',
      numero: 'n° 58502',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le contrôle des actes pris sur délégation législative',
      faits: 'Une ordonnance institue une cour militaire de justice selon une procédure dérogatoire. Des personnes condamnées contestent l’ordonnance devant le Conseil d’État.',
      probleme: 'Le pouvoir exécutif peut-il, sur habilitation législative, créer une juridiction dont la procédure méconnaît les principes généraux du droit pénal ?',
      solution: 'Le Conseil d’État annule l’ordonnance : la délégation reçue ne permettait pas au Gouvernement de porter une atteinte aussi grave aux principes généraux du droit pénal.',
      notions: [
        { terme: 'Délégation législative', definition: 'Habilitation donnée par le Parlement au Gouvernement pour intervenir dans un domaine déterminé.' },
        { terme: 'Principes généraux du droit', definition: 'Règles fondamentales dégagées par le juge et opposables à l’administration.' }
      ],
      portee: 'Canal rappelle que les actes pris sur délégation demeurent soumis au contrôle du juge et aux principes fondamentaux.',
      quiz: {
        question: 'Pourquoi le Conseil d’État annule-t-il l’ordonnance dans Canal ?',
        options: ['Elle excède l’habilitation reçue et porte une atteinte grave aux principes généraux du droit pénal', 'Toute ordonnance est illégale', 'Le Conseil d’État ne peut jamais contrôler un acte du Gouvernement'],
        bonne: 0,
        explication: 'Le Gouvernement a dépassé les limites de la délégation en instituant une procédure contraire aux principes généraux.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1962-10-19/58502' }
    },
    {
      id: 'ce-2001-10-26-197018',
      nom: 'Ternon',
      kind: 'Décision',
      court: 'Conseil d’État',
      courtShort: 'CE',
      date: '26 octobre 2001',
      dateISO: '2001-10-26',
      numero: 'n° 197018',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le délai de retrait d’une décision créatrice de droits',
      faits: 'Une autorité administrative retire une décision individuelle favorable plusieurs années après son adoption. Le bénéficiaire conteste ce retrait.',
      probleme: 'Dans quel délai l’administration peut-elle retirer une décision individuelle explicite créatrice de droits et illégale ?',
      solution: 'Le Conseil d’État juge que, sauf texte contraire ou demande du bénéficiaire, l’administration ne peut retirer une telle décision que dans les quatre mois suivant son adoption.',
      notions: [
        { terme: 'Décision créatrice de droits', definition: 'Décision individuelle qui confère à son bénéficiaire un avantage juridique stable.' },
        { terme: 'Retrait', definition: 'Disparition rétroactive d’un acte administratif par l’administration qui l’a pris.' }
      ],
      portee: 'Ternon fixe un délai de quatre mois pour le retrait d’une décision individuelle explicite créatrice de droits illégale.',
      quiz: {
        question: 'Quel délai Ternon fixe-t-il pour retirer une décision individuelle explicite créatrice de droits illégale ?',
        options: ['Quatre mois à compter de son adoption, sauf exception', 'Un an dans tous les cas', 'Aucun délai'],
        bonne: 0,
        explication: 'Le retrait n’est possible que dans les quatre mois, sous réserve des exceptions prévues.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/2001-10-26/197018' }
    },
    {
      id: 'ce-1995-10-27-136727',
      nom: 'Commune de Morsang-sur-Orge',
      kind: 'Arrêt',
      court: 'Conseil d’État, Assemblée',
      courtShort: 'CE, Ass.',
      date: '27 octobre 1995',
      dateISO: '1995-10-27',
      numero: 'n° 136727',
      matiere: 'Libertés publiques',
      matiereKey: 'liberte',
      titre: 'La dignité humaine, composante de l’ordre public',
      faits: 'Le maire interdit un spectacle de lancer de nains dans une discothèque. Les organisateurs contestent l’interdiction, en l’absence de circonstances locales particulières.',
      probleme: 'Le maire peut-il interdire une attraction portant atteinte à la dignité humaine même sans circonstances locales particulières ?',
      solution: 'Le Conseil d’État juge que le respect de la dignité de la personne humaine est une composante de l’ordre public et que l’attraction peut être interdite sur ce fondement.',
      notions: [
        { terme: 'Ordre public', definition: 'Ensemble des exigences que l’autorité de police peut protéger, notamment la sécurité, la tranquillité et la salubrité publiques.' },
        { terme: 'Dignité de la personne humaine', definition: 'Principe protégeant la personne contre les traitements qui portent atteinte à sa valeur intrinsèque.' }
      ],
      portee: 'Morsang-sur-Orge ajoute la dignité humaine aux composantes de l’ordre public pouvant justifier une mesure de police.',
      quiz: {
        question: 'La dignité humaine peut-elle justifier une mesure de police sans circonstances locales particulières ?',
        options: ['Oui, elle constitue une composante de l’ordre public', 'Non, jamais', 'Oui, mais seulement sur décision du Parlement'],
        bonne: 0,
        explication: 'Le Conseil d’État reconnaît la dignité humaine comme composante de l’ordre public.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/1995-10-27/136727' }
    },
    {
      id: 'cjce-1991-11-19-francovich',
      nom: 'Francovich',
      kind: 'Arrêt',
      court: 'Cour de justice des Communautés européennes',
      courtShort: 'CJCE',
      date: '19 novembre 1991',
      dateISO: '1991-11-19',
      numero: 'aff. jointes C-6/90 et C-9/90',
      matiere: 'Droit européen',
      matiereKey: 'europeen',
      titre: 'La responsabilité d’un État pour violation du droit de l’Union',
      faits: 'Des salariés n’obtiennent pas le paiement de leurs salaires après la défaillance de leur employeur. L’Italie n’a pas transposé à temps une directive prévoyant la protection de ces travailleurs.',
      probleme: 'Un particulier peut-il obtenir réparation d’un État membre qui n’a pas transposé une directive lui conférant des droits ?',
      solution: 'La Cour juge que la responsabilité de l’État peut être engagée si la directive vise à conférer des droits, si leur contenu est identifiable et si un lien de causalité relie la violation au dommage.',
      notions: [
        { terme: 'Transposition', definition: 'Mesures nationales nécessaires pour rendre une directive applicable dans l’ordre juridique d’un État membre.' },
        { terme: 'Responsabilité de l’État', definition: 'Obligation de réparer un préjudice causé par la violation d’une obligation juridique.' }
      ],
      portee: 'Francovich consacre le principe de responsabilité des États membres pour les dommages causés par une violation du droit de l’Union.',
      quiz: {
        question: 'Quel manquement fonde la demande d’indemnisation dans Francovich ?',
        options: ['La non-transposition d’une directive destinée à protéger les travailleurs', 'L’annulation d’un contrat entre deux sociétés', 'Le refus d’un juge national de saisir la Cour'],
        bonne: 0,
        explication: 'Les demandeurs invoquaient le défaut de transposition d’une directive qui devait garantir le paiement de certaines créances salariales.'
      },
      source: { label: 'Texte intégral — EUR-Lex', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:61990CJ0006' }
    },
    {
      id: 'cass-com-2003-11-26-00-10-243',
      nom: 'Manoukian',
      kind: 'Arrêt',
      court: 'Cour de cassation, chambre commerciale',
      courtShort: 'Cass. com.',
      date: '26 novembre 2003',
      dateISO: '2003-11-26',
      numero: 'n° 00-10.243',
      matiere: 'Droit civil',
      matiereKey: 'civil',
      titre: 'La rupture fautive des pourparlers et le préjudice réparable',
      faits: 'Une société négocie le rachat d’un fonds de commerce. Les vendeurs rompent les pourparlers et concluent avec un tiers sans en informer le candidat acquéreur.',
      probleme: 'La victime d’une rupture fautive des pourparlers peut-elle obtenir les bénéfices espérés du contrat non conclu ?',
      solution: 'La Cour de cassation limite la réparation aux frais engagés pour la négociation et les études préalables. Les gains espérés du contrat et la perte de chance de les réaliser ne sont pas réparables.',
      notions: [
        { terme: 'Pourparlers précontractuels', definition: 'Négociations précédant la conclusion éventuelle d’un contrat.' },
        { terme: 'Rupture fautive', definition: 'Fin des négociations dans des circonstances déloyales ou contraires aux exigences de bonne foi.' }
      ],
      portee: 'Manoukian précise l’étendue du préjudice indemnisable lorsqu’une négociation est rompue fautivement.',
      quiz: {
        question: 'Quels dommages Manoukian permet-il principalement d’indemniser ?',
        options: ['Les frais de négociation et d’études préalables', 'Les bénéfices attendus du contrat non conclu', 'La valeur totale du contrat espéré'],
        bonne: 0,
        explication: 'La réparation couvre les frais engagés, pas les gains attendus du contrat qui n’a jamais été conclu.'
      },
      source: { label: 'Texte intégral — Cour de cassation', url: 'https://www.courdecassation.fr/decision/6079d3f49ba5988459c59f19' }
    },
    {
      id: 'cass-reunies-1941-12-02-franck',
      nom: 'Franck',
      kind: 'Arrêt',
      court: 'Cour de cassation, chambres réunies',
      courtShort: 'Cass., ch. réunies',
      date: '2 décembre 1941',
      dateISO: '1941-12-02',
      numero: '',
      matiere: 'Droit civil',
      matiereKey: 'civil',
      titre: 'La garde d’une chose volée',
      faits: 'Une automobile est volée puis impliquée dans un accident. La victime recherche la responsabilité de son propriétaire sur le fondement de la garde de la chose.',
      probleme: 'Le propriétaire reste-t-il gardien d’une chose dont il a été dépossédé par un vol ?',
      solution: 'La Cour de cassation juge que le propriétaire privé de l’usage, de la direction et du contrôle de son véhicule par le vol n’en avait plus la garde au moment de l’accident.',
      notions: [
        { terme: 'Garde de la chose', definition: 'Pouvoir d’usage, de direction et de contrôle exercé sur une chose.' },
        { terme: 'Responsabilité du fait des choses', definition: 'Responsabilité attachée au rôle de gardien d’une chose ayant causé un dommage.' }
      ],
      portee: 'Franck définit la garde par les pouvoirs effectifs exercés sur la chose, plutôt que par le seul titre de propriété.',
      quiz: {
        question: 'Quels pouvoirs caractérisent la garde selon l’arrêt Franck ?',
        options: ['L’usage, la direction et le contrôle', 'La propriété, l’assurance et l’entretien', 'La possession, l’achat et la revente'],
        bonne: 0,
        explication: 'Le propriétaire dépossédé par le vol n’avait plus l’usage, la direction ni le contrôle du véhicule.'
      },
      source: { label: 'Texte intégral — Cour de cassation', url: 'https://www.courdecassation.fr/decision/export/60793aaa9ba5988459c3c210/1' }
    },
    {
      id: 'cass-crim-1956-12-13-55-05-772',
      nom: 'Laboube',
      kind: 'Arrêt',
      court: 'Cour de cassation, chambre criminelle',
      courtShort: 'Cass. crim.',
      date: '13 décembre 1956',
      dateISO: '1956-12-13',
      numero: 'n° 55-05.772',
      matiere: 'Droit pénal',
      matiereKey: 'penal',
      titre: 'La responsabilité pénale du mineur et le discernement',
      faits: 'Un enfant de six ans est impliqué dans des blessures involontaires. La juridiction doit déterminer s’il peut être déclaré pénalement responsable et faire l’objet d’une mesure éducative.',
      probleme: 'La responsabilité pénale d’un mineur suppose-t-elle qu’il ait eu le discernement nécessaire au moment des faits ?',
      solution: 'La Cour de cassation affirme que toute infraction suppose que son auteur ait agi avec intelligence et volonté. Un mineur dépourvu de discernement ne peut être déclaré pénalement responsable.',
      notions: [
        { terme: 'Discernement', definition: 'Aptitude à comprendre la portée de ses actes et à agir en connaissance de cause.' },
        { terme: 'Élément moral', definition: 'Dimension psychologique de l’infraction, qui suppose selon les cas intention, faute ou volonté.' }
      ],
      portee: 'Laboube place le discernement au cœur de la responsabilité pénale des mineurs.',
      quiz: {
        question: 'Quel élément la Cour exige-t-elle pour retenir la responsabilité pénale d’un mineur ?',
        options: ['Qu’il ait agi avec intelligence et volonté', 'Qu’il ait atteint dix-huit ans', 'Qu’il ait reconnu les faits'],
        bonne: 0,
        explication: 'La responsabilité pénale suppose que le mineur ait eu le discernement requis.'
      },
      source: { label: 'Texte intégral — Cour de cassation', url: 'https://www.courdecassation.fr/decision/export/6079a8829ba5988459c4daf4/1' }
    },
    {
      id: 'ce-2002-12-18-233618',
      nom: 'Duvignères',
      kind: 'Décision',
      court: 'Conseil d’État, Section',
      courtShort: 'CE, Sect.',
      date: '18 décembre 2002',
      dateISO: '2002-12-18',
      numero: 'n° 233618',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Le recours contre les dispositions impératives d’une circulaire',
      faits: 'Une justiciable conteste le refus d’abroger une circulaire relative au calcul des ressources pour l’aide juridictionnelle. La circulaire reprend une règle réglementaire contestée.',
      probleme: 'Quelles dispositions d’une circulaire peuvent faire l’objet d’un recours pour excès de pouvoir ?',
      solution: 'Le Conseil d’État juge recevable le recours contre les dispositions impératives à caractère général d’une circulaire. Il contrôle ensuite leur légalité et annule le refus d’abroger la règle illégale.',
      notions: [
        { terme: 'Circulaire', definition: 'Instruction par laquelle une autorité administrative précise la manière dont ses services doivent appliquer les textes.' },
        { terme: 'Dispositions impératives', definition: 'Énoncés qui imposent une règle obligatoire et produisent des effets juridiques.' }
      ],
      portee: 'Duvignères remplace le critère de l’ajout de règle par celui du caractère impératif des dispositions contestées.',
      quiz: {
        question: 'Quelle circulaire peut être contestée par un recours pour excès de pouvoir selon Duvignères ?',
        options: ['Celle qui contient des dispositions impératives à caractère général', 'Toute circulaire, même purement informative', 'Aucune circulaire'],
        bonne: 0,
        explication: 'Le recours est ouvert contre les dispositions impératives à caractère général.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://conseil-etat.fr/fr/arianeweb/CE/decision/2002-12-18/233618' }
    },
    {
      id: 'ce-2011-12-23-335033',
      nom: 'Danthony',
      kind: 'Décision',
      court: 'Conseil d’État, Assemblée',
      courtShort: 'CE, Ass.',
      date: '23 décembre 2011',
      dateISO: '2011-12-23',
      numero: 'n° 335033',
      matiere: 'Droit administratif',
      matiereKey: 'administratif',
      titre: 'Quand un vice de procédure entraîne-t-il l’annulation ?',
      faits: 'Un agent public conteste une décision prise au terme d’une procédure de consultation. Il soutient que les irrégularités affectant cette procédure rendent la décision illégale.',
      probleme: 'Toute irrégularité dans une procédure administrative entraîne-t-elle l’annulation de la décision ?',
      solution: 'Le Conseil d’État juge qu’un vice de procédure entraîne l’annulation s’il a pu influencer le sens de la décision ou s’il a privé les intéressés d’une garantie, sous réserve des exceptions prévues.',
      notions: [
        { terme: 'Vice de procédure', definition: 'Irrégularité affectant une étape procédurale précédant l’adoption d’une décision.' },
        { terme: 'Garantie', definition: 'Protection procédurale accordée aux personnes concernées par l’action administrative.' }
      ],
      portee: 'Danthony fixe un critère concret pour apprécier les conséquences d’un vice de procédure en contentieux administratif.',
      quiz: {
        question: 'Quand un vice de procédure justifie-t-il l’annulation selon Danthony ?',
        options: ['S’il a pu influencer la décision ou privé les intéressés d’une garantie', 'Dans tous les cas, quelle que soit sa portée', 'Uniquement si l’administration reconnaît son erreur'],
        bonne: 0,
        explication: 'Le juge recherche l’influence possible du vice ou la privation d’une garantie.'
      },
      source: { label: 'Texte intégral — Conseil d’État', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2011-12-23/335033' }
    }
  ];

  var parJour = {};
  var correspondancesIds = {};

  ARRETS_DE_REFERENCE.forEach(function (arret) {
    parJour[arret.dateISO.slice(5)] = arret;
  });

  window.ARRETS = window.ARRETS.map(function (arret) {
    var remplacement = parJour[arret.dateISO.slice(5)];
    if (!remplacement) return arret;
    correspondancesIds[arret.id] = remplacement.id;
    if (!Array.isArray(arret.specialites) || !arret.specialites.length) return remplacement;
    return Object.assign({}, remplacement, { specialites: arret.specialites.slice() });
  });

  window.ARRET_ID_REMAPS = correspondancesIds;
})();
