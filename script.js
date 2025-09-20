const input = document.querySelector(".int")
const btn = document.querySelector(".btn")
const minitudolist = document.querySelector(".tudo-list-item")

let localtudoitem = [];
const addtudolist = (e)=>{
    e.preventDefault();
    const localtudolist = input.value.trim();
    localtudoitem.push(localtudolist)
    console.log(localtudoitem)


    const div = document.createElement("div")
    div.classList.add("main-tudo-div")
    div.innerHTML = `<li>${input.value}</li> <button class="delete">delete</button>`;
    minitudolist.append(div);
}

btn.addEventListener("click",(e)=>{
    addtudolist(e)
})