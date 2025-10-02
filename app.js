const header = document.querySelector(".hero-header");
const images = [
  "img2.png",
  "card1.jpg",
  "https://picsum.photos/id/1025/1600/900"
];

let current = 0;

function changeBackground() {
  header.style.setProperty("--bg-image", `url(${images[current]})`);
  current = (current + 1) % images.length;
}

// Inicializa y cambia cada 5 segundos
changeBackground();
setInterval(changeBackground, 5000);







const texts = [
  "Encuentra tu hogar ideal",
  "Compra tu casa soñada",
  "Propiedades en todo México"
];

let i = 0;
const heroTitle = document.querySelector(".hero-content h1");

function changeText(){
  heroTitle.style.opacity = 0;
  setTimeout(()=>{
    heroTitle.innerHTML = texts[i];
    heroTitle.style.opacity = 1;
    i = (i + 1) % texts.length;
  }, 500);
}

setInterval(changeText, 4000);





const PROPERTIES = [
  {id:1,type:"Casa",title:"Casa Moderna",state:"Ciudad de México",price:"$120,000",img:"card1.jpg",phone:"584242104172",description:"Hermosa casa moderna con 3 habitaciones, 2 baños y cocina equipada."},
  {id:2,type:"Apartamento",title:"Apartamento Familiar",state:"Guadalajara",price:"$95,000",img:"img4.png",phone:"584242104172",description:"Apartamento amplio ideal para familias, con 2 habitaciones y balcón panorámico."},
  {id:3,type:"Town-house",title:"Town-house Lujoso",state:"Monterrey",price:"$180,000",img:"img7.png",phone:"+584242104172",description:"Town-house de lujo con piscina privada y terraza panorámica."},
  {id:4,type:"Casa",title:"Casa de Campo",state:"Guadalajara",price:"$75,000",img:"https://picsum.photos/400/200?4",phone:"+584242104172",description:"Casa rústica en el campo, rodeada de naturaleza, ideal para descanso."},
];

// Renderiza tarjetas
// Renderiza tarjetas
function renderProperties(list, containerId){
  const container=document.getElementById(containerId);
  container.innerHTML="";
  list.forEach(p=>{
    const slide=document.createElement("div");
    slide.className="swiper-slide";
    slide.innerHTML=`
      <a href="property.html?id=${p.id}" class="card">
        <div style="position:relative">
          <img src="${p.img}" alt="${p.title}">
          <span class="badge">${p.type}</span>
          <span class="price">${p.price}</span>
        </div>
        <div class="card-body">
          <h4>${p.title}</h4>
          <div class="prop-meta">
            <span class="loc">${p.state}</span>
          </div>
        </div>
      </a>
    `;
    container.appendChild(slide);
  });
}


// Renderiza secciones por estado
function renderStates(filteredList){
  const states=[...new Set(filteredList.map(p=>p.state))];
  const section=document.getElementById("state-sections");
  section.innerHTML="";
  states.forEach(state=>{
    const wrapper=document.createElement("div");
    wrapper.className="state-section";
    wrapper.innerHTML=`
      <div class="state-header"><h3 class="state-title">${state}</h3></div>
      <div class="swiper"><div class="swiper-wrapper" id="state-${state}"></div><div class="swiper-pagination"></div></div>`;
    section.appendChild(wrapper);

    const list=filteredList.filter(p=>p.state===state);
    renderProperties(list,`state-${state}`);

    new Swiper(wrapper.querySelector(".swiper"),{
      slidesPerView:1.2,
      spaceBetween:12,
      pagination:{el:wrapper.querySelector(".swiper-pagination"),clickable:true},
      breakpoints:{720:{slidesPerView:3}}
    });
  });
}

// Inicialización
function init(){
  // Recientes → autoplay continuo
  renderProperties(PROPERTIES,"recent-properties");
  new Swiper(".section .swiper",{
    slidesPerView:1.2,
    spaceBetween:12,
    loop:true,
    speed:6000,
    autoplay:{delay:0,disableOnInteraction:false},
    allowTouchMove:false,
    freeMode:true,
    freeModeMomentum:false,
    breakpoints:{720:{slidesPerView:3}}
  });

  // Estados
  renderStates(PROPERTIES);
}

init();

// Filtros
document.getElementById("typeFilter").addEventListener("change",applyFilters);
/* document.getElementById("searchInput").addEventListener("input",applyFilters); */
// Poblar el select de estados/ciudades dinámicamente
function populateStateFilter(){
  const states=[...new Set(PROPERTIES.map(p=>p.state))];
  const stateSelect=document.getElementById("stateFilter");
  states.forEach(state=>{
    const opt=document.createElement("option");
    opt.value=state;
    opt.textContent=state;
    stateSelect.appendChild(opt);
  });
}
populateStateFilter();

// Eventos
document.getElementById("typeFilter").addEventListener("change",applyFilters);
document.getElementById("stateFilter").addEventListener("change",applyFilters);
document.getElementById("sortFilter").addEventListener("change",applyFilters);

function applyFilters(){
  const type=document.getElementById("typeFilter").value;
  const state=document.getElementById("stateFilter").value;
  const sort=document.getElementById("sortFilter").value;

  let filtered=PROPERTIES.filter(p=>
    (type==="all"||p.type===type)&&
    (state==="all"||p.state===state)
  );

  if(sort==="asc"){
    filtered.sort((a,b)=>parseInt(a.price.replace(/\D/g,""))-parseInt(b.price.replace(/\D/g,"")));
  }else if(sort==="desc"){
    filtered.sort((a,b)=>parseInt(b.price.replace(/\D/g,""))-parseInt(a.price.replace(/\D/g,"")));
  }

  renderStates(filtered);
}
