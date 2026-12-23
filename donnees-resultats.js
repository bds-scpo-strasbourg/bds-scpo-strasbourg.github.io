/* =====================================================================
   ✏️  RÉSULTATS SPORTIFS : LE SEUL FICHIER À MODIFIER APRÈS UN MATCH
   ⚠️ Ce fichier est public : n'ajoute aucun nom de joueur, de joueuse
      ou d'arbitre.

   APRÈS UN MATCH
   1. Dans "matchs", trouve la ligne du match et remplis "score",
      dans l'ordre domicile-exterieur. Exemple : score: "22-6"
   2. Dans "classement", recopie le tableau de MySportU (lien "officiel"),
      de la première à la dernière équipe : l'ordre des lignes donne la place.
      pts = points, j = matchs joués, v / n / d = victoires, nuls, défaites,
      diff = différence de points, de buts ou de sets.
   3. Change la date MISE_A_JOUR juste en dessous.

   À SAVOIR
   - Notre équipe s'écrit toujours exactement "Sciences Po Strasbourg" : c'est ce qui
     la met en couleur et calcule victoire ou défaite.
   - Dates des matchs : "AAAA-MM-JJ HH:MM".
   - Match pas encore joué : score: ""
   - Match reporté ou gagné/perdu par forfait : ajoute statut: "Reporté"
     ou statut: "Forfait" et laisse score: ""
   - Garde bien les guillemets et la virgule à la fin de chaque ligne.
   ===================================================================== */

const MISE_A_JOUR = "2026-12-23";

