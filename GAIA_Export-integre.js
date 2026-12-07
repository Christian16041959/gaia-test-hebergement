// GAIA_Export-integre-v15.6.6 — correction de la requête de date GitHub
// Base : GAIA_Export-integre-v15.5.0-test.js. Version indépendante ; les versions précédentes restent intactes.
(async () => {
  // =====================================================
  // IDENTIFICATION DE LA VERSION ET DE SA PUBLICATION
  // =====================================================
  // L'horodatage de création sert à distinguer un test console
  // d'une version effectivement publiée après cette création.
  const IDENTIFICATION_VERSION = {
    version: "v15.6.6",
    creeeLe: "2026-12-07T15:38:00Z",
    depotGitHub:
      "https://api.github.com/repos/Christian16041959/gaia-test-hebergement/commits",
    cheminFichier: "GAIA_Export-integre.js",
  };

  // =====================================================
  // PARAMÈTRES PRINCIPAUX À MODIFIER RAPIDEMENT
  // v15.4.2-test-01 : les six feuilles sont créées ; Informations GAIA est masquée.
  // Le journal de progression et le journal des erreurs sont accessibles à tous.
  // =====================================================
  // Ces paramètres sont regroupés ici pour faciliter l'adaptation du script.
  const PARAMETRES_PRINCIPAUX = {
    // Structure par défaut : nom en minuscules.
    // Si le nom est renseigné, cette structure apparaît en tête de liste.
    // Si le nom est vide, les structures autorisées apparaissent d'abord par ordre
    // alphabétique, puis les autres structures, également par ordre alphabétique.
    nomStructureDefaut: "unite locale de toulouse",

    // Délai préventif entre deux consultations de fiches bénévoles (millisecondes).
    delaiEntreFichesBenevolesMs: 200,

    // Pause de base après HTTP 429 (millisecondes) ; progression x2 et Retry-After respecté.
    pauseApres429Ms: 15000,

    // Nombre maximal de tentatives au total, première requête comprise.
    maxTentativesErreursTemporaires: 3,
  };

  // Formatage
  // Ctrl A; Alt Shift F
  // SYNTAXE ESLINT
  // nouveau terminal
  // cd "chemin du fichie.js"
  // npx eslint fichier.js

  // =====================================================
  // PARAMÈTRES GÉNÉRAUX ET DONNÉES FIXES À MODIFIER
  // =====================================================
  // Regrouper ici les textes, couleurs, dimensions et présentations
  // afin de faciliter les adaptations sans intervenir dans la logique.

  const CONFIG_EXPORT = {
    // ---------------------------------------------------
    // PARAMÈTRES GAIA À PERSONNALISER
    // ---------------------------------------------------
    parametresGAIA: {
      prefixeAffichageUL: "Unité locale",
      // Adresse de l’interface desktop à ouvrir pour renouveler la session GAIA.
      // À valider sur Safari iPhone lors du test réel ; certains déploiements peuvent répondre 404.
      urlInterfaceDesktop: "https://gaia.croix-rouge.fr",
      urlRecherche:
        "/crf-benevoles/contact/search?sortFieldName=&sortDesc=false&skip=",
      urlArbreActions: "/crf-benevoles/contact/creation/actions/",
      urlFiche: "/crf-benevoles/contact/fiche/",
      urlStructures: "/crf-benevoles/structures",
      urlStructuresDroits: "/crf-benevoles/structures/structureListForRights",
      urlListeTypesStructures:
        "/crf-benevoles/structures/input/structureList?start=",
      urlDetailStructure: "/crf-benevoles/structures/",
      urlLogo:
        "https://upload.wikimedia.org/wikipedia/commons/4/45/Logo_Croix-Rouge_Fran%C3%A7aise.svg",
      urlExcelJS:
        "https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.bare.min.js",
      urlJSZip: "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js",
      nomFichierPrefixe: "GAIA",
      separateurNomFichier: "_",
    },

    // ---------------------------------------------------
    // TEXTES DU PANNEAU DE COMMANDE
    // ---------------------------------------------------
    textesPanneau: {
      titreExport: "Export GAIA",
      titreFermer: "Fermer le panneau",
      symboleFermer: "×",
      aideDeplacementFenetre:
        "Faire glisser cette barre pour déplacer le panneau.",
      aideLogo: "Logo de la Croix-Rouge française.",
      aideRechercheStructuresConnues:
        "Rechercher uniquement dans le tableau des structures dont le type est connu.",
      aideRechercheStructuresInconnues:
        "Rechercher uniquement dans le tableau des structures dont le type reste à identifier.",
      aideOuvrirFiltreType:
        "Ouvrir le filtre pour choisir les types de structures à afficher.",
      aideFermerFiltreType:
        "Fermer le menu du filtre par type sans modifier les choix.",
      symboleFermerFiltreType: "×",
      aideToutCocherTypes:
        "Afficher toutes les catégories de structures connues.",
      aideToutDecocherTypes:
        "Masquer toutes les catégories de structures connues.",
      aideOptionFiltreType:
        "Cocher ou décocher le type {type} dans le tableau principal.",
      aideZoneStatut:
        "Messages de chargement, de progression et de résultat de l'opération en cours.",
      aideActualiserGAIA:
        "Ouvrir GAIA dans un nouvel onglet pour se reconnecter sans fermer ce panneau, puis revenir ici pour reprendre.",
      boutonActualiserGAIA: "Ouvrir GAIA",
      aideCompteurStructures:
        "Nombre de structures correspondant aux filtres actifs et plage actuellement affichée.",
      aideLigneStructureConnue:
        "Sélectionner cette structure et charger ou consulter ses informations.",
      aideLigneStructureInconnue:
        "Consulter la fiche de cette structure pour découvrir son type et ses informations.",
      aidePagePrecedente: "Afficher la page précédente.",
      aidePageSuivante: "Afficher la page suivante.",
      aideValiderStructure:
        "Valider la structure sélectionnée et passer au choix des groupes d'actions.",
      aideAnnulerStructure:
        "Annuler la sélection de structure et fermer le panneau.",
      aideChoixGroupe:
        "Sélectionner ce groupe d'actions pour afficher ses actions.",
      aideToutSelectionnerActions: "Cocher toutes les actions affichées.",
      aideToutDeselectionnerActions: "Décocher toutes les actions affichées.",
      aideLancerExport:
        "Lancer la création du classeur Excel avec les actions sélectionnées.",
      aideAnnulerExport: "Annuler l'opération en cours et fermer le panneau.",
      aideCaseAction:
        "Inclure ou exclure cette action de la sélection de l'export.",
      texteAlternatifLogo: "Croix-Rouge française",
      libelleStructure: "Structure",
      structureASelectionner: "à sélectionner",
      libelleUniteLocale: "Structure à sélectionner :",
      chargementUnites: "Chargement des structures...",
      choixUniteLocale: "-- Choisissez une structure --",
      colonneTypeStructure: "Type",
      colonneNomStructure: "Structure",
      colonneIdStructure: "ID",
      colonneBenevolesRAT: "Bénévoles rattachés",
      colonneAdherentsADH: "Bénévoles adhérents",
      colonneDateFermeture: "Fermeture",
      titreTableauTypesConnus: "Structures avec type connu",
      titreTableauTypesInconnus: "Structures dont le type reste à identifier",
      aideTableauTypesInconnus:
        "Sélectionnez une structure pour récupérer sa fiche et ses effectifs. Elle rejoindra ensuite le tableau des types connus.",
      libelleStructureTypeConnuSingulier: "structure avec type connu",
      libelleStructureTypeConnuPluriel: "structures avec type connu",
      modeleCompteurStructuresInconnues:
        "{nombre} structure(s) à identifier — affichage {debut} à {fin} sur {total}.",
      modeleAucuneStructureInconnue:
        "Aucune structure dont le type est inconnu ne correspond à la recherche.",
      modeleAucuneStructureConnue:
        "Aucune structure avec type connu ne correspond aux filtres.",
      boutonValiderStructure: "Valider",
      boutonAnnulerStructure: "Annuler",
      rechercheStructuresConnues:
        "Rechercher parmi les structures avec type connu :",
      rechercheStructuresInconnues:
        "Rechercher parmi les structures de type inconnu :",
      placeholderRechercheStructuresConnues:
        "Saisir un nom ou une partie du nom...",
      placeholderRechercheStructuresInconnues:
        "Saisir un nom ou une partie du nom...",
      libelleFiltreType: "Filtrer par type",
      texteBoutonFiltreType: "▼",
      titreFiltreTypes: "Filtrer les structures par type",
      boutonToutCocherTypes: "Tout cocher",
      boutonToutDecocherTypes: "Tout décocher",
      modeleTitreFiltreTypeTous: "Tous les types sont affichés ({total}).",
      modeleTitreFiltreTypePartiel:
        "{selection} type(s) sur {total} affiché(s).",
      libelleGroupe: "Groupe d'actions",
      inviteSelectionGroupe: "Sélectionner un groupe d'actions :",
      groupeASelectionner: "à sélectionner",
      selectionnerActions: "Sélectionner les actions :",
      toutSelectionner: "Tout sélectionner",
      toutDeselectionner: "Tout désélectionner",
      chargementActions: "Chargement des actions...",
      chargementGroupes: "Chargement des groupes...",
      actionSelectionneeSingulier: "action sélectionnée",
      actionSelectionneePluriel: "actions sélectionnées",
      boutonLancer: "Lancer l'export Excel",
      boutonAnnuler: "Annuler",
      statutAccessible: "✓ ACCESSIBLE",
      statutNonRepertoriee: "✕ NON RÉPERTORIÉE",
      piedDePage:
        "Six onglets : Bénévoles, Formations, Recherche formations, Actions, Statistiques et Informations GAIA. Nominations incluses.",
      compteurInitialSelection: 0,
      titreReduireFenetre: "Réduire le panneau",
      titreRestaurerFenetre: "Restaurer le panneau",
      symboleReduireFenetre: "−",
      symboleRestaurerFenetre: "□",
      placeholderRechercheStructure: "Saisir un nom ou une partie du nom...",
      boutonPagePrecedente: "←",
      boutonPageSuivante: "→",
      modelePage: "Page {page} / {total}",
      modeleCompteurStructures:
        "{nombre} {libelleStructures} correspondent aux filtres — affichage {debut} à {fin} sur {total}.",
      modeleAucuneStructure:
        "Aucune structure ne correspond aux filtres (sur {total} structures actives).",
      modeleStatutChargementStructure:
        "Chargement des informations de {structure} : type, fermeture, RAT et ADH…",
      modeleStatutStructureChargee:
        "Informations chargées pour {structure}. Vous pouvez valider la sélection.",
      modeleStatutStructurePartielle:
        "Certaines informations de {structure} n'ont pas pu être récupérées. Cliquez à nouveau sur sa ligne pour réessayer.",
      modeleTitreStructureAccessible:
        "Structure pour laquelle ce compte dispose d'un droit d'administration",
      modeleTitreStructureNonAccessible:
        "Aucun droit d'administration détecté pour cette structure",
      suffixeStructureFermee: " — Structure fermée depuis le ",
      libelleBenevoles: "bénévoles",
      libelleStructureSingulier: "structure",
      libelleStructurePluriel: "structures",
      valeurInconnue: "?",
      valeurChargement: "…",
      valeurVide: "",
      valeurAucuneDate: "—",
      valeurErreur: "Erreur",
      texteInitialPage: "Page 1 / 1",
    },

    // ---------------------------------------------------
    // TEXTES DES SIX FEUILLES EXCEL
    // ---------------------------------------------------
    textesExcel: {
      feuilles: {
        benevoles: "Bénévoles",
        formations: "Formations",
        RechercheFormations: "Recherche formations",
        actions: "Actions",
        statistiques: "Statistiques",
        informationsGAIA: "Informations GAIA",
      },
      identification: {
        uniteLocale: "Unité locale :",
        groupeActions: "Groupe d’actions :",
        confidentialite:
          "Document réservé à l’usage des responsables d’activité – Diffusion non autorisée.",
        actionsSelectionnees: "Actions sélectionnées :",
        aucuneAction: "Aucune",
      },
      presentation: {
        titreClasseurSuffixe: "Actions multiples",
      },
      benevoles: {
        colonnes: [
          "NIVOL",
          "Nom",
          "Prénom",
          "Civilité",
          "Téléphone",
          "E-mail",
          "Date d'entrée CRF",
          "Ville",
          "Structure d'adhésion",
          "Nb actions",
          "Nb formations",
          "Groupe de nomination",
          "Fonction",
        ],
      },
      formations: {
        colonnes: [
          "NIVOL",
          "Nom",
          "Prénom",
          "Civilité",
          "Code",
          "Formation",
          "Date d'obtention",
          "Date de recyclage",
        ],
      },
      rechercheFormations: {
        titre: "RECHERCHE DES FORMATIONS DES BÉNÉVOLES",
        libelleCode: "Code de la formation :",
        libelleNom: "Nom de la formation :",
        modeEmploi:
          "MODE D'EMPLOI : choisissez un code en B4. Le nom de la formation apparaît en B5. Le tableau indique, pour chaque bénévole, son statut, sa dernière date d'obtention et sa date de recyclage.",
        choixAucune: "Aucune",
        erreurCodeTitre: "Code inconnu",
        erreurCode: "Choisissez un code dans la liste.",
        colonnes: [
          "NIVOL",
          "Nom",
          "Prénom",
          "Civilité",
          "Statut de la formation",
          "Dernière date d'obtention",
          "Date de recyclage",
        ],
        statuts: {
          aucuneFormation: "Aucune formation",
          nonEffectuee: "Non effectuée",
          sansDateRecyclage: "Sans date de recyclage",
          recyclageDepasse: "Recyclage dépassé",
          aJour: "À jour",
        },
      },
      actions: {
        legende: "Légende",
        actionsChoisies: "Actions choisies au lancement",
        autresActions: "Autres actions",
        lignesActiviteHorsSelection: "Lignes d'activité hors sélection",
        totalLignesActiviteHorsSelection:
          "TOTAL DES LIGNES D'ACTIVITÉ HORS SÉLECTION",
        colonnes: [
          "NIVOL",
          "Nom",
          "Prénom",
          "Civilité",
          "Date de l'action",
          "Action",
          "Groupe d'action",
          "Structure organisatrice de l’action",
        ],
      },
      statistiques: {
        indicateur: "Indicateur",
        resultat: "Résultat",
        actionsSelectionnees: "Actions sélectionnées",
        benevolesUniques: "Nombre de bénévoles uniques",
        hommes: "Nombre d'hommes (Monsieur)",
        femmes: "Nombre de femmes (Madame)",
        civiliteAutre: "Civilité non renseignée ou autre",
        participations:
          "Total des bénévoles recensés pour les actions sélectionnées (somme GAIA)",
        totalFormations: "Nombre total de formations",
        avecFormation: "Bénévoles avec au moins une formation",
        sansFormation: "Bénévoles sans formation",
        repartitionAction: "Répartition par action",
        nombreBenevoles: "Nombre de bénévoles",
        repartitionAnnee: "Répartition par année d'entrée CRF",
        totalParAction: "TOTAL (somme par action — doublons possibles)",
        titreActionsSelectionnees: "Actions sélectionnées — {groupe}",
        groupeNonPrecise: "Groupe non précisé",
        ficheStructure: {
          titre: "FICHE DE LA STRUCTURE",
          nom: "Nom de la structure",
          identifiant: "Identifiant GAIA",
          codePostalVille: "Code postal / Ville",
          email: "E-mail de la structure",
          benevolesRattaches: "Bénévoles rattachés (RAT)",
          benevolesAdherents: "Bénévoles adhérents (ADH)",
          titreGroupes: "RÉPARTITION PAR GROUPE D'ACTIONS ISSU DE GAIA",
          groupe: "Groupe d'actions",
          effectifGroupe: "Nombre de bénévoles",
          valeurNonDisponible: "Non communiqué",
          aucuneLocalisation: "Non communiquée",
          aucunGroupe: "Aucun groupe avec bénévole recensé.",
        },
        informationsGAIA: {
          action: "Action",
          benevolesRecenses: "Bénévoles recensés",
          noteActionHorsTop10:
            "Cette action ne figure pas parmi les dix actions présentées par GAIA pour ce groupe.",
          groupesFacettesAbsentsArbre:
            "Groupes présents dans les données de répartition GAIA mais absents du référentiel des groupes et actions de la structure",
          verifierDansGAIA: "À vérifier dans GAIA",
          aucunGroupeAbsentArbre:
            "Aucun groupe des données de répartition n'est absent du référentiel de la structure.",
          aucuneActiviteHorsSelection:
            "Aucune activité hors des actions, du groupe ou de la structure sélectionnés n'a été relevée dans les fiches bénévoles exportées.",
          top10GAIA:
            "Dix actions les plus représentées selon les données de répartition GAIA",
          facetteIndisponible:
            "Données de répartition indisponibles pour ce groupe",
          titreControleRattachements: "CONTRÔLE DES RATTACHEMENTS GAIA",
          titreActivitesHorsSelection:
            "Activités des fiches bénévoles ne correspondant pas à la sélection (actions, groupe « {groupe} », structure « {structure} »)",
          colonneGroupeActivites: "Groupe d'actions",
          colonneStructureOrganisatrice: "Structure organisatrice",
          colonneBenevolesDistincts: "Bénévoles distincts",
          colonneMotifEcart: "Motif de l'écart",
          libelleActionNonRenseignee: "Action non renseignée",
          libelleGroupeNonRenseigne: "Non renseigné",
          libelleStructureNonRenseignee: "Non renseignée",
          motifActionDifferente: "Action différente",
          motifGroupeDifferent: "Groupe différent",
          motifStructureDifferente: "Structure différente",
          remarqueTop10:
            "Remarque : les {nombre} action(s) surlignée(s) en jaune ne figurent pas dans la liste des dix actions présentées par GAIA pour ce groupe. Les effectifs indiqués correspondent à la sélection exportée.",
          aucuneActionHorsTop10:
            "Les actions listées et leurs effectifs correspondent à la sélection exportée. Aucune action sélectionnée n'est absente des dix actions affichées par GAIA pour ce groupe.",
          texteGroupeAbsentArbre:
            "{groupe} — {effectif} bénévole(s) — aucune action proposée dans le référentiel de cette structure",
          titreJournalErreurs:
            "Journal des erreurs : {nombre} élément(s) concerné(s)",
          texteEnregistrementErreur: "Enregistrement n° {numero}",
          erreurHttpJournal: "Échec de requête HTTP {statut}",
          erreurReseauJournal: "Échec de requête réseau ou de traitement GAIA",
          dateExport: "Export du {date}",
        },
      },
    },

    // ---------------------------------------------------
    // MESSAGES ET TEXTES DE PROGRESSION
    // ---------------------------------------------------
    textesMessages: {
      typeContenuInconnu: "type inconnu",
      erreurHTTP: "Erreur HTTP",
      echecRequeteGAIA: "Échec de la requête GAIA.",
      messageErreurTemporaire:
        "Erreur temporaire GAIA ; reprise {reprise}/{maximum} dans {secondes} s.",
      reponseInattendueGAIA:
        "Réponse GAIA inattendue. Vérifiez votre connexion.",
      chargementExcelJSImpossible: "Impossible de charger ExcelJS.",
      excelJSNonCharge: "La bibliothèque ExcelJS n'a pas été chargée.",
      chargementJSZipImpossible:
        "Impossible de charger JSZip pour masquer l'onglet Informations GAIA.",
      jsZipNonCharge: "La bibliothèque JSZip n'a pas été chargée.",
      feuilleXlsxIntrouvable:
        "Impossible de masquer l'onglet Informations GAIA dans le fichier Excel.",
      logoIndisponible: "Logo indisponible.",
      listeUL: "Récupération de la liste des structures...",
      aucuneULActive:
        "Aucune structure active n'a été trouvée dans le référentiel GAIA.",
      unitesTrouvees: "structures affichées.",
      selectionAnnulee: "Sélection annulée.",
      aucuneActionPourUL: "Aucune action trouvée pour",
      etGroupeActions: "et le groupe",
      actionsDisponibles:
        "actions disponibles. Veuillez effectuer votre sélection.",
      connexionInterrompue:
        "Connexion à GAIA interrompue. Utilisez le bouton « Ouvrir GAIA » ci-dessous pour vous reconnecter dans un nouvel onglet, puis revenez ici pour reprendre le chargement.",
      connexionInterrompueExport:
        "Connexion à GAIA interrompue.\n\nMerci de rafraîchir la page GAIA (F5),\npuis de relancer entièrement l'export.",
      connexionNecessiteActualisation:
        "La connexion à GAIA semble interrompue ou la session a expiré. Cliquez sur « Ouvrir GAIA » pour vous reconnecter dans un nouvel onglet. Revenez ensuite ici et cliquez sur « Tester la connexion et reprendre » : le panneau et le groupe choisi seront conservés.",
      erreurPrefixe: "Erreur : ",
      annulationDemandee: "Annulation demandée...",
      selectionnerAuMoinsUneAction:
        "Veuillez sélectionner au moins une action.",
      preparationExport: "Préparation de l'export Excel...",
      chargementLogo: "Chargement du logo...",
      exportAnnule: "Export annulé.",
      identifiantGAIAAbsent:
        "Un bénévole ne possède pas d'identifiant GAIA exploitable.",
      aucunBenevole: "Aucun bénévole trouvé pour cette sélection.",
      creationClasseur: "Création du classeur Excel (.xlsx)...",
      exportTermine: "Export terminé !",
      actionsSelectionnees: "Actions sélectionnées :",
      benevolesUniques: "Bénévoles uniques :",
      participationsActions: "Participations aux actions :",
      formations: "Formations :",
      sixOnglets: "Six onglets créés.",
      ongletGAIABloque:
        "Le nouvel onglet GAIA a été bloqué. Autorisez les fenêtres contextuelles puis réessayez.",
      boutonReconnexion: "Tester la connexion et reprendre",
      texteRetourConnexion:
        "Connectez-vous dans le nouvel onglet GAIA, puis revenez ici et cliquez sur « Tester la connexion et reprendre ».",
      verificationReconnexion: "Vérification de la reconnexion à GAIA…",
      titreJournalProgression: "Journal de progression — afficher les messages",
      compteurJournalProgression:
        "Journal de progression — {nombre} message(s) — {action}",
      actionAfficherJournal: "afficher",
      actionMasquerJournal: "masquer",
      compteurRequetesReprises:
        "Requêtes ayant nécessité une reprise : {nombre}",
      erreursConsignees:
        "Erreurs consignées : {nombre} — consultez le journal ci-dessous.",
      aucuneErreurNonRecuperee: "Aucune erreur non récupérée.",
      sessionNonRetablie: "La session GAIA n'est pas encore rétablie.",
      reconnexionRetablieReprise:
        "Connexion rétablie. Reprise du chargement des actions…",
      chargementActionsTermine:
        "Chargement des actions terminé. Vous pouvez poursuivre la sélection.",
      reconnexionRetablieRelancer:
        "Connexion rétablie. Le panneau peut être conservé, mais relancez GAIA-Export si l'interruption est survenue avant le choix du groupe.",
      chargementArbreInvalide:
        "La réponse de l'arbre de création GAIA n'a pas le format attendu.",
      logoIntegre: "Logo intégré sur les six feuilles.",
      logoAbsentExport: "Logo non disponible : export sans logo.",
      fichierTelecharge: "Le fichier Excel a été téléchargé.",
      rechercheAction: "Recherche de l'action",
      benevolesUniquesProgression: "Bénévoles uniques :",
      resultats: "Résultats :",
      recuperationFiches: "Récupération des fiches bénévoles",
      ficheBenevoleNonRecuperee: "Fiche bénévole non récupérée",
      ficheIgnoreeApresEchec: "Fiche ignorée après échec.",
      calculEffectifsActions: "Calcul des effectifs :",
      aucunGroupeAvecBenevoles: "Aucun groupe d'actions avec bénévoles trouvé.",
      selectionnerGroupe: "Veuillez sélectionner un groupe d'actions.",
      chargementActionsGroupe: "Chargement des actions :",
      traitement: "Traitement :",
      statutStructuresChargees:
        "Structures chargées. {nombre} structures maximum par page. La recherche et les filtres portent sur toute la liste.",
      messagePauseGAIA:
        "GAIA a temporairement limité les demandes (HTTP 429). Veuillez patienter {secondes} secondes avant de réessayer.",
      messagePauseGAIAAvantRequete:
        "Pause GAIA après limitation de débit. Veuillez réessayer dans environ {secondes} secondes.",
      erreurCompteurAbsent:
        "Le compteur {type} n'est pas présent dans la réponse GAIA.",
      erreurCompteurStructure:
        "Compteur {type} indisponible pour la structure {id} :",
      erreurFicheStructure: "Fiche indisponible pour la structure {id} :",
      messagePauseFiche: "GAIA demande une pause avant de nouvelles requêtes.",
      messagePauseFichesBenevoles:
        "GAIA limite temporairement la consultation des fiches. Le script attend {secondes} secondes, puis reprendra à la fiche en cours ({tentative}/{maximum}).",
      erreur429FichesBenevoles:
        "La consultation des fiches a été interrompue après {maximum} tentatives en raison des limitations de GAIA. Veuillez attendre quelques minutes avant de relancer l'export.",
    },

    // ---------------------------------------------------
    // VALEURS DE RÉFÉRENCE
    // ---------------------------------------------------
    valeurs: {
      civiliteMonsieur: "Monsieur",
      civiliteMadame: "Madame",
      civiliteCodeMonsieur: "MON",
      civiliteCodeMadame: "MAD",
    },

    // ---------------------------------------------------
    // COULEURS
    // ---------------------------------------------------

    couleurs: {
      texteIdentification: "FF7F0000",
      texteBlanc: "FFFFFFFF",
      actionChoisie: "FFB7D7A8",
      autreAction: "FFD9D9D9",
      enTeteRechercheFormations: "FF4472C4",
      enTeteTableau: "FF4472C4",
      ligneTableauAlternee: "FFF2F2F2",
      bordureEnTeteTableau: "FF000000",
      fondAlerteRechercheFormations: "FFFFF2CC",
      texteRechercheFormations: "FF0000AA",
      texteSecondaire: "FF555555",
      bordure: "FF000000",
      fondPanneau: "#FFFFFF",
      textePanneau: "#222222",
      bordurePanneau: "#B00020",
      ombrePanneau: "#777777",
      fondProgression: "#EEEEEE",
      progression: "#4472C4",
      fondActionChoisiePanneau: "#B7D7A8",
      fondAutreActionPanneau: "#D9D9D9",
      texteSecondairePanneau: "#555555",
      bordureListeActions: "#CCCCCC",

      // Couleurs des droits d'accès aux UL
      fondULAccessible: "#e8f5eb",
      texteULAccessible: "#176b32",
      bordureULAccessible: "#8ac49a",
      fondULNonAccessible: "#fceaea",
      texteULNonAccessible: "#a12626",
      bordureULNonAccessible: "#e2a0a0",
      fondBarreTitre: "#f1f1f1",
      bordureBarreTitre: "#cccccc",
      fondBoutonFenetre: "#ffffff",
      bordureBoutonFenetre: "#aaaaaa",
      fondEnteteStructures: "#e8e8e8",
      bordureCelluleStructure: "#dddddd",
      fondLigneSelectionnee: "#dce8f8",
      fondStructureFermee: "#fceaea",
      texteStructureFermee: "#a12626",
      texteCompteurStructures: "#555555",
      fondBoutonFiltreType: "#ffffff",
      fondBoutonFiltreTypeActif: "#e5edf8",
      texteBoutonFiltreType: "#222222",
      bordureFiltreType: "#aaaaaa",
      fondMenuFiltreType: "#ffffff",
      ombreMenuFiltreType: "#555555",
      fondActionsFiltreType: "#f1f1f1",
      fondInformationsFixes: "#ffffff",
      bordureInformationsFixes: "#d8d8d8",
      fondZoneBasse: "#ffffff",
      bordureZoneBasse: "#d8d8d8",
      ombreZoneBasse: "#777777",
      fondAlerteConnexion: "#fff0f0",
      bordureAlerteConnexion: "#b00020",
      texteAlerteConnexion: "#8a1010",
      fondBoutonActualisation: "#ffffff",
      fondTitreFicheStructureExcel: "FF4472C4",
      texteTitreFicheStructureExcel: "FFFFFFFF",
      fondEnteteGroupesExcel: "FFE2EAF4",
      fondLigneFicheStructureExcel: "FFF2F2F2",
      bordureFicheStructureExcel: "FFB7C3D0",
      actionHorsTop10: "FFFFE699",
      texteActionHorsTop10: "FF7F6000",
      titreControleRattachements: "FF7A3155",
      erreurControle: "FF9C0006",
      enteteControle: "FFE8DCE3",
      bordureJournal: "#c8d3df",
      fondJournal: "#f4f7fa",
      texteJournal: "#263746",
      bordureJournalErreur: "#d8a0a0",
      fondJournalErreur: "#fff8f8",
      bordureJournalAlerte: "#b94a48",
      fondJournalAlerte: "#fff1f0",
      texteJournalAlerte: "#8a1f1b",
      texteCompteurJournal: "#555",
      texteAvertissementExcel: "FF7030A0",
      texteIdentificationExcel: "FF000000",
    },

    // ---------------------------------------------------
    // DIMENSIONS ET PRÉSENTATION
    // ---------------------------------------------------
    dimensions: {
      panneau: {
        // Largeur confortable pour le tableau des structures, puis largeur
        // réduite lorsque le tableau disparaît et que les groupes/actions sont affichés.
        largeurSelectionStructures: "min(600px, calc(100vw - 50px))",
        largeurApresSelection: "min(520px, calc(100vw - 50px))",
        hauteur: "fit-content",
        // Utiliser presque toute la hauteur disponible pour limiter
        // le défilement global du panneau et conserver les commandes visibles.
        hauteurMax: "calc(100vh - 20px)",
        haut: "10px",
        droite: "25px",
        padding: "22px 26px",
        epaisseurBordure: "2px",
        rayonBordure: "9px",
        ombre: "0 3px 15px",
        police: "14px Arial",
        modeleBordure: "solid",
        zIndex: 999999,
        position: "fixed",
        disposition: "flex",
        directionInterne: "column",
        debordementGlobal: "hidden",
        debordementVertical: "hidden",
      },
      zoneFixe: {
        position: "relative",
        haut: "0",
        flex: "0 0 auto",
        zIndex: "50",
        padding: "6px 0 9px",
        epaisseurBordure: "1px",
        rayonAlerte: "5px",
        paddingAlerte: "8px",
        espacementAlerte: "10px",
        dispositionAlerte: "flex",
        largeurBoutonActualisation: "auto",
        paddingBoutonActualisation: "6px 10px",
        margeHauteActions: "6px",
        espacementActions: "8px",
        dispositionActions: "flex",
        justificationActions: "flex-end",
        dispositionCommandes: "flex",
        flexBoutonLancer: "1 1 auto",
        flexBoutonAnnuler: "0 0 auto",
        largeurBoutonCommandes: "auto",
        margeHauteCommandes: "0",
        displayInitialAlerte: "none",
        alignementAlerte: "center",
        justificationAlerte: "space-between",
      },
      // Pied de commandes indépendant du contenu défilant.
      // Le panneau est une colonne flex : ce bandeau est un enfant direct,
      // placé après la zone de contenu et toujours visible en bas.
      zoneBasse: {
        position: "relative",
        bas: "auto",
        flex: "0 0 auto",
        margeHaut: "10px",
        zIndex: "45",
        display: "flex",
        direction: "column",
        alignement: "stretch",
        espacement: "7px",
        padding: "9px 0 6px",
        epaisseurBordure: "1px",
        modeleBordure: "solid",
        ombre: "0 -3px 8px",
      },
      zoneContenuDefilante: {
        flex: "1 1 auto",
        hauteurMinimale: "0",
        debordementVertical: "auto",
        debordementHorizontal: "hidden",
        paddingBasse: "4px",
      },
      fenetre: {
        largeurReduite: "290px",
        paddingReduit: "8px",
        margeTitreReduite: "0",
        margeTitreNormale: "12px",
        margeTitre: "-8px -8px 12px",
        paddingTitre: "8px 10px",
        espacementTitre: "12px",
        epaisseurBordureTitre: "1px",
        rayonTitre: "6px 6px 0 0",
        tailleTitre: "13px",
        espacementBoutons: "6px",
        largeurMinBouton: "28px",
        hauteurBouton: "26px",
        tailleSymboleReduire: "17px",
        tailleSymboleFermer: "18px",
        rayonBouton: "4px",
        hauteurLigneBouton: "1",
        epaisseurBordureBouton: "1px",
        curseurTitre: "grab",
        curseurTitreActif: "grabbing",
        curseurBouton: "pointer",
        touchActionBarre: "none",
        userSelectBarre: "none",
      },
      logoPanneau: {
        largeur: "190px",
        largeurMax: "100%",
        hauteur: "auto",
        margeBasse: "6px",
        margeDroite: "12px",
      },
      progression: {
        hauteur: "12px",
        margeHaut: "12px",
        rayonBordure: "6px",
        hauteurRemplissage: "100%",
        largeurInitiale: "0%",
      },
      listeActions: { hauteurMax: "280px", padding: "8px" },
      structure: {
        margeHaut: "8px",
        margeDroite: "8px",
        margeBasse: "12px",
        paddingHorizontal: "6px",
        tailleTexte: "12px",
        margeSousTitre: "7px",
        espacementFiltres: "16px",
        margeFiltres: "8px 0 10px",
        espacementEtiquetteFiltre: "5px",
        margeRecherche: "8px 0 6px",
        margeEtiquetteRecherche: "5px",
        paddingRecherche: "7px 8px",
        rayonRecherche: "5px",
        margeCompteur: "5px 0 7px",
        tailleCompteur: "12px",
        margeTitreSection: "12px 2px 5px",
        tailleTitreSection: "13px",
        tailleAideSection: "11px",
        margeAideSection: "0 2px 7px",
        hauteurListeInconnues: "190px",
        margeListe: "0 2px",
        // Réserve la même hauteur de liste même lorsqu'un filtre ne renvoie
        // aucune ligne, afin de garder le panneau et le menu Type stables.
        hauteurListeMin: "330px",
        hauteurListeMax: "330px",
        rayonListe: "6px",
        margePagination: "9px 2px 2px",
        taillePagination: "12px",
        espacementPagination: "12px",
        paddingBoutonPage: "5px 10px",
        margeActionsValidation: "6px",
        espacementActionsValidation: "8px",
        paddingBoutonValidation: "6px 12px",
        tailleTableau: "11px",
        largeursColonnesTableau: ["11%", "35%", "10%", "13%", "13%", "18%"],
        largeursColonnesTableauInconnu: ["75%", "25%"],
        paddingEnteteTableau: "6px 3px",
        paddingCelluleTableau: "5px 6px",
        epaisseurBordure: "1px",
        positionEntete: "sticky",
        positionEnteteHaut: "0",
        zIndexEntete: "2",
        largeurTableau: "100%",
        largeurInput: "100%",
        epaisseurBordureChamp: "1px",
        epaisseurBordureListe: "1px",
        positionConteneur: "relative",
      },
      filtreType: {
        positionMenu: "absolute",
        zIndexMenu: 40,
        largeurMenu: "230px",
        largeurMaxMenu: "calc(100% - 12px)",
        hauteurMaxMenu: "250px",
        hauteurMaxOptions: "170px",
        overflowMenu: "hidden",
        overflowOptions: "auto",
        overflowHorizontalOptions: "hidden",
        comportementDefilementOptions: "contain",
        paddingMenu: "8px",
        margeMenu: "4px 0 0",
        margePositionMenu: "6px",
        rayonMenu: "5px",
        epaisseurBordureMenu: "1px",
        modeleBordureMenu: "solid",
        ombreMenu: "0 3px 12px",
        espacementActions: "6px",
        paddingBoutonAction: "4px 7px",
        tailleTexte: "12px",
        espacementOptions: "6px",
        paddingOption: "4px 2px",
        curseurOption: "pointer",
        dispositionEntete: "flex",
        alignementEntete: "center",
        justificationEntete: "space-between",
        espacementEntete: "3px",
        flexBoutonEntete: "0 0 20px",
        largeurBoutonEntete: "20px",
        hauteurBoutonEntete: "20px",
        tailleBoutonEntete: "10px",
        rayonBoutonEntete: "3px",
        paddingBoutonEntete: "1px",
        displayOptions: "flex",
        directionOptions: "column",
        largeurBoutonFermeture: "24px",
        hauteurBoutonFermeture: "24px",
        tailleBoutonFermeture: "16px",
        paddingBoutonFermeture: "0",
        rayonBoutonFermeture: "4px",
      },
      identificationPanneau: {
        tailleTexte: "13px",
        margeBasse: "6px",
        affichageGroupeAvantSelection: "none",
        affichageGroupeApresSelection: "block",
      },
      groupe: {
        margeBasse: "12px",
        margeSousTitre: "7px",
        paddingListe: "8px",
        hauteurListeMax: "180px",
        tailleBouton: "13px",
        paddingBouton: "8px",
        margeBouton: "5px",
        rayonBouton: "4px",
        margeNomGroupe: "12px",
        epaisseurBordure: "1px",
        largeurBouton: "100%",
      },
      actions: {
        margeBasse: "9px",
        espacementBoutons: "8px",
        margeSelection: "8px",
        paddingBoutonSelection: "5px 6px",
        margeBoutonSelection: "3px",
        paddingEtiquetteAction: "5px 2px",
        margeCaseAction: "8px",
        rayonEtiquette: "4px",
        epaisseurBordure: "1px",
      },
      boutonsPanneau: {
        paddingLancer: "9px",
        margeHautLancer: "12px",
        paddingAnnuler: "8px",
        margeHautAnnuler: "6px",
      },
      journal: {
        margeVerticale: "8px",
        epaisseurBordure: "1px",
        rayon: "5px",
        tailleTexte: "12px",
        paddingTitre: "8px 10px",
        tailleMax: "150px",
        paddingContenu: "8px 10px",
        hauteurLigne: "1.45",
        margeCompteur: "2px",
        tailleCompteur: "11px",
      },
      journalErreurs: {
        margeHaut: "6px",
        padding: "6px",
        epaisseurBordure: "1px",
        rayon: "4px",
        hauteurMax: "180px",
        tailleTexte: "11px",
        margeContenu: "6px 0 0",
      },
      statut: {
        margeHaut: "10px",
        taillePiedDePage: "11px",
        margeHautPiedDePage: "10px",
        margeBassePiedDePage: "20px",
        tailleTexteProgression: "12px",
        // Le statut reste visible dans la zone basse fixe pendant les sélections.
        affichagePendantSelectionGroupe: "block",
        affichagePendantSelectionActions: "block",
        affichageDansAutresEtapes: "block",
      },
      typographie: {
        poidsNormal: "normal",
        poidsAccentue: "bold",
      },
      logo: {
        largeur: 150,
        hauteur: 40,
        canvasLargeur: 1024,
        canvasHauteur: 300,
      },
    },
    // Les réglages principaux ci-dessous sont définis en tête du script.
    // Les autres paramètres de traitement restent regroupés dans cette section.
    parametresTraitement: {
      structuresParPage: 100,
      pauseApres429Ms: PARAMETRES_PRINCIPAUX.pauseApres429Ms,
      // Espacement préventif entre deux consultations de fiches bénévoles.
      delaiEntreFichesBenevolesMs:
        PARAMETRES_PRINCIPAUX.delaiEntreFichesBenevolesMs,
      // Reprises des erreurs réseau et HTTP 5xx : nombre défini dans les paramètres principaux.
      maxTentativesErreursTemporaires:
        PARAMETRES_PRINCIPAUX.maxTentativesErreursTemporaires,
      delaiInitialRepriseMs: 500,
    },
    separateurs: {
      valeursMultiples: " ; ",
      libellesFormations: " / ",
      identificationStatistiques: " — ",
    },
    hauteursLignes: {
      identification: 78,
      identificationInitiale: 45,
      enTeteTableau: 30,
      ligneDonnees: 14.5,
      legendeActions: 30,
      enTeteRechercheFormations: 28,
      identificationStatistiques: 68,
      ligneTitreRechercheFormations: 24,
      ligneInformationRechercheFormations: 42,
      titreFicheStructureExcel: 25,
      enteteGroupesFicheStructureExcel: 24,
      ligneFicheStructureExcel: 21,
      ligneActionsStatistiquesExcel: 30,
    },
    dimensionsExcel: {
      ficheStructure: {
        tailleTitre: 12,
        tailleEtiquette: 10,
        tailleValeur: 10,
        epaisseurBordure: "thin",
      },
    },
    largeursColonnes: {
      //benevoles: [18, 22, 20, 16, 18, 30, 20, 22, 30, 9, 9, 18, 18],
      benevoles: [15, 22, 20, 10, 11, 30, 16, 22, 30, 9, 9, 18, 18],
      formations: [16, 18, 16, 14, 14, 28, 16, 16],
      actions: [18, 22, 20, 16, 20, 35, 30, 35],
      statistiques: [42, 30],
      statistiquesFicheStructure: [34, 32],
      statistiquesIdentification: [16, 16, 16, 16, 16, 16],
      informationsGAIA: [34, 34, 44, 27, 27, 30, 36, 22],
      RechercheFormations: [18, 22, 20, 16, 28, 24, 20],
    },
  };

  // Aucun NIVOL administrateur n'est requis : les fonctions de contrôle sont
  // disponibles à tous les utilisateurs autorisés à accéder à GAIA.

  // Le nom renseigné sert à placer la structure correspondante en tête de liste.
  // S'il est vide, les structures autorisées puis les autres sont classées alphabétiquement.
  let NOM_UL = PARAMETRES_PRINCIPAUX.nomStructureDefaut;
  let ID_UL = CONFIG_EXPORT.parametresGAIA.idUL || "";

  let NOM_UL_AFFICHAGE = "";

  let GROUPE_ACTIONS = "";
  // Données de référence de l'instantané GAIA, partagées avec la génération Excel.
  let arbreActionsPourExcel = [];
  let actionsGAIAParGroupe = {};
  const SEARCH = CONFIG_EXPORT.parametresGAIA.urlRecherche;
  const DETAIL = CONFIG_EXPORT.parametresGAIA.urlFiche;
  const LOGO_URL = CONFIG_EXPORT.parametresGAIA.urlLogo;
  const FEUILLE_FORMATIONS_EXCEL =
    CONFIG_EXPORT.textesExcel.feuilles.formations.replace(/'/g, "''");

  let cancelled = false;
  let connexionGAIANecessiteActualisation = false;
  let afficherAlerteActualisation = () => {};
  let afficherMessageReprise = () => {};
  let afficherCompteurReprises = () => {};
  let compteurRequetesEnReprise = 0;
  let journalErreursExport = [];
  let dateExportCourant = null;
  let relancerChargementActions = null;
  let ongletReconnexionOuvert = false;

  function enregistrerErreurExport(type, erreur) {
    // Le journal des erreurs ne conserve aucun nom, NIVOL, identifiant GAIA,
    // URL de fiche ni contenu brut de réponse serveur.
    const numero = journalErreursExport.length + 1;
    const statut = Number(erreur?.status) || 0;
    journalErreursExport.push({
      type: String(type || "Erreur de traitement"),
      contexte: texteModele(
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
          .texteEnregistrementErreur,
        { numero },
      ),
      message: statut
        ? texteModele(
            CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
              .erreurHttpJournal,
            { statut },
          )
        : CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
            .erreurReseauJournal,
    });
  }

  function afficherJournalErreursExport(conteneur) {
    const ancien = conteneur.querySelector("#gaia-export-error-log");
    if (ancien) ancien.remove();
    if (!journalErreursExport.length) return;

    const details = document.createElement("details");
    details.id = "gaia-export-error-log";
    details.style.cssText = `margin-top:${CONFIG_EXPORT.dimensions.journalErreurs.margeHaut};padding:${CONFIG_EXPORT.dimensions.journalErreurs.padding};border:${CONFIG_EXPORT.dimensions.journalErreurs.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureJournalErreur};border-radius:${CONFIG_EXPORT.dimensions.journalErreurs.rayon};background:${CONFIG_EXPORT.couleurs.fondJournalErreur};max-height:${CONFIG_EXPORT.dimensions.journalErreurs.hauteurMax};overflow:auto;font-size:${CONFIG_EXPORT.dimensions.journalErreurs.tailleTexte};`;
    const resume = document.createElement("summary");
    resume.textContent = texteModele(
      CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
        .titreJournalErreurs,
      { nombre: journalErreursExport.length },
    );
    resume.style.cursor = "pointer";
    const contenu = document.createElement("pre");
    contenu.style.cssText = `white-space:pre-wrap;overflow-wrap:anywhere;margin:${CONFIG_EXPORT.dimensions.journalErreurs.margeContenu};font:inherit;`;
    contenu.textContent = journalErreursExport
      .map(
        (item, index) =>
          `${index + 1}. ${item.type} — ${item.contexte}\n   ${item.message}`,
      )
      .join("\n");
    details.append(resume, contenu);
    conteneur.appendChild(details);
  }

  function creerErreurActualisationGAIA(cause) {
    connexionGAIANecessiteActualisation = true;
    afficherAlerteActualisation();
    const erreur = cause
      ? new Error(
          CONFIG_EXPORT.textesMessages.connexionNecessiteActualisation,
          { cause },
        )
      : new Error(CONFIG_EXPORT.textesMessages.connexionNecessiteActualisation);
    erreur.code = "GAIA_REFRESH_REQUIRED";
    if (cause?.diagnosticGAIA) {
      erreur.diagnosticGAIA = cause.diagnosticGAIA;
    }
    return erreur;
  }

  function ajouterDiagnosticGAIA(erreur, url, details = {}) {
    let urlDemandee = String(url || "");
    try {
      const parsed = new URL(urlDemandee, location.origin);
      urlDemandee = `${parsed.origin}${parsed.pathname}${parsed.search}`;
    } catch {
      // Conserver l’URL telle quelle si elle ne peut pas être normalisée.
    }

    const lignes = [`URL demandée : ${urlDemandee || "non disponible"}`];
    if (details.status !== undefined) {
      lignes.push(`Statut HTTP : ${details.status}`);
    }
    if (details.finalURL) {
      lignes.push(`URL finale : ${details.finalURL}`);
    }
    if (details.redirected !== undefined) {
      lignes.push(`Redirection HTTP : ${details.redirected ? "oui" : "non"}`);
    }
    if (details.contentType) {
      lignes.push(`Type de contenu : ${details.contentType}`);
    }
    if (details.message) {
      lignes.push(`Détail : ${details.message}`);
    }

    if (details.pile) {
      lignes.push(`Pile d'erreur : ${details.pile}`);
    }

    // Ne jamais conserver ni afficher le corps brut : il pourrait contenir
    // des données personnelles renvoyées par GAIA.
    erreur.diagnosticGAIA = lignes.join("\\n");
    return erreur;
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function texteModele(modele, valeurs = {}) {
    return Object.entries(valeurs).reduce(
      (texte, [cle, valeur]) => texte.replaceAll(`{${cle}}`, String(valeur)),
      modele,
    );
  }

  // =====================================================
  // IDENTIFICATION DE LA PUBLICATION GITHUB
  // =====================================================

  async function actualiserIdentificationVersion() {
    const zone = panel.querySelector("#gaia-version-info");
    if (!zone) return;

    const afficher = (message, publie = false) => {
      zone.textContent = message;
      zone.style.color = publie ? "#176b32" : "#7a4b00";
      zone.title = publie
        ? "Horodatage du dernier commit GitHub concernant le script."
        : "La version chargée n'est pas encore confirmée comme publiée sur GitHub.";
    };

    afficher(`${IDENTIFICATION_VERSION.version} — vérification GitHub…`);

    try {
      const url = new URL(IDENTIFICATION_VERSION.depotGitHub);
      url.searchParams.set("path", IDENTIFICATION_VERSION.cheminFichier);
      url.searchParams.set("per_page", "1");
      // Paramètre anti-cache pour demander les informations les plus récentes.
      url.searchParams.set("_", String(Date.now()));

      // Requête GET simple : éviter les en-têtes personnalisés qui peuvent
      // déclencher une pré-vérification CORS refusée depuis l'interface GAIA.
      const reponse = await fetch(url.toString(), {
        method: "GET",
        cache: "no-store",
      });

      if (!reponse.ok) {
        throw new Error(`GitHub HTTP ${reponse.status}`);
      }

      const commits = await reponse.json();
      const dernierCommit = Array.isArray(commits) ? commits[0] : null;
      const dateCommit =
        dernierCommit?.commit?.committer?.date ||
        dernierCommit?.commit?.author?.date;

      if (!dateCommit) {
        afficher(
          `${IDENTIFICATION_VERSION.version} — publication GitHub introuvable`,
        );
        return;
      }

      const horodatageCommit = Date.parse(dateCommit);
      const horodatageCreation = Date.parse(IDENTIFICATION_VERSION.creeeLe);

      if (
        !Number.isFinite(horodatageCommit) ||
        !Number.isFinite(horodatageCreation) ||
        horodatageCommit < horodatageCreation
      ) {
        afficher(
          `${IDENTIFICATION_VERSION.version} — version de test, non publiée`,
        );
        return;
      }

      const dateAffichee = new Intl.DateTimeFormat("fr-FR", {
        timeZone: "Europe/Paris",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date(horodatageCommit));

      afficher(
        `${IDENTIFICATION_VERSION.version} — dépôt GitHub : ${dateAffichee}`,
        true,
      );
    } catch (erreur) {
      // La consultation GitHub est informative : elle ne doit jamais bloquer GAIA-Export.
      afficher(`${IDENTIFICATION_VERSION.version} — date GitHub indisponible`);
      console.warn(
        "GAIA-Export : vérification de la publication GitHub impossible.",
        erreur,
      );
    }
  }

  // =====================================================
  // DATES
  // =====================================================

  function dateExcel(v) {
    if (!v) return null;

    const m = String(v).match(/^(\d{4})-(\d{2})-(\d{2})/);

    if (!m) return null;

    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  // =====================================================
  // REQUÊTES GAIA
  // =====================================================

  async function json(url, options = {}) {
    if (connexionGAIANecessiteActualisation) {
      throw creerErreurActualisationGAIA();
    }

    const maximumTentatives =
      CONFIG_EXPORT.parametresTraitement.maxTentativesErreursTemporaires;
    let derniereErreur = null;
    let requeteDejaRelancee = false;

    for (let tentative = 1; tentative <= maximumTentatives; tentative++) {
      if (cancelled) {
        throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
      }

      let r;
      try {
        if (typeof window.fetch !== "function") {
          throw new Error(
            `Diagnostic Safari : window.fetch indisponible (valeur : ${String(window.fetch)})`,
          );
        }
        r = await window.fetch(url, {
          credentials: "include",
          redirect: "follow",
          ...options,
        });
      } catch (erreur) {
        derniereErreur = ajouterDiagnosticGAIA(erreur, url, {
          message: erreur?.message || String(erreur),
          pile: erreur?.stack || "Pile d'erreur indisponible",
        });
        if (tentative < maximumTentatives) {
          if (!requeteDejaRelancee) {
            requeteDejaRelancee = true;
            compteurRequetesEnReprise++;
            afficherCompteurReprises();
          }
          await attendreRepriseTemporaire(tentative, erreur);
          continue;
        }
        erreur.status = 0;
        const messageReseau = String(erreur?.message || erreur || "");
        if (
          erreur instanceof TypeError ||
          /failed to fetch|networkerror|network request failed|load failed/i.test(
            messageReseau,
          )
        ) {
          throw creerErreurActualisationGAIA(erreur);
        }
        erreur.code = "GAIA_TEMPORARY_REQUEST_FAILED";
        throw erreur;
      }

      const urlReponse = String(r.url || "");
      const type = r.headers.get("content-type") || "";
      const diagnostic = {
        status: r.status,
        finalURL: urlReponse,
        redirected: Boolean(r.redirected),
        contentType: type || "non communiqué",
      };
      const reponseAuthentification =
        [401, 403, 419, 440].includes(r.status) ||
        r.redirected ||
        /sso\/saml|connect\.croix-rouge\.fr/i.test(urlReponse);

      if (reponseAuthentification) {
        const cause = ajouterDiagnosticGAIA(
          new Error(`Réponse d'authentification GAIA (${r.status}).`),
          url,
          diagnostic,
        );
        throw creerErreurActualisationGAIA(cause);
      }

      if (!r.ok) {
        const erreur = ajouterDiagnosticGAIA(
          new Error(`${CONFIG_EXPORT.textesMessages.erreurHTTP} ${r.status}`),
          url,
          diagnostic,
        );
        erreur.status = r.status;
        erreur.retryAfter = r.headers.get("Retry-After") || "";

        const estTemporaire =
          (r.status >= 500 && r.status <= 599) || r.status === 429;

        if (estTemporaire && tentative < maximumTentatives) {
          derniereErreur = erreur;
          if (!requeteDejaRelancee) {
            requeteDejaRelancee = true;
            compteurRequetesEnReprise++;
            afficherCompteurReprises();
          }
          await attendreRepriseTemporaire(tentative, erreur);
          continue;
        }

        if (estTemporaire) {
          erreur.code = "GAIA_TEMPORARY_REQUEST_FAILED";
          throw erreur;
        }
        throw erreur;
      }

      if (!type.includes("json")) {
        const cause = ajouterDiagnosticGAIA(
          new Error(
            `Réponse non JSON reçue (${type || CONFIG_EXPORT.textesMessages.typeContenuInconnu}).`,
          ),
          url,
          diagnostic,
        );
        throw creerErreurActualisationGAIA(cause);
      }

      try {
        return await r.json();
      } catch (erreur) {
        throw ajouterDiagnosticGAIA(
          new Error(CONFIG_EXPORT.textesMessages.reponseInattendueGAIA, {
            cause: erreur,
          }),
          url,
          diagnostic,
        );
      }
    }

    const erreurFinale =
      derniereErreur ||
      new Error(CONFIG_EXPORT.textesMessages.echecRequeteGAIA);
    erreurFinale.code = "GAIA_TEMPORARY_REQUEST_FAILED";
    throw erreurFinale;
  }

  async function attendreRepriseTemporaire(tentative, erreur) {
    const parametres = CONFIG_EXPORT.parametresTraitement;
    const base = parametres.delaiInitialRepriseMs;
    let delai = base * 2 ** (tentative - 1);

    if (erreur?.status === 429) {
      const pause429 = (parametres.pauseApres429Ms || 0) * 2 ** (tentative - 1);
      delai = Math.max(delai, pause429);
    }

    const retryAfter = String(erreur?.retryAfter || "").trim();
    if (retryAfter) {
      const secondes = Number(retryAfter);
      if (Number.isFinite(secondes) && secondes >= 0) {
        delai = Math.max(delai, secondes * 1000);
      } else {
        const dateRetry = Date.parse(retryAfter);
        if (Number.isFinite(dateRetry)) {
          delai = Math.max(delai, dateRetry - Date.now());
        }
      }
    }

    const message = texteModele(
      CONFIG_EXPORT.textesMessages.messageErreurTemporaire,
      {
        reprise: tentative + 1,
        maximum: parametres.maxTentativesErreursTemporaires,
        secondes: Math.ceil(delai / 1000),
      },
    );
    afficherMessageReprise(message);
    console.warn(message);

    let restant = Math.max(0, delai);
    while (restant > 0) {
      if (cancelled) {
        throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule, {
          cause: erreur,
        });
      }
      const tranche = Math.min(500, restant);
      await sleep(tranche);
      restant -= tranche;
    }
  }

  // =====================================================
  // CHARGEMENT EXCELJS ET JSZIP
  // =====================================================

  async function loadExcelJS() {
    if (window.ExcelJS) return window.ExcelJS;

    await new Promise((resolve, reject) => {
      const script = document.createElement("script");

      script.src = CONFIG_EXPORT.parametresGAIA.urlExcelJS;

      script.onload = resolve;

      script.onerror = () =>
        reject(
          new Error(CONFIG_EXPORT.textesMessages.chargementExcelJSImpossible),
        );

      document.head.appendChild(script);
    });

    if (!window.ExcelJS) {
      throw new Error(CONFIG_EXPORT.textesMessages.excelJSNonCharge);
    }

    return window.ExcelJS;
  }

  async function loadJSZip() {
    if (window.JSZip) return window.JSZip;

    await new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = CONFIG_EXPORT.parametresGAIA.urlJSZip;
      script.onload = resolve;
      script.onerror = () =>
        reject(
          new Error(CONFIG_EXPORT.textesMessages.chargementJSZipImpossible),
        );
      document.head.appendChild(script);
    });

    if (!window.JSZip) {
      throw new Error(CONFIG_EXPORT.textesMessages.jsZipNonCharge);
    }

    return window.JSZip;
  }

  // ExcelJS 4.4.0 expose worksheet.state, mais certains fichiers générés
  // avec cette version peuvent conserver la feuille visible. On corrige donc
  // explicitement l'attribut state dans xl/workbook.xml après génération.
  async function masquerFeuilleDansClasseur(bufferXlsx, nomFeuille) {
    console.log("DIAG XLSX 1 : début masquage");

    const JSZip = await loadJSZip();
    console.log("DIAG XLSX 2 : JSZip chargé", typeof JSZip);

    const archive = await JSZip.loadAsync(bufferXlsx);
    console.log("DIAG XLSX 3 : archive ouverte");

    const fichierWorkbook = archive.file("xl/workbook.xml");
    console.log("DIAG XLSX 4 : workbook.xml trouvé", !!fichierWorkbook);

    if (!fichierWorkbook) {
      throw new Error(CONFIG_EXPORT.textesMessages.feuilleXlsxIntrouvable);
    }

    let xmlWorkbook = await fichierWorkbook.async("string");
    let feuilleTrouvee = false;

    xmlWorkbook = xmlWorkbook.replace(/<sheet\b[^>]*\/>/g, (balise) => {
      const correspondanceNom = balise.match(/\bname="([^"]*)"/);
      if (!correspondanceNom || correspondanceNom[1] !== nomFeuille) {
        return balise;
      }

      feuilleTrouvee = true;
      if (/\bstate="[^"]*"/.test(balise)) {
        return balise.replace(/\bstate="[^"]*"/, 'state="hidden"');
      }
      return balise.replace(/\s*\/>$/, ' state="hidden"/>');
    });

    if (!feuilleTrouvee) {
      throw new Error(CONFIG_EXPORT.textesMessages.feuilleXlsxIntrouvable);
    }

    archive.file("xl/workbook.xml", xmlWorkbook);
    return archive.generateAsync({
      type: "uint8array",
      compression: "DEFLATE",
      compressionOptions: { level: 6 },
    });
  }

  // =====================================================
  // CHARGEMENT DU LOGO
  // =====================================================

  async function loadLogoDataUrl() {
    const response = await fetch(LOGO_URL);

    if (!response.ok) {
      throw new Error(CONFIG_EXPORT.textesMessages.logoIndisponible);
    }

    const svgText = await response.text();

    const blob = new Blob([svgText], {
      type: "image/svg+xml",
    });

    const objectUrl = URL.createObjectURL(blob);

    try {
      const img = new Image();

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = objectUrl;
      });

      const canvas = document.createElement("canvas");

      canvas.width = CONFIG_EXPORT.dimensions.logo.canvasLargeur;
      canvas.height = CONFIG_EXPORT.dimensions.logo.canvasHauteur;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(
        img,
        0,
        0,
        CONFIG_EXPORT.dimensions.logo.canvasLargeur,
        CONFIG_EXPORT.dimensions.logo.canvasHauteur,
      );

      return canvas.toDataURL("image/png");
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  // =====================================================
  // AJOUT DU LOGO SUR UNE FEUILLE
  // =====================================================

  function normaliserActionsSelectionnees(valeur) {
    if (Array.isArray(valeur)) return valeur;
    if (typeof valeur === "string") {
      const texte = valeur.trim();
      return texte ? [texte] : [];
    }
    if (valeur && typeof valeur[Symbol.iterator] === "function") {
      return [...valeur].map((element) => String(element));
    }
    return [];
  }

  function formaterDateHeureExport(date) {
    const d = date instanceof Date ? date : new Date();
    const deux = (valeur) => String(valeur).padStart(2, "0");
    return `${deux(d.getDate())}-${deux(d.getMonth() + 1)}-${d.getFullYear()} ${deux(d.getHours())}-${deux(d.getMinutes())}`;
  }

  function ajouterIdentificationExcel(
    ws,
    ligne,
    premiereColonne,
    selectedActions,
    alignement = "left",
    nombreColonnes = 6,
  ) {
    const actions = normaliserActionsSelectionnees(selectedActions);
    const texteActions = actions.join(
      CONFIG_EXPORT.separateurs.valeursMultiples,
    );
    const confidentialite =
      CONFIG_EXPORT.textesExcel.identification.confidentialite;
    const fin = premiereColonne + nombreColonnes - 1;

    // Ligne 1 : avertissement de confidentialité, en gras et mauve.
    ws.mergeCells(ligne, premiereColonne, ligne, fin);
    const celluleConfidentialite = ws.getCell(ligne, premiereColonne);
    celluleConfidentialite.value = `${confidentialite}  ${texteModele(
      CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.dateExport,
      { date: formaterDateHeureExport(dateExportCourant) },
    )}`;
    celluleConfidentialite.font = {
      bold: true,
      size: 10,
      color: { argb: CONFIG_EXPORT.couleurs.texteAvertissementExcel },
    };
    celluleConfidentialite.alignment = {
      vertical: "middle",
      horizontal: alignement,
      wrapText: true,
    };
    ws.getRow(ligne).height = Math.max(
      24,
      Math.ceil(celluleConfidentialite.value.length / 92) * 15 + 4,
    );

    // Ligne 2 : structure, groupe et actions, en noir et sans gras.
    const ligneInfos = ligne + 1;
    ws.mergeCells(ligneInfos, premiereColonne, ligneInfos, fin);
    const celluleInfos = ws.getCell(ligneInfos, premiereColonne);
    celluleInfos.value = `${CONFIG_EXPORT.textesExcel.identification.uniteLocale} ${NOM_UL_AFFICHAGE || ""}  |  ${CONFIG_EXPORT.textesExcel.identification.groupeActions} ${GROUPE_ACTIONS || ""}  |  ${CONFIG_EXPORT.textesExcel.identification.actionsSelectionnees} ${texteActions || CONFIG_EXPORT.textesExcel.identification.aucuneAction}`;
    celluleInfos.font = {
      bold: false,
      size: 10,
      color: { argb: CONFIG_EXPORT.couleurs.texteIdentificationExcel },
    };
    celluleInfos.alignment = {
      vertical: "middle",
      horizontal: alignement,
      wrapText: true,
    };
    const largeurEstimee = nombreColonnes === 4 ? 58 : 92;
    ws.getRow(ligneInfos).height = Math.max(
      30,
      Math.ceil(celluleInfos.value.length / largeurEstimee) * 15 + 4,
    );
  }

  function addLogo(
    ws,
    wb,
    logoData,
    selectedActions,
    column = 0,
    feuilleStatistiques = false,
  ) {
    // Les deux premières lignes sont réservées à l'identification.
    ws.getRow(1).height = CONFIG_EXPORT.hauteursLignes.identificationInitiale;

    if (logoData) {
      const logoId = wb.addImage({
        base64: logoData.split(",")[1],
        extension: "png",
      });

      ws.addImage(logoId, {
        tl: {
          col: column,
          row: 0,
        },
        ext: {
          width: CONFIG_EXPORT.dimensions.logo.largeur,
          height: CONFIG_EXPORT.dimensions.logo.hauteur,
        },
      });
    }

    // Les onglets de données affichent l’identification sur les lignes 1 et 2 en C:H.
    // Les en-têtes des onglets Bénévoles et Formations commencent donc en ligne 3.
    // L’onglet Statistiques place son identification en C:H, à droite du logo en A:B.
    if (!feuilleStatistiques) {
      ajouterIdentificationExcel(ws, 1, 3, selectedActions);
    }
  }

  // =====================================================
  // PRÉPARATION DES TABLEAUX EXCEL
  // =====================================================

  // Applique les largeurs de CONFIG_EXPORT avec la correction ExcelJS/Excel
  // observée lors des essais : +0,78 pour retrouver la valeur attendue dans Excel.
  // Aucune largeur minimale ou maximale n'est imposée ici.
  function appliquerLargeursColonnes(ws, widths, premiereColonne = 1) {
    (widths || []).forEach((largeur, index) => {
      if (Number.isFinite(largeur) && largeur > 0) {
        ws.getColumn(index + premiereColonne).width = largeur + 0.78;
      }
    });
  }

  function prepareSheet(ws, headers, rows, widths, startRow = 1) {
    // Écrit les en-têtes et les données dans des cellules ordinaires.
    // On n'utilise volontairement plus le style automatique des tableaux Excel :
    // ce style peut donner l'impression que la bordure se prolonge au-delà
    // de la dernière colonne réellement utilisée.
    ws.getRow(startRow).values = headers;

    rows.forEach((values, index) => {
      ws.getRow(startRow + index + 1).values = values;
    });

    // Les largeurs sont pilotées exclusivement par CONFIG_EXPORT.
    appliquerLargeursColonnes(ws, widths);

    // Mise en forme strictement limitée aux cellules de l'en-tête.
    const header = ws.getRow(startRow);
    header.height = CONFIG_EXPORT.hauteursLignes.enTeteTableau;

    headers.forEach((_, index) => {
      const cell = header.getCell(index + 1);

      cell.font = {
        bold: true,
        color: { argb: CONFIG_EXPORT.couleurs.texteBlanc },
        size: 10,
      };

      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: CONFIG_EXPORT.couleurs.enTeteTableau },
      };

      cell.alignment = {
        vertical: "middle",
        horizontal: "left",
        wrapText: true,
      };

      // Bordure inférieure appliquée cellule par cellule :
      // aucune cellule située après la dernière colonne n'est concernée.
      cell.border = {
        bottom: {
          style: "thin",
          color: { argb: CONFIG_EXPORT.couleurs.bordureEnTeteTableau },
        },
      };
    });

    // Conserve l'alternance discrète des lignes qui était fournie
    // auparavant par le style automatique du tableau Excel.
    rows.forEach((_, index) => {
      if (index % 2 === 1) {
        const row = ws.getRow(startRow + index + 1);

        for (let column = 1; column <= headers.length; column++) {
          row.getCell(column).fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: CONFIG_EXPORT.couleurs.ligneTableauAlternee },
          };
        }
      }
    });

    // Les filtres sont limités exactement à la zone du tableau.
    ws.autoFilter = {
      from: {
        row: startRow,
        column: 1,
      },
      to: {
        row: startRow + rows.length,
        column: headers.length,
      },
    };

    ws.views = [
      {
        state: "frozen",
        ySplit: startRow,
        showGridLines: false,
      },
    ];

    ws.eachRow((row, rowNumber) => {
      if (rowNumber > startRow) {
        row.alignment = {
          vertical: "middle",
          wrapText: true,
        };

        // Adaptation des hauteurs uniquement pour les feuilles Bénévoles et Formations.
        if (
          ws.name === CONFIG_EXPORT.textesExcel.feuilles.benevoles ||
          ws.name === CONFIG_EXPORT.textesExcel.feuilles.formations
        ) {
          row.height = CONFIG_EXPORT.hauteursLignes.ligneDonnees;
        }
      }
    });
  }

  function joinUnique(values) {
    return [
      ...new Set(
        values
          .filter((v) => v != null && String(v).trim() !== "")
          .map((v) => String(v).trim()),
      ),
    ].join(CONFIG_EXPORT.separateurs.valeursMultiples);
  }

  // =====================================================
  // EXPORT EXCEL
  // =====================================================

  async function exportExcel(
    volunteers,
    trainings,
    actions,
    selectedActions,
    actionCounts,
    volunteersWithTraining,
    logoData,
    ficheStructure,
    groupesStructure,
  ) {
    selectedActions = normaliserActionsSelectionnees(selectedActions);

    const ExcelJS = await loadExcelJS();

    dateExportCourant = new Date();
    say("DIAG : entrée dans la création du classeur");
    const wb = new ExcelJS.Workbook();

    wb.calcProperties = {
      fullCalcOnLoad: true,
      forceFullCalc: true,
      calcMode: "auto",
    };

    wb.creator = CONFIG_EXPORT.textesPanneau.titreExport;
    wb.subject = `${CONFIG_EXPORT.textesExcel.feuilles.benevoles}, ${CONFIG_EXPORT.textesExcel.feuilles.formations}, ${CONFIG_EXPORT.textesExcel.feuilles.actions}, ${CONFIG_EXPORT.textesExcel.feuilles.statistiques} et ${CONFIG_EXPORT.textesExcel.feuilles.informationsGAIA}`;
    wb.title = `${CONFIG_EXPORT.textesPanneau.titreExport} - ${CONFIG_EXPORT.textesExcel.presentation.titreClasseurSuffixe}`;
    wb.created = dateExportCourant;

    // =====================================================
    // ONGLET 1 : BÉNÉVOLES
    // =====================================================

    volunteers.sort(
      (a, b) =>
        String(a[1] || "").localeCompare(String(b[1] || ""), "fr", {
          sensitivity: "base",
        }) ||
        String(a[2] || "").localeCompare(String(b[2] || ""), "fr", {
          sensitivity: "base",
        }),
    );

    const ws1 = wb.addWorksheet(CONFIG_EXPORT.textesExcel.feuilles.benevoles);

    addLogo(ws1, wb, logoData, selectedActions);

    prepareSheet(
      ws1,
      CONFIG_EXPORT.textesExcel.benevoles.colonnes,
      volunteers,
      CONFIG_EXPORT.largeursColonnes.benevoles,
      3,
    );
    // Conserver les numéros de téléphone au format texte
    ws1.getColumn(5).numFmt = "@";
    ws1.getColumn(7).numFmt = "dd/mm/yyyy";
    ws1.getColumn(10).numFmt = "0";
    ws1.getColumn(11).numFmt = "0";

    // =====================================================
    // ONGLET 2 : FORMATIONS
    // =====================================================

    const ws2 = wb.addWorksheet(CONFIG_EXPORT.textesExcel.feuilles.formations);

    addLogo(ws2, wb, logoData, selectedActions);

    // Correspondance NIVOL / Civilité à partir des bénévoles
    const civiliteParNivol = new Map(
      volunteers.map((v) => [String(v[0] || "").trim(), v[3] || ""]),
    );

    prepareSheet(
      ws2,
      CONFIG_EXPORT.textesExcel.formations.colonnes,
      trainings
        .slice()
        .sort(
          (a, b) =>
            String(a[1] || "").localeCompare(String(b[1] || ""), "fr", {
              sensitivity: "base",
            }) ||
            String(a[2] || "").localeCompare(String(b[2] || ""), "fr", {
              sensitivity: "base",
            }),
        )
        .map((t) => [
          t[0],
          t[1],
          t[2],
          civiliteParNivol.get(String(t[0] || "").trim()) || "",
          t[6],
          t[3],
          t[4],
          t[5],
        ]),
      CONFIG_EXPORT.largeursColonnes.formations,
      3,
    );

    ws2.getColumn(7).numFmt = "dd/mm/yyyy";
    ws2.getColumn(8).numFmt = "dd/mm/yyyy";

    // Colonnes techniques masquées
    ws2.getColumn(9).hidden = true;
    ws2.getColumn(10).hidden = true;
    ws2.getColumn(11).hidden = true;
    ws2.getColumn(12).hidden = true;
    ws2.getColumn(13).hidden = true;

    const excelDate = (d) => {
      if (!d) return null;

      return (
        Math.floor(
          Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000,
        ) + 25569
      );
    };

    // Les données techniques commencent à la ligne 4, après les deux lignes d’identification et la ligne d’en-tête
    // Tri par code + NIVOL, puis par date d'obtention décroissante
    trainings
      .slice()
      .sort((a, b) => {
        const cleA =
          String(a[6] || "").trim() + "|" + String(a[0] || "").trim();

        const cleB =
          String(b[6] || "").trim() + "|" + String(b[0] || "").trim();

        return (
          cleA.localeCompare(cleB) ||
          (b[4]?.getTime() || 0) - (a[4]?.getTime() || 0)
        );
      })
      .forEach((t, i) => {
        const row = i + 4;

        ws2.getCell(row, 9).value = excelDate(t[4]);
        ws2.getCell(row, 10).value = excelDate(t[5]);

        ws2.getCell(row, 11).value =
          String(t[6] || "").trim() + "|" + String(t[0] || "").trim();

        ws2.getCell(row, 12).value = excelDate(t[4]);
        ws2.getCell(row, 13).value = excelDate(t[5]);
      });

    // =====================================================
    // ONGLET 3 : RECHERCHE FORMATIONS
    // =====================================================

    const ws4 = wb.addWorksheet(
      CONFIG_EXPORT.textesExcel.feuilles.RechercheFormations,
    );

    // Logo en première colonne, première ligne
    addLogo(ws4, wb, logoData, selectedActions);

    appliquerLargeursColonnes(
      ws4,
      CONFIG_EXPORT.largeursColonnes.RechercheFormations,
    );

    ws4.mergeCells("A3:G3");
    ws4.getRow(3).height =
      CONFIG_EXPORT.hauteursLignes.ligneTitreRechercheFormations;

    ws4.getCell("A3").value =
      CONFIG_EXPORT.textesExcel.rechercheFormations.titre;

    ws4.getCell("A3").font = {
      bold: true,
      size: 14,
    };

    ws4.getCell("A4").value =
      CONFIG_EXPORT.textesExcel.rechercheFormations.libelleCode;

    ws4.getCell("A4").font = {
      bold: true,
    };

    ws4.getCell("A5").value =
      CONFIG_EXPORT.textesExcel.rechercheFormations.libelleNom;

    ws4.getCell("A5").font = {
      bold: true,
    };

    // Mode d'emploi
    ws4.mergeCells("A6:G6");

    ws4.getCell("A6").value =
      CONFIG_EXPORT.textesExcel.rechercheFormations.modeEmploi;

    ws4.getRow(6).height =
      CONFIG_EXPORT.hauteursLignes.ligneInformationRechercheFormations;

    ws4.getCell("A6").font = {
      italic: true,
      size: 10,
      color: { argb: CONFIG_EXPORT.couleurs.texteSecondaire },
    };

    ws4.getCell("A6").alignment = {
      vertical: "middle",
      wrapText: true,
    };

    // -----------------------------------------------------
    // Liste des formations
    // -----------------------------------------------------

    const choicesMap = new Map();

    trainings.forEach((t) => {
      const code = String(t[6] || "").trim();
      const label = String(t[3] || "").trim();

      if (!code) return;

      if (!choicesMap.has(code)) {
        choicesMap.set(code, new Set());
      }

      if (label) {
        choicesMap.get(code).add(label);
      }
    });

    const choices = [...choicesMap.entries()]
      .map(([code, labels]) => ({
        code,
        label: [...labels].join(CONFIG_EXPORT.separateurs.libellesFormations),
      }))
      .sort((a, b) => a.code.localeCompare(b.code, "fr"));

    // Ajouter le choix spécial "Aucune"
    choices.unshift({
      code: CONFIG_EXPORT.textesExcel.rechercheFormations.choixAucune,
      label: CONFIG_EXPORT.textesExcel.rechercheFormations.choixAucune,
    });

    // Colonnes techniques masquées en K et L
    // Liste technique masquée, indépendante de la zone du logo
    ws4.getColumn(11).hidden = true;
    ws4.getColumn(12).hidden = true;

    if (choices.length) {
      ws4.getCell("B4").dataValidation = {
        type: "list",
        allowBlank: true,
        formulae: [`'${ws4.name}'!$K$2:$K$${choices.length + 1}`],
        showErrorMessage: true,
        errorTitle:
          CONFIG_EXPORT.textesExcel.rechercheFormations.erreurCodeTitre,
        error: CONFIG_EXPORT.textesExcel.rechercheFormations.erreurCode,
      };

      ws4.getCell("B5").value = {
        formula: `IFERROR(VLOOKUP(B4,$K$2:$L$${choices.length + 1},2,FALSE),"")`,
      };
    }

    ws4.getCell("B4").fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: CONFIG_EXPORT.couleurs.fondAlerteRechercheFormations },
    };

    ws4.getCell("B4").font = {
      bold: true,
      color: { argb: CONFIG_EXPORT.couleurs.texteRechercheFormations },
    };

    // -----------------------------------------------------
    // Tableau de recherche des formations
    // -----------------------------------------------------

    const headerRow = 7;

    ws4.getRow(headerRow).values =
      CONFIG_EXPORT.textesExcel.rechercheFormations.colonnes;

    const header = ws4.getRow(headerRow);
    const nombreColonnesRechercheFormations =
      CONFIG_EXPORT.textesExcel.rechercheFormations.colonnes.length;

    header.height = CONFIG_EXPORT.hauteursLignes.enTeteRechercheFormations;

    // La mise en forme est limitée aux 7 colonnes du tableau de recherche des formations.
    // Les colonnes techniques K et L ne reçoivent donc aucune bordure,
    // couleur ou mise en forme liée à cet en-tête.
    for (
      let column = 1;
      column <= nombreColonnesRechercheFormations;
      column++
    ) {
      const cell = header.getCell(column);

      cell.font = {
        bold: true,
        color: { argb: CONFIG_EXPORT.couleurs.texteBlanc },
      };

      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: CONFIG_EXPORT.couleurs.enTeteRechercheFormations },
      };

      cell.alignment = {
        vertical: "middle",
        wrapText: true,
      };
    }

    // Les données techniques de Formations commencent à la ligne 4.
    // La borne finale inclut donc la dernière formation, y compris lorsqu'il n'y en a qu'une.
    const formationStart = 4;
    const formationEnd = Math.max(formationStart, trainings.length + 3);

    volunteers.forEach((v, i) => {
      const rowNumber = headerRow + 1 + i;

      ws4.getRow(rowNumber).values = [v[0], v[1], v[2], v[3], null, null, null];

      // Dernière date d'obtention
      ws4.getCell(rowNumber, 6).value = {
        formula:
          `IF(OR(A${rowNumber}="",$B$4=""),"",` +
          `IFERROR(IF(INDEX('${FEUILLE_FORMATIONS_EXCEL}'!$L$${formationStart}:$L$${formationEnd},` +
          `MATCH($B$4&"|"&A${rowNumber},'${FEUILLE_FORMATIONS_EXCEL}'!$K$${formationStart}:$K$${formationEnd},0))=0,"",` +
          `INDEX('${FEUILLE_FORMATIONS_EXCEL}'!$L$${formationStart}:$L$${formationEnd},` +
          `MATCH($B$4&"|"&A${rowNumber},'${FEUILLE_FORMATIONS_EXCEL}'!$K$${formationStart}:$K$${formationEnd},0))),""))`,
      };

      // Date de recyclage
      ws4.getCell(rowNumber, 7).value = {
        formula:
          `IF(F${rowNumber}="","",` +
          `IFERROR(IF(INDEX('${FEUILLE_FORMATIONS_EXCEL}'!$M$${formationStart}:$M$${formationEnd},` +
          `MATCH($B$4&"|"&A${rowNumber},'${FEUILLE_FORMATIONS_EXCEL}'!$K$${formationStart}:$K$${formationEnd},0))=0,"",` +
          `INDEX('${FEUILLE_FORMATIONS_EXCEL}'!$M$${formationStart}:$M$${formationEnd},` +
          `MATCH($B$4&"|"&A${rowNumber},'${FEUILLE_FORMATIONS_EXCEL}'!$K$${formationStart}:$K$${formationEnd},0))),""))`,
      };

      // Statut
      ws4.getCell(rowNumber, 5).value = {
        formula:
          `IF(OR(A${rowNumber}="",$B$4=""),"",` +
          `IF($B$4="${CONFIG_EXPORT.textesExcel.rechercheFormations.choixAucune}",` +
          `IF(COUNTIF('${FEUILLE_FORMATIONS_EXCEL}'!$K$${formationStart}:$K$${formationEnd},"*|"&A${rowNumber})=0,` +
          `"${CONFIG_EXPORT.textesExcel.rechercheFormations.statuts.aucuneFormation}",""),` +
          `IF(F${rowNumber}="","${CONFIG_EXPORT.textesExcel.rechercheFormations.statuts.nonEffectuee}",` +
          `IF(G${rowNumber}="","${CONFIG_EXPORT.textesExcel.rechercheFormations.statuts.sansDateRecyclage}",` +
          `IF(G${rowNumber}<TODAY(),"${CONFIG_EXPORT.textesExcel.rechercheFormations.statuts.recyclageDepasse}","${CONFIG_EXPORT.textesExcel.rechercheFormations.statuts.aJour}")))))`,
      };

      ws4.getCell(rowNumber, 6).numFmt = "dd/mm/yyyy";
      ws4.getCell(rowNumber, 7).numFmt = "dd/mm/yyyy";

      ws4.getCell(rowNumber, 5).alignment = {
        horizontal: "center",
        vertical: "middle",
      };
    });

    // Remplissage de la liste des codes en K et L
    choices.forEach((item, i) => {
      ws4.getCell(i + 2, 11).value = item.code;
      ws4.getCell(i + 2, 12).value = item.label;
    });

    if (volunteers.length) {
      ws4.autoFilter = {
        from: {
          row: headerRow,
          column: 1,
        },
        to: {
          row: headerRow + volunteers.length,
          column: 7,
        },
      };
    }
    ws4.getColumn(6).numFmt = "dd/mm/yyyy";
    ws4.getColumn(7).numFmt = "dd/mm/yyyy";

    ws4.views = [
      {
        state: "frozen",
        ySplit: headerRow,
        showGridLines: false,
      },
    ];

    // =====================================================
    // ONGLET 4 : ACTIONS
    // =====================================================

    const ws5 = wb.addWorksheet(CONFIG_EXPORT.textesExcel.feuilles.actions);

    addLogo(ws5, wb, logoData, selectedActions);

    actions.sort(
      (a, b) =>
        String(a[1] || "").localeCompare(String(b[1] || ""), "fr", {
          sensitivity: "base",
        }) ||
        String(a[2] || "").localeCompare(String(b[2] || ""), "fr", {
          sensitivity: "base",
        }),
    );

    // Légende des couleurs et des actions
    ws5.mergeCells("A3:B3");

    const celluleLegende = ws5.getCell("A3");
    celluleLegende.value = CONFIG_EXPORT.textesExcel.actions.legende;
    celluleLegende.alignment = {
      horizontal: "left",
      vertical: "middle",
      wrapText: true,
    };
    celluleLegende.border = {
      top: { style: "thin", color: { argb: CONFIG_EXPORT.couleurs.bordure } },
      left: { style: "thin", color: { argb: CONFIG_EXPORT.couleurs.bordure } },
      bottom: {
        style: "thin",
        color: { argb: CONFIG_EXPORT.couleurs.bordure },
      },
    };

    ws5.getCell("B3").border = {
      top: { style: "thin", color: { argb: CONFIG_EXPORT.couleurs.bordure } },
      right: { style: "thin", color: { argb: CONFIG_EXPORT.couleurs.bordure } },
      bottom: {
        style: "thin",
        color: { argb: CONFIG_EXPORT.couleurs.bordure },
      },
    };

    const celluleActionsChoisies = ws5.getCell("C3");
    celluleActionsChoisies.value =
      CONFIG_EXPORT.textesExcel.actions.actionsChoisies;
    celluleActionsChoisies.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: CONFIG_EXPORT.couleurs.actionChoisie },
    };
    celluleActionsChoisies.alignment = {
      horizontal: "left",
      vertical: "middle",
      wrapText: true,
    };
    celluleActionsChoisies.border = {};

    const celluleAutresActions = ws5.getCell("D3");
    celluleAutresActions.value =
      CONFIG_EXPORT.textesExcel.actions.autresActions;
    celluleAutresActions.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: CONFIG_EXPORT.couleurs.autreAction },
    };
    celluleAutresActions.alignment = {
      horizontal: "left",
      vertical: "middle",
      wrapText: true,
    };
    celluleAutresActions.border = {};

    ws5.getRow(3).height = CONFIG_EXPORT.hauteursLignes.legendeActions;

    prepareSheet(
      ws5,
      CONFIG_EXPORT.textesExcel.actions.colonnes,
      actions.map((a) => [
        a[0],
        a[1],
        a[2],
        civiliteParNivol.get(String(a[0] || "").trim()) || "",
        a[3],
        a[4],
        a[5],
        a[6],
      ]),
      CONFIG_EXPORT.largeursColonnes.actions,
      4,
    );

    // Mise en évidence des actions cochées dans le panneau.
    // Toutes les activités restent présentes dans la feuille.
    const selectedActionNames = new Set(
      selectedActions.map((action) =>
        String(action || "")
          .trim()
          .toLocaleLowerCase("fr"),
      ),
    );

    const selectedGroupName = String(GROUPE_ACTIONS || "")
      .trim()
      .toLocaleLowerCase("fr");

    const selectedStructureName = String(
      ficheStructure?.nom || NOM_UL_AFFICHAGE || NOM_UL || "",
    )
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLocaleLowerCase("fr");

    actions.forEach((action, index) => {
      const actionName = String(action[4] || "")
        .trim()
        .toLocaleLowerCase("fr");
      const actionGroupName = String(action[5] || "")
        .trim()
        .toLocaleLowerCase("fr");
      const actionStructureName = String(action[6] || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLocaleLowerCase("fr");

      // Une activité n'est mise en évidence que si son action, son groupe
      // ET sa structure organisatrice correspondent à la sélection.
      // Les activités organisées par la DT ou une autre structure restent grises.
      const isSelected =
        selectedActionNames.has(actionName) &&
        actionGroupName === selectedGroupName &&
        actionStructureName === selectedStructureName;

      const row = ws5.getRow(index + 5);

      const fillColor = isSelected
        ? CONFIG_EXPORT.couleurs.actionChoisie
        : CONFIG_EXPORT.couleurs.autreAction;

      for (let column = 1; column <= 8; column++) {
        row.getCell(column).fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: fillColor },
        };
      }
    });

    // =====================================================
    // ONGLET 5 : STATISTIQUES
    // =====================================================

    const totalVolunteers = volunteers.length;

    const totalMen = volunteers.filter(
      (v) => v[3] === CONFIG_EXPORT.valeurs.civiliteMonsieur,
    ).length;

    const totalWomen = volunteers.filter(
      (v) => v[3] === CONFIG_EXPORT.valeurs.civiliteMadame,
    ).length;

    const totalCiviliteUnknown = totalVolunteers - totalMen - totalWomen;

    const totalTrainings = trainings.length;
    const withTraining = volunteersWithTraining.size;
    const withoutTraining = totalVolunteers - withTraining;

    const totalParticipations = Object.values(actionCounts).reduce(
      (sum, count) => sum + count,
      0,
    );

    const years = {};

    // La date d'entrée (v[6]) est normalement un objet Date,
    // car elle est convertie par dateExcel() lors de la lecture de la fiche.
    // Accepter également les formats texte ISO et JJ/MM/AAAA pour rester robuste.
    function extraireAnneeDateEntree(valeur) {
      if (valeur instanceof Date && !Number.isNaN(valeur.getTime())) {
        return String(valeur.getFullYear());
      }

      const texte = String(valeur ?? "").trim();
      if (!texte) return "";

      const dateISO = texte.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (dateISO) return dateISO[1];

      const dateFrancaise = texte.match(/^\d{2}\/\d{2}\/(\d{4})$/);
      if (dateFrancaise) return dateFrancaise[1];

      return "";
    }

    volunteers.forEach((v) => {
      const year = extraireAnneeDateEntree(v[6]);

      if (year) {
        years[year] = (years[year] || 0) + 1;
      }
    });

    const libellesStats = CONFIG_EXPORT.textesExcel.statistiques;
    const stats = [
      [libellesStats.indicateur, libellesStats.resultat],
      [libellesStats.benevolesUniques, totalVolunteers],
      [libellesStats.hommes, totalMen],
      [libellesStats.femmes, totalWomen],
      [libellesStats.civiliteAutre, totalCiviliteUnknown],
      [libellesStats.totalFormations, totalTrainings],
      [libellesStats.avecFormation, withTraining],
      [libellesStats.sansFormation, withoutTraining],
      ["", ""],
      [libellesStats.repartitionAction, libellesStats.nombreBenevoles],
    ];

    // Comptage réel des bénévoles ayant exercé chaque action dans le groupe
    // sélectionné : ce sont les mêmes critères que les lignes vertes de l'onglet Actions.
    const normaliserValeurStatistique = (valeur) =>
      String(valeur || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLocaleLowerCase("fr");
    const selectedGroupNameForStats =
      normaliserValeurStatistique(GROUPE_ACTIONS);
    const selectedStructureNameForStats = normaliserValeurStatistique(
      ficheStructure?.nom || NOM_UL_AFFICHAGE || NOM_UL || "",
    );
    const volunteersBySelectedAction = {};

    selectedActions.forEach((action) => {
      volunteersBySelectedAction[action] = new Set();
    });

    actions.forEach((activity) => {
      const volunteerId = String(activity[0] || "").trim();
      const actionName = normaliserValeurStatistique(activity[4]);
      const actionGroupName = normaliserValeurStatistique(activity[5]);
      const actionStructureName = normaliserValeurStatistique(activity[6]);

      if (
        !volunteerId ||
        actionGroupName !== selectedGroupNameForStats ||
        actionStructureName !== selectedStructureNameForStats
      )
        return;

      selectedActions.forEach((selectedAction) => {
        if (actionName === normaliserValeurStatistique(selectedAction)) {
          volunteersBySelectedAction[selectedAction].add(volunteerId);
        }
      });
    });

    let totalSelectedActionVolunteers = 0;

    selectedActions.forEach((action) => {
      const count = volunteersBySelectedAction[action].size;
      stats.push([action, count]);
      totalSelectedActionVolunteers += count;
    });

    // Somme des effectifs par action : un bénévole présent dans plusieurs
    // actions peut être compté plusieurs fois dans ce total.
    stats.push([
      CONFIG_EXPORT.textesExcel.statistiques.totalParAction,
      totalSelectedActionVolunteers,
    ]);

    stats.push(["", ""]);

    stats.push([libellesStats.repartitionAnnee, libellesStats.nombreBenevoles]);

    Object.keys(years)
      .sort()
      .forEach((year) => {
        stats.push([year, years[year]]);
      });

    const ws3 = wb.addWorksheet(
      CONFIG_EXPORT.textesExcel.feuilles.statistiques,
    );

    addLogo(ws3, wb, logoData, selectedActions, 0, true);

    // Identification en trois lignes distinctes pour éviter le texte comprimé.
    // Les colonnes C:H sont réglées depuis CONFIG_EXPORT.
    appliquerLargeursColonnes(
      ws3,
      CONFIG_EXPORT.largeursColonnes.statistiquesIdentification,
      3,
    );

    const confidentialiteStats =
      CONFIG_EXPORT.textesExcel.identification.confidentialite;
    ws3.mergeCells(1, 3, 1, 8);
    const celluleConfidentialiteStats = ws3.getCell(1, 3);
    celluleConfidentialiteStats.value = `${confidentialiteStats}  ${texteModele(
      CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.dateExport,
      { date: formaterDateHeureExport(dateExportCourant) },
    )}`;
    celluleConfidentialiteStats.font = {
      bold: true,
      size: 10,
      color: { argb: CONFIG_EXPORT.couleurs.texteAvertissementExcel },
    };
    celluleConfidentialiteStats.alignment = {
      vertical: "middle",
      horizontal: "left",
      wrapText: true,
    };
    ws3.getRow(1).height = 45;

    ws3.mergeCells(2, 3, 2, 8);
    const celluleInfosStructureStats = ws3.getCell(2, 3);
    celluleInfosStructureStats.value = `${CONFIG_EXPORT.textesExcel.identification.uniteLocale} ${NOM_UL_AFFICHAGE || ""}  |  ${CONFIG_EXPORT.textesExcel.identification.groupeActions} ${GROUPE_ACTIONS || ""}`;
    celluleInfosStructureStats.font = {
      bold: false,
      size: 10,
      color: { argb: CONFIG_EXPORT.couleurs.texteIdentificationExcel },
    };
    celluleInfosStructureStats.alignment = {
      vertical: "middle",
      horizontal: "left",
      wrapText: true,
    };
    ws3.getRow(2).height = Math.max(
      24,
      Math.ceil(celluleInfosStructureStats.value.length / 90) * 15 + 4,
    );

    ws3.mergeCells(3, 3, 3, 8);
    const celluleActionsStats = ws3.getCell(3, 3);
    celluleActionsStats.value = `${CONFIG_EXPORT.textesExcel.identification.actionsSelectionnees} ${normaliserActionsSelectionnees(selectedActions).join(CONFIG_EXPORT.separateurs.valeursMultiples) || CONFIG_EXPORT.textesExcel.identification.aucuneAction}`;
    celluleActionsStats.font = {
      bold: false,
      size: 10,
      color: { argb: CONFIG_EXPORT.couleurs.texteIdentificationExcel },
    };
    celluleActionsStats.alignment = {
      vertical: "middle",
      horizontal: "left",
      wrapText: true,
    };
    ws3.getRow(3).height = Math.max(
      30,
      Math.ceil(celluleActionsStats.value.length / 90) * 15 + 6,
    );

    prepareSheet(
      ws3,
      stats[0],
      stats.slice(1),
      CONFIG_EXPORT.largeursColonnes.statistiques,
      4,
    );

    // La distinction des actions absentes du Top 10 GAIA est portée
    // dans « Informations GAIA », pas dans la feuille « Statistiques ».
    // Titres du tableau en blanc, limités aux deux colonnes utilisées.
    for (let column = 1; column <= stats[0].length; column++) {
      ws3.getRow(4).getCell(column).font = {
        bold: true,
        color: { argb: CONFIG_EXPORT.couleurs.texteBlanc },
        size: 10,
      };
    }

    // Les statistiques ne contiennent que les indicateurs calculés par GAIA Export.
    // La fiche structure et les effectifs des groupes sont déplacés dans Informations GAIA.

    // Mise en évidence des titres de rubriques du tableau Statistiques.
    // Le premier nom d'action reste en style normal, comme les suivants.
    [13, 16 + selectedActions.length].forEach((rowNumber) => {
      for (let column = 1; column <= stats[0].length; column++) {
        ws3.getRow(rowNumber).getCell(column).font = { bold: true };
      }
    });

    // =====================================================
    // ONGLET 6 : INFORMATIONS GAIA (créé systématiquement et masqué par défaut)
    // =====================================================

    {
      const ws6 = wb.addWorksheet(
        CONFIG_EXPORT.textesExcel.feuilles.informationsGAIA,
      );
      ws6.state = "hidden";
      addLogo(ws6, wb, logoData, selectedActions);
      // Toutes les largeurs de cette feuille sont également centralisées.
      appliquerLargeursColonnes(
        ws6,
        CONFIG_EXPORT.largeursColonnes.informationsGAIA,
      );

      // Hauteur compacte de la ligne 19 dans la fiche Informations GAIA.
      ws6.getRow(19).height =
        CONFIG_EXPORT.hauteursLignes.ligneFicheStructureExcel;

      const libellesInfo =
        CONFIG_EXPORT.textesExcel.statistiques.ficheStructure;
      const dimensionsInfo = CONFIG_EXPORT.dimensionsExcel.ficheStructure;
      const valeurInfo = (valeur) =>
        valeur === null || valeur === undefined || String(valeur).trim() === ""
          ? libellesInfo.valeurNonDisponible
          : valeur;

      // Fiche structure
      ws6.mergeCells("A4:B4");
      ws6.getCell("A4").value = libellesInfo.titre;
      ws6.getCell("A4").font = {
        bold: true,
        size: dimensionsInfo.tailleTitre,
        color: { argb: CONFIG_EXPORT.couleurs.texteTitreFicheStructureExcel },
      };
      ws6.getCell("A4").fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: CONFIG_EXPORT.couleurs.fondTitreFicheStructureExcel },
      };
      ws6.getCell("A4").alignment = {
        vertical: "middle",
        horizontal: "center",
      };
      ws6.getRow(4).height =
        CONFIG_EXPORT.hauteursLignes.titreFicheStructureExcel;

      const lignesInfo = [
        [libellesInfo.nom, valeurInfo(ficheStructure?.nom)],
        [libellesInfo.identifiant, valeurInfo(ficheStructure?.id)],
        [
          libellesInfo.codePostalVille,
          valeurInfo(
            ficheStructure?.codePostalVille || libellesInfo.aucuneLocalisation,
          ),
        ],
        [libellesInfo.email, valeurInfo(ficheStructure?.email)],
        [libellesInfo.benevolesRattaches, valeurInfo(ficheStructure?.rat)],
        [libellesInfo.benevolesAdherents, valeurInfo(ficheStructure?.adh)],
      ];
      lignesInfo.forEach(([label, value], i) => {
        const row = i + 5;
        const c1 = ws6.getCell(row, 1),
          c2 = ws6.getCell(row, 2);
        c1.value = label;
        c2.value = value;
        c1.font = { bold: true, size: dimensionsInfo.tailleEtiquette };
        c2.font = { size: dimensionsInfo.tailleValeur };
        [c1, c2].forEach((cell) => {
          cell.alignment = { vertical: "middle", wrapText: true, indent: 1 };
          cell.border = {
            top: {
              style: "thin",
              color: {
                argb: CONFIG_EXPORT.couleurs.bordureFicheStructureExcel,
              },
            },
            bottom: {
              style: "thin",
              color: {
                argb: CONFIG_EXPORT.couleurs.bordureFicheStructureExcel,
              },
            },
            left: {
              style: "thin",
              color: {
                argb: CONFIG_EXPORT.couleurs.bordureFicheStructureExcel,
              },
            },
            right: {
              style: "thin",
              color: {
                argb: CONFIG_EXPORT.couleurs.bordureFicheStructureExcel,
              },
            },
          };
          if (i % 2)
            cell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: {
                argb: CONFIG_EXPORT.couleurs.fondLigneFicheStructureExcel,
              },
            };
        });
        ws6.getRow(row).height =
          CONFIG_EXPORT.hauteursLignes.ligneFicheStructureExcel;
      });

      // Répartition des groupes : effectifs fournis par les facettes GAIA.
      ws6.mergeCells("D4:E4");
      ws6.getCell("D4").value = libellesInfo.titreGroupes;
      ws6.getCell("D4").font = {
        bold: true,
        size: dimensionsInfo.tailleTitre,
        color: { argb: CONFIG_EXPORT.couleurs.texteTitreFicheStructureExcel },
      };
      ws6.getCell("D4").fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: CONFIG_EXPORT.couleurs.fondTitreFicheStructureExcel },
      };
      ws6.getCell("D4").alignment = {
        vertical: "middle",
        horizontal: "center",
        wrapText: true,
      };
      ws6.getRow(4).height =
        CONFIG_EXPORT.hauteursLignes.titreFicheStructureExcel;
      [libellesInfo.groupe, libellesInfo.effectifGroupe].forEach((label, i) => {
        const cell = ws6.getCell(5, i + 4);
        cell.value = label;
        cell.font = { bold: true, size: dimensionsInfo.tailleEtiquette };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: CONFIG_EXPORT.couleurs.fondEnteteGroupesExcel },
        };
        cell.alignment = { vertical: "middle", wrapText: true };
      });
      const groupesInfo = Array.isArray(groupesStructure)
        ? groupesStructure.slice().sort(
            (a, b) =>
              (Number(b.count) || 0) - (Number(a.count) || 0) ||
              String(a.name || "").localeCompare(String(b.name || ""), "fr", {
                sensitivity: "base",
              }),
          )
        : [];
      if (groupesInfo.length)
        groupesInfo.forEach((g, i) => {
          const row = i + 6;
          ws6.getCell(row, 4).value = g.name;
          ws6.getCell(row, 5).value = Number(g.count) || 0;
          ws6.getCell(row, 5).alignment = { horizontal: "center" };
          if (i % 2)
            [ws6.getCell(row, 4), ws6.getCell(row, 5)].forEach(
              (c) =>
                (c.fill = {
                  type: "pattern",
                  pattern: "solid",
                  fgColor: {
                    argb: CONFIG_EXPORT.couleurs.fondLigneFicheStructureExcel,
                  },
                }),
            );
        });
      else {
        ws6.mergeCells("D6:E6");
        ws6.getCell("D6").value = libellesInfo.aucunGroupe;
      }

      // Détail des actions sélectionnées, avec le comptage issu de l'export.
      ws6.mergeCells("G4:H4");
      ws6.getCell("G4").value = texteModele(
        CONFIG_EXPORT.textesExcel.statistiques.titreActionsSelectionnees,
        {
          groupe:
            GROUPE_ACTIONS ||
            CONFIG_EXPORT.textesExcel.statistiques.groupeNonPrecise,
        },
      );
      ws6.getCell("G4").font = {
        bold: true,
        size: dimensionsInfo.tailleTitre,
        color: { argb: CONFIG_EXPORT.couleurs.texteTitreFicheStructureExcel },
      };
      ws6.getCell("G4").fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: CONFIG_EXPORT.couleurs.fondTitreFicheStructureExcel },
      };
      ws6.getCell("G4").alignment = {
        vertical: "middle",
        horizontal: "center",
        wrapText: true,
      };
      ws6.getRow(4).height =
        CONFIG_EXPORT.hauteursLignes.titreFicheStructureExcel;
      ws6.getCell("G5").value =
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.action;
      ws6.getCell("H5").value =
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.benevolesRecenses;
      ["G5", "H5"].forEach((a) => {
        ws6.getCell(a).font = { bold: true };
        ws6.getCell(a).fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: CONFIG_EXPORT.couleurs.fondEnteteGroupesExcel },
        };
        ws6.getCell(a).alignment = { vertical: "middle", wrapText: true };
      });
      const actionsTop10GAIAInfo = new Set(
        (actionsGAIAParGroupe[GROUPE_ACTIONS] || []).map((item) =>
          String(item.name || "")
            .trim()
            .toLocaleLowerCase("fr"),
        ),
      );
      const actionsHorsTop10Info = selectedActions.filter(
        (action) =>
          !actionsTop10GAIAInfo.has(
            String(action || "")
              .trim()
              .toLocaleLowerCase("fr"),
          ),
      );
      selectedActions.forEach((action, i) => {
        const row = i + 6;
        const celluleAction = ws6.getCell(row, 7);
        const celluleEffectif = ws6.getCell(row, 8);
        celluleAction.value = action;
        celluleEffectif.value = Number(actionCounts[action]) || 0;
        celluleEffectif.alignment = { horizontal: "center" };
        if (i % 2)
          [celluleAction, celluleEffectif].forEach(
            (c) =>
              (c.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: {
                  argb: CONFIG_EXPORT.couleurs.fondLigneFicheStructureExcel,
                },
              }),
          );
        if (
          !actionsTop10GAIAInfo.has(
            String(action || "")
              .trim()
              .toLocaleLowerCase("fr"),
          )
        ) {
          [celluleAction, celluleEffectif].forEach((cellule) => {
            cellule.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: { argb: CONFIG_EXPORT.couleurs.actionHorsTop10 },
            };
            cellule.font = {
              color: { argb: CONFIG_EXPORT.couleurs.texteActionHorsTop10 },
              bold: true,
            };
          });
          celluleAction.note =
            CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.noteActionHorsTop10;
        }
      });
      const ligneTotalGAIA = selectedActions.length + 6;
      ws6.getCell(ligneTotalGAIA, 7).value = libellesStats.participations;
      ws6.getCell(ligneTotalGAIA, 8).value = totalParticipations;
      ws6.getCell(ligneTotalGAIA, 7).font = { bold: true, size: 9 };
      ws6.getCell(ligneTotalGAIA, 8).font = { bold: true };
      ws6.getCell(ligneTotalGAIA, 7).alignment = {
        wrapText: true,
        vertical: "middle",
      };
      ws6.getCell(ligneTotalGAIA, 8).alignment = {
        horizontal: "center",
        vertical: "middle",
      };
      ws6.getRow(ligneTotalGAIA).height = 38;

      const ligneNoteTop10 = ligneTotalGAIA + 1;
      ws6.mergeCells(`G${ligneNoteTop10}:H${ligneNoteTop10}`);
      ws6.getCell(`G${ligneNoteTop10}`).value = actionsHorsTop10Info.length
        ? texteModele(
            CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
              .remarqueTop10,
            { nombre: actionsHorsTop10Info.length },
          )
        : CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
            .aucuneActionHorsTop10;
      ws6.getCell(`G${ligneNoteTop10}`).font = {
        italic: true,
        size: 9,
        color: { argb: CONFIG_EXPORT.couleurs.texteSecondaire },
      };
      ws6.getCell(`G${ligneNoteTop10}`).alignment = {
        wrapText: true,
        vertical: "middle",
      };
      ws6.getRow(ligneNoteTop10).height = actionsHorsTop10Info.length ? 42 : 32;

      // ---------------------------------------------------
      // CONTRÔLE DES RATTACHEMENTS GAIA
      // ---------------------------------------------------
      let ligneControle = Math.max(
        groupesInfo.length + 8,
        selectedActions.length + 9,
        14,
      );
      ws6.mergeCells(`A${ligneControle}:H${ligneControle}`);
      ws6.getCell(`A${ligneControle}`).value =
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.titreControleRattachements;
      ws6.getCell(`A${ligneControle}`).font = {
        bold: true,
        color: { argb: CONFIG_EXPORT.couleurs.texteBlanc },
        size: 11,
      };
      ws6.getCell(`A${ligneControle}`).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: CONFIG_EXPORT.couleurs.titreControleRattachements },
      };
      ws6.getCell(`A${ligneControle}`).alignment = {
        vertical: "middle",
        wrapText: true,
      };
      ligneControle++;

      const groupesAbsentsArbre = (groupesStructure || []).filter(
        (g) =>
          !arbreActionsPourExcel.some(
            (a) =>
              String(a?.label || "").trim() === String(g.name || "").trim(),
          ),
      );
      ws6.mergeCells(`A${ligneControle}:H${ligneControle}`);
      ws6.getCell(`A${ligneControle}`).value =
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.groupesFacettesAbsentsArbre;
      ws6.getCell(`A${ligneControle}`).font = { bold: true };
      ligneControle++;
      if (groupesAbsentsArbre.length) {
        for (const g of groupesAbsentsArbre) {
          ws6.mergeCells(`A${ligneControle}:G${ligneControle}`);
          ws6.getCell(`A${ligneControle}`).value = texteModele(
            CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
              .texteGroupeAbsentArbre,
            { groupe: g.name, effectif: g.count },
          );
          ws6.getCell(`H${ligneControle}`).value =
            CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.verifierDansGAIA;
          ws6.getCell(`A${ligneControle}`).font = {
            color: { argb: CONFIG_EXPORT.couleurs.erreurControle },
            bold: true,
          };
          ws6.getCell(`H${ligneControle}`).font = {
            color: { argb: CONFIG_EXPORT.couleurs.erreurControle },
            bold: true,
          };
          ligneControle++;
        }
      } else {
        ws6.mergeCells(`A${ligneControle}:H${ligneControle}`);
        ws6.getCell(`A${ligneControle}`).value =
          CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.aucunGroupeAbsentArbre;
        ligneControle++;
      }

      // Les activités de fiches exportées sont rapprochées du groupe sélectionné
      // et de la structure organisatrice sélectionnée. Les données originales
      // restent inchangées ; seules les anomalies sont signalées ici.
      const normaliserControle = (v) =>
        String(v || "")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .trim()
          .toLocaleLowerCase("fr");
      const actionsSelectionneesControle = new Set(
        selectedActions.map(normaliserControle),
      );
      const anomaliesActivites = new Map();
      for (const a of actions || []) {
        const action =
          String(a?.[4] || "").trim() ||
          CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
            .libelleActionNonRenseignee;
        const groupe = String(a?.[5] || "").trim();
        const structure = String(a?.[6] || "").trim();
        const actionIncorrecte = !actionsSelectionneesControle.has(
          normaliserControle(action),
        );
        const groupeIncorrect =
          normaliserControle(groupe) !== normaliserControle(GROUPE_ACTIONS);
        const structureIncorrecte =
          normaliserControle(structure) !==
          normaliserControle(
            ficheStructure?.nom || NOM_UL_AFFICHAGE || NOM_UL || "",
          );
        if (!actionIncorrecte && !groupeIncorrect && !structureIncorrecte)
          continue;
        const cle = [
          action,
          groupe,
          structure,
          actionIncorrecte,
          groupeIncorrect,
          structureIncorrecte,
        ].join("¦");
        if (!anomaliesActivites.has(cle))
          anomaliesActivites.set(cle, {
            action,
            groupe,
            structure,
            actionIncorrecte,
            groupeIncorrect,
            structureIncorrecte,
            lignesActivite: 0,
            benevoles: new Set(),
          });
        const anomalie = anomaliesActivites.get(cle);
        anomalie.lignesActivite++;
        const nivol = String(a?.[0] || "").trim();
        if (nivol) anomalie.benevoles.add(nivol);
      }

      ws6.mergeCells(`A${ligneControle}:H${ligneControle}`);
      ws6.getCell(`A${ligneControle}`).value = texteModele(
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
          .titreActivitesHorsSelection,
        { groupe: GROUPE_ACTIONS, structure: NOM_UL_AFFICHAGE },
      );
      ws6.getCell(`A${ligneControle}`).font = { bold: true };
      ligneControle++;
      [
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.action,
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
          .colonneGroupeActivites,
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
          .colonneStructureOrganisatrice,
        CONFIG_EXPORT.textesExcel.actions.lignesActiviteHorsSelection,
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
          .colonneBenevolesDistincts,
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
          .colonneMotifEcart,
      ].forEach((v, i) => {
        const c = ws6.getCell(ligneControle, i + 1);
        c.value = v;
        c.font = { bold: true };
        c.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: CONFIG_EXPORT.couleurs.enteteControle },
        };
        c.alignment = { wrapText: true, vertical: "middle" };
      });
      ligneControle++;
      if (anomaliesActivites.size) {
        for (const an of [...anomaliesActivites.values()].sort((a, b) =>
          a.action.localeCompare(b.action, "fr"),
        )) {
          ws6.getCell(ligneControle, 1).value = an.action;
          ws6.getCell(ligneControle, 2).value =
            an.groupe ||
            CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
              .libelleGroupeNonRenseigne;
          ws6.getCell(ligneControle, 3).value =
            an.structure ||
            CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA
              .libelleStructureNonRenseignee;
          ws6.getCell(ligneControle, 4).value = an.lignesActivite;
          ws6.getCell(ligneControle, 5).value = an.benevoles.size;
          ws6.getCell(ligneControle, 4).alignment = {
            horizontal: "left",
            vertical: "middle",
          };
          ws6.getCell(ligneControle, 5).alignment = {
            horizontal: "left",
            vertical: "middle",
          };
          const libellesEcart =
            CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA;
          ws6.getCell(ligneControle, 6).value = [
            an.actionIncorrecte ? libellesEcart.motifActionDifferente : "",
            an.groupeIncorrect ? libellesEcart.motifGroupeDifferent : "",
            an.structureIncorrecte
              ? libellesEcart.motifStructureDifferente
              : "",
          ]
            .filter(Boolean)
            .join(" ; ");
          for (let col = 1; col <= 6; col++)
            ws6.getCell(ligneControle, col).font = {
              color: { argb: CONFIG_EXPORT.couleurs.erreurControle },
            };
          ligneControle++;
        }
      } else {
        ws6.mergeCells(`A${ligneControle}:F${ligneControle}`);
        ws6.getCell(`A${ligneControle}`).value =
          CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.aucuneActiviteHorsSelection;
        ligneControle++;
      }

      const totalLignesActiviteGrises = [...anomaliesActivites.values()].reduce(
        (total, anomalie) => total + anomalie.lignesActivite,
        0,
      );
      const benevolesHorsSelection = new Set();
      for (const anomalie of anomaliesActivites.values()) {
        anomalie.benevoles.forEach((nivol) =>
          benevolesHorsSelection.add(nivol),
        );
      }
      ws6.getCell(ligneControle, 1).value =
        CONFIG_EXPORT.textesExcel.actions.totalLignesActiviteHorsSelection;
      ws6.getCell(ligneControle, 4).value = totalLignesActiviteGrises;
      ws6.getCell(ligneControle, 5).value = benevolesHorsSelection.size;
      for (let col = 1; col <= 6; col++) {
        ws6.getCell(ligneControle, col).font = { bold: true };
        ws6.getCell(ligneControle, col).fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: CONFIG_EXPORT.couleurs.enteteControle },
        };
      }
      ligneControle++;

      // Relevé des dix actions les plus représentées selon les facettes GAIA.
      ws6.mergeCells(`G${ligneControle}:H${ligneControle}`);
      ws6.getCell(`G${ligneControle}`).value =
        CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.top10GAIA;
      ws6.getCell(`G${ligneControle}`).font = { bold: true };
      ligneControle++;
      for (const g of groupesStructure || []) {
        const top = actionsGAIAParGroupe[g.name] || [];
        ws6.mergeCells(`G${ligneControle}:H${ligneControle}`);
        ws6.getCell(`G${ligneControle}`).value =
          `${g.name} (${g.count} bénévole(s))`;
        ws6.getCell(`G${ligneControle}`).font = { bold: true };
        ligneControle++;
        for (const item of top) {
          ws6.getCell(ligneControle, 7).value = item.name;
          ws6.getCell(ligneControle, 8).value = item.count;
          ligneControle++;
        }
        if (!top.length) {
          ws6.mergeCells(`G${ligneControle}:H${ligneControle}`);
          ws6.getCell(`G${ligneControle}`).value =
            CONFIG_EXPORT.textesExcel.statistiques.informationsGAIA.facetteIndisponible;
          ligneControle++;
        }
      }
    } // Fin de la feuille Informations GAIA.

    // =====================================================
    // CRÉATION DU FICHIER EXCEL
    // =====================================================
