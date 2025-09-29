const addButton = document.querySelector(".add-button")
const form = document.querySelector("form")
const overlay = document.querySelector(".overlay")
const text = document.querySelector("textarea")
const showAll = document.getElementById("button1")
const showNotDone = document.getElementById("button2")
const showDone = document.getElementById("button3")
const addButtonText = document.querySelector("#button")
let input_field = document.querySelector(".input-field")
let soundClickx = document.getElementById("sound-clickX")
let countNoteO=0
addButton.addEventListener("click", (e) => {
  form.style.top = "70%"
  overlay.style.display = "block"
  soundClickx.currentTime = 0  
  soundClickx.play()
})

overlay.addEventListener("click", () => {
  form.style.top = "100%"
  overlay.style.display = "none"
})
function testText(textP) {
  let ValueText = textP.value.trim()
  return ValueText !== ""
}
function ClickColor(para,button) {
  para.style.backgroundColor="#e7fbe9"
  para.style.color= "#1e2d0e"
  para.style.border="solid 3px #29de2f"
  button.style.backgroundColor="#29de2f"
  button.style.color="#29de2f"
}
let CardeAll=0
let TableNote=[]
addButtonText.addEventListener("click", () => {
  if (!testText(text)) return
  const DateAc = new Date().toLocaleString()
  let objetNote = { note: text.value, date: DateAc }
  TableNote.push(objetNote)   
  let div = document.createElement("div")
  div.classList.add("carde")
  div.innerHTML = `
    <p>${objetNote.note} <br> <small>${objetNote.date}</small></p>
    <button class="mark-done">&</button>
  `
  document.querySelector(".cartes-container").append(div)
  countNoteO += 1
  CardeAll+= 1

  const doneBtn = div.querySelector(".mark-done")
  doneBtn.addEventListener("click", () => {
    ClickColor(div, doneBtn)
    if (countNoteO!=0) {
      countNoteO -= 1
    }
    else{
      countNoteO=0
    }
    showDone.textContent= countNoteO
    countNoteGreen+=1
    showNotDone.textContent=countNoteGreen

  })
  form.style.top = "100%"
  overlay.style.display = "none"
  text.value = ""
  showAll.textContent=CardeAll
  showDone.textContent=countNoteO
})
function TestColor(element) {
  const bg = window.getComputedStyle(element).backgroundColor
  if (bg === "rgb(255, 243, 226)" ) {
    return true
  }
  return false
  }

showDone.addEventListener("click", () => {
  countNoteO = 0
  const allCards = document.querySelectorAll(".carde")
  allCards.forEach(card => {
    if (TestColor(card)) {
      card.style.display = "flex"
      countNoteO += 1
    } else {
      card.style.display = "none"
    }
  })
  showDone.textContent=countNoteO
  countNoteO = 0
})
let countNoteGreen=0
showNotDone.addEventListener("click", () => {
  const allCards = document.querySelectorAll(".carde")

  allCards.forEach(card => {
    if (!TestColor(card)) {
      card.style.display = "flex"

    } else {
      card.style.display = "none"
    }
  })
  // showNotDone.textContent=countNoteGreen
})
showAll.addEventListener("click", () => {
  const allCards = document.querySelectorAll(".carde")
  allCards.forEach(card => {
    card.style.display = "flex" 
  })
})

input_field.addEventListener("input", () => {
  const searchText = input_field.value.trim()
  const filtered = TableNote.filter(carte => {
    return carte.note.toLowerCase().includes(searchText.toLowerCase())
  })

  const allCards = document.querySelectorAll(".carde")
  allCards.forEach((card, index) => {
    card.style.display = filtered.includes(TableNote[index]) ? "flex" : "none"
  })
})


// Event loop Brawser : detecter Evenment liste d'entante 
// Les module : Exeport  , Import <script type="module" src=""></script> Type : export 
