
//condition de demarage
let etat = false
demarage ()
function demarage(){
    let etatDemarage = document.getElementById("start").value
    let butonDemarage = document.getElementById("start")
    butonDemarage.addEventListener("click", () => {
        
        if(etatDemarage === "commencer" && etat == false){       
            etat = true   
            butonDemarage.textContent = "Arreter"
            etatDemarage = "Arreter"
              //changement de class couleur 
            butonDemarage.classList.remove("commencer")
            butonDemarage.classList.add("Arreter")
        }
      
        else {
            etat = false
            butonDemarage.textContent = "commencer"
            etatDemarage = "commencer"
        //changement de class couleur 
            butonDemarage.classList.add("commencer")
            butonDemarage.classList.remove("Arreter")  
        }   
    })
}
let correct = 0
let question = 0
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
    initChoixElement()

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
                break
                case "phrases":
                    sortieText.textContent =sortiePhrases
                break
            }
        }

        switching()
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
        } 
        else {
                blockUserInput.classList.add("erreur")
                errorMessage.classList.remove("incorectDefault")
                errorMessage.classList.add("incorect")
                
        }
    }