say(
  "DIAG environnement : " +
    JSON.stringify({
      Promise: typeof window.Promise,
      promiseResolve: typeof window.Promise?.resolve,
      promiseThen: typeof window.Promise?.prototype?.then,
      setImmediate: typeof window.setImmediate,
      process: typeof window.process,
      Buffer: typeof window.Buffer,
      Uint8Array: typeof window.Uint8Array,
      Symbol: typeof window.Symbol,
      setTimeout: typeof window.setTimeout,
clearTimeout: typeof window.clearTimeout,
queueMicrotask: typeof window.queueMicrotask,
Blob: typeof window.Blob,
CompressionStream: typeof window.CompressionStream,
DecompressionStream: typeof window.DecompressionStream,
    }),
);
    say("DIAG : début writeBuffer");
let buffer;

try {
  say("DIAG : lancement writeBuffer");
  buffer = await wb.xlsx.writeBuffer();
  say(
    `DIAG : writeBuffer terminé — type ${Object.prototype.toString.call(buffer)}, longueur ${buffer?.byteLength ?? buffer?.length ?? "inconnue"}`,
  );
} catch (erreur) {
  say(
  `DIAG writeBuffer : ${erreur?.name || "Erreur"} — ${erreur?.message || String(erreur)}
Pile :
${erreur?.stack || "indisponible"}`,
);
  throw erreur;
}    say("DIAG XLSX : writeBuffer terminé");
    if (cancelled) {
      throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
    }
    say("DIAG XLSX : appel masquerFeuilleDansClasseur");

    const bufferMasque = await masquerFeuilleDansClasseur(
      buffer,
      CONFIG_EXPORT.textesExcel.feuilles.informationsGAIA,
    );
    if (cancelled) {
      throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
    }

    const blob = new Blob([bufferMasque], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    const slug = selectedActions
      .join(CONFIG_EXPORT.parametresGAIA.separateurNomFichier)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .slice(0, 100);

    const today = new Date().toISOString().slice(0, 10);

    a.href = url;
    a.download = `${CONFIG_EXPORT.parametresGAIA.nomFichierPrefixe}_${ID_UL}_${GROUPE_ACTIONS.split(
      " ",
    )
      .map((mot) => mot.charAt(0))
      .join("")}_${slug}_${today}.xlsx`;

    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  // =====================================================
  // INTERFACE DU PANNEAU GAIA — VERSION 12.2.0
  // =====================================================
  // Supprime un panneau d'une exécution précédente avant de créer le nouveau.
  const ancienPanneau = document.getElementById("gaia-export-panel");
  if (ancienPanneau) ancienPanneau.remove();

  const panel = document.createElement("div");

  panel.id = "gaia-export-panel";

  Object.assign(panel.style, {
    position: CONFIG_EXPORT.dimensions.panneau.position,
    top: CONFIG_EXPORT.dimensions.panneau.haut,
    right: CONFIG_EXPORT.dimensions.panneau.droite,
    zIndex: CONFIG_EXPORT.dimensions.panneau.zIndex,
    boxSizing: "border-box",
    display: CONFIG_EXPORT.dimensions.panneau.disposition,
    flexDirection: CONFIG_EXPORT.dimensions.panneau.directionInterne,
    overflow: CONFIG_EXPORT.dimensions.panneau.debordementGlobal,
    width: CONFIG_EXPORT.dimensions.panneau.largeurSelectionStructures,
    height: CONFIG_EXPORT.dimensions.panneau.hauteur,
    maxHeight: CONFIG_EXPORT.dimensions.panneau.hauteurMax,
    overflowY: CONFIG_EXPORT.dimensions.panneau.debordementVertical,
    padding: CONFIG_EXPORT.dimensions.panneau.padding,
    background: CONFIG_EXPORT.couleurs.fondPanneau,
    color: CONFIG_EXPORT.couleurs.textePanneau,
    border: `${CONFIG_EXPORT.dimensions.panneau.epaisseurBordure} ${CONFIG_EXPORT.dimensions.panneau.modeleBordure} ${CONFIG_EXPORT.couleurs.bordurePanneau}`,
    borderRadius: CONFIG_EXPORT.dimensions.panneau.rayonBordure,
    boxShadow: `${CONFIG_EXPORT.dimensions.panneau.ombre} ${CONFIG_EXPORT.couleurs.ombrePanneau}`,
    font: CONFIG_EXPORT.dimensions.panneau.police,
  });

  panel.innerHTML = `

    <div id="gaia-window-bar"
      title="${CONFIG_EXPORT.textesPanneau.aideDeplacementFenetre}"
      style="display:flex;align-items:center;justify-content:space-between;gap:${CONFIG_EXPORT.dimensions.fenetre.espacementTitre};margin:${CONFIG_EXPORT.dimensions.fenetre.margeTitre};padding:${CONFIG_EXPORT.dimensions.fenetre.paddingTitre};background:${CONFIG_EXPORT.couleurs.fondBarreTitre};border-bottom:${CONFIG_EXPORT.dimensions.fenetre.epaisseurBordureTitre} solid ${CONFIG_EXPORT.couleurs.bordureBarreTitre};border-radius:${CONFIG_EXPORT.dimensions.fenetre.rayonTitre};cursor:${CONFIG_EXPORT.dimensions.fenetre.curseurTitre};user-select:${CONFIG_EXPORT.dimensions.fenetre.userSelectBarre};touch-action:${CONFIG_EXPORT.dimensions.fenetre.touchActionBarre}">
      <strong id="gaia-window-title" style="font-size:${CONFIG_EXPORT.dimensions.fenetre.tailleTitre};pointer-events:none">${CONFIG_EXPORT.textesPanneau.titreExport}</strong>
      <div style="display:flex;align-items:center;gap:${CONFIG_EXPORT.dimensions.fenetre.espacementBoutons};touch-action:auto">
        <button id="gaia-minimize" type="button" aria-expanded="true"
          title="${CONFIG_EXPORT.textesPanneau.titreReduireFenetre}"
          style="min-width:${CONFIG_EXPORT.dimensions.fenetre.largeurMinBouton};height:${CONFIG_EXPORT.dimensions.fenetre.hauteurBouton};border:${CONFIG_EXPORT.dimensions.fenetre.epaisseurBordureBouton} solid ${CONFIG_EXPORT.couleurs.bordureBoutonFenetre};border-radius:${CONFIG_EXPORT.dimensions.fenetre.rayonBouton};background:${CONFIG_EXPORT.couleurs.fondBoutonFenetre};font-size:${CONFIG_EXPORT.dimensions.fenetre.tailleSymboleReduire};line-height:${CONFIG_EXPORT.dimensions.fenetre.hauteurLigneBouton};cursor:${CONFIG_EXPORT.dimensions.fenetre.curseurBouton}">${CONFIG_EXPORT.textesPanneau.symboleReduireFenetre}</button>
        <button id="gaia-close" type="button"
          title="${CONFIG_EXPORT.textesPanneau.titreFermer}"
          style="min-width:${CONFIG_EXPORT.dimensions.fenetre.largeurMinBouton};height:${CONFIG_EXPORT.dimensions.fenetre.hauteurBouton};border:${CONFIG_EXPORT.dimensions.fenetre.epaisseurBordureBouton} solid ${CONFIG_EXPORT.couleurs.bordureBoutonFenetre};border-radius:${CONFIG_EXPORT.dimensions.fenetre.rayonBouton};background:${CONFIG_EXPORT.couleurs.fondBoutonFenetre};font-size:${CONFIG_EXPORT.dimensions.fenetre.tailleSymboleFermer};line-height:${CONFIG_EXPORT.dimensions.fenetre.hauteurLigneBouton};cursor:${CONFIG_EXPORT.dimensions.fenetre.curseurBouton}">
          ${CONFIG_EXPORT.textesPanneau.symboleFermer}
        </button>
      </div>
    </div>

    <div id="gaia-panel-content">
    <div id="gaia-logo-container" style="display:flex;align-items:center;justify-content:center;flex-wrap:wrap;column-gap:12px;row-gap:5px;margin-bottom:${CONFIG_EXPORT.dimensions.logoPanneau.margeBasse};padding-right:${CONFIG_EXPORT.dimensions.logoPanneau.margeDroite}">
      <img
        src="${LOGO_URL}"
        alt="${CONFIG_EXPORT.textesPanneau.texteAlternatifLogo}"
        title="${CONFIG_EXPORT.textesPanneau.aideLogo}"
        style="width:${CONFIG_EXPORT.dimensions.logoPanneau.largeur};max-width:${CONFIG_EXPORT.dimensions.logoPanneau.largeurMax};height:${CONFIG_EXPORT.dimensions.logoPanneau.hauteur}">
      <div id="gaia-version-info" role="status" aria-live="polite"
        style="max-width:260px;font-size:11px;line-height:1.4;text-align:left;color:#7a4b00;overflow-wrap:anywhere">
        ${IDENTIFICATION_VERSION.version} — vérification GitHub…
      </div>
    </div>

   <div id="gaia-panel-title" style="display:none">
  ${CONFIG_EXPORT.textesPanneau.titreExport}
</div>

<div id="gaia-structure-name"
  style="font-size:${CONFIG_EXPORT.dimensions.identificationPanneau.tailleTexte};margin-bottom:${CONFIG_EXPORT.dimensions.identificationPanneau.margeBasse}">
  ${CONFIG_EXPORT.textesPanneau.libelleStructure} :
 ${NOM_UL_AFFICHAGE || CONFIG_EXPORT.textesPanneau.structureASelectionner}
</div>

<div id="gaia-group-name"
  style="display:${CONFIG_EXPORT.dimensions.identificationPanneau.affichageGroupeAvantSelection};font-size:${CONFIG_EXPORT.dimensions.identificationPanneau.tailleTexte};margin-bottom:${CONFIG_EXPORT.dimensions.identificationPanneau.margeBasse}">
  ${CONFIG_EXPORT.textesPanneau.libelleGroupe} :
  ${CONFIG_EXPORT.textesPanneau.groupeASelectionner}
</div>
    
<div id="gaia-ul-selector" style="position:${CONFIG_EXPORT.dimensions.structure.positionConteneur};margin:${CONFIG_EXPORT.dimensions.structure.margeHaut} ${CONFIG_EXPORT.dimensions.structure.margeDroite} ${CONFIG_EXPORT.dimensions.structure.margeBasse};padding:0 ${CONFIG_EXPORT.dimensions.structure.paddingHorizontal};box-sizing:border-box;">
  <div style="font-weight:${CONFIG_EXPORT.dimensions.typographie.poidsAccentue};margin-bottom:${CONFIG_EXPORT.dimensions.structure.margeSousTitre}">
    ${CONFIG_EXPORT.textesPanneau.libelleUniteLocale}
  </div>

  <div id="gaia-type-filter-menu" role="group"
    aria-label="${CONFIG_EXPORT.textesPanneau.titreFiltreTypes}"
    style="display:none;position:${CONFIG_EXPORT.dimensions.filtreType.positionMenu};z-index:${CONFIG_EXPORT.dimensions.filtreType.zIndexMenu};width:${CONFIG_EXPORT.dimensions.filtreType.largeurMenu};max-width:${CONFIG_EXPORT.dimensions.filtreType.largeurMaxMenu};max-height:${CONFIG_EXPORT.dimensions.filtreType.hauteurMaxMenu};overflow:${CONFIG_EXPORT.dimensions.filtreType.overflowMenu};box-sizing:border-box;padding:${CONFIG_EXPORT.dimensions.filtreType.paddingMenu};margin:${CONFIG_EXPORT.dimensions.filtreType.margeMenu};border:${CONFIG_EXPORT.dimensions.filtreType.epaisseurBordureMenu} ${CONFIG_EXPORT.dimensions.filtreType.modeleBordureMenu} ${CONFIG_EXPORT.couleurs.bordureFiltreType};border-radius:${CONFIG_EXPORT.dimensions.filtreType.rayonMenu};background:${CONFIG_EXPORT.couleurs.fondMenuFiltreType};box-shadow:${CONFIG_EXPORT.dimensions.filtreType.ombreMenu} ${CONFIG_EXPORT.couleurs.ombreMenuFiltreType};font-size:${CONFIG_EXPORT.dimensions.filtreType.tailleTexte};">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:${CONFIG_EXPORT.dimensions.filtreType.espacementActions};margin-bottom:${CONFIG_EXPORT.dimensions.filtreType.espacementActions};">
      <strong>${CONFIG_EXPORT.textesPanneau.titreFiltreTypes}</strong>
      <button id="gaia-type-filter-close" type="button"
        title="${CONFIG_EXPORT.textesPanneau.aideFermerFiltreType}"
        aria-label="${CONFIG_EXPORT.textesPanneau.aideFermerFiltreType}"
        style="width:${CONFIG_EXPORT.dimensions.filtreType.largeurBoutonFermeture};height:${CONFIG_EXPORT.dimensions.filtreType.hauteurBoutonFermeture};padding:${CONFIG_EXPORT.dimensions.filtreType.paddingBoutonFermeture};font-size:${CONFIG_EXPORT.dimensions.filtreType.tailleBoutonFermeture};border:${CONFIG_EXPORT.dimensions.filtreType.epaisseurBordureMenu} ${CONFIG_EXPORT.dimensions.filtreType.modeleBordureMenu} ${CONFIG_EXPORT.couleurs.bordureFiltreType};border-radius:${CONFIG_EXPORT.dimensions.filtreType.rayonBoutonFermeture};background:${CONFIG_EXPORT.couleurs.fondBoutonFenetre};cursor:${CONFIG_EXPORT.dimensions.filtreType.curseurOption};">${CONFIG_EXPORT.textesPanneau.symboleFermerFiltreType}</button>
    </div>
    <div style="display:${CONFIG_EXPORT.dimensions.filtreType.dispositionEntete};gap:${CONFIG_EXPORT.dimensions.filtreType.espacementActions};margin-bottom:${CONFIG_EXPORT.dimensions.filtreType.espacementActions};">
      <button id="gaia-type-select-all" type="button" title="${CONFIG_EXPORT.textesPanneau.aideToutCocherTypes}" style="padding:${CONFIG_EXPORT.dimensions.filtreType.paddingBoutonAction};cursor:${CONFIG_EXPORT.dimensions.filtreType.curseurOption};background:${CONFIG_EXPORT.couleurs.fondActionsFiltreType};border:${CONFIG_EXPORT.dimensions.filtreType.epaisseurBordureMenu} ${CONFIG_EXPORT.dimensions.filtreType.modeleBordureMenu} ${CONFIG_EXPORT.couleurs.bordureFiltreType};">
        ${CONFIG_EXPORT.textesPanneau.boutonToutCocherTypes}
      </button>
      <button id="gaia-type-select-none" type="button" title="${CONFIG_EXPORT.textesPanneau.aideToutDecocherTypes}" style="padding:${CONFIG_EXPORT.dimensions.filtreType.paddingBoutonAction};cursor:${CONFIG_EXPORT.dimensions.filtreType.curseurOption};background:${CONFIG_EXPORT.couleurs.fondActionsFiltreType};border:${CONFIG_EXPORT.dimensions.filtreType.epaisseurBordureMenu} ${CONFIG_EXPORT.dimensions.filtreType.modeleBordureMenu} ${CONFIG_EXPORT.couleurs.bordureFiltreType};">
        ${CONFIG_EXPORT.textesPanneau.boutonToutDecocherTypes}
      </button>
    </div>
    <div id="gaia-type-filter-options-scroll" role="region" aria-label="${CONFIG_EXPORT.textesPanneau.titreFiltreTypes}"
      style="max-height:${CONFIG_EXPORT.dimensions.filtreType.hauteurMaxOptions};overflow-y:${CONFIG_EXPORT.dimensions.filtreType.overflowOptions};overflow-x:${CONFIG_EXPORT.dimensions.filtreType.overflowHorizontalOptions};overscroll-behavior:${CONFIG_EXPORT.dimensions.filtreType.comportementDefilementOptions};">
      <div id="gaia-type-filter-options" style="display:${CONFIG_EXPORT.dimensions.filtreType.displayOptions};flex-direction:${CONFIG_EXPORT.dimensions.filtreType.directionOptions};gap:${CONFIG_EXPORT.dimensions.filtreType.espacementOptions};"></div>
    </div>
  </div>

  <div id="gaia-known-section">
    <div style="font-size:${CONFIG_EXPORT.dimensions.structure.tailleTitreSection};font-weight:${CONFIG_EXPORT.dimensions.typographie.poidsAccentue};margin:${CONFIG_EXPORT.dimensions.structure.margeTitreSection}">
      ${CONFIG_EXPORT.textesPanneau.titreTableauTypesConnus}
    </div>
    <div style="margin:${CONFIG_EXPORT.dimensions.structure.margeRecherche};font-size:${CONFIG_EXPORT.dimensions.structure.tailleTexte}">
      <label for="gaia-recherche-structures-connues" style="display:block;margin-bottom:${CONFIG_EXPORT.dimensions.structure.margeEtiquetteRecherche}">
        ${CONFIG_EXPORT.textesPanneau.rechercheStructuresConnues}
      </label>
      <input
        type="text"
        id="gaia-recherche-structures-connues"
        placeholder="${CONFIG_EXPORT.textesPanneau.placeholderRechercheStructuresConnues}"
        title="${CONFIG_EXPORT.textesPanneau.aideRechercheStructuresConnues}"
        style="box-sizing:border-box;width:${CONFIG_EXPORT.dimensions.structure.largeurInput};padding:${CONFIG_EXPORT.dimensions.structure.paddingRecherche};border:${CONFIG_EXPORT.dimensions.structure.epaisseurBordureChamp} solid ${CONFIG_EXPORT.couleurs.bordureBarreTitre};border-radius:${CONFIG_EXPORT.dimensions.structure.rayonRecherche}"
      >
    </div>

    <div id="gaia-structures-count" title="${CONFIG_EXPORT.textesPanneau.aideCompteurStructures}" style="font-size:${CONFIG_EXPORT.dimensions.structure.tailleCompteur};color:${CONFIG_EXPORT.couleurs.texteCompteurStructures};margin:${CONFIG_EXPORT.dimensions.structure.margeCompteur}"></div>
    <div id="gaia-ul-list"
      style="border:${CONFIG_EXPORT.dimensions.structure.epaisseurBordureListe} solid ${CONFIG_EXPORT.couleurs.bordureBarreTitre};border-radius:${CONFIG_EXPORT.dimensions.structure.rayonListe};min-height:${CONFIG_EXPORT.dimensions.structure.hauteurListeMin};max-height:${CONFIG_EXPORT.dimensions.structure.hauteurListeMax};overflow:auto;margin:${CONFIG_EXPORT.dimensions.structure.margeListe};box-sizing:border-box">
    </div>

    <div id="gaia-pagination" style="display:none;align-items:center;justify-content:center;gap:${CONFIG_EXPORT.dimensions.structure.espacementPagination};margin:${CONFIG_EXPORT.dimensions.structure.margePagination};font-size:${CONFIG_EXPORT.dimensions.structure.taillePagination}">
      <button id="gaia-page-prev" type="button" title="${CONFIG_EXPORT.textesPanneau.aidePagePrecedente}" disabled style="padding:${CONFIG_EXPORT.dimensions.structure.paddingBoutonPage};cursor:pointer">${CONFIG_EXPORT.textesPanneau.boutonPagePrecedente}</button>
      <span id="gaia-page-info">${CONFIG_EXPORT.textesPanneau.texteInitialPage}</span>
      <button id="gaia-page-next" type="button" title="${CONFIG_EXPORT.textesPanneau.aidePageSuivante}" disabled style="padding:${CONFIG_EXPORT.dimensions.structure.paddingBoutonPage};cursor:pointer">${CONFIG_EXPORT.textesPanneau.boutonPageSuivante}</button>
    </div>
  </div>

  <div id="gaia-unknown-section" style="margin-top:${CONFIG_EXPORT.dimensions.structure.margeTitreSection}">
    <div style="font-size:${CONFIG_EXPORT.dimensions.structure.tailleTitreSection};font-weight:${CONFIG_EXPORT.dimensions.typographie.poidsAccentue};margin:${CONFIG_EXPORT.dimensions.structure.margeTitreSection}">
      ${CONFIG_EXPORT.textesPanneau.titreTableauTypesInconnus}
    </div>
    <div style="font-size:${CONFIG_EXPORT.dimensions.structure.tailleAideSection};color:${CONFIG_EXPORT.couleurs.texteCompteurStructures};margin:${CONFIG_EXPORT.dimensions.structure.margeAideSection}">
      ${CONFIG_EXPORT.textesPanneau.aideTableauTypesInconnus}
    </div>
    <div style="margin:${CONFIG_EXPORT.dimensions.structure.margeRecherche};font-size:${CONFIG_EXPORT.dimensions.structure.tailleTexte}">
      <label for="gaia-recherche-structures-inconnues" style="display:block;margin-bottom:${CONFIG_EXPORT.dimensions.structure.margeEtiquetteRecherche}">
        ${CONFIG_EXPORT.textesPanneau.rechercheStructuresInconnues}
      </label>
      <input
        type="text"
        id="gaia-recherche-structures-inconnues"
        placeholder="${CONFIG_EXPORT.textesPanneau.placeholderRechercheStructuresInconnues}"
        title="${CONFIG_EXPORT.textesPanneau.aideRechercheStructuresInconnues}"
        style="box-sizing:border-box;width:${CONFIG_EXPORT.dimensions.structure.largeurInput};padding:${CONFIG_EXPORT.dimensions.structure.paddingRecherche};border:${CONFIG_EXPORT.dimensions.structure.epaisseurBordureChamp} solid ${CONFIG_EXPORT.couleurs.bordureBarreTitre};border-radius:${CONFIG_EXPORT.dimensions.structure.rayonRecherche}"
      >
    </div>

    <div id="gaia-unknown-count" style="font-size:${CONFIG_EXPORT.dimensions.structure.tailleCompteur};color:${CONFIG_EXPORT.couleurs.texteCompteurStructures};margin:${CONFIG_EXPORT.dimensions.structure.margeCompteur}"></div>
    <div id="gaia-unknown-list"
      style="border:${CONFIG_EXPORT.dimensions.structure.epaisseurBordureListe} solid ${CONFIG_EXPORT.couleurs.bordureBarreTitre};border-radius:${CONFIG_EXPORT.dimensions.structure.rayonListe};height:${CONFIG_EXPORT.dimensions.structure.hauteurListeInconnues};max-height:${CONFIG_EXPORT.dimensions.structure.hauteurListeInconnues};overflow:auto;margin:${CONFIG_EXPORT.dimensions.structure.margeListe};box-sizing:border-box">
    </div>

    <div id="gaia-unknown-pagination" style="display:none;align-items:center;justify-content:center;gap:${CONFIG_EXPORT.dimensions.structure.espacementPagination};margin:${CONFIG_EXPORT.dimensions.structure.margePagination};font-size:${CONFIG_EXPORT.dimensions.structure.taillePagination}">
      <button id="gaia-unknown-page-prev" type="button" title="${CONFIG_EXPORT.textesPanneau.aidePagePrecedente}" disabled style="padding:${CONFIG_EXPORT.dimensions.structure.paddingBoutonPage};cursor:pointer">${CONFIG_EXPORT.textesPanneau.boutonPagePrecedente}</button>
      <span id="gaia-unknown-page-info">${CONFIG_EXPORT.textesPanneau.texteInitialPage}</span>
      <button id="gaia-unknown-page-next" type="button" title="${CONFIG_EXPORT.textesPanneau.aidePageSuivante}" disabled style="padding:${CONFIG_EXPORT.dimensions.structure.paddingBoutonPage};cursor:pointer">${CONFIG_EXPORT.textesPanneau.boutonPageSuivante}</button>
    </div>
  </div>

  <div id="gaia-structure-controls" style="display:flex;gap:${CONFIG_EXPORT.dimensions.structure.espacementActionsValidation};justify-content:${CONFIG_EXPORT.dimensions.zoneFixe.justificationActions};margin-top:${CONFIG_EXPORT.dimensions.structure.margeActionsValidation}">
    <button id="gaia-structure-cancel" type="button" title="${CONFIG_EXPORT.textesPanneau.aideAnnulerStructure}" style="padding:${CONFIG_EXPORT.dimensions.structure.paddingBoutonValidation};cursor:pointer">
      ${CONFIG_EXPORT.textesPanneau.boutonAnnulerStructure}
    </button>
    <button id="gaia-structure-validate" type="button" title="${CONFIG_EXPORT.textesPanneau.aideValiderStructure}" disabled style="padding:${CONFIG_EXPORT.dimensions.structure.paddingBoutonValidation};cursor:pointer;font-weight:${CONFIG_EXPORT.dimensions.typographie.poidsAccentue}">
      ${CONFIG_EXPORT.textesPanneau.boutonValiderStructure}
    </button>
  </div>
</div>

<div id="gaia-group-selector" style="margin-bottom:${CONFIG_EXPORT.dimensions.groupe.margeBasse};display:none">

  <div style="font-weight:${CONFIG_EXPORT.dimensions.typographie.poidsAccentue};margin-bottom:${CONFIG_EXPORT.dimensions.structure.margeSousTitre}">
  ${CONFIG_EXPORT.textesPanneau.inviteSelectionGroupe}
</div>

  <div id="gaia-groups"
    style="border:${CONFIG_EXPORT.dimensions.groupe.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureListeActions};padding:${CONFIG_EXPORT.dimensions.groupe.paddingListe};max-height:${CONFIG_EXPORT.dimensions.groupe.hauteurListeMax};overflow-y:auto">
    ${CONFIG_EXPORT.textesPanneau.chargementGroupes}
  </div>

</div>


<div id="gaia-action-selector" style="display:none">

    <div style="font-weight:${CONFIG_EXPORT.dimensions.typographie.poidsAccentue};margin-bottom:${CONFIG_EXPORT.dimensions.structure.margeSousTitre}">
      ${CONFIG_EXPORT.textesPanneau.selectionnerActions}
    </div>

    <div style="display:flex;gap:${CONFIG_EXPORT.dimensions.actions.espacementBoutons};margin-bottom:${CONFIG_EXPORT.dimensions.actions.margeBasse}">
      <button id="gaia-all" title="${CONFIG_EXPORT.textesPanneau.aideToutSelectionnerActions}">${CONFIG_EXPORT.textesPanneau.toutSelectionner}</button>
      <button id="gaia-none" title="${CONFIG_EXPORT.textesPanneau.aideToutDeselectionnerActions}">${CONFIG_EXPORT.textesPanneau.toutDeselectionner}</button>
    </div>

    <div id="gaia-actions"
      style="border:${CONFIG_EXPORT.dimensions.actions.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureListeActions};padding:${CONFIG_EXPORT.dimensions.listeActions.padding};max-height:${CONFIG_EXPORT.dimensions.listeActions.hauteurMax};overflow-y:auto">
      ${CONFIG_EXPORT.textesPanneau.chargementActions}
    </div>

    <div id="gaia-selected"
      style="margin-top:${CONFIG_EXPORT.dimensions.actions.margeSelection};color:${CONFIG_EXPORT.couleurs.texteSecondairePanneau}">
      ${CONFIG_EXPORT.textesPanneau.compteurInitialSelection} ${CONFIG_EXPORT.textesPanneau.actionSelectionneeSingulier}
    </div>

</div>


    <div id="gaia-export-controls" style="display:${CONFIG_EXPORT.dimensions.zoneFixe.dispositionCommandes};gap:${CONFIG_EXPORT.dimensions.zoneFixe.espacementActions};justify-content:${CONFIG_EXPORT.dimensions.zoneFixe.justificationActions};margin-top:${CONFIG_EXPORT.dimensions.zoneFixe.margeHauteActions}">
      <button id="gaia-start" title="${CONFIG_EXPORT.textesPanneau.aideLancerExport}" disabled
        style="display:none;flex:${CONFIG_EXPORT.dimensions.zoneFixe.flexBoutonLancer};width:${CONFIG_EXPORT.dimensions.zoneFixe.largeurBoutonCommandes};padding:${CONFIG_EXPORT.dimensions.boutonsPanneau.paddingLancer};margin-top:${CONFIG_EXPORT.dimensions.zoneFixe.margeHauteCommandes};cursor:pointer">
        ${CONFIG_EXPORT.textesPanneau.boutonLancer}
      </button>

      <button id="gaia-cancel" title="${CONFIG_EXPORT.textesPanneau.aideAnnulerExport}"
        style="display:none;flex:${CONFIG_EXPORT.dimensions.zoneFixe.flexBoutonAnnuler};width:${CONFIG_EXPORT.dimensions.zoneFixe.largeurBoutonCommandes};padding:${CONFIG_EXPORT.dimensions.boutonsPanneau.paddingAnnuler};margin-top:${CONFIG_EXPORT.dimensions.zoneFixe.margeHauteCommandes}">
        ${CONFIG_EXPORT.textesPanneau.boutonAnnuler}
      </button>
    </div>

    <div id="gaia-progress-container" style="margin-top:${CONFIG_EXPORT.dimensions.progression.margeHaut};background:${CONFIG_EXPORT.couleurs.fondProgression};height:${CONFIG_EXPORT.dimensions.progression.hauteur};border-radius:${CONFIG_EXPORT.dimensions.progression.rayonBordure};overflow:hidden">
      <div id="gaia-progress"
        style="height:${CONFIG_EXPORT.dimensions.progression.hauteurRemplissage};width:${CONFIG_EXPORT.dimensions.progression.largeurInitiale};background:${CONFIG_EXPORT.couleurs.progression}">
      </div>
    </div>

    <div id="gaia-refresh-warning" role="alert" aria-live="assertive" style="display:${CONFIG_EXPORT.dimensions.zoneFixe.displayInitialAlerte};align-items:${CONFIG_EXPORT.dimensions.zoneFixe.alignementAlerte};justify-content:${CONFIG_EXPORT.dimensions.zoneFixe.justificationAlerte};gap:${CONFIG_EXPORT.dimensions.zoneFixe.espacementAlerte};margin-top:${CONFIG_EXPORT.dimensions.statut.margeHaut};padding:${CONFIG_EXPORT.dimensions.zoneFixe.paddingAlerte};border:${CONFIG_EXPORT.dimensions.zoneFixe.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureAlerteConnexion};border-radius:${CONFIG_EXPORT.dimensions.zoneFixe.rayonAlerte};background:${CONFIG_EXPORT.couleurs.fondAlerteConnexion};color:${CONFIG_EXPORT.couleurs.texteAlerteConnexion};font-size:${CONFIG_EXPORT.dimensions.statut.tailleTexteProgression}">
      <span id="gaia-refresh-warning-text">${CONFIG_EXPORT.textesMessages.connexionNecessiteActualisation}</span>
      <button id="gaia-refresh-button" type="button" title="${CONFIG_EXPORT.textesPanneau.aideActualiserGAIA}" style="flex:${CONFIG_EXPORT.dimensions.zoneFixe.largeurBoutonActualisation};padding:${CONFIG_EXPORT.dimensions.zoneFixe.paddingBoutonActualisation};border:1px solid ${CONFIG_EXPORT.couleurs.bordureAlerteConnexion};border-radius:${CONFIG_EXPORT.dimensions.zoneFixe.rayonAlerte};background:${CONFIG_EXPORT.couleurs.fondBoutonActualisation};color:${CONFIG_EXPORT.couleurs.texteAlerteConnexion};cursor:pointer;white-space:nowrap">${CONFIG_EXPORT.textesPanneau.boutonActualiserGAIA}</button>
    </div>

    <div id="gaia-status" title="${CONFIG_EXPORT.textesPanneau.aideZoneStatut}"
      style="margin-top:${CONFIG_EXPORT.dimensions.statut.margeHaut};font-size:${CONFIG_EXPORT.dimensions.statut.tailleTexteProgression};white-space:pre-line">
      ${CONFIG_EXPORT.textesPanneau.chargementActions}
    </div>

    <div id="gaia-footer" style="font-size:${CONFIG_EXPORT.dimensions.statut.taillePiedDePage};color:${CONFIG_EXPORT.couleurs.texteSecondairePanneau};margin-top:${CONFIG_EXPORT.dimensions.statut.margeHautPiedDePage};margin-bottom:${CONFIG_EXPORT.dimensions.statut.margeBassePiedDePage}">
      ${CONFIG_EXPORT.textesPanneau.piedDePage}
    </div>
    </div>
  `;

  document.body.appendChild(panel);
  void actualiserIdentificationVersion();

  // -----------------------------------------------------
  // ZONE SUPÉRIEURE FIXE : titre, commandes et informations
  // -----------------------------------------------------
  const panelContent = panel.querySelector("#gaia-panel-content");
  const windowBar = panel.querySelector("#gaia-window-bar");

  // La zone de contenu défile indépendamment des deux bandeaux fixes.
  panelContent.style.flex = CONFIG_EXPORT.dimensions.zoneContenuDefilante.flex;
  panelContent.style.minHeight =
    CONFIG_EXPORT.dimensions.zoneContenuDefilante.hauteurMinimale;
  panelContent.style.overflowY =
    CONFIG_EXPORT.dimensions.zoneContenuDefilante.debordementVertical;
  panelContent.style.overflowX =
    CONFIG_EXPORT.dimensions.zoneContenuDefilante.debordementHorizontal;
  panelContent.style.paddingBottom =
    CONFIG_EXPORT.dimensions.zoneContenuDefilante.paddingBasse;
  panelContent.style.boxSizing = "border-box";

  // Le bandeau inférieur est un enfant direct du panneau (et non du contenu
  // défilant). Il reste donc distinct, en bas, quelle que soit la position du scroll.
  const zoneBasse = document.createElement("div");
  zoneBasse.id = "gaia-bottom-controls";
  zoneBasse.style.cssText = `position:${CONFIG_EXPORT.dimensions.zoneBasse.position};bottom:${CONFIG_EXPORT.dimensions.zoneBasse.bas};flex:${CONFIG_EXPORT.dimensions.zoneBasse.flex};margin-top:${CONFIG_EXPORT.dimensions.zoneBasse.margeHaut};z-index:${CONFIG_EXPORT.dimensions.zoneBasse.zIndex};display:${CONFIG_EXPORT.dimensions.zoneBasse.display};flex-direction:${CONFIG_EXPORT.dimensions.zoneBasse.direction};align-items:${CONFIG_EXPORT.dimensions.zoneBasse.alignement};gap:${CONFIG_EXPORT.dimensions.zoneBasse.espacement};padding:${CONFIG_EXPORT.dimensions.zoneBasse.padding};border-top:${CONFIG_EXPORT.dimensions.zoneBasse.epaisseurBordure} ${CONFIG_EXPORT.dimensions.zoneBasse.modeleBordure} ${CONFIG_EXPORT.couleurs.bordureZoneBasse};background:${CONFIG_EXPORT.couleurs.fondZoneBasse};box-shadow:${CONFIG_EXPORT.dimensions.zoneBasse.ombre} ${CONFIG_EXPORT.couleurs.ombreZoneBasse};box-sizing:border-box;`;
  panel.appendChild(zoneBasse);

  [
    "#gaia-status",
    "#gaia-refresh-warning",
    "#gaia-progress-container",
    "#gaia-export-controls",
  ].forEach((selecteur) => {
    const element = panel.querySelector(selecteur);
    if (element) zoneBasse.appendChild(element);
  });

  const zoneFixe = document.createElement("div");
  zoneFixe.id = "gaia-sticky-shell";
  zoneFixe.style.cssText = `position:${CONFIG_EXPORT.dimensions.zoneFixe.position};top:${CONFIG_EXPORT.dimensions.zoneFixe.haut};flex:${CONFIG_EXPORT.dimensions.zoneFixe.flex};z-index:${CONFIG_EXPORT.dimensions.zoneFixe.zIndex};background:${CONFIG_EXPORT.couleurs.fondInformationsFixes};`;

  const informationsFixes = document.createElement("div");
  informationsFixes.id = "gaia-fixed-info";
  informationsFixes.style.cssText = `box-sizing:border-box;flex:0 0 auto;padding:${CONFIG_EXPORT.dimensions.zoneFixe.padding};background:${CONFIG_EXPORT.couleurs.fondInformationsFixes};border-bottom:${CONFIG_EXPORT.dimensions.zoneFixe.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureInformationsFixes};`;
  const panelFixedInfo = informationsFixes;

  panel.insertBefore(zoneFixe, windowBar);
  zoneFixe.appendChild(windowBar);
  zoneFixe.appendChild(informationsFixes);

  [
    "#gaia-logo-container",
    "#gaia-structure-name",
    "#gaia-group-name",
    "#gaia-structure-controls",
    // Les commandes d'export, le statut et la progression restent dans la zone basse.
    // Le pied de page reste à la fin du contenu défilant, avec une marge
    // inférieure distincte avant le bandeau de commandes inférieur.
  ].forEach((selecteur) => {
    const element = panel.querySelector(selecteur);
    if (element) informationsFixes.appendChild(element);
  });

  // Le bandeau supérieur conserve uniquement le titre, le logo,
  // l'identification et les commandes de sélection de structure.
  // La liste des structures, dont le tableau inconnu, reste dans le contenu défilant.
  const minimizeButton = panel.querySelector("#gaia-minimize");

  const panelDimensionsInitiales = {
    width: panel.style.width,
    maxHeight: panel.style.maxHeight,
    overflow: panel.style.overflow,
    padding: panel.style.padding,
  };

  let panelMinimise = false;
  let dragState = null;

  minimizeButton.addEventListener("click", () => {
    panelMinimise = !panelMinimise;
    panelContent.style.display = panelMinimise ? "none" : "block";
    zoneBasse.style.display = panelMinimise
      ? "none"
      : CONFIG_EXPORT.dimensions.zoneBasse.display;
    panelFixedInfo.style.display = panelMinimise ? "none" : "block";
    panelContent.setAttribute("aria-hidden", String(panelMinimise));

    if (panelMinimise) {
      panel.style.width = CONFIG_EXPORT.dimensions.fenetre.largeurReduite;
      panel.style.maxHeight = "none";
      panel.style.overflow = "visible";
      panel.style.padding = CONFIG_EXPORT.dimensions.fenetre.paddingReduit;
      windowBar.style.marginBottom =
        CONFIG_EXPORT.dimensions.fenetre.margeTitreReduite;
      minimizeButton.textContent =
        CONFIG_EXPORT.textesPanneau.symboleRestaurerFenetre;
      minimizeButton.title = CONFIG_EXPORT.textesPanneau.titreRestaurerFenetre;
      minimizeButton.setAttribute("aria-expanded", "false");
    } else {
      panel.style.width = panelDimensionsInitiales.width;
      panel.style.maxHeight = panelDimensionsInitiales.maxHeight;
      panel.style.overflow = panelDimensionsInitiales.overflow;
      panel.style.padding = panelDimensionsInitiales.padding;
      windowBar.style.marginBottom =
        CONFIG_EXPORT.dimensions.fenetre.margeTitreNormale;
      minimizeButton.textContent =
        CONFIG_EXPORT.textesPanneau.symboleReduireFenetre;
      minimizeButton.title = CONFIG_EXPORT.textesPanneau.titreReduireFenetre;
      minimizeButton.setAttribute("aria-expanded", "true");

      // Après restauration, garde le panneau dans la zone visible de l'écran.
      if (panel.style.left) {
        const rect = panel.getBoundingClientRect();
        const left = Math.max(
          0,
          Math.min(rect.left, window.innerWidth - rect.width),
        );
        const top = Math.max(0, Math.min(rect.top, window.innerHeight - 50));
        panel.style.left = `${left}px`;
        panel.style.top = `${top}px`;
      }
    }
  });

  windowBar.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    if (
      !event.isPrimary ||
      (event.pointerType === "mouse" && event.button !== 0)
    )
      return;

    const rect = panel.getBoundingClientRect();
    panel.style.left = `${rect.left}px`;
    panel.style.top = `${rect.top}px`;
    panel.style.right = "auto";

    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: rect.left,
      top: rect.top,
    };

    windowBar.style.cursor = "grabbing";
    event.preventDefault();
    try {
      windowBar.setPointerCapture(event.pointerId);
    } catch {
      // Le déplacement reste utilisable même si la capture du pointeur échoue.
    }
  });

  windowBar.addEventListener("pointermove", (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;

    const rect = panel.getBoundingClientRect();
    const largeurVisible = Math.min(rect.width, window.innerWidth);
    const hauteurBarre = windowBar.getBoundingClientRect().height;
    const maxLeft = Math.max(0, window.innerWidth - largeurVisible);
    const maxTop = Math.max(0, window.innerHeight - Math.min(hauteurBarre, 35));
    const left = Math.max(
      0,
      Math.min(dragState.left + event.clientX - dragState.startX, maxLeft),
    );
    const top = Math.max(
      0,
      Math.min(dragState.top + event.clientY - dragState.startY, maxTop),
    );

    panel.style.left = `${left}px`;
    panel.style.top = `${top}px`;
    event.preventDefault();
  });

  const terminerDeplacement = (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    dragState = null;
    windowBar.style.cursor = CONFIG_EXPORT.dimensions.fenetre.curseurTitre;
    try {
      if (windowBar.hasPointerCapture(event.pointerId)) {
        windowBar.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Rien à faire si le pointeur a déjà été libéré par le navigateur.
    }
  };

  windowBar.addEventListener("pointerup", terminerDeplacement);
  windowBar.addEventListener("pointercancel", terminerDeplacement);

  const actionsBox = panel.querySelector("#gaia-actions");
  // Journal repliable : tous les messages sont conservés sans agrandir
  // continuellement le panneau pendant le chargement des groupes/actions.
  const journalProgression = document.createElement("details");
  journalProgression.id = "gaia-action-progress-journal";
  journalProgression.open = false;
  journalProgression.style.cssText = `display:none;margin:${CONFIG_EXPORT.dimensions.journal.margeVerticale} 0;border:${CONFIG_EXPORT.dimensions.journal.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureJournal};border-radius:${CONFIG_EXPORT.dimensions.journal.rayon};background:${CONFIG_EXPORT.couleurs.fondJournal};color:${CONFIG_EXPORT.couleurs.texteJournal};font-size:${CONFIG_EXPORT.dimensions.journal.tailleTexte};`;
  const titreJournalProgression = document.createElement("summary");
  titreJournalProgression.textContent =
    CONFIG_EXPORT.textesMessages.titreJournalProgression;
  titreJournalProgression.style.cssText = `cursor:pointer;padding:${CONFIG_EXPORT.dimensions.journal.paddingTitre};font-weight:${CONFIG_EXPORT.dimensions.typographie.poidsAccentue};`;
  const contenuJournalProgression = document.createElement("div");
  contenuJournalProgression.id = "gaia-action-progress-messages";
  contenuJournalProgression.setAttribute("role", "log");
  contenuJournalProgression.setAttribute("aria-live", "polite");
  contenuJournalProgression.style.cssText = `max-height:${CONFIG_EXPORT.dimensions.journal.tailleMax};overflow-y:auto;padding:${CONFIG_EXPORT.dimensions.journal.paddingContenu};border-top:${CONFIG_EXPORT.dimensions.journal.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureJournal};white-space:pre-wrap;overflow-wrap:anywhere;line-height:${CONFIG_EXPORT.dimensions.journal.hauteurLigne};`;
  journalProgression.append(titreJournalProgression, contenuJournalProgression);
  journalProgression.addEventListener("toggle", () => {
    titreJournalProgression.textContent = texteModele(
      CONFIG_EXPORT.textesMessages.compteurJournalProgression,
      {
        nombre: historiqueMessagesProgression.length,
        action: journalProgression.open
          ? CONFIG_EXPORT.textesMessages.actionMasquerJournal
          : CONFIG_EXPORT.textesMessages.actionAfficherJournal,
      },
    );
  });
  if (actionsBox?.parentElement) {
    actionsBox.insertAdjacentElement("afterend", journalProgression);
  }
  const historiqueMessagesProgression = [];
  const groupsBox = panel.querySelector("#gaia-groups");
  const selectedText = panel.querySelector("#gaia-selected");
  const start = panel.querySelector("#gaia-start");
  const cancel = panel.querySelector("#gaia-cancel");
  const status = panel.querySelector("#gaia-status");
  const retryCounter = document.createElement("div");
  retryCounter.id = "gaia-retry-counter";
  retryCounter.style.cssText = `font-size:${CONFIG_EXPORT.dimensions.journal.tailleCompteur};color:${CONFIG_EXPORT.couleurs.texteCompteurJournal};text-align:right;margin-top:${CONFIG_EXPORT.dimensions.journal.margeCompteur};`;
  retryCounter.textContent = texteModele(
    CONFIG_EXPORT.textesMessages.compteurRequetesReprises,
    { nombre: 0 },
  );
  const refreshWarning = panel.querySelector("#gaia-refresh-warning");
  const refreshWarningText = panel.querySelector("#gaia-refresh-warning-text");
  const refreshButton = panel.querySelector("#gaia-refresh-button");
  const progress = panel.querySelector("#gaia-progress");
  const allButton = panel.querySelector("#gaia-all");
  const noneButton = panel.querySelector("#gaia-none");

  afficherAlerteActualisation = () => {
    refreshWarningText.textContent =
      CONFIG_EXPORT.textesMessages.connexionNecessiteActualisation;
    refreshWarning.style.display =
      CONFIG_EXPORT.dimensions.zoneFixe.dispositionAlerte;
  };

  refreshButton.addEventListener("click", async () => {
    // Premier clic : ouvrir GAIA dans un nouvel onglet pour renouveler la
    // session sans détruire le panneau et la sélection en cours.
    if (!ongletReconnexionOuvert) {
      // Ouvrir explicitement l'interface desktop, même si GAIA-Export
      // a été lancé depuis la route mobile /mobile/profile.
      const onglet = window.open(
        CONFIG_EXPORT.parametresGAIA.urlInterfaceDesktop,
        "_blank",
      );
      if (!onglet) {
        say(CONFIG_EXPORT.textesMessages.ongletGAIABloque);
        return;
      }
      try {
        onglet.opener = null;
      } catch {
        // L'onglet reste utilisable même si le navigateur interdit cette affectation.
      }
      ongletReconnexionOuvert = true;
      refreshButton.textContent =
        CONFIG_EXPORT.textesMessages.boutonReconnexion;
      refreshWarningText.textContent =
        CONFIG_EXPORT.textesMessages.texteRetourConnexion;
      return;
    }

    // Deuxième clic : vérifier la session dans cet onglet, puis reprendre
    // le chargement des actions du groupe déjà choisi.
    refreshButton.disabled = true;
    say(CONFIG_EXPORT.textesMessages.verificationReconnexion);
    try {
      const reponse = await fetch(CONFIG_EXPORT.parametresGAIA.urlStructures, {
        credentials: "include",
        redirect: "follow",
        headers: { Accept: "text/html,application/json" },
      });
      const urlFinale = String(reponse.url || "");
      if (
        !reponse.ok ||
        reponse.redirected ||
        /sso\/saml|connect\.croix-rouge\.fr/i.test(urlFinale)
      ) {
        throw new Error(CONFIG_EXPORT.textesMessages.sessionNonRetablie);
      }

      connexionGAIANecessiteActualisation = false;
      ongletReconnexionOuvert = false;
      refreshWarning.style.display = "none";
      refreshButton.textContent =
        CONFIG_EXPORT.textesPanneau.boutonActualiserGAIA;

      if (typeof relancerChargementActions === "function") {
        say(CONFIG_EXPORT.textesMessages.reconnexionRetablieReprise);
        await relancerChargementActions();
        say(CONFIG_EXPORT.textesMessages.chargementActionsTermine);
      } else {
        say(CONFIG_EXPORT.textesMessages.reconnexionRetablieRelancer);
      }
    } catch (erreur) {
      const detailErreur =
        erreur instanceof Error
          ? erreur.message
          : String(erreur ?? "Erreur inconnue");

      say(
        `${CONFIG_EXPORT.textesMessages.connexionNecessiteActualisation}\nDiagnostic : ${detailErreur}`,
      );
      refreshWarning.style.display = "flex";
    } finally {
      refreshButton.disabled = false;
    }
  });

  const say = (message) => {
    const texte = String(message ?? "");
    status.textContent = texte;
    status.hidden = false;
    status.style.display = "block";
    status.style.whiteSpace = "pre-line";

    // Conserver l'intégralité de l'historique dans le journal repliable.
    // Le panneau principal reste compact ; l'utilisateur ouvre le journal
    // uniquement lorsqu'il souhaite consulter les étapes précédentes.
    if (contenuJournalProgression && texte) {
      historiqueMessagesProgression.push(texte);
      contenuJournalProgression.textContent = historiqueMessagesProgression
        .map((message, index) => `${index + 1}. ${message}`)
        .join("\n\n");
      journalProgression.style.display = "block";
      journalProgression.style.borderColor = connexionGAIANecessiteActualisation
        ? CONFIG_EXPORT.couleurs.bordureJournalAlerte
        : CONFIG_EXPORT.couleurs.bordureJournal;
      journalProgression.style.background = connexionGAIANecessiteActualisation
        ? CONFIG_EXPORT.couleurs.fondJournalAlerte
        : CONFIG_EXPORT.couleurs.fondJournal;
      journalProgression.style.color = connexionGAIANecessiteActualisation
        ? CONFIG_EXPORT.couleurs.texteJournalAlerte
        : CONFIG_EXPORT.couleurs.texteJournal;
      titreJournalProgression.textContent = texteModele(
        CONFIG_EXPORT.textesMessages.compteurJournalProgression,
        {
          nombre: historiqueMessagesProgression.length,
          action: journalProgression.open
            ? CONFIG_EXPORT.textesMessages.actionMasquerJournal
            : CONFIG_EXPORT.textesMessages.actionAfficherJournal,
        },
      );
      contenuJournalProgression.scrollTop =
        contenuJournalProgression.scrollHeight;
    }

    if (zoneBasse && status.parentElement === zoneBasse) {
      zoneBasse.style.visibility = "visible";
      zoneBasse.style.opacity = "1";
    }
  };
  afficherCompteurReprises = () => {
    retryCounter.textContent = texteModele(
      CONFIG_EXPORT.textesMessages.compteurRequetesReprises,
      { nombre: compteurRequetesEnReprise },
    );
  };
  afficherMessageReprise = (message) => say(message);
  zoneBasse.appendChild(retryCounter);

  // Le statut est placé dans le bandeau inférieur, séparé du contenu défilant.
  // Il ne peut donc plus recouvrir les titres des sélecteurs de groupes ou d'actions.
  function afficherStatutDansZoneBasse(phase = "autres") {
    if (status.parentElement !== zoneBasse) {
      zoneBasse.insertBefore(status, zoneBasse.firstChild);
    }
    status.hidden = false;
    status.style.display =
      phase === "groupe"
        ? CONFIG_EXPORT.dimensions.statut.affichagePendantSelectionGroupe
        : phase === "actions"
          ? CONFIG_EXPORT.dimensions.statut.affichagePendantSelectionActions
          : CONFIG_EXPORT.dimensions.statut.affichageDansAutresEtapes;
  }

  function selectedActions() {
    return [...actionsBox.querySelectorAll("input:checked")].map(
      (input) => input.value,
    );
  }

  function updateSelection() {
    const inputs = [...actionsBox.querySelectorAll("input")];

    inputs.forEach((input) => {
      const label = input.closest("label");

      label.style.backgroundColor = input.checked
        ? CONFIG_EXPORT.couleurs.fondActionChoisiePanneau
        : CONFIG_EXPORT.couleurs.fondAutreActionPanneau;

      label.style.borderRadius =
        CONFIG_EXPORT.dimensions.actions.rayonEtiquette;
      label.style.padding =
        CONFIG_EXPORT.dimensions.actions.paddingBoutonSelection;
      label.style.marginBottom =
        CONFIG_EXPORT.dimensions.actions.margeBoutonSelection;
    });

    const count = selectedActions().length;
    start.disabled = count === 0 || connexionGAIANecessiteActualisation;

    selectedText.textContent = `${count} ${
      count > 1
        ? CONFIG_EXPORT.textesPanneau.actionSelectionneePluriel
        : CONFIG_EXPORT.textesPanneau.actionSelectionneeSingulier
    }`;
  }

  function setProgress(value) {
    progress.style.width = `${Math.max(0, Math.min(100, value))}%`;
  }

  function lockInterface(locked) {
    actionsBox.querySelectorAll("input").forEach((input) => {
      input.disabled = locked;
    });

    allButton.disabled = locked;
    noneButton.disabled = locked;
    start.disabled =
      locked ||
      selectedActions().length === 0 ||
      connexionGAIANecessiteActualisation;
  }

  allButton.onclick = () => {
    actionsBox.querySelectorAll("input").forEach((input) => {
      input.checked = true;
    });

    updateSelection();
  };

  noneButton.onclick = () => {
    actionsBox.querySelectorAll("input").forEach((input) => {
      input.checked = false;
    });

    updateSelection();
  };

  actionsBox.addEventListener("change", updateSelection);

  // Permet également de fermer le panneau pendant le choix de l'UL.
  let resolveULChoice = null;
  let resolveGroupChoice = null;
  let finishGroupChoice = null;

  panel.querySelector("#gaia-close").onclick = () => {
    cancelled = true;

    if (resolveULChoice) {
      resolveULChoice(null);
    }

    if (resolveGroupChoice) {
      resolveGroupChoice(null);
    }

    if (finishGroupChoice) {
      finishGroupChoice(null);
    }
    panel.remove();
  };

  // =====================================================
  // CHARGEMENT DES STRUCTURES, PUIS DES ACTIONS
  // =====================================================

  let selectedUL = null;
  // Données de la fiche Statistiques conservées hors du bloc de chargement
  // afin qu’elles restent accessibles au gestionnaire start.onclick.
  let structurePourExcel = null;
  let groupesPourExcel = [];

  try {
    say(CONFIG_EXPORT.textesMessages.listeUL);

    const structures = await json(CONFIG_EXPORT.parametresGAIA.urlStructures);

    const unitesLocales = (Array.isArray(structures) ? structures : [])
      .filter(
        (item) => item && item.actif === true && typeof item.label === "string",
      )
      .sort((a, b) => a.label.localeCompare(b.label, "fr"));

    if (!unitesLocales.length) {
      throw new Error(CONFIG_EXPORT.textesMessages.aucuneULActive);
    }

    const selectorBox = panel.querySelector("#gaia-ul-selector");
    const structureName = panel.querySelector("#gaia-structure-name");
    const boutonValiderStructure = panel.querySelector(
      "#gaia-structure-validate",
    );
    const boutonAnnulerStructure = panel.querySelector(
      "#gaia-structure-cancel",
    );
    const boutonsSelectionStructure = panel.querySelector(
      "#gaia-structure-controls",
    );
    const compteurStructures = panel.querySelector("#gaia-structures-count");
    const compteurStructuresInconnues = panel.querySelector(
      "#gaia-unknown-count",
    );
    const listeStructuresInconnues = panel.querySelector("#gaia-unknown-list");
    const menuFiltreType = panel.querySelector("#gaia-type-filter-menu");
    const optionsFiltreType = panel.querySelector("#gaia-type-filter-options");
    const boutonToutCocherTypes = panel.querySelector("#gaia-type-select-all");
    const boutonToutDecocherTypes = panel.querySelector(
      "#gaia-type-select-none",
    );
    const boutonFermerMenuFiltreType = panel.querySelector(
      "#gaia-type-filter-close",
    );
    const paginationBox = panel.querySelector("#gaia-pagination");
    const boutonPagePrecedente = panel.querySelector("#gaia-page-prev");
    const boutonPageSuivante = panel.querySelector("#gaia-page-next");
    const informationPage = panel.querySelector("#gaia-page-info");
    const paginationInconnuesBox = panel.querySelector(
      "#gaia-unknown-pagination",
    );
    const boutonPagePrecedenteInconnues = panel.querySelector(
      "#gaia-unknown-page-prev",
    );
    const boutonPageSuivanteInconnues = panel.querySelector(
      "#gaia-unknown-page-next",
    );
    const informationPageInconnues = panel.querySelector(
      "#gaia-unknown-page-info",
    );
    const structuresParPage =
      CONFIG_EXPORT.parametresTraitement.structuresParPage;
    let pageStructures = 1;
    let pageStructuresInconnues = 1;
    selectorBox.style.display = "block";

    // Récupération des structures accessibles au compte GAIA

    // Récupération des structures accessibles au compte GAIA
    let structuresAutorisees = [];

    try {
      structuresAutorisees = await json(
        CONFIG_EXPORT.parametresGAIA.urlStructuresDroits,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Referer: location.origin + "/",
          },
        },
      );
    } catch (erreur) {
      if (erreur?.code === "GAIA_REFRESH_REQUIRED") throw erreur;
      console.warn("Impossible de récupérer les droits GAIA :", erreur);
    }

    // Ensemble des identifiants accessibles
    const idsStructuresAutorisees = new Set(
      structuresAutorisees.map((item) => String(item.strId)),
    );

    // Remplissage du tableau des structures.
    const listeUL = panel.querySelector("#gaia-ul-list");
    const rechercheStructuresConnues = panel.querySelector(
      "#gaia-recherche-structures-connues",
    );
    const rechercheStructuresInconnues = panel.querySelector(
      "#gaia-recherche-structures-inconnues",
    );

    const typesStructuresParId = new Map();
    const codePostalVilleStructuresParId = new Map();

    // Les structures accessibles fournissent directement leur code type (tysCd).
    structuresAutorisees.forEach((item) => {
      const id = item?.strId;
      const type = String(item?.tysCd || "").trim();
      if (id != null && type) {
        typesStructuresParId.set(String(id), type.toUpperCase());
      }
    });

    // Chargement groupé des types fournis par GAIA.
    // Cette route renvoie la liste groupée disponible avec strId et tysCd; les structures absentes afficheront ? jusqu'au clic.
    try {
      const metadonnees = await json(
        CONFIG_EXPORT.parametresGAIA.urlListeTypesStructures,
      );

      (Array.isArray(metadonnees) ? metadonnees : []).forEach((item) => {
        const identifiant = item?.strId;
        const type = String(item?.tysCd || "").trim();
        if (identifiant != null && type) {
          typesStructuresParId.set(String(identifiant), type.toUpperCase());
        }
        if (identifiant != null && String(item?.cpVille || "").trim()) {
          codePostalVilleStructuresParId.set(
            String(identifiant),
            String(item.cpVille).trim(),
          );
        }
      });
    } catch (erreur) {
      if (erreur?.code === "GAIA_REFRESH_REQUIRED") throw erreur;
      console.warn(
        "La liste groupée des types de structures n'est pas disponible :",
        erreur,
      );
    }

    const normaliserNom = (texte) =>
      String(texte || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("fr")
        .trim();

    // Le filtre de type démarre avec tous les codes connus et la catégorie ?.
    // Les types découverts plus tard dans une fiche sont ajoutés à la volée.
    const typesDisponibles = new Set(
      [...typesStructuresParId.values()].filter((type) => Boolean(type)),
    );
    const typesSelectionnes = new Set(typesDisponibles);
    let boutonFiltreTypeActuel = null;

    // Les types présents dans la liste groupée sont affichés immédiatement.
    // Les structures sans type affichent "?" jusqu'à leur sélection.
    // La fiche détaillée est alors consultée une seule fois pour récupérer
    // le type réel et la date de fermeture.
    const informationsStructures = new Map();
    let structureSelectionnee = null;
    let structureARepererApresAffichage = null;
    const informationsStructuresEnCours = new Map();
    const erreursInformationsStructures = new Map();
    let chaineRequetesInformations = Promise.resolve();

    function listeTypesFiltre() {
      return [...typesDisponibles].sort((a, b) =>
        a.localeCompare(b, "fr", { sensitivity: "base" }),
      );
    }

    function actualiserMenuFiltreType() {
      optionsFiltreType.innerHTML = "";

      listeTypesFiltre().forEach((type) => {
        const etiquette = document.createElement("label");
        etiquette.title = texteModele(
          CONFIG_EXPORT.textesPanneau.aideOptionFiltreType,
          { type },
        );
        etiquette.style.cssText = `display:${CONFIG_EXPORT.dimensions.filtreType.dispositionEntete};align-items:${CONFIG_EXPORT.dimensions.filtreType.alignementEntete};gap:${CONFIG_EXPORT.dimensions.filtreType.espacementOptions};padding:${CONFIG_EXPORT.dimensions.filtreType.paddingOption};cursor:${CONFIG_EXPORT.dimensions.filtreType.curseurOption};`;

        const caseType = document.createElement("input");
        caseType.type = "checkbox";
        caseType.value = type;
        caseType.checked = typesSelectionnes.has(type);
        caseType.addEventListener("change", () => {
          if (caseType.checked) {
            typesSelectionnes.add(type);
          } else {
            typesSelectionnes.delete(type);
          }
          modifierFiltresStructuresConnues();
        });

        const texteType = document.createElement("span");
        texteType.textContent = type;

        etiquette.appendChild(caseType);
        etiquette.appendChild(texteType);
        optionsFiltreType.appendChild(etiquette);
      });
    }

    function actualiserBoutonFiltreType(bouton) {
      if (!bouton) return;
      const nombreTotal = typesDisponibles.size;
      const nombreSelectionne = typesSelectionnes.size;
      const tousSelectionnes = nombreSelectionne === nombreTotal;

      const resumeFiltre = tousSelectionnes
        ? texteModele(CONFIG_EXPORT.textesPanneau.modeleTitreFiltreTypeTous, {
            total: nombreTotal,
          })
        : texteModele(
            CONFIG_EXPORT.textesPanneau.modeleTitreFiltreTypePartiel,
            {
              selection: nombreSelectionne,
              total: nombreTotal,
            },
          );
      bouton.title = `${CONFIG_EXPORT.textesPanneau.aideOuvrirFiltreType} ${resumeFiltre}`;
      bouton.setAttribute(
        "aria-label",
        CONFIG_EXPORT.textesPanneau.libelleFiltreType,
      );
      bouton.setAttribute(
        "aria-expanded",
        menuFiltreType.style.display !== "none" ? "true" : "false",
      );
      bouton.style.backgroundColor = tousSelectionnes
        ? CONFIG_EXPORT.couleurs.fondBoutonFiltreType
        : CONFIG_EXPORT.couleurs.fondBoutonFiltreTypeActif;
    }

    function positionnerMenuFiltreType() {
      if (!boutonFiltreTypeActuel) return;
      const rectangleBouton = boutonFiltreTypeActuel.getBoundingClientRect();
      const rectangleConteneur = selectorBox.getBoundingClientRect();
      const largeurMenu = Number.parseFloat(
        CONFIG_EXPORT.dimensions.filtreType.largeurMenu,
      );
      const margeSecurite = Number.parseFloat(
        CONFIG_EXPORT.dimensions.filtreType.margePositionMenu,
      );
      const gaucheSouhaitee =
        rectangleBouton.left - rectangleConteneur.left + selectorBox.scrollLeft;
      const gaucheMaximale = Math.max(
        margeSecurite,
        selectorBox.clientWidth - largeurMenu - margeSecurite,
      );
      const gauche = Math.max(
        margeSecurite,
        Math.min(gaucheSouhaitee, gaucheMaximale),
      );
      const haut =
        rectangleBouton.bottom - rectangleConteneur.top + selectorBox.scrollTop;
      menuFiltreType.style.left = `${gauche}px`;
      menuFiltreType.style.top = `${haut}px`;
    }

    function ajouterTypeDecouvert(
      type,
      selectionnerPourTableauPrincipal = false,
    ) {
      const code = String(type || "")
        .trim()
        .toUpperCase();
      if (!code) return;

      const dejaDisponible = typesDisponibles.has(code);
      const toutesCategoriesEtaientCochees =
        typesDisponibles.size > 0 &&
        [...typesDisponibles].every((typeExistant) =>
          typesSelectionnes.has(typeExistant),
        );

      typesDisponibles.add(code);

      // Lorsqu'une structure quitte le tableau des inconnues, son véritable
      // type est activé pour qu'elle rejoigne immédiatement le tableau principal.
      // Les autres types précédemment décochés restent inchangés.
      if (
        selectionnerPourTableauPrincipal ||
        (!dejaDisponible && toutesCategoriesEtaientCochees)
      ) {
        typesSelectionnes.add(code);
      }

      if (!dejaDisponible || selectionnerPourTableauPrincipal) {
        actualiserMenuFiltreType();
        actualiserBoutonFiltreType(boutonFiltreTypeActuel);
      }
    }

    function comparerStructures(a, b) {
      const defautA = normaliserNom(a.label) === normaliserNom(NOM_UL);
      const defautB = normaliserNom(b.label) === normaliserNom(NOM_UL);
      if (defautA !== defautB) return defautA ? -1 : 1;

      const accesA = idsStructuresAutorisees.has(String(a.id));
      const accesB = idsStructuresAutorisees.has(String(b.id));
      if (accesA !== accesB) return accesA ? -1 : 1;

      return a.label.localeCompare(b.label, "fr", { sensitivity: "base" });
    }

    function structuresConnuesFiltrees() {
      const termeRecherche = normaliserNom(rechercheStructuresConnues.value);
      return unitesLocales
        .filter((item) => {
          const id = String(item.id);
          const type =
            typesStructuresParId.get(id) ||
            informationsStructures.get(id)?.type ||
            "";
          const correspondType = Boolean(type) && typesSelectionnes.has(type);
          const correspondRecherche =
            !termeRecherche ||
            normaliserNom(item.label).includes(termeRecherche);
          return correspondType && correspondRecherche;
        })
        .sort(comparerStructures);
    }

    function structuresInconnuesFiltrees() {
      const termeRecherche = normaliserNom(rechercheStructuresInconnues.value);
      return unitesLocales
        .filter((item) => {
          const id = String(item.id);
          const type =
            typesStructuresParId.get(id) ||
            informationsStructures.get(id)?.type ||
            "";
          const correspondRecherche =
            !termeRecherche ||
            normaliserNom(item.label).includes(termeRecherche);
          return !type && correspondRecherche;
        })
        .sort(comparerStructures);
    }

    function placerStructureDansTableauPrincipal(id) {
      const structure = unitesLocales.find(
        (item) => String(item.id) === String(id),
      );
      const termeRechercheConnues = normaliserNom(
        rechercheStructuresConnues.value,
      );

      // Si la recherche du tableau principal masque la structure transférée,
      // on l'efface pour pouvoir afficher immédiatement la nouvelle ligne.
      if (
        structure &&
        termeRechercheConnues &&
        !normaliserNom(structure.label).includes(termeRechercheConnues)
      ) {
        rechercheStructuresConnues.value = "";
      }

      const index = structuresConnuesFiltrees().findIndex(
        (item) => String(item.id) === String(id),
      );
      if (index >= 0) {
        pageStructures = Math.floor(index / structuresParPage) + 1;
        structureARepererApresAffichage = String(id);
      }
    }
    // Les demandes restent séquentielles, mais sans temporisation fixe.
    // Seule une réponse HTTP 429 déclenche une pause de sécurité de 60 secondes.
    let pauseInformationsJusqua = 0;

    function obtenirInformationsStructure(id) {
      const cle = String(id);
      if (!informationsStructures.has(cle)) {
        informationsStructures.set(cle, {
          ficheChargee: false,
          dateFermeture: "",
          email: "",
          rat: null,
          adh: null,
        });
      }
      return informationsStructures.get(cle);
    }

    function formaterDateFermeture(valeur) {
      if (!valeur) return CONFIG_EXPORT.textesPanneau.valeurAucuneDate;
      const correspondance = String(valeur).match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (correspondance) {
        return `${correspondance[3]}/${correspondance[2]}/${correspondance[1]}`;
      }
      const date = new Date(valeur);
      return Number.isNaN(date.getTime())
        ? String(valeur)
        : date.toLocaleDateString("fr-FR");
    }

    function dateFermetureDepassee(valeur) {
      const dateISO = String(valeur || "").slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) return false;
      const maintenant = new Date();
      const aujourdHui = `${maintenant.getFullYear()}-${String(maintenant.getMonth() + 1).padStart(2, "0")}-${String(maintenant.getDate()).padStart(2, "0")}`;
      return dateISO < aujourdHui;
    }

    async function requeteInformationStructure(url, options = {}) {
      if (Date.now() < pauseInformationsJusqua) {
        const secondes = Math.ceil(
          (pauseInformationsJusqua - Date.now()) / 1000,
        );
        throw new Error(
          texteModele(
            CONFIG_EXPORT.textesMessages.messagePauseGAIAAvantRequete,
            {
              secondes,
            },
          ),
        );
      }

      // Aucun délai systématique : la file d'attente garantit déjà
      // qu'une seule structure est traitée à la fois.
      try {
        return await json(url, options);
      } catch (erreur) {
        if (String(erreur?.message || erreur).includes("429")) {
          pauseInformationsJusqua =
            Date.now() + CONFIG_EXPORT.parametresTraitement.pauseApres429Ms;
          throw new Error(
            texteModele(CONFIG_EXPORT.textesMessages.messagePauseGAIA, {
              secondes: Math.ceil(
                CONFIG_EXPORT.parametresTraitement.pauseApres429Ms / 1000,
              ),
            }),
            { cause: erreur },
          );
        }
        throw erreur;
      }
    }

    function effectifAffiche(id, type) {
      const infos = informationsStructures.get(String(id));
      const cle = type.toLowerCase();
      if (infos && Number.isFinite(infos[cle])) return String(infos[cle]);
      if (informationsStructuresEnCours.has(String(id)))
        return CONFIG_EXPORT.textesPanneau.valeurChargement;
      const erreurs = erreursInformationsStructures.get(String(id));
      if (erreurs?.[cle]) return CONFIG_EXPORT.textesPanneau.valeurErreur;
      return "";
    }

    function mettreAJourValidationStructure() {
      const id = structureSelectionnee ? String(structureSelectionnee.id) : "";
      boutonValiderStructure.disabled =
        connexionGAIANecessiteActualisation ||
        !structureSelectionnee ||
        (id && informationsStructuresEnCours.has(id));
    }

    function chargerInformationsStructure(structure) {
      if (connexionGAIANecessiteActualisation) {
        afficherAlerteActualisation();
        return Promise.resolve();
      }
      const id = String(structure.id);
      const informationsExistantes = obtenirInformationsStructure(id);
      const complet =
        informationsExistantes.ficheChargee &&
        Number.isFinite(informationsExistantes.rat) &&
        Number.isFinite(informationsExistantes.adh);

      if (complet) return Promise.resolve();
      if (informationsStructuresEnCours.has(id)) {
        return informationsStructuresEnCours.get(id);
      }

      // Une seule structure est traitée à la fois pour protéger le service GAIA.
      // À l'intérieur de cette structure, fiche, RAT et ADH partent en parallèle.
      // Chaque résultat est enregistré et affiché dès sa réception.
      const promesse = chaineRequetesInformations
        .then(async () => {
          const infos = obtenirInformationsStructure(id);
          const erreurs = erreursInformationsStructures.get(id) || {};
          let auMoinsUneErreur = false;
          let messagePauseGAIA = "";
          const nom = String(structure.label).toLocaleUpperCase("fr");

          say(
            texteModele(
              CONFIG_EXPORT.textesPanneau.modeleStatutChargementStructure,
              {
                structure: structure.label,
              },
            ),
          );
          afficherStructures();
          mettreAJourValidationStructure();

          const enregistrerEtat = () => {
            informationsStructures.set(id, infos);
            erreursInformationsStructures.set(id, erreurs);
            afficherStructures();
            mettreAJourValidationStructure();
          };

          const executerTache = async (cle, action) => {
            try {
              await action();
              delete erreurs[cle];
            } catch (erreur) {
              erreurs[cle] = erreur.message || String(erreur);
              auMoinsUneErreur = true;
              if (
                String(erreur?.message || erreur).includes("429") ||
                String(erreur?.message || erreur).includes("Pause GAIA")
              ) {
                messagePauseGAIA =
                  erreur.message ||
                  CONFIG_EXPORT.textesMessages.messagePauseFiche;
              }
              if (erreur?.code !== "GAIA_REFRESH_REQUIRED" && cle === "fiche") {
                console.warn(
                  texteModele(
                    CONFIG_EXPORT.textesMessages.erreurFicheStructure,
                    { id },
                  ),
                  erreur,
                );
              } else if (erreur?.code !== "GAIA_REFRESH_REQUIRED") {
                console.warn(
                  texteModele(
                    CONFIG_EXPORT.textesMessages.erreurCompteurStructure,
                    {
                      type: cle.toUpperCase(),
                      id,
                    },
                  ),
                  erreur,
                );
              }
            } finally {
              // Actualisation indépendante : une réponse ne doit pas attendre
              // les deux autres pour remplir sa cellule.
              enregistrerEtat();
            }
          };

          const taches = [];

          if (!infos.ficheChargee) {
            taches.push(
              executerTache("fiche", async () => {
                const detail = await requeteInformationStructure(
                  CONFIG_EXPORT.parametresGAIA.urlDetailStructure +
                    encodeURIComponent(id),
                );
                const type = String(detail?.tysCd || "")
                  .trim()
                  .toUpperCase();
                const etaitInconnue = !typesStructuresParId.has(id);
                if (type) {
                  typesStructuresParId.set(id, type);
                  ajouterTypeDecouvert(type, etaitInconnue);
                  if (
                    etaitInconnue &&
                    structureSelectionnee &&
                    String(structureSelectionnee.id) === id
                  ) {
                    placerStructureDansTableauPrincipal(id);
                  }
                }
                infos.type = type || typesStructuresParId.get(id) || "";
                infos.dateFermeture = detail?.dateFermeture || "";
                infos.email = String(detail?.email || "").trim();
                infos.ficheChargee = true;
              }),
            );
          }

          for (const type of ["RAT", "ADH"]) {
            const cle = type.toLowerCase();
            if (Number.isFinite(infos[cle])) continue;

            taches.push(
              executerTache(cle, async () => {
                const resultat = await requeteInformationStructure(
                  SEARCH + "0",
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      facets: {
                        [`FCT_CONTACT_NOM_STRUCTURE_${type}`]: nom,
                      },
                      criteria: { query: " " },
                      group: "",
                    }),
                  },
                );

                const total = Number(resultat?.totalCount);
                if (!Number.isFinite(total)) {
                  throw new Error(
                    texteModele(
                      CONFIG_EXPORT.textesMessages.erreurCompteurAbsent,
                      {
                        type,
                      },
                    ),
                  );
                }
                infos[cle] = total;
              }),
            );
          }

          await Promise.all(taches);
          enregistrerEtat();

          if (messagePauseGAIA) {
            say(messagePauseGAIA);
          } else if (auMoinsUneErreur) {
            say(
              texteModele(
                CONFIG_EXPORT.textesPanneau.modeleStatutStructurePartielle,
                {
                  structure: structure.label,
                },
              ),
            );
          } else {
            say(
              texteModele(
                CONFIG_EXPORT.textesPanneau.modeleStatutStructureChargee,
                {
                  structure: structure.label,
                },
              ),
            );
          }
        })
        .finally(() => {
          informationsStructuresEnCours.delete(id);
          afficherStructures();
          mettreAJourValidationStructure();
        });

      informationsStructuresEnCours.set(id, promesse);
      chaineRequetesInformations = promesse.catch(() => {});
      afficherStructures();
      mettreAJourValidationStructure();
      return promesse;
    }

    function creerLigneStructure(item, avecInfosLigne = true) {
      const id = String(item.id);
      const accessible = idsStructuresAutorisees.has(id);
      const selectionnee =
        structureSelectionnee && String(structureSelectionnee.id) === id;
      const ligne = document.createElement("tr");
      ligne.dataset.structureId = id;
      ligne.tabIndex = 0;
      ligne.setAttribute("role", "button");
      ligne.setAttribute("aria-pressed", selectionnee ? "true" : "false");
      ligne.title = `${
        accessible
          ? CONFIG_EXPORT.textesPanneau.modeleTitreStructureAccessible
          : CONFIG_EXPORT.textesPanneau.modeleTitreStructureNonAccessible
      } — ${
        avecInfosLigne
          ? CONFIG_EXPORT.textesPanneau.aideLigneStructureConnue
          : CONFIG_EXPORT.textesPanneau.aideLigneStructureInconnue
      }`;
      ligne.style.cssText = `cursor:pointer;background:${selectionnee ? CONFIG_EXPORT.couleurs.fondLigneSelectionnee : accessible ? CONFIG_EXPORT.couleurs.fondULAccessible : CONFIG_EXPORT.couleurs.fondULNonAccessible};`;

      const typeConnu = typesStructuresParId.get(id);
      const infos = informationsStructures.get(id);
      const chargementEnCours = informationsStructuresEnCours.has(id);
      const erreurFiche = erreursInformationsStructures.get(id)?.fiche;
      const fermeture = infos?.ficheChargee
        ? formaterDateFermeture(infos.dateFermeture)
        : chargementEnCours
          ? CONFIG_EXPORT.textesPanneau.valeurChargement
          : erreurFiche
            ? CONFIG_EXPORT.textesPanneau.valeurErreur
            : "";
      const valeurs = avecInfosLigne
        ? [
            typeConnu ||
              (chargementEnCours
                ? CONFIG_EXPORT.textesPanneau.valeurChargement
                : CONFIG_EXPORT.textesPanneau.valeurInconnue),
            item.label,
            id,
            effectifAffiche(id, "RAT"),
            effectifAffiche(id, "ADH"),
            fermeture,
          ]
        : [item.label, id];

      valeurs.forEach((valeur, index) => {
        const td = document.createElement("td");
        td.textContent = String(valeur);
        td.style.cssText = `border:${CONFIG_EXPORT.dimensions.structure.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureCelluleStructure};padding:${CONFIG_EXPORT.dimensions.structure.paddingCelluleTableau};vertical-align:middle;overflow-wrap:anywhere;`;
        if (avecInfosLigne && (index === 0 || index === 2 || index >= 3)) {
          td.style.textAlign = "center";
        }
        if (avecInfosLigne && index === 3) {
          td.style.fontWeight =
            CONFIG_EXPORT.dimensions.typographie.poidsAccentue;
        }
        if (avecInfosLigne && index === 2) {
          td.style.fontVariantNumeric = "tabular-nums";
        }
        if (avecInfosLigne && index === 5 && infos?.dateFermeture) {
          if (dateFermetureDepassee(infos.dateFermeture)) {
            td.style.color = CONFIG_EXPORT.couleurs.texteStructureFermee;
            td.style.fontWeight =
              CONFIG_EXPORT.dimensions.typographie.poidsAccentue;
            td.style.backgroundColor =
              CONFIG_EXPORT.couleurs.fondStructureFermee;
            ligne.title +=
              CONFIG_EXPORT.textesPanneau.suffixeStructureFermee + fermeture;
          }
        }
        ligne.appendChild(td);
      });

      const choisirLigne = () => {
        structureSelectionnee = item;
        afficherStructures();
        mettreAJourValidationStructure();
        void chargerInformationsStructure(item);
      };

      ligne.addEventListener("click", choisirLigne);
      ligne.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          choisirLigne();
        }
      });

      return ligne;
    }

    function creerTableauStructures(
      structuresDeLaPage,
      avecFiltreType,
      messageVide,
    ) {
      const tableau = document.createElement("table");
      tableau.style.cssText = `width:${CONFIG_EXPORT.dimensions.structure.largeurTableau};border-collapse:collapse;table-layout:fixed;font-size:${CONFIG_EXPORT.dimensions.structure.tailleTableau};`;

      const thead = document.createElement("thead");
      const ligneEntete = document.createElement("tr");
      const libellesEntetes = avecFiltreType
        ? [
            CONFIG_EXPORT.textesPanneau.colonneTypeStructure,
            CONFIG_EXPORT.textesPanneau.colonneNomStructure,
            CONFIG_EXPORT.textesPanneau.colonneIdStructure,
            CONFIG_EXPORT.textesPanneau.colonneBenevolesRAT,
            CONFIG_EXPORT.textesPanneau.colonneAdherentsADH,
            CONFIG_EXPORT.textesPanneau.colonneDateFermeture,
          ]
        : [
            CONFIG_EXPORT.textesPanneau.colonneNomStructure,
            CONFIG_EXPORT.textesPanneau.colonneIdStructure,
          ];
      const largeursEntetes = avecFiltreType
        ? CONFIG_EXPORT.dimensions.structure.largeursColonnesTableau
        : CONFIG_EXPORT.dimensions.structure.largeursColonnesTableauInconnu;
      const entetes = libellesEntetes.map((libelle, index) => [
        libelle,
        largeursEntetes[index],
      ]);

      entetes.forEach(([libelle, largeur], index) => {
        const th = document.createElement("th");
        th.style.cssText = `position:${CONFIG_EXPORT.dimensions.structure.positionEntete};top:${CONFIG_EXPORT.dimensions.structure.positionEnteteHaut};z-index:${CONFIG_EXPORT.dimensions.structure.zIndexEntete};background:${CONFIG_EXPORT.couleurs.fondEnteteStructures};border:${CONFIG_EXPORT.dimensions.structure.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureBarreTitre};padding:${CONFIG_EXPORT.dimensions.structure.paddingEnteteTableau};text-align:left;overflow-wrap:anywhere;width:${largeur};`;

        if (avecFiltreType && index === 0) {
          const contenuEntete = document.createElement("div");
          contenuEntete.style.cssText = `display:${CONFIG_EXPORT.dimensions.filtreType.dispositionEntete};align-items:${CONFIG_EXPORT.dimensions.filtreType.alignementEntete};justify-content:${CONFIG_EXPORT.dimensions.filtreType.justificationEntete};gap:${CONFIG_EXPORT.dimensions.filtreType.espacementEntete};`;

          const libelleType = document.createElement("span");
          libelleType.textContent = libelle;
          contenuEntete.appendChild(libelleType);

          const boutonFiltreType = document.createElement("button");
          boutonFiltreType.type = "button";
          boutonFiltreType.id = "gaia-type-filter-button";
          boutonFiltreType.textContent =
            CONFIG_EXPORT.textesPanneau.texteBoutonFiltreType;
          boutonFiltreType.title =
            CONFIG_EXPORT.textesPanneau.aideOuvrirFiltreType;
          boutonFiltreType.style.cssText = `flex:${CONFIG_EXPORT.dimensions.filtreType.flexBoutonEntete};width:${CONFIG_EXPORT.dimensions.filtreType.largeurBoutonEntete};height:${CONFIG_EXPORT.dimensions.filtreType.hauteurBoutonEntete};padding:${CONFIG_EXPORT.dimensions.filtreType.paddingBoutonEntete};font-size:${CONFIG_EXPORT.dimensions.filtreType.tailleBoutonEntete};border:${CONFIG_EXPORT.dimensions.filtreType.epaisseurBordureMenu} ${CONFIG_EXPORT.dimensions.filtreType.modeleBordureMenu} ${CONFIG_EXPORT.couleurs.bordureFiltreType};border-radius:${CONFIG_EXPORT.dimensions.filtreType.rayonBoutonEntete};color:${CONFIG_EXPORT.couleurs.texteBoutonFiltreType};cursor:${CONFIG_EXPORT.dimensions.filtreType.curseurOption};`;
          boutonFiltreType.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            boutonFiltreTypeActuel = boutonFiltreType;
            if (menuFiltreType.style.display === "none") {
              actualiserMenuFiltreType();
              menuFiltreType.style.display = "block";
              actualiserBoutonFiltreType(boutonFiltreType);
              positionnerMenuFiltreType();
            } else {
              menuFiltreType.style.display = "none";
              actualiserBoutonFiltreType(boutonFiltreType);
            }
          });
          boutonFiltreTypeActuel = boutonFiltreType;
          actualiserBoutonFiltreType(boutonFiltreType);
          contenuEntete.appendChild(boutonFiltreType);
          th.appendChild(contenuEntete);
        } else {
          th.textContent = libelle;
        }

        ligneEntete.appendChild(th);
      });

      thead.appendChild(ligneEntete);
      tableau.appendChild(thead);

      const tbody = document.createElement("tbody");
      if (!structuresDeLaPage.length) {
        const ligneVide = document.createElement("tr");
        const celluleVide = document.createElement("td");
        celluleVide.colSpan = entetes.length;
        celluleVide.textContent = messageVide;
        celluleVide.style.cssText = `padding:${CONFIG_EXPORT.dimensions.structure.paddingCelluleTableau};text-align:center;color:${CONFIG_EXPORT.couleurs.texteCompteurStructures};`;
        ligneVide.appendChild(celluleVide);
        tbody.appendChild(ligneVide);
      } else {
        structuresDeLaPage.forEach((item) => {
          tbody.appendChild(creerLigneStructure(item, avecFiltreType));
        });
      }

      tableau.appendChild(tbody);
      return tableau;
    }

    function afficherStructures() {
      // Le tableau principal ne contient que les structures dont le type est connu.
      // Le second tableau contient uniquement les structures dont le type reste ?.
      const structuresTriees = structuresConnuesFiltrees();
      const structuresInconnuesTriees = structuresInconnuesFiltrees();

      const totalStructures = structuresTriees.length;
      const totalStructuresInconnues = structuresInconnuesTriees.length;
      const nombrePages = Math.max(
        1,
        Math.ceil(totalStructures / structuresParPage),
      );
      const nombrePagesInconnues = Math.max(
        1,
        Math.ceil(totalStructuresInconnues / structuresParPage),
      );

      pageStructures = Math.max(1, Math.min(pageStructures, nombrePages));
      pageStructuresInconnues = Math.max(
        1,
        Math.min(pageStructuresInconnues, nombrePagesInconnues),
      );

      const debut = totalStructures
        ? (pageStructures - 1) * structuresParPage
        : 0;
      const fin = Math.min(debut + structuresParPage, totalStructures);
      const structuresDeLaPage = structuresTriees.slice(debut, fin);

      const debutInconnues = totalStructuresInconnues
        ? (pageStructuresInconnues - 1) * structuresParPage
        : 0;
      const finInconnues = Math.min(
        debutInconnues + structuresParPage,
        totalStructuresInconnues,
      );
      const structuresInconnuesDeLaPage = structuresInconnuesTriees.slice(
        debutInconnues,
        finInconnues,
      );

      compteurStructures.textContent = totalStructures
        ? texteModele(CONFIG_EXPORT.textesPanneau.modeleCompteurStructures, {
            nombre: totalStructures,
            libelleStructures:
              totalStructures > 1
                ? CONFIG_EXPORT.textesPanneau.libelleStructureTypeConnuPluriel
                : CONFIG_EXPORT.textesPanneau
                    .libelleStructureTypeConnuSingulier,
            debut: debut + 1,
            fin,
            total: totalStructures,
          })
        : CONFIG_EXPORT.textesPanneau.modeleAucuneStructureConnue;

      compteurStructuresInconnues.textContent = totalStructuresInconnues
        ? texteModele(
            CONFIG_EXPORT.textesPanneau.modeleCompteurStructuresInconnues,
            {
              nombre: totalStructuresInconnues,
              debut: debutInconnues + 1,
              fin: finInconnues,
              total: totalStructuresInconnues,
            },
          )
        : CONFIG_EXPORT.textesPanneau.modeleAucuneStructureInconnue;

      paginationBox.style.display = nombrePages > 1 ? "flex" : "none";
      boutonPagePrecedente.disabled = pageStructures <= 1;
      boutonPageSuivante.disabled = pageStructures >= nombrePages;
      informationPage.textContent = texteModele(
        CONFIG_EXPORT.textesPanneau.modelePage,
        { page: pageStructures, total: nombrePages },
      );

      paginationInconnuesBox.style.display =
        nombrePagesInconnues > 1 ? "flex" : "none";
      boutonPagePrecedenteInconnues.disabled = pageStructuresInconnues <= 1;
      boutonPageSuivanteInconnues.disabled =
        pageStructuresInconnues >= nombrePagesInconnues;
      informationPageInconnues.textContent = texteModele(
        CONFIG_EXPORT.textesPanneau.modelePage,
        { page: pageStructuresInconnues, total: nombrePagesInconnues },
      );

      listeUL.innerHTML = "";
      listeUL.appendChild(
        creerTableauStructures(
          structuresDeLaPage,
          true,
          CONFIG_EXPORT.textesPanneau.modeleAucuneStructureConnue,
        ),
      );

      listeStructuresInconnues.innerHTML = "";
      listeStructuresInconnues.appendChild(
        creerTableauStructures(
          structuresInconnuesDeLaPage,
          false,
          CONFIG_EXPORT.textesPanneau.modeleAucuneStructureInconnue,
        ),
      );

      if (structureARepererApresAffichage) {
        const ligneAAfficher = listeUL.querySelector(
          `tr[data-structure-id="${structureARepererApresAffichage}"]`,
        );
        if (ligneAAfficher) {
          ligneAAfficher.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
          ligneAAfficher.focus({ preventScroll: true });
        }
        structureARepererApresAffichage = null;
      }

      if (menuFiltreType.style.display !== "none") {
        positionnerMenuFiltreType();
      }
    }

    // La croix ferme explicitement le menu de filtre, sans toucher aux choix.
    boutonFermerMenuFiltreType.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      menuFiltreType.style.display = "none";
      actualiserBoutonFiltreType(boutonFiltreTypeActuel);
    });

    // Le menu reste ouvert lors du choix multiple ; un clic ailleurs dans le
    // panneau le referme sans modifier les filtres sélectionnés.
    panel.addEventListener("click", (event) => {
      if (
        menuFiltreType.style.display !== "none" &&
        !menuFiltreType.contains(event.target) &&
        !boutonFiltreTypeActuel?.contains(event.target)
      ) {
        menuFiltreType.style.display = "none";
        actualiserBoutonFiltreType(boutonFiltreTypeActuel);
      }
    });

    boutonToutCocherTypes.addEventListener("click", () => {
      typesDisponibles.forEach((type) => typesSelectionnes.add(type));
      modifierFiltresStructuresConnues();
      actualiserMenuFiltreType();
    });

    boutonToutDecocherTypes.addEventListener("click", () => {
      typesSelectionnes.clear();
      modifierFiltresStructuresConnues();
      actualiserMenuFiltreType();
    });

    boutonPagePrecedente.addEventListener("click", () => {
      if (pageStructures > 1) {
        pageStructures--;
        afficherStructures();
      }
    });

    boutonPageSuivante.addEventListener("click", () => {
      pageStructures++;
      afficherStructures();
    });

    boutonPagePrecedenteInconnues.addEventListener("click", () => {
      if (pageStructuresInconnues > 1) {
        pageStructuresInconnues--;
        afficherStructures();
      }
    });

    boutonPageSuivanteInconnues.addEventListener("click", () => {
      pageStructuresInconnues++;
      afficherStructures();
    });

    function modifierFiltresStructuresConnues() {
      // La recherche et le filtre par type du tableau principal sont indépendants
      // de la recherche du tableau des structures encore à identifier.
      pageStructures = 1;
      afficherStructures();
      mettreAJourValidationStructure();
    }

    function modifierFiltresStructuresInconnues() {
      // La recherche du tableau inférieur ne modifie pas le tableau principal.
      pageStructuresInconnues = 1;
      afficherStructures();
    }

    rechercheStructuresConnues.addEventListener(
      "input",
      modifierFiltresStructuresConnues,
    );
    rechercheStructuresInconnues.addEventListener(
      "input",
      modifierFiltresStructuresInconnues,
    );
    actualiserMenuFiltreType();
    afficherStructures();
    say(
      texteModele(CONFIG_EXPORT.textesMessages.statutStructuresChargees, {
        nombre: structuresParPage,
      }),
    );

    let cancelChoice;

    selectedUL = await new Promise((resolve) => {
      let finished = false;

      const finish = (value) => {
        if (finished) return;
        finished = true;
        resolveULChoice = null;
        boutonValiderStructure.onclick = null;
        boutonAnnulerStructure.onclick = null;
        if (cancelChoice) cancel.onclick = cancelChoice;
        resolve(value);
      };

      resolveULChoice = () => finish(null);

      boutonValiderStructure.onclick = () => {
        if (!structureSelectionnee) return;
        const id = String(structureSelectionnee.id);
        if (informationsStructuresEnCours.has(id)) return;
        finish(structureSelectionnee);
      };

      boutonAnnulerStructure.onclick = () => {
        cancelled = true;
        say(CONFIG_EXPORT.textesMessages.selectionAnnulee);
        finish(null);
        panel.remove();
      };

      cancelChoice = () => {
        cancelled = true;
        say(CONFIG_EXPORT.textesMessages.selectionAnnulee);
        finish(null);
        panel.remove();
      };
    });

    if (!selectedUL || cancelled || !document.body.contains(panel)) {
      return;
    }

    // Le filtre GAIA attend le libellé de la structure, en minuscules.
    NOM_UL = selectedUL.label.toLocaleLowerCase("fr");
    ID_UL = String(selectedUL.id);

    const informationsStructureSelectionnee =
      informationsStructures.get(String(ID_UL)) || {};
    structurePourExcel = {
      nom: selectedUL.label,
      id: ID_UL,
      codePostalVille: codePostalVilleStructuresParId.get(String(ID_UL)) || "",
      email: informationsStructureSelectionnee.email || "",
      rat: informationsStructureSelectionnee.rat,
      adh: informationsStructureSelectionnee.adh,
    };

    NOM_UL_AFFICHAGE =
      selectedUL.label.charAt(0).toLocaleUpperCase("fr") +
      selectedUL.label.slice(1).toLocaleLowerCase("fr");

    structureName.textContent = `${CONFIG_EXPORT.textesPanneau.libelleStructure} : ${selectedUL.label} (ID : ${ID_UL})`;
    selectorBox.style.display = "none";
    boutonsSelectionStructure.style.display = "none";

    // Le tableau des structures n'étant plus affiché, le panneau reprend une
    // largeur adaptée à l'étape groupes/actions. La restauration après réduction
    // conserve cette largeur plus compacte.
    panel.style.width = CONFIG_EXPORT.dimensions.panneau.largeurApresSelection;
    panelDimensionsInitiales.width = panel.style.width;
    if (panel.style.left) {
      const rect = panel.getBoundingClientRect();
      const left = Math.max(
        0,
        Math.min(rect.left, window.innerWidth - rect.width),
      );
      panel.style.left = `${left}px`;
    }
    panel.style.height = CONFIG_EXPORT.dimensions.panneau.hauteur;
    cancel.style.display = "block";

    panel.querySelector("#gaia-group-selector").style.display = "block";
    say(CONFIG_EXPORT.textesPanneau.chargementGroupes);
    afficherStatutDansZoneBasse("groupe");

    // Le libellé de groupe en attente est masqué dans l'en-tête fixe ;
    // seul le titre du sélecteur indique l'action attendue.
    const groupNameEnAttente = panel.querySelector("#gaia-group-name");
    if (groupNameEnAttente) {
      groupNameEnAttente.style.display =
        CONFIG_EXPORT.dimensions.identificationPanneau.affichageGroupeAvantSelection;
    }

    // La sélection des structures peut avoir laissé le panneau défilé.
    // Revenir en haut avant d'afficher le titre du choix des groupes.
    // Le pied de page étant maintenant dans le contenu défilant, il ne masque
    // plus ce titre depuis la zone supérieure fixe.
    panelContent.scrollTop = 0;

    // =====================================================
    // RÉCUPÉRATION DES GROUPES D'ACTIONS DE L'UL
    // =====================================================

    // Recherche initiale : conserver le fonctionnement historique des UL.

    let initial = await json(SEARCH + "0", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        facets: {
          FCT_CONTACT_NOM_STRUCTURE_RAT: NOM_UL,
        },
        criteria: {
          query: " ",
        },
        group: "",
      }),
    });

    // La sélection des bénévoles repose exclusivement sur le rattachement administratif RAT.
    // Aucun remplacement ou complément par ADH, SAL ou ACT n'est autorisé.

    // L'arbre de création constitue le référentiel des groupes/actions réellement
    // proposés à la structure. Les facettes restent conservées pour le diagnostic.
    arbreActionsPourExcel = await json(
      CONFIG_EXPORT.parametresGAIA.urlArbreActions + encodeURIComponent(ID_UL),
      { method: "GET", headers: { Accept: "application/json" } },
    );
    if (!Array.isArray(arbreActionsPourExcel)) {
      throw new Error(CONFIG_EXPORT.textesMessages.chargementArbreInvalide);
    }
    const groupesArbre = new Map(
      arbreActionsPourExcel
        .filter((g) => g && String(g.label || "").trim())
        .map((g) => [
          String(g.label).trim(),
          Array.isArray(g.children) ? g.children : [],
        ]),
    );

    // Récupération des groupes et de leurs effectifs issus des facettes GAIA.
    const facetGroupes = (initial.facets || []).find(
      (f) => f.FCT_CONTACT_NOM_GROUPE_ACTIONS,
    );

    const groupesDisponibles =
      facetGroupes?.FCT_CONTACT_NOM_GROUPE_ACTIONS || [];

    const groupesGAIABruts = [];
    groupesDisponibles.forEach((item) => {
      Object.entries(item).forEach(([name, count]) => {
        const effectif = Number(count) || 0;
        if (effectif > 0) groupesGAIABruts.push({ name, count: effectif });
      });
    });

    // Le référentiel de création de la structure est la référence pour les
    // groupes proposés. Tous ses groupes sont affichés, même avec un effectif nul.
    // Les groupes remontés par les facettes mais absents de l'arbre restent visibles
    // dans Informations GAIA comme écarts du référentiel, sans être proposés.
    const effectifsGroupesGAIA = new Map(
      groupesGAIABruts.map((g) => [g.name, g.count]),
    );
    const groupesReferentiel = [...groupesArbre.keys()].map((name) => ({
      name,
      count: effectifsGroupesGAIA.get(name) || 0,
    }));
    groupesReferentiel.sort(
      (a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr"),
    );

    const nomsGroupesReferentiel = new Set(
      groupesReferentiel.map((g) => g.name),
    );
    groupesPourExcel = [
      ...groupesReferentiel,
      ...groupesGAIABruts.filter((g) => !nomsGroupesReferentiel.has(g.name)),
    ].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr"));
    const groupes = groupesReferentiel;

    // Instantané des dix actions les plus représentées par groupe selon les
    // facettes GAIA. Ce relevé est distinct de la liste exhaustive de l'arbre.
    for (const groupe of groupesPourExcel) {
      try {
        const resultatGroupe = await json(SEARCH + "0", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            facets: {
              FCT_CONTACT_NOM_STRUCTURE_RAT: NOM_UL,
              FCT_CONTACT_NOM_GROUPE_ACTIONS: groupe.name,
            },
            criteria: { query: " " },
            group: "",
          }),
        });
        const facetteActions = (resultatGroupe.facets || []).find(
          (f) => f.FCT_CONTACT_NOM_ACTIONS,
        );
        const liste = [];
        for (const item of facetteActions?.FCT_CONTACT_NOM_ACTIONS || []) {
          for (const [name, count] of Object.entries(item || {})) {
            liste.push({ name, count: Number(count) || 0 });
          }
        }
        actionsGAIAParGroupe[groupe.name] = liste
          .sort(
            (a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr"),
          )
          .slice(0, 10);
      } catch {
        actionsGAIAParGroupe[groupe.name] = [];
        console.warn(
          "Données de répartition des actions non récupérées pour un groupe.",
        );
      }
    }

    if (groupes.length === 0) {
      throw new Error(CONFIG_EXPORT.textesMessages.aucunGroupeAvecBenevoles);
    }

    // =====================================================
    // AFFICHAGE ET SÉLECTION D'UN GROUPE
    // =====================================================

    groupsBox.innerHTML = "";

    groupes.forEach((item) => {
      const bouton = document.createElement("button");

      bouton.type = "button";
      bouton.title = CONFIG_EXPORT.textesPanneau.aideChoixGroupe;
      bouton.textContent = `${item.name} (${item.count} ${CONFIG_EXPORT.textesPanneau.libelleBenevoles})`;

      bouton.style.cssText = `
        display:block;
        width:${CONFIG_EXPORT.dimensions.groupe.largeurBouton};
        padding:${CONFIG_EXPORT.dimensions.groupe.paddingBouton};
        margin-bottom:${CONFIG_EXPORT.dimensions.groupe.margeBouton};
        border:${CONFIG_EXPORT.dimensions.groupe.epaisseurBordure} solid ${CONFIG_EXPORT.couleurs.bordureListeActions};
        border-radius:${CONFIG_EXPORT.dimensions.groupe.rayonBouton};
        background:${CONFIG_EXPORT.couleurs.fondAutreActionPanneau};
        color:${CONFIG_EXPORT.couleurs.textePanneau};
        text-align:left;
        cursor:pointer;
        font-size:${CONFIG_EXPORT.dimensions.groupe.tailleBouton};
      `;

      bouton.onclick = () => {
        groupsBox.querySelectorAll("button").forEach((b) => {
          b.style.background = CONFIG_EXPORT.couleurs.fondAutreActionPanneau;
          b.style.fontWeight = CONFIG_EXPORT.dimensions.typographie.poidsNormal;
        });

        bouton.style.background =
          CONFIG_EXPORT.couleurs.fondActionChoisiePanneau;
        bouton.style.fontWeight =
          CONFIG_EXPORT.dimensions.typographie.poidsAccentue;

        finishGroupChoice(item);
      };

      groupsBox.appendChild(bouton);
    });

    say(CONFIG_EXPORT.textesMessages.selectionnerGroupe);
    afficherStatutDansZoneBasse("groupe");

    // Attente du choix d'un groupe
    const selectedGroup = await new Promise((resolve) => {
      let finished = false;

      const finish = (value) => {
        if (finished) return;

        finished = true;
        resolveGroupChoice = null;
        finishGroupChoice = null;
        resolve(value);
      };

      finishGroupChoice = finish;
      resolveGroupChoice = () => finish(null);

      cancel.onclick = () => {
        cancelled = true;
        say(CONFIG_EXPORT.textesMessages.annulationDemandee);
        finish(null);

        panel.remove();
      };
    });

    if (!selectedGroup || cancelled || !document.body.contains(panel)) {
      return;
    }

    // Mémoriser le groupe choisi et rendre son chargement réexécutable
    // après une reconnexion, sans fermer ni recréer le panneau.
    const groupeSelectionnePourRelance = selectedGroup;
    relancerChargementActions = async () => {
      const selectedGroup = groupeSelectionnePourRelance;
      // Groupe choisi
      GROUPE_ACTIONS = selectedGroup.name;

      // Conserver le titre général
      panel.querySelector("#gaia-panel-title").textContent =
        CONFIG_EXPORT.textesPanneau.titreExport;

      // Afficher le groupe sous la structure
      let groupName = panel.querySelector("#gaia-group-name");

      if (!groupName) {
        groupName = document.createElement("div");
        groupName.id = "gaia-group-name";

        const structureName = panel.querySelector("#gaia-structure-name");

        structureName.insertAdjacentElement("afterend", groupName);
      }

      groupName.textContent = "";

      const libelle = document.createTextNode(
        `${CONFIG_EXPORT.textesPanneau.libelleGroupe} : `,
      );
      groupName.appendChild(libelle);

      const nomGroupe = document.createElement("span");
      nomGroupe.textContent = GROUPE_ACTIONS;
      groupName.appendChild(nomGroupe);

      groupName.style.cssText = `display:${CONFIG_EXPORT.dimensions.identificationPanneau.affichageGroupeApresSelection};font-size:${CONFIG_EXPORT.dimensions.identificationPanneau.tailleTexte};margin-bottom:${CONFIG_EXPORT.dimensions.groupe.margeNomGroupe}`;

      // Passage à la sélection des actions.
      // Retirer d'abord le statut de la zone fixe, avant d'afficher le titre.
      panel.querySelector("#gaia-group-selector").style.display = "none";
      panel.querySelector("#gaia-action-selector").style.display = "block";
      say(
        `${CONFIG_EXPORT.textesMessages.chargementActionsGroupe} ${GROUPE_ACTIONS}`,
      );
      afficherStatutDansZoneBasse("actions");
      panelContent.scrollTop = panelContent.scrollHeight;

      // =====================================================
      // RÉCUPÉRATION DES ACTIONS DU GROUPE CHOISI
      // =====================================================

      // L’arbre de création fournit la liste complète des actions proposées
      // pour la structure, contrairement aux facettes de contact/search qui
      // peuvent être limitées aux actions les plus représentées.
      const groupeDansArbre = arbreActionsPourExcel.find(
        (item) =>
          String(item?.label || "").trim() ===
          String(GROUPE_ACTIONS || "").trim(),
      );

      let nomsActions = Array.isArray(groupeDansArbre?.children)
        ? groupeDansArbre.children
            .map((action) => String(action?.label || "").trim())
            .filter(Boolean)
        : [];

      // Aucun repli sur les facettes : seuls les groupes et actions de l'arbre
      // de création de la structure peuvent être proposés dans le panneau.

      // Éliminer les éventuels doublons de libellés.
      nomsActions = [...new Set(nomsActions)];

      // L’arbre fournit les libellés, mais pas les effectifs. Interroger
      // contact/search avec les trois filtres pour obtenir le total exact de
      // chaque action, sans parcourir les fiches individuelles.
      const names = [];

      for (
        let indexAction = 0;
        indexAction < nomsActions.length;
        indexAction++
      ) {
        const name = nomsActions[indexAction];
        say(
          `${CONFIG_EXPORT.textesMessages.chargementActionsGroupe} ${GROUPE_ACTIONS}\n` +
            `${CONFIG_EXPORT.textesMessages.calculEffectifsActions} ${indexAction + 1} / ${nomsActions.length} — ${name}`,
        );

        const resultat = await json(SEARCH + "0", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            facets: {
              FCT_CONTACT_NOM_STRUCTURE_RAT: NOM_UL,
              FCT_CONTACT_NOM_GROUPE_ACTIONS: GROUPE_ACTIONS,
              FCT_CONTACT_NOM_ACTIONS: name,
            },
            criteria: {
              query: " ",
            },
            group: "",
          }),
        });

        names.push({
          name,
          count: Number(resultat.totalCount) || 0,
        });
      }

      if (!names.length) {
        throw new Error(
          `${CONFIG_EXPORT.textesMessages.aucuneActionPourUL} ${NOM_UL_AFFICHAGE} ` +
            `${CONFIG_EXPORT.textesMessages.etGroupeActions} « ${GROUPE_ACTIONS} ».`,
        );
      }

      // Toutes les actions du référentiel sont conservées, y compris celles
      // dont l'effectif est nul. Le panneau les classe par effectif décroissant.
      names.sort(
        (a, b) =>
          (Number(b.count) || 0) - (Number(a.count) || 0) ||
          a.name.localeCompare(b.name, "fr"),
      );

      actionsBox.innerHTML = "";

      names.forEach((item) => {
        const label = document.createElement("label");

        Object.assign(label.style, {
          display: "block",
          padding: CONFIG_EXPORT.dimensions.actions.paddingEtiquetteAction,
          cursor: "pointer",
        });

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.value = item.name;
        checkbox.style.marginRight =
          CONFIG_EXPORT.dimensions.actions.margeCaseAction;

        label.title = CONFIG_EXPORT.textesPanneau.aideCaseAction;
        label.appendChild(checkbox);

        label.appendChild(
          document.createTextNode(`${item.name} (${item.count})`),
        );

        actionsBox.appendChild(label);
      });

      updateSelection();
      start.style.display = "block";
      say(`${names.length} ${CONFIG_EXPORT.textesMessages.actionsDisponibles}`);
      afficherStatutDansZoneBasse("actions");
    };
    await relancerChargementActions();
  } catch (e) {
    afficherStatutDansZoneBasse("autres");
    status.style.display =
      CONFIG_EXPORT.dimensions.statut.affichageDansAutresEtapes;
    const diagnostic = e?.diagnosticGAIA ? `\\n\\n${e.diagnosticGAIA}` : "";
    if (e?.code === "GAIA_REFRESH_REQUIRED") {
      afficherAlerteActualisation();
      say(
        CONFIG_EXPORT.textesMessages.connexionNecessiteActualisation +
          diagnostic,
      );
    } else if (e.message === "Failed to fetch") {
      connexionGAIANecessiteActualisation = true;
      afficherAlerteActualisation();
      say(CONFIG_EXPORT.textesMessages.connexionInterrompue + diagnostic);
    } else {
      say(CONFIG_EXPORT.textesMessages.erreurPrefixe + e.message + diagnostic);
    }

    start.disabled = true;
    if (selectedUL && document.body.contains(panel)) {
      cancel.style.display = "block";
    }
    return;
  }

  cancel.onclick = () => {
    cancelled = true;
    say(CONFIG_EXPORT.textesMessages.annulationDemandee);

    panel.remove();
  };

  // =====================================================
  // EXTRACTION DES DONNÉES
  // =====================================================

  start.onclick = async () => {
    if (connexionGAIANecessiteActualisation) {
      afficherAlerteActualisation();
      return;
    }
    const chosen = selectedActions();

    if (!chosen.length) {
      afficherStatutDansZoneBasse("autres");
      say(CONFIG_EXPORT.textesMessages.selectionnerAuMoinsUneAction);
      return;
    }

    cancelled = false;

    // Le statut et la progression restent dans la zone basse fixe pendant l'export.
    afficherStatutDansZoneBasse("autres");

    lockInterface(true);
    setProgress(0);

    cancel.onclick = () => {
      cancelled = true;
      say(CONFIG_EXPORT.textesMessages.annulationDemandee);
      panel.remove();
    };

    compteurRequetesEnReprise = 0;
    journalErreursExport = [];
    afficherCompteurReprises();
    const volunteersById = new Map();
    const trainings = [];
    const volunteersWithTraining = new Set();
    const actionCounts = {};

    try {
      say(CONFIG_EXPORT.textesMessages.preparationExport);

      if (cancelled) {
        throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
      }
      // ---------------------------------------------------
      // Chargement du logo
      // ---------------------------------------------------

      let logoData = null;

      try {
        say(CONFIG_EXPORT.textesMessages.chargementLogo);
        logoData = await loadLogoDataUrl();
      } catch {
        logoData = null;
      }

      if (cancelled) {
        throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
      }

      // ---------------------------------------------------
      // Récupération des listes par action
      // ---------------------------------------------------

      for (let i = 0; i < chosen.length; i++) {
        if (cancelled) {
          throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
        }

        const action = chosen[i];

        let skip = 0;
        let total = 0;
        let actionCount = 0;

        say(
          `${CONFIG_EXPORT.textesMessages.rechercheAction} ${i + 1} / ${chosen.length}\n` +
            `${action}\n` +
            `${CONFIG_EXPORT.textesMessages.benevolesUniquesProgression} ${volunteersById.size}`,
        );

        while (true) {
          if (cancelled) {
            throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
          }

          let data;
          try {
            data = await json(SEARCH + skip, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                facets: {
                  FCT_CONTACT_NOM_STRUCTURE_RAT: NOM_UL,
                  FCT_CONTACT_NOM_GROUPE_ACTIONS: GROUPE_ACTIONS,
                  FCT_CONTACT_NOM_ACTIONS: action,
                },
                criteria: {
                  query: " ",
                },
                group: "",
              }),
            });
          } catch (erreur) {
            if (erreur?.code === "GAIA_REFRESH_REQUIRED") throw erreur;
            if (erreur?.message === CONFIG_EXPORT.textesMessages.exportAnnule)
              throw erreur;
            enregistrerErreurExport("Recherche d'action incomplète", erreur);
            console.warn("Recherche d'action ignorée après échec.");
            break;
          }

          const list = data.list || [];

          if (skip === 0) {
            total = data.totalCount || list.length;
          }

          if (!list.length) break;

          for (const p of list) {
            if (p.cobIdrp == null) {
              throw new Error(
                CONFIG_EXPORT.textesMessages.identifiantGAIAAbsent,
              );
            }

            volunteersById.set(String(p.cobIdrp), p);

            actionCount++;
          }

          skip += list.length;

          say(
            `${CONFIG_EXPORT.textesMessages.rechercheAction} ${i + 1} / ${chosen.length}\n` +
              `${action}\n` +
              `${CONFIG_EXPORT.textesMessages.resultats} ${actionCount} / ${total}\n` +
              `${CONFIG_EXPORT.textesMessages.benevolesUniquesProgression} ${volunteersById.size}`,
          );

          setProgress(30 * ((i + 1) / chosen.length));

          if (skip >= total) break;
        }

        actionCounts[action] = actionCount;
      }

      if (cancelled) {
        throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
      }

      // ---------------------------------------------------
      // Récupération des fiches bénévoles
      // ---------------------------------------------------

      const uniqueList = [...volunteersById.entries()];
      const totalUnique = uniqueList.length;

      if (!totalUnique) {
        throw new Error(CONFIG_EXPORT.textesMessages.aucunBenevole);
      }

      const volunteers = [];
      const actions = [];

      let count = 0;

      // Les erreurs réseau, HTTP 5xx et 429 sont reprises par json().
      // Après épuisement des tentatives, seule la fiche concernée est ignorée.
      async function recupererFicheBenevoleAvecReprise(identifiant) {
        const urlFiche = DETAIL + encodeURIComponent(identifiant);
        return await json(urlFiche);
      }

      for (const [id, p] of uniqueList) {
        if (cancelled) {
          throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
        }

        let d;
        try {
          d = await recupererFicheBenevoleAvecReprise(p.cobIdrp);
        } catch (erreur) {
          if (erreur?.code === "GAIA_REFRESH_REQUIRED") throw erreur;
          if (erreur?.message === CONFIG_EXPORT.textesMessages.exportAnnule)
            throw erreur;
          enregistrerErreurExport(
            CONFIG_EXPORT.textesMessages.ficheBenevoleNonRecuperee,
            erreur,
          );
          console.warn(
            "Fiche bénévole ignorée après échec ; les détails personnels sont volontairement masqués.",
          );

          count++;
          say(
            `${CONFIG_EXPORT.textesMessages.recuperationFiches}\n` +
              `${CONFIG_EXPORT.textesMessages.traitement} ${count} / ${totalUnique}\n` +
              `${CONFIG_EXPORT.textesMessages.ficheIgnoreeApresEchec}\n` +
              `${CONFIG_EXPORT.textesMessages.formations} ${trainings.length}`,
          );
          setProgress(30 + 65 * (count / totalUnique));
          await sleep(
            CONFIG_EXPORT.parametresTraitement.delaiEntreFichesBenevolesMs,
          );
          continue;
        }

        const contact = d.contact || {};
        const infos = d.mesInfos || {};
        const medias = Array.isArray(d.medias) ? d.medias : [];

        const telMedia = medias.find((m) => m.medCd === "TEL");

        let telephone = String(telMedia?.valeur || "").replace(/\D/g, "");

        if (/^[67]\d{8}$/.test(telephone)) {
          telephone = "0" + telephone;
        }

        const email = medias.find((m) => m.medCd === "MAI")?.valeur || "";

        const civilite =
          {
            [CONFIG_EXPORT.valeurs.civiliteCodeMonsieur]:
              CONFIG_EXPORT.valeurs.civiliteMonsieur,
            [CONFIG_EXPORT.valeurs.civiliteCodeMadame]:
              CONFIG_EXPORT.valeurs.civiliteMadame,
          }[
            String(infos.civCode || "")
              .trim()
              .toUpperCase()
          ] || "";

        const nom = p.nom || contact.nom || "";
        const prenom = p.prenom || contact.prenom || "";

        const formations = Array.isArray(d.formationsSuivies)
          ? d.formationsSuivies
          : [];

        const activites = Array.isArray(d.activites) ? d.activites : [];

        // Comptage cohérent avec les lignes détaillées : une action distincte
        // est comptée une seule fois par bénévole, même avec plusieurs dates.
        const actionsDistinctes = new Set(
          activites
            .map((activite) => String(activite?.actionLabel || "").trim())
            .filter(Boolean)
            .map((libelle) =>
              libelle
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLocaleLowerCase("fr"),
            ),
        ).size;
        const nombreFormations = formations.length;

        const nivol = String(
          contact.cobIdnivol ||
            infos.nivol ||
            formations.find((f) => f.cobIdnivol)?.cobIdnivol ||
            "",
        );

        const nominations = Array.isArray(d.nominations) ? d.nominations : [];

        const groupesNomination = joinUnique(
          nominations.map((n) => n.groupeNomination),
        );

        const fonctionsNomination = joinUnique(
          nominations.map((n) => n.fonction),
        );

        volunteers.push([
          nivol,
          nom,
          prenom,
          civilite,
          telephone,
          email,
          dateExcel(contact.dateEntreeCrf || infos.dateEntreeCrf),
          p.ville || "",
          p.nomStructureAdh || "",
          actionsDistinctes,
          nombreFormations,
          groupesNomination,
          fonctionsNomination,
        ]);

        if (formations.length > 0) {
          volunteersWithTraining.add(id);
        }

        formations.forEach((f) => {
          trainings.push([
            String(f.cobIdnivol || nivol || ""),
            nom,
            prenom,
            f.libelle || "",
            dateExcel(f.dateObtention),
            dateExcel(f.dateRecyclage),
            f.code || "",
          ]);
        });

        activites.forEach((a) => {
          actions.push([
            nivol,
            nom,
            prenom,
            dateExcel(a.dateActivite),
            a.actionLabel || "",
            a.groupeActionLabel || "",
            a.structureActionLabel || "",
          ]);
        });

        count++;

        say(
          `${CONFIG_EXPORT.textesMessages.recuperationFiches}\n` +
            `${CONFIG_EXPORT.textesMessages.traitement} ${count} / ${totalUnique}\n` +
            `${CONFIG_EXPORT.textesMessages.formations} ${trainings.length}`,
        );

        setProgress(30 + 65 * (count / totalUnique));

        await sleep(
          CONFIG_EXPORT.parametresTraitement.delaiEntreFichesBenevolesMs,
        );
      }

      if (cancelled) {
        throw new Error(CONFIG_EXPORT.textesMessages.exportAnnule);
      }

      // ---------------------------------------------------
      // Création du classeur
      // ---------------------------------------------------

      say(CONFIG_EXPORT.textesMessages.creationClasseur);

      setProgress(97);

      await exportExcel(
        volunteers,
        trainings,
        actions,
        chosen,
        actionCounts,
        volunteersWithTraining,
        logoData,
        structurePourExcel,
        groupesPourExcel,
      );

      setProgress(100);

      say(
        `${CONFIG_EXPORT.textesMessages.exportTermine}\n\n` +
          `${CONFIG_EXPORT.textesMessages.actionsSelectionnees} ${chosen.length}\n` +
          `${CONFIG_EXPORT.textesMessages.benevolesUniques} ${volunteers.length}\n` +
          `${CONFIG_EXPORT.textesMessages.participationsActions} ${Object.values(
            actionCounts,
          ).reduce((a, b) => a + b, 0)}\n` +
          `${CONFIG_EXPORT.textesMessages.formations} ${trainings.length}\n\n` +
          `${CONFIG_EXPORT.textesMessages.sixOnglets}\n` +
          (logoData
            ? `${CONFIG_EXPORT.textesMessages.logoIntegre}\n`
            : `${CONFIG_EXPORT.textesMessages.logoAbsentExport}\n`) +
          `${CONFIG_EXPORT.textesMessages.fichierTelecharge}\n` +
          `${texteModele(CONFIG_EXPORT.textesMessages.compteurRequetesReprises, { nombre: compteurRequetesEnReprise })}\n` +
          (journalErreursExport.length
            ? texteModele(CONFIG_EXPORT.textesMessages.erreursConsignees, {
                nombre: journalErreursExport.length,
              })
            : CONFIG_EXPORT.textesMessages.aucuneErreurNonRecuperee),
      );
      afficherCompteurReprises();
      afficherJournalErreursExport(zoneBasse);
    } catch (e) {
      const diagnostic = e?.diagnosticGAIA
        ? `\\n\\nDiagnostic de la requête :\\n${e.diagnosticGAIA}`
        : "";
      if (e?.code === "GAIA_REFRESH_REQUIRED") {
        afficherAlerteActualisation();
        say(
          CONFIG_EXPORT.textesMessages.connexionNecessiteActualisation +
            diagnostic,
        );
      } else if (e.message === CONFIG_EXPORT.textesMessages.exportAnnule) {
        say(CONFIG_EXPORT.textesMessages.exportAnnule);
      } else if (e.message === "Failed to fetch") {
        say(
          CONFIG_EXPORT.textesMessages.connexionInterrompueExport + diagnostic,
        );
      } else {
        say(
          CONFIG_EXPORT.textesMessages.erreurPrefixe + e.message + diagnostic,
        );
      }
    } finally {
      afficherCompteurReprises();
      if (journalErreursExport.length) {
        afficherJournalErreursExport(zoneBasse);
      }
      if (document.getElementById("gaia-export-panel")) {
        lockInterface(false);
      }
    }
  };
})();
