const input_tarefa = document.getElementById("taskInput")
const btnAdicionar = document.getElementById("addTaskBtn")
const tarefas = document.getElementById("taskList")

const adicionar = () => {
  const tarefas_adicionadas = input_tarefa.value.trim()
  if (!tarefas_adicionadas) {
    alert("Digite uma tarefa")
    return
  }

  const li = document.createElement("li")
  li.classList.add("li")

  const span = document.createElement("span")
  span.classList.add("texto")
  span.innerText = tarefas_adicionadas

  const acoes = document.createElement("div")
  acoes.classList.add("acoes")

  const checagem = document.createElement("input")
  checagem.type = "checkbox"
  checagem.classList.add("checagem")

  const remove = document.createElement("button")
  remove.innerText = "Remover"
  remove.classList.add("remove")
  remove.addEventListener("click", () => {
    const confirmar = confirm("Deseja realmente remover esta tarefa?")
    if (confirmar) {
      li.remove()
    }
  })

  checagem.addEventListener("change", () => {
    li.classList.toggle("done", checagem.checked)
    remove.disabled = checagem.checked
  })

  li.addEventListener("dblclick", ()=> {
    const editar_tarefa = prompt("Digite a nova tarefa", span.innerText)
    if (editar_tarefa !== null && editar_tarefa.trim()){
      span.innerText = editar_tarefa
    }
  })

  acoes.appendChild(remove)
  acoes.appendChild(checagem)

  li.appendChild(span)
  li.appendChild(acoes)

  tarefas.appendChild(li)

  input_tarefa.value = ""
  input_tarefa.focus()
}

btnAdicionar.addEventListener("click", adicionar)
input_tarefa.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault()
    adicionar()
  }
})
const botoes = document.querySelectorAll(".filtro button")
botoes.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoes.forEach((btn) => {
      btn.classList.remove("active")
    })
    btn.classList.add("active")
  })
})


const aplicarFiltro = (tipo)=> {
  const li = document.querySelectorAll("li")
  li.forEach((item)=> {
    if(tipo === "todas") {
      item.style.display = "flex"
    } else if (tipo === "concluidas") {
      item.style.display = item.classList.contains("done") ? "flex" : "none"
    } else if (tipo === "pendentes") {
      item.style.display = !item.classList.contains("done") ? "flex" : "none"
    }
  })
}

 document.querySelector(".Todas").addEventListener("click", () => aplicarFiltro("todas"))
 document.querySelector(".Concluidas").addEventListener("click", () => aplicarFiltro("concluidas"))
 document.querySelector(".Pendentes").addEventListener("click", () => aplicarFiltro("pendentes"))

