//parti gauche 
//switching effect
let parent =document.getElementById("itemsimg")
let switchingEffect =document.getElementById("arrow-right")

 function switchingTheChild(){
    let child
    let secondchild
    let parentLength=parent.children.length
    
    for(let i=0;i< parent.children.length;i++){

         child = parent.children[i]
         secondchild= parent.children[i+1]
         
    //test
        if(child.classList.contains("active")){  
            console.log("l'enfant trouver est: " + child.id+"et "+secondchild.id)
            child.classList.remove("active")
            secondchild.classList.add("active")
        break
        }       
    } 
} 
  

switchingEffect.addEventListener("click" ,switchingTheChild)