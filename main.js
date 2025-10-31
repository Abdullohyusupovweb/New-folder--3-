const formEl=document.querySelector(".form");
const inputEl=document.querySelector(".input");
const listEl=document.querySelector(".todos");

const todos=[]


formEl.addEventListener("submit",(e)=>{
    e.preventDefault();
    if(!inputEl.value.trim())return 



    const todo={
        id:Math.random(),
        text: inputEl.value,
        isComplited: false,
        time: new Date().getUTCDate(),
    }

    todos.push(todo);
    createUi(todos);
    console.log(todos);
     
    formEl.reset();
})

const createUi=(todos)=>{
    listEl.innerHTML=" ";
    todos.array.forEach((text,time,isComplited ) => {
        const li=document.createElement("li")
        li.textContent=text 
        listEl.append(li);
    });

}