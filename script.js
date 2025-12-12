const notecontainer=document.querySelector(".notes-container");
const button=document.querySelector(".btn");
const notes=document.querySelectorAll(".input-box")

function shownotes(){
      notecontainer.innerHTML=localStorage.getItem("notes");
}

shownotes();




function updatedstorage(){
      localStorage.setItem("notes",notecontainer.innerHTML);
}




button.addEventListener("click",()=>{
      let inputbox=document.createElement("p");
      let img=document.createElement("img");
      inputbox.className="input-box";
      inputbox.setAttribute("contenteditable","true");
      img.src="https://tse2.mm.bing.net/th/id/OIP.5iX4rOilA1_BCXdjwn9JpAHaHa?pid=Api&P=0&h=180";
      notecontainer.appendChild(inputbox).appendChild(img);
})
notecontainer.addEventListener("click",function(e){
         if(e.target.tagName === "IMG"){
            e.target.parentElement.remove();
            updatedstorage();  
         }
         else if(e.target.tagName === "p"){
           notes=document.querySelectorAll(".input-box");
            notes.forEach(nt =>{
            nt.onkeyup=function(){
              updatedstorage();
            }
         })
         }
})