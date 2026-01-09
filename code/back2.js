
//condition de demarage
let etat =["activer","desactiver"]
let currentstatusGame = etat[1]
let valeurDeSortie = null
let correct = 0
let question = 0
let interval; // variable globale pour gérer le setInterval

demarage ()
correction()

function demarage(){
    let etatDemarage = document.getElementById("start").value
    let butonDemarage = document.getElementById("start")
     hiddingChoix()
    butonDemarage.addEventListener("click", () => {
        
        if(etatDemarage === "commencer" && currentstatusGame === etat[1]){       
            currentstatusGame = etat[0]
            
            butonDemarage.textContent = "Arreter"
            etatDemarage = "Arreter"
              //changement de class couleur 
            butonDemarage.classList.remove("commencer")
            butonDemarage.classList.add("Arreter")
            chronosActivation()
            initChoixElement()
            hiddingChoix()
            
           
            
        }
        
        else {
            currentstatusGame = etat[1]
            butonDemarage.textContent = "commencer"
            etatDemarage = "commencer"
        //changement de class couleur 
            butonDemarage.classList.add("commencer")
            butonDemarage.classList.remove("Arreter")
            chronosActivation()
            hiddingChoix()
            
            
            
        }   
    })
}
//recuperation de du choix 
let choixUtilisateur = null
function initChoixElement(){
    
    let choixElement = document.getElementsByName("choix");
    for (let i = 0; i < choixElement.length; i++){
        choixElement[i].addEventListener("click", () =>{
            choixUtilisateur =choixElement[i].value ;
            generationDeLaSortie()
        })
    }
}
//debut de fonction de generation de la sortie 
function generationDeLaSortie(){
        //mes listes
        // Liste de 25 mots
            const mesMots = [
        "Soleil", "Lune", "Étoile", "Terre", "Mer",
        "Montagne", "Forêt", "Fleur", "Vent", "Pluie",
        "Feu", "Neige", "Sable", "Pierre", "Arbre",
        "Oiseau", "Poisson", "Chien", "Chat", "Livre",
        "École", "Maison", "Route", "Ville", "Musique"
        ];

        // Liste de 25 phrases
        const mesPhrases = [
        "Le soleil brille aujourd’hui.",
        "La lune éclaire la nuit.",
        "Les étoiles scintillent dans le ciel.",
        "La mer est calme ce matin.",
        "La montagne est couverte de neige.",
        "La forêt est pleine de mystères.",
        "Une fleur pousse dans le jardin.",
        "Le vent souffle fort.",
        "La pluie tombe doucement.",
        "Le feu réchauffe la maison.",
        "La neige recouvre la route.",
        "Le sable est chaud sous mes pieds.",
        "La pierre est lourde à porter.",
        "L’arbre donne de l’ombre.",
        "L’oiseau chante au lever du jour.",
        "Le poisson nage dans la rivière.",
        "Le chien court dans le parc.",
        "Le chat dort sur le canapé.",
        "Le livre raconte une belle histoire.",
        "L’école ouvre ses portes.",
        "La maison est pleine de lumière.",
        "La route mène à la ville.",
        "La ville est animée la nuit.",
        "La musique apaise l’esprit.",
        "Le temps passe vite."
        ];
        //generation aleatoire
    
        let numberRandom = Math.floor(Math.random()*mesMots.length)
        let sortieMots = mesMots[numberRandom]
        let sortiePhrases = mesPhrases[numberRandom]
        function switching (){
            let sortieText = document.getElementById("systemWord")
            switch(choixUtilisateur){
                case "mots":  //affichage en fonction du choix 
                    sortieText.textContent =sortieMots
                    valeurDeSortie = sortieMots
                break
                case "phrases":
                    sortieText.textContent =sortiePhrases
                    valeurDeSortie = sortiePhrases
                break
            }
        }

        switching()
}
 //chrono
function chronosActivation(){
    function chronos() {
  let timerElement = document.getElementById("temps"); // cible l'élément unique
  clearInterval(interval); // stoppe un ancien chrono si relancé

  let timer = 20; // valeur de départ
  timerElement.textContent = timer;

  interval = setInterval(function() {
    timer--; 
    timerElement.textContent = timer;

    if (timer <= 0) {
      clearInterval(interval);
      timerElement.textContent = "⏰ Temps écoulé !";
    }
  }, 1000); // toutes les 1000 ms = 1 seconde
}
function stopChronos(){
    clearInterval(interval)
    let timerElement = document.getElementById("temps")
    timerElement.textContent = "⏹️ Chrono arrêté"
}
    switch(currentstatusGame){
                    
        case "activer" :
                chronos()
            break
            case "desactiver" :
                stopChronos()
            break          
    }
}
//masquage du choix
function hiddingChoix() {
  let elementMasquer = document.getElementById("Userword")
  switch(currentstatusGame){              
        case "activer" :
               elementMasquer.classList.remove("hidding")  
            break
        case "desactiver" :
               elementMasquer.classList.add("hidding")
            break          
    }
}
  

    //mise a jour du score
    function scoreUpdate(){
        let scoreText = document.getElementById("score")
        let score = `${correct}/${question}`
        scoreText.textContent = score
}
    //validation du regex
    function validationDuregex(){
        let utilisateurEntrer = document.getElementById("Userword").value
                function validationEntree(entree) {
                let regex = /^[a-zA-ZÀ-ÿ.\s]+$/ // lettres + accents + espaces
                return regex.test(entree)
        }
        let blockUserInput =document.getElementById("Userword")
        let errorMessage =document.getElementById("errorMessage")
    
        if (validationEntree(utilisateurEntrer)) {
                console.log("✅ C'est validé !")
                blockUserInput.classList.remove("erreur")
                errorMessage.classList.add("incorectDefault")
                errorMessage.classList.remove("incorect")
                utilisateurEntrer = utilisateurEntrer.value
        } 
        else {
                blockUserInput.classList.add("erreur")
                errorMessage.classList.remove("incorectDefault")
                errorMessage.classList.add("incorect")
                
        }
        
}
function correction(){
    let formData = document.querySelector("form");
    formData.addEventListener("submit", function(event) {
        event.preventDefault()// empêche le rechargement
        validationDuregex()
         let utilisateurEntrer = document.getElementById("Userword").value
        switch(choixUtilisateur){
                case "mots":  //affichage en fonction du choix 
                    if(utilisateurEntrer === valeurDeSortie){
                        correct += 1
                        question += 1
                        scoreUpdate()
                        generationDeLaSortie()
                    }
                    else {
                        alert(valeurDeSortie)
                        question += 1
                        scoreUpdate()
                        generationDeLaSortie()
                    }
                break
                case "phrases":
                      if(utilisateurEntrer === valeurDeSortie){
                        correct += 1
                        question += 1
                        scoreUpdate()
                        generationDeLaSortie()
                    }
                    else {
                        alert(valeurDeSortie)
                        question += 1
                        scoreUpdate()
                        generationDeLaSortie()
                    }
                break
        }
    })
}