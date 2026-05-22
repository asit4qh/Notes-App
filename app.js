const addBtn = document.querySelector('#addBtn')
const main = document.querySelector("#main")

addBtn.addEventListener("click",()=>{
    addNote();
})

const saveNote = ()=>{
    const notes = document.querySelectorAll(".note textarea")
    const data = [];
    notes.forEach((note)=>{
        data.push(note.value)
    })
    localStorage.setItem("notes",JSON.stringify(data))
}
(function (){
    const lsnotes = localStorage.getItem("notes")
    console.log(lsnotes);
    
})
const addNote = ()=>{ 
    const note = document.createElement("div")
    note.classList.add("note")
    note.innerHTML = `
    <div class="tool">
        <i class="fa-regular save fa-floppy-disk"></i>
        <i class="fa-solid trash fa-trash"></i>
    </div>
    <textarea></textarea>`
    note.querySelector(".trash").addEventListener("click",()=>{
        note.remove()
        saveNote()
        console.log("Delete clicked");
        
    })

    note.querySelector('.save').addEventListener("click",()=>{
        saveNote()
    })
    main.appendChild(note)
    saveNote()
}

