//parti gauche 
//switching effect
let parent =document.getElementById("itemsimg")
let switchingEffect =document.getElementById("arrow-left")

 function findTheChild(){
    
    for(let i=0;i< parent.children.length;i++){

        let child = parent.children[i]
        let secondchild= parent.children[i+1]
         
    //test
        if(child.classList.contains("active")){  
        console.log("l'enfant trouver est: " + child.id+"et "+secondchild.id)
        }
    break
    }
        // child.classList.remove("active")
        // secondchild.classList.add("active")
    
 }
switchingEffect.addEventListener("click" ,findTheChild)