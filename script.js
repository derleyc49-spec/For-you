let current = 0;
let pages = [];

function checkPassword() {
  if (document.getElementById("password").value === "007@Mary") {
    show("cover");
  } else {
    document.getElementById("error").innerText = "Senha errada";
  }
}

function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function openBook() {
  current = 0;
  show("book");
  createPages();
}

function createPages() {
  const container = document.getElementById("pages-container");
  if (container.innerHTML !== "") return;

  const textos = [
`Mary (Batman) 🦇
Nesse último tempo conversando contigo…
eu me animo quando vejo tua mensagem.
É algo simples mas muito bom.
Você aparece tipo Batman kkk.
Mas sempre melhora meu dia.
Eu gosto disso.
E gosto de falar contigo.`,

`Tudo é leve contigo.
Sem pressão.
Só acontece.
E eu gosto disso.
É raro hoje em dia.
Algo simples assim.
Algo verdadeiro.
E eu valorizo.`,

`Eu até rio quando você some.
Mas sinto falta.
Porque tua presença é boa.
É leve.
É diferente.
E já tem valor pra mim.
E isso é real.`,

`Eu tô ansioso pra te ver.
Sem pressa.
Só viver o momento.
Sendo nós mesmos.
E deixando acontecer.
Quero te conhecer mais.
De verdade.`,

`Próxima página em branco para podermos escrever nossa história juntos 💌

Uma semana já…
esperando uma resposta sua.!`
  ];

  for (let i = 0; i < 50; i++) {
    let div = document.createElement("div");
    div.className = "page";

    let text = document.createElement("div");
    text.className = "text-content";

    if (i < textos.length) {
      text.innerHTML = textos[i].replace(/\n/g,"<br>");
    } else {
      text.contentEditable = true;
      text.innerHTML = localStorage.getItem("p"+i) || "";
      text.oninput = ()=> localStorage.setItem("p"+i,text.innerHTML);
    }

    let num = document.createElement("div");
    num.className = "page-number";
    num.innerText = i+1;

    div.appendChild(text);
    div.appendChild(num);
    container.appendChild(div);
  }

  pages = document.querySelectorAll(".page");
  pages[0].classList.add("active");

  applySavedColors();
}

function nextPage() {
  if (current < pages.length - 1) {
    pages[current].classList.remove("active");
    current++;
    pages[current].classList.add("active");
  }
}

function prevPage() {
  if (current === 0) {
    show("cover");
    return;
  }
  pages[current].classList.remove("active");
  current--;
  pages[current].classList.add("active");
}

/* PERSONALIZAÇÃO */
function toggleSettings(){
  const p = document.getElementById("settings");
  p.style.display = p.style.display === "flex" ? "none" : "flex";
}

function setColor(c){
  localStorage.setItem("bookColor", c);
  document.querySelectorAll(".page").forEach(p=>p.style.background=c);
}

function setTextColor(c){
  localStorage.setItem("textColor", c);
  document.querySelectorAll(".text-content").forEach(t=>t.style.color=c);
}

function applySavedColors(){
  let bc = localStorage.getItem("bookColor");
  let tc = localStorage.getItem("textColor");

  if(bc){
    document.querySelectorAll(".page").forEach(p=>p.style.background=bc);
  }

  if(tc){
    document.querySelectorAll(".text-content").forEach(t=>t.style.color=tc);
  }
}
