//initialisation varible
let correct =0
let question=0
let timer =15
let interval

    let numberRandom = Math.floor( Math.random() * mesMots.length)
    let outputWord = mesMots[numberRandom]
    let outputSentences =mesPhrases[numberRandom]
    let outputspan =document.getElementById("systemWord")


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
//debut determination du choix
let radioChecked = document.querySelector('input[name="choix"]:checked')
let userChoice= radioChecked ? radioChecked.value : null
printExercices()

//elaboration de l'algo
let choixElements = document.getElementsByName("choix")
console.log(choixElements)

for(let i=0; i < choixElements.length;i++ ){
  choixElements[i].addEventListener("click",() => {
    radioChecked = document.querySelector('input[name="choix"]:checked')
    userChoice = radioChecked ? radioChecked.value : null
    printExercices()
  })
}

let statusgame = document.getElementById("start")
let currentstatusGame =document.getElementById("start").value




//actualisation 
function printExercices(){
      //Faire choix random 
    let numberRandom = Math.floor( Math.random() * mesMots.length)
    let outputWord = mesMots[numberRandom]
    let outputSentences =mesPhrases[numberRandom]
    let outputspan =document.getElementById("systemWord")
    //debut des cas possible

    switch(userChoice){
        case "mots":
      outputspan.textContent = outputWord
      break
      case "phrases":
        outputspan.textContent= outputSentences
        break
    }
}

//fin du choix 

//debut du tretement d'entrer 
function updateScore() { document.getElementById("score").textContent = `Score : ${correct}/${question}` }
//verification 
function validationEntree(entree) {
  let regex = /^[a-zA-ZÀ-ÿ.\s]+$/ // lettres + accents + espaces
  return regex.test(entree)
}
//intervebtion du temps 
let timerElement= document.getElementsByName("temps")


   
    clearInterval(interval)
    timer = 15
    timerElement.textContent = timer

    interval = setInterval(function() { 
      timer--; 
      timerElement.textContent = timer
        if (timer <= 0) { 
          clearInterval(interval)
          timerElement.textContent = "⏰ Temps écoulé !"
        }
    }, 1000)

  

// Récupération du formulaire
let formData = document.querySelector("form");

formData.addEventListener("submit", function(event) {
  event.preventDefault()// empêche le rechargement


  // Récupérer la valeur de l'input
  let userWord = document.getElementById("Userword").value
  let blockUserInput =document.getElementById("Userword")
  let errorMessage =document.getElementById("errorMessage")
  
  // Vérifier avec la regex
  if (validationEntree(userWord)) {
    console.log("✅ C'est validé !")
    blockUserInput.classList.remove("erreur")
   errorMessage.classList.add("incorectDefault")
   errorMessage.classList.remove("incorect")


//apres validation du regex pour les mots
  if ( userChoice==="mots"){
  //cas correct 
    if (userWord===outputWord){
     //progression
        correct+=1
        question+=1
        updateScore()
       
    //regeneration de la sortie
        printExercices()
    }
    else{
  //cas incorect
    //progression
          
          question+=1
          updateScore()
     //regeneration de la sortie
        
        numberRandom = Math.floor( Math.random() * mesMots.length)
        console.log(numberRandom)
        outputWord = mesMots[numberRandom]
        outputspan.textContent = outputWord
    }
  }
//apres validation du regex pour les phrases
   if ( userChoice==="phrases"){
    //cas correct 
    if (userWord===outputSentences){
    //progression
        correct+=1
        question+=1
        updateScore()
      
    //regeneration de la sortie
         
        numberRandom = Math.floor( Math.random() * mesMots.length)
        outputSentences = mesPhrases[numberRandom]
        outputspan.textContent = outputSentences
    }
  //cas incorrect
    else{
    //progression
    
        question+=1
        updateScore()
     //regeneration de la sortie
        numberRandom = Math.floor( Math.random() * mesMots.length)
        outputSentences = mesPhrases[numberRandom]
        outputspan.textContent = outputSentences
    }
  }
  }
  


   else {
   blockUserInput.classList.add("erreur")
   errorMessage.classList.remove("incorectDefault")
   errorMessage.classList.add("incorect")
   
  }
})
