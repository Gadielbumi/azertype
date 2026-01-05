//initialisation varible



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

//elaboration de l'algo
let radioChecked=document.querySelector('input[name="choix"]:checked')
let userChoice= radioChecked ? radioChecked.value : null
//actualisation 


//fin du choix 
//Faire choix random 
let numberRandom = Math.floor( Math.random() * mesMots.length)
let outputWord = mesMots[numberRandom]
let outputSentences =mesPhrases[numberRandom]
let outputspan =document.getElementById("systemWord")
//debut des cas possible
if (userChoice==="mots"){
   //modifier la sortie 
   outputspan.textContent = outputWord
}