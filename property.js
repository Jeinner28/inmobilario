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

// --- Texto rotativo en el Hero ---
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

// --- Datos de propiedades ---
const PROPERTIES = [
  {id:1,type:"Casa",title:"Casa Moderna",state:"Ciudad de México",price:"$120,000",img:"https://picsum.photos/800/400?1",phone:"521111111111",description:"Hermosa casa moderna con 3 habitaciones, 2 baños y cocina equipada. Incluye mobiliario de lujo."},
  {id:2,type:"Apartamento",title:"Apartamento Familiar",state:"Guadalajara",price:"$95,000",img:"https://picsum.photos/800/400?2",phone:"521111111112",description:"Apartamento amplio ideal para familias, con 2 habitaciones y balcón panorámico."},
  {id:3,type:"Town-house",title:"Town-house Lujoso",state:"Monterrey",price:"$180,000",img:"https://picsum.photos/800/400?3",phone:"521111111113",description:"Town-house de lujo con piscina privada, 4 habitaciones y terraza con vista a la ciudad."},
  {id:4,type:"Casa",title:"Casa de Campo",state:"Guadalajara",price:"$75,000",img:"https://picsum.photos/800/400?4",phone:"521111111114",description:"Casa rústica en el campo, rodeada de naturaleza, ideal para descanso y fines de semana."},
];

// Obtener ID desde la URL
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));
const property = PROPERTIES.find(p=>p.id===id);

// Renderizar detalle (solo una vez)
document.getElementById("property-detail").innerHTML = `
  <div class="property-detail-card">
    <div class="detail-header">
      <a href="index.html" class="btn-back">⬅ Volver</a>
    </div>
    <!-- Imagen principal -->
    <div class="main-image-container">
      <img id="mainImage" src="${property.img}" alt="Imagen principal de ${property.title}">
    </div>
    
    <!-- Carrusel de miniaturas -->
    <div class="image-carousel">
      <div class="carousel-wrapper">
        <img class="carousel-item selected" src="${property.img}" alt="Miniatura 1">
        <img class="carousel-item" src="https://picsum.photos/800/400?2" alt="Miniatura 2">
        <img class="carousel-item" src="https://picsum.photos/800/400?3" alt="Miniatura 3">
        <img class="carousel-item" src="https://picsum.photos/800/400?4" alt="Miniatura 4">
      </div>
    </div>

    <div class="card-body">
      <h2>${property.title}</h2>
      <p><strong>Tipo:</strong> ${property.type}</p>
      <p><strong>Ubicación:</strong> ${property.state}</p>
      <p><strong>Precio:</strong> ${property.price}</p>
      <p>${property.description}</p>
      <div style="margin-top:16px">
        <button class="btn-whatsapp" id="openModal">📲 Contactar por Whatsapp</button>
      </div>
    </div>
  </div>
`;

// --- Carrusel: cambiar imagen principal ---
document.querySelectorAll('.carousel-item').forEach(item => {
  item.addEventListener('click', () => {
    const mainImage = document.getElementById('mainImage');
    mainImage.src = item.src;
    document.querySelectorAll('.carousel-item').forEach(img => img.classList.remove('selected'));
    item.classList.add('selected');
  });
});

// --- Modal Lógica ---
const modal = document.getElementById("contactModal");
const cancelModal = document.getElementById("cancelModal");
const sendBtn = document.getElementById("sendWhatsApp");

// Abrir modal
document.getElementById("openModal").addEventListener("click", ()=> {
  modal.classList.add("active"); 
  document.body.style.overflow = "hidden";
});

// Cerrar modal
cancelModal.addEventListener("click", ()=> {
  modal.classList.remove("active");
  document.body.style.overflow = "";
});

window.addEventListener("click", e => {
  if(e.target === modal){
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
});

window.addEventListener("keydown", e => {
  if(e.key === "Escape" && modal.classList.contains("active")){
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// Enviar datos a WhatsApp
sendBtn.addEventListener("click", ()=>{
  const name = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phoneNumber").value.trim();

  if(name==="" || phone===""){
    alert("Por favor completa todos los campos.");
    return;
  }

  const message = `Hola soy ${name}, vengo de la página www.inmobiliario.com y estoy interesado en la propiedad: ${property.title}`;
  const url = `https://wa.me/${property.phone}?text=${encodeURIComponent(message)}`;

  window.open(url,"_blank");
  modal.classList.remove("active");
  document.body.style.overflow = "";
});
