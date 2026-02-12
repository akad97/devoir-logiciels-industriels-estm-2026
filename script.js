const quizData = [

{question:"1) Qu'est-ce que l'informatique industrielle ?",options:["A) Programmation de jeux vidéo","B) Application de l'informatique aux processus industriels","C) Gestion de bases de données","D) Développement web"],correct:1},

{question:"2) Quel est le rôle principal d'un API ?",options:["A) Gérer des emails","B) Contrôler et automatiser des processus industriels","C) Créer des sites web","D) Éditer des documents"],correct:1},

{question:"3) Qu'est-ce qu'un capteur ?",options:["A) Dispositif qui mesure une grandeur physique","B) Logiciel de surveillance","C) Type de processeur","D) Câble"],correct:0},

{question:"4) Qu'est-ce qu'un actionneur ?",options:["A) Capteur de température","B) Dispositif qui convertit un signal en action physique","C) Type de mémoire","D) Protocole réseau"],correct:1},

{question:"5) Caractéristique d'un système temps réel ?",options:["A) Grande capacité de stockage","B) Réponse dans des délais garantis","C) Interface graphique","D) Internet rapide"],correct:1},

{question:"6) Arduino est :",options:["A) Logiciel CAO","B) Plateforme de prototypage électronique","C) Système d'exploitation","D) Langage"],correct:1},

{question:"7) Rôle d'une IHM ?",options:["A) Stocker données","B) Interaction opérateur-système","C) Compiler","D) Gérer fichiers"],correct:1},

{question:"8) Différence analogique/numérique ?",options:["A) Prix","B) Signal continu vs discret","C) Couleur","D) Taille"],correct:1},

{question:"9) Mémoire volatile ?",options:["A) ROM","B) EEPROM","C) RAM","D) Flash"],correct:2},

{question:"10) Redondance signifie :",options:["A) Répétition inutile","B) Duplication pour fiabilité","C) Erreur","D) Capteur"],correct:1},

{question:"11) Objectif Industrie 4.0 ?",options:["A) Réduire production","B) Numérisation et interconnexion","C) Éliminer machines","D) Augmenter coûts"],correct:1},

{question:"12) IoT industriel ?",options:["A) Réseau social","B) Interconnexion objets industriels","C) OS","D) Protocole"],correct:1},

{question:"13) Maintenance prédictive ?",options:["A) Réparer après panne","B) Anticiper via analyse données","C) Aléatoire","D) Remplacement systématique"],correct:1},

{question:"14) Rôle du CAN ?",options:["A) Convertir analogique en numérique","B) Gérer réseau","C) Stocker","D) Afficher"],correct:0},

{question:"15) Cybersécurité industrielle ?",options:["A) Antivirus personnel","B) Protection systèmes industriels","C) Antivirus gratuit","D) Pare-feu domestique"],correct:1},

{question:"16) #include en Arduino sert à :",options:["A) Importer bibliothèque","B) Variable","C) Fonction","D) Compiler"],correct:0},

{question:"17) pinMode() définit :",options:["A) Vitesse","B) Mode INPUT/OUTPUT","C) Tension","D) Protocole"],correct:1},

{question:"18) Fonction pour écrire HIGH/LOW ?",options:["A) analogWrite()","B) digitalWrite()","C) print()","D) Serial.write()"],correct:1},

{question:"19) PWM signifie :",options:["A) Protocole","B) Modulation largeur d'impulsion","C) Mémoire","D) Langage"],correct:1},

{question:"20) Sketch Arduino ?",options:["A) Dessin","B) Programme Arduino","C) Carte","D) Protocole"],correct:1},

{question:"21) MATLAB/Simulink est :",options:["A) Jeu","B) Outil simulation et génération code","C) Réseau social","D) BD"],correct:1},

{question:"22) POO signifie :",options:["A) Dépassée","B) Organisation en objets réutilisables","C) Web uniquement","D) Interdite"],correct:1},

{question:"23) Rôle compilateur ?",options:["A) Exécuter","B) Traduire code source en machine","C) Déboguer","D) Formater"],correct:1},

{question:"24) Firmware est :",options:["A) Logiciel applicatif","B) Logiciel embarqué","C) OS","D) BD"],correct:1},

{question:"25) Cycle en V ?",options:["A) Circuit","B) Modèle développement avec vérification","C) Protocole","D) Capteur"],correct:1},

{question:"26) Diagramme structure statique ?",options:["A) Séquence","B) Classes","C) Activité","D) État"],correct:1},

{question:"27) Analyse fonctionnelle ?",options:["A) Test performance","B) Étude fonctions système","C) Programmation","D) Maintenance"],correct:1},

{question:"28) CAO signifie :",options:["A) Comptabilité","B) Conception Assistée par Ordinateur","C) Communication","D) Contrôle"],correct:1},

{question:"29) Logiciel CAO 3D ?",options:["A) Word","B) SolidWorks/CATIA/Fusion 360","C) Excel","D) PowerPoint"],correct:1},

{question:"30) Simulation numérique ?",options:["A) Jeu","B) Modélisation virtuelle","C) BD","D) Réseau social"],correct:1},

{question:"31) Prototypage rapide ?",options:["A) Production massive","B) Fabrication rapide prototypes","C) Test logiciel","D) Documentation"],correct:1},

{question:"32) Impression 3D FDM ?",options:["A) Fraisage","B) Dépôt filament fondu","C) Soudage","D) Moulage"],correct:1},

{question:"33) STL est :",options:["A) Langage","B) Format fichier 3D","C) Protocole","D) Imprimante"],correct:1},

{question:"34) Méthode agile ?",options:["A) Lente","B) Itérative et adaptative","C) Rigide","D) Obsolète"],correct:1},

{question:"35) Design thinking ?",options:["A) Dessin artistique","B) Approche centrée utilisateur","C) Programmation","D) Marketing"],correct:1},

{question:"36) Cahier des charges fonctionnel ?",options:["A) Manuel","B) Document besoins et contraintes","C) Code","D) Rapport financier"],correct:1},

{question:"37) Rétro-ingénierie ?",options:["A) Marche arrière","B) Analyse produit existant","C) Erreur","D) Recyclage"],correct:1},

{question:"38) Télésurveillance industrielle ?",options:["A) Espionnage","B) Surveillance à distance","C) Marketing","D) Comptabilité"],correct:1},

{question:"39) Big Data industriel ?",options:["A) Grande usine","B) Analyse massive données production","C) Gros budget","D) Grande équipe"],correct:1},

{question:"40) Edge Computing ?",options:["A) Navigation web","B) Traitement proche source données","C) Cloud","D) Réseau social"],correct:1}

];

const quizContainer = document.getElementById("quiz");

quizData.forEach((q, index) => {
    const div = document.createElement("div");
    div.classList.add("question");
    div.innerHTML = `<h3>${q.question}</h3>`;

    q.options.forEach((option, i) => {
        div.innerHTML += `
        <label>
            <input type="radio" name="question${index}" value="${i}">
            ${option}
        </label>
        `;
    });

    quizContainer.appendChild(div);
});

function submitQuiz() {

    let score = 0;

    quizData.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        if (selected && parseInt(selected.value) === q.correct) {
            score += 0.5;
        }
    });

    let mention = "";

    if (score >= 18) mention = "🏆 Excellent";
    else if (score >= 16) mention = "👏 Très Bien";
    else if (score >= 14) mention = "👍 Bien";
    else if (score >= 12) mention = "👍 Assez Bien";
    else if (score >= 10) mention = "✔️ Passable";
    else mention = "❌ Insuffisant";

    document.querySelector(".container").innerHTML = `
        <h1>Résultat Final</h1>
        <div id="result">
            Note : ${score.toFixed(2)} / 20 <br><br>
            Mention : ${mention}
        </div>
    `;
}