const EQUIPES = [
    {
        sport: "Football", genre: "Féminin", nom: "Foot à 8",
        logo: "logos-sports/foot.png",
        competition: "Championnat académique",
        officiel: "https://gestion.mysportu.com/sportif/synthese/classements?saison=2027&competition_id=2040&phase_id=3879",
        classement: [
            { equipe: "IUT Robert Schuman",   pts: 9, j: 3, v: 3, n: 0, d: 0, diff: 18 },
            { equipe: "INSA 1",               pts: 9, j: 3, v: 3, n: 0, d: 0, diff: 13 },
            { equipe: "Sciences Po Strasbourg", pts: 6, j: 2, v: 2, n: 0, d: 0, diff: 3 },
            { equipe: "ECPM",                 pts: 3, j: 2, v: 1, n: 0, d: 1, diff: 2 },
            { equipe: "Médecine",             pts: 3, j: 4, v: 1, n: 0, d: 3, diff: -2 },
            { equipe: "INSA 2",               pts: 3, j: 2, v: 1, n: 0, d: 1, diff: -3 },
            { equipe: "ENGEES",               pts: 0, j: 2, v: 0, n: 0, d: 2, diff: -6 },
            { equipe: "EOST",                 pts: 0, j: 1, v: 0, n: 0, d: 1, diff: -7 },
            { equipe: "TPS",                  pts: 0, j: 3, v: 0, n: 0, d: 3, diff: -18 },
        ],
        matchs: [
            { date: "2026-11-12 21:10", domicile: "Sciences Po Strasbourg", exterieur: "ENGEES", score: "3-1", lieu: "Stade Émile Stahl" },
            { date: "2026-12-03 20:00", domicile: "Sciences Po Strasbourg", exterieur: "Médecine", score: "3-2", lieu: "Stade Émile Stahl" },
            { date: "2027-01-14 21:00", domicile: "EOST", exterieur: "Sciences Po Strasbourg", score: "", lieu: "" },
            { date: "2027-01-21 21:00", domicile: "IUT Robert Schuman", exterieur: "Sciences Po Strasbourg", score: "", lieu: "" },
            { date: "2027-02-04 20:00", domicile: "INSA 1", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Stade Émile Stahl" },
            { date: "2027-03-04 21:00", domicile: "TPS", exterieur: "Sciences Po Strasbourg", score: "", lieu: "" },
            { date: "2027-03-25 20:00", domicile: "ECPM", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Stade Émile Stahl" },
            { date: "2027-04-01 21:00", domicile: "Sciences Po Strasbourg", exterieur: "INSA 2", score: "", lieu: "" },
        ],
    },
    {
        sport: "Football", genre: "Masculin", nom: "Foot à 11",
        logo: "logos-sports/foot.png",
        competition: "Championnat académique, groupe B",
        officiel: "https://gestion.mysportu.com/sportif/synthese/classements?saison=2027&competition_id=1962&phase_id=3893",
        classement: [
            { equipe: "Maths-Info",           pts: 4, j: 2, v: 1, n: 1, d: 0, diff: 2 },
            { equipe: "TPS",                  pts: 3, j: 2, v: 1, n: 0, d: 1, diff: 1 },
            { equipe: "Sciences Po Strasbourg", pts: 2, j: 2, v: 0, n: 2, d: 0, diff: 0 },
            { equipe: "EOST",                 pts: 1, j: 1, v: 0, n: 1, d: 0, diff: 0 },
            { equipe: "INSA 2",               pts: 0, j: 1, v: 0, n: 0, d: 1, diff: -3 },
        ],
        matchs: [
            { date: "2026-11-30 18:00", domicile: "Sciences Po Strasbourg", exterieur: "EOST", score: "2-2", lieu: "Stade de l'Ill" },
            { date: "2026-12-07 19:00", domicile: "Maths-Info", exterieur: "Sciences Po Strasbourg", score: "2-2", lieu: "Stade de l'Ill" },
            { date: "2027-01-25 18:00", domicile: "Sciences Po Strasbourg", exterieur: "INSA 2", score: "", lieu: "Stade de l'Ill" },
            { date: "2027-02-08 20:00", domicile: "TPS", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Stade de l'Ill" },
        ],
    },
    {
        sport: "Handball", genre: "Féminin", nom: "Handball",
        logo: "logos-sports/handball.png",
        competition: "Championnat académique, poule unique",
        officiel: "https://gestion.mysportu.com/sportif/synthese/classements?saison=2027&competition_id=1975&phase_id=3887",
        classement: [
            { equipe: "Médecine",             pts: 11, j: 4, v: 3, n: 1, d: 0, diff: 33 },
            { equipe: "ENSAS / EOST",         pts: 10, j: 4, v: 3, n: 0, d: 1, diff: 42 },
            { equipe: "STAPS",                pts: 9, j: 4, v: 2, n: 1, d: 1, diff: 27 },
            { equipe: "Sciences Po Strasbourg", pts: 9, j: 3, v: 3, n: 0, d: 0, diff: 25 },
            { equipe: "ECPM",                 pts: 6, j: 4, v: 1, n: 0, d: 3, diff: -47 },
            { equipe: "INSA",                 pts: 3, j: 3, v: 0, n: 0, d: 3, diff: -36 },
            { equipe: "Télécom Physique",     pts: 2, j: 2, v: 0, n: 0, d: 2, diff: -20 },
            { equipe: "ECAM",                 pts: 2, j: 2, v: 0, n: 0, d: 2, diff: -24 },
        ],
        matchs: [
            { date: "2026-11-04 20:00", domicile: "STAPS", exterieur: "Sciences Po Strasbourg", score: "20-30", lieu: "Gymnase Schoepflin" },
            { date: "2026-11-17 20:30", domicile: "Sciences Po Strasbourg", exterieur: "INSA", score: "24-19", lieu: "Gymnase Schoepflin" },
            { date: "2026-12-14 21:00", domicile: "Sciences Po Strasbourg", exterieur: "Télécom Physique", score: "23-13", lieu: "Centre sportif du Bon Pasteur" },
            { date: "2027-01-12 18:30", domicile: "Sciences Po Strasbourg", exterieur: "ENSAS / EOST", score: "", lieu: "Gymnase Schoepflin" },
            { date: "2027-01-19 20:30", domicile: "Sciences Po Strasbourg", exterieur: "Médecine", score: "", lieu: "Gymnase Schoepflin" },
            { date: "2027-01-25 21:00", domicile: "Sciences Po Strasbourg", exterieur: "ECAM", score: "", lieu: "Centre sportif du Bon Pasteur" },
            { date: "2027-02-01 21:00", domicile: "Sciences Po Strasbourg", exterieur: "ECPM", score: "", lieu: "Centre sportif du Bon Pasteur" },
        ],
    },
    {
        sport: "Handball", genre: "Masculin", nom: "Handball",
        logo: "logos-sports/handball.png",
        competition: "Championnat académique, poule B",
        officiel: "https://gestion.mysportu.com/sportif/synthese/classements?saison=2027&competition_id=1963&phase_id=3902",
        classement: [
            { equipe: "Sciences Po Strasbourg", pts: 10, j: 4, v: 3, n: 0, d: 1, diff: 28 },
            { equipe: "ECAM",                 pts: 9, j: 3, v: 3, n: 0, d: 0, diff: 11 },
            { equipe: "Télécom Physique",     pts: 8, j: 4, v: 2, n: 0, d: 2, diff: 7 },
            { equipe: "EOST",                 pts: 7, j: 3, v: 2, n: 0, d: 1, diff: 10 },
            { equipe: "ECPM",                 pts: 6, j: 4, v: 1, n: 0, d: 3, diff: -25 },
            { equipe: "Pharma",               pts: 4, j: 4, v: 0, n: 0, d: 4, diff: -31 },
        ],
        matchs: [
            { date: "2026-11-16 21:00", domicile: "Sciences Po Strasbourg", exterieur: "ECAM", score: "16-19", lieu: "Centre sportif du Bon Pasteur" },
            { date: "2026-11-24 20:30", domicile: "Sciences Po Strasbourg", exterieur: "Pharma", score: "22-6", lieu: "Gymnase Schoepflin" },
            { date: "2026-12-02 20:00", domicile: "Sciences Po Strasbourg", exterieur: "EOST", score: "19-14", lieu: "Gymnase Schoepflin" },
            { date: "2026-12-09 21:00", domicile: "Sciences Po Strasbourg", exterieur: "ECPM", score: "22-12", lieu: "Gymnase Schoepflin" },
            { date: "2027-01-12 19:30", domicile: "Télécom Physique", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Gymnase Schoepflin" },
            { date: "2027-01-20 20:00", domicile: "Sciences Po Strasbourg", exterieur: "Télécom Physique", score: "", lieu: "Gymnase Schoepflin" },
            { date: "2027-01-26 19:30", domicile: "EOST", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Gymnase Schoepflin" },
            { date: "2027-02-09 18:30", domicile: "Pharma", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Gymnase Schoepflin" },
            { date: "2027-03-08 20:00", domicile: "ECPM", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Centre sportif du Bon Pasteur" },
            { date: "2027-03-15 20:00", domicile: "ECAM", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Centre sportif du Bon Pasteur" },
        ],
    },
    {
        sport: "Volley", genre: "Féminin", nom: "Volley 6x6",
        logo: "logos-sports/volley.png",
        competition: "Championnat académique, poule C",
        officiel: "https://gestion.mysportu.com/sportif/synthese/classements?saison=2027&competition_id=1972&phase_id=3908",
        classement: [
            { equipe: "STAPS",                pts: 6, j: 2, v: 2, n: 0, d: 0, diff: 3 },
            { equipe: "ECPM 1",               pts: 4, j: 2, v: 1, n: 0, d: 1, diff: 1 },
            { equipe: "Sciences Po Strasbourg", pts: 4, j: 2, v: 1, n: 0, d: 1, diff: 0 },
            { equipe: "Haute-Alsace",         pts: 3, j: 1, v: 1, n: 0, d: 0, diff: 1 },
            { equipe: "EM Strasbourg",        pts: 2, j: 2, v: 0, n: 0, d: 2, diff: -4 },
            { equipe: "INSA 1",               pts: 1, j: 1, v: 0, n: 0, d: 1, diff: -1 },
        ],
        matchs: [
            { date: "2026-11-10 20:00", domicile: "EM Strasbourg", exterieur: "Sciences Po Strasbourg", score: "0-2", lieu: "CSU, gymnase Ouest" },
            { date: "2026-12-14 21:00", domicile: "Sciences Po Strasbourg", exterieur: "STAPS", score: "0-2", lieu: "CSU, gymnase Est" },
            { date: "2027-01-26 20:00", domicile: "Sciences Po Strasbourg", exterieur: "INSA 1", score: "", lieu: "CSU, gymnase Ouest" },
            { date: "2027-02-01 20:00", domicile: "Sciences Po Strasbourg", exterieur: "ECPM 1", score: "", lieu: "CSU, gymnase Est" },
            { date: "2027-02-17 20:00", domicile: "Sciences Po Strasbourg", exterieur: "Haute-Alsace", score: "", lieu: "CSU, grand gymnase" },
        ],
    },
    {
        sport: "Volley", genre: "Masculin", nom: "Volley 6x6",
        logo: "logos-sports/volley.png",
        competition: "Championnat académique, poule B",
        officiel: "https://gestion.mysportu.com/sportif/synthese/classements?saison=2027&competition_id=1970&phase_id=3903",
        classement: [
            { equipe: "Sciences Po Strasbourg", pts: 7, j: 3, v: 2, n: 0, d: 1, diff: 1 },
            { equipe: "Médecine (AAECDS 1)",  pts: 6, j: 2, v: 2, n: 0, d: 0, diff: 3 },
            { equipe: "ECPM 2",               pts: 4, j: 2, v: 1, n: 0, d: 1, diff: 1 },
            { equipe: "EM Strasbourg",        pts: 4, j: 2, v: 1, n: 0, d: 1, diff: 1 },
            { equipe: "Droit",                pts: 4, j: 2, v: 1, n: 0, d: 1, diff: 0 },
            { equipe: "ENGEES 3",             pts: 2, j: 2, v: 0, n: 0, d: 2, diff: -4 },
            { equipe: "TPS 2",                pts: 1, j: 1, v: 0, n: 0, d: 1, diff: -2 },
        ],
        matchs: [
            { date: "2026-11-10 20:00", domicile: "Sciences Po Strasbourg", exterieur: "ENGEES 3", score: "2-0", lieu: "CSU, gymnase Ouest" },
            { date: "2026-12-02 20:00", domicile: "ECPM 2", exterieur: "Sciences Po Strasbourg", score: "1-2", lieu: "CSU, grand gymnase" },
            { date: "2026-12-14 21:00", domicile: "EM Strasbourg", exterieur: "Sciences Po Strasbourg", score: "2-0", lieu: "CSU, gymnase Est" },
            { date: "2027-01-20 21:00", domicile: "Sciences Po Strasbourg", exterieur: "TPS 2", score: "", lieu: "CSU, grand gymnase" },
            { date: "2027-02-08 20:00", domicile: "Médecine (AAECDS 1)", exterieur: "Sciences Po Strasbourg", score: "", lieu: "CSU, gymnase Est" },
            { date: "2027-03-08 20:00", domicile: "Sciences Po Strasbourg", exterieur: "Droit", score: "", lieu: "CSU, gymnase Est" },
        ],
    },
    {
        sport: "Basket", genre: "Féminin", nom: "Basket 5x5",
        logo: "logos-sports/basket.png",
        competition: "Championnat académique, intermédiaire/débutant",
        officiel: "https://gestion.mysportu.com/sportif/synthese/classements?saison=2027&competition_id=1966&phase_id=4227",
        classement: [
            { equipe: "Sciences Po Strasbourg", pts: 3, j: 2, v: 1, n: 0, d: 1, diff: -15 },
            { equipe: "Pharma",               pts: 2, j: 1, v: 1, n: 0, d: 0, diff: 28 },
            { equipe: "Médecine 2",           pts: 2, j: 1, v: 1, n: 0, d: 0, diff: 17 },
            { equipe: "STAPS 2",              pts: 1, j: 1, v: 0, n: 0, d: 1, diff: -2 },
            { equipe: "ENGEES / TPS",         pts: 1, j: 1, v: 0, n: 0, d: 1, diff: -28 },
            { equipe: "IUT Robert Schuman",   pts: 0, j: 0, v: 0, n: 0, d: 0, diff: 0 },
            { equipe: "ECPM",                 pts: 0, j: 0, v: 0, n: 0, d: 0, diff: 0 },
        ],
        matchs: [
            { date: "2026-11-17 21:00", domicile: "Sciences Po Strasbourg", exterieur: "Médecine 2", score: "17-34", lieu: "Halle des Sports" },
            { date: "2026-11-26 21:00", domicile: "STAPS 2", exterieur: "Sciences Po Strasbourg", score: "33-35", lieu: "Halle des Sports" },
            { date: "2026-12-10 21:00", domicile: "Sciences Po Strasbourg", exterieur: "STAPS 2", score: "", lieu: "Halle des Sports" },
            { date: "2026-12-17 21:00", domicile: "ENGEES / TPS", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Halle des Sports" },
        ],
    },
    {
        sport: "Basket", genre: "Masculin", nom: "Basket 5x5",
        logo: "logos-sports/basket.png",
        competition: "Championnat académique, intermédiaire/débutant",
        officiel: "https://gestion.mysportu.com/sportif/synthese/classements?saison=2027&competition_id=1960&phase_id=4225",
        classement: [
            { equipe: "Maths-Info",           pts: 6, j: 4, v: 3, n: 0, d: 1, diff: 1 },
            { equipe: "Médecine 2",           pts: 4, j: 2, v: 2, n: 0, d: 0, diff: 63 },
            { equipe: "Kiné",                 pts: 4, j: 2, v: 2, n: 0, d: 0, diff: 15 },
            { equipe: "EM Strasbourg",        pts: 4, j: 3, v: 2, n: 0, d: 1, diff: -9 },
            { equipe: "ECPM",                 pts: 2, j: 3, v: 1, n: 0, d: 2, diff: 4 },
            { equipe: "Pharma",               pts: 2, j: 2, v: 1, n: 0, d: 1, diff: 1 },
            { equipe: "ENSAS",                pts: 0, j: 0, v: 0, n: 0, d: 0, diff: 0 },
            { equipe: "Sciences Po Strasbourg", pts: 0, j: 3, v: 0, n: 0, d: 3, diff: -21 },
            { equipe: "ENGEES",               pts: 0, j: 2, v: 0, n: 0, d: 2, diff: -23 },
            { equipe: "CESI",                 pts: 0, j: 1, v: 0, n: 0, d: 1, diff: -31 },
        ],
        matchs: [
            { date: "2026-11-17 21:10", domicile: "Sciences Po Strasbourg", exterieur: "EM Strasbourg", score: "21-24", lieu: "Halle des Sports" },
            { date: "2026-11-24 20:40", domicile: "Maths-Info", exterieur: "Sciences Po Strasbourg", score: "29-24", lieu: "Halle des Sports" },
            { date: "2026-12-01 20:00", domicile: "Sciences Po Strasbourg", exterieur: "Kiné", score: "23-36", lieu: "Halle des Sports" },
        ],
    },
    {
        sport: "Rugby", genre: "Masculin", nom: "Rugby à 10",
        logo: "logos-sports/rugby.png",
        competition: "Championnat académique",
        officiel: "https://gestion.mysportu.com/sportif/synthese/classements?saison=2027&competition_id=1959&phase_id=2981",
        classement: [
            { equipe: "EM Strasbourg",        pts: 12, j: 3, v: 3, n: 0, d: 0, diff: 78 },
            { equipe: "INSA",                 pts: 8, j: 3, v: 2, n: 0, d: 1, diff: 48 },
            { equipe: "Médecine",             pts: 8, j: 3, v: 2, n: 0, d: 1, diff: 36 },
            { equipe: "TPS",                  pts: 4, j: 3, v: 1, n: 0, d: 2, diff: 13 },
            { equipe: "ECAM",                 pts: 0, j: 2, v: 0, n: 0, d: 2, diff: -82 },
            { equipe: "Sciences Po Strasbourg", pts: 0, j: 2, v: 0, n: 0, d: 2, diff: -93 },
        ],
        matchs: [
            { date: "2026-11-10 20:00", domicile: "Sciences Po Strasbourg", exterieur: "INSA", score: "0-48", lieu: "Stade de Hautepierre" },
            { date: "2026-11-17 20:00", domicile: "Sciences Po Strasbourg", exterieur: "EM Strasbourg", score: "10-55", lieu: "Stade de Hautepierre" },
            { date: "2026-11-24 21:00", domicile: "Sciences Po Strasbourg", exterieur: "Médecine", score: "", lieu: "Stade de Hautepierre", statut: "Reporté" },
            { date: "2026-12-01 19:00", domicile: "Sciences Po Strasbourg", exterieur: "ECAM", score: "", lieu: "Stade de Hautepierre", statut: "Forfait" },
            { date: "2026-12-08 21:00", domicile: "Sciences Po Strasbourg", exterieur: "TPS", score: "", lieu: "" },
            { date: "2027-01-19 21:00", domicile: "Médecine", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Stade de Hautepierre" },
            { date: "2027-01-26 19:00", domicile: "Sciences Po Strasbourg", exterieur: "TPS", score: "", lieu: "Stade de Hautepierre" },
            { date: "2027-02-02 20:00", domicile: "ECAM", exterieur: "Sciences Po Strasbourg", score: "", lieu: "Stade de Hautepierre" },
        ],
    },
];
