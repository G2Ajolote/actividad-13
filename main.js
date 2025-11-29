import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
import { 
            getFirestore, 
            addDoc, 
            collection, 
            setDoc, 
            doc, 
            query, 
            where, 
            getDocs 
        } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const products = [
    // Los productos se cargarán desde Firestore
];

//const productos = []; el registo de firebase tiene que pasar toda la info con las imagenes a esta constante :D

// Firebase Firestore setup
const firebaseConfig = {
    apiKey: "AIzaSyAfFtdipoFLrcY5q5b32ILgNnN10c9IN-4",
    authDomain: "testform-efd1a.firebaseapp.com",
    projectId: "testform-efd1a",
    storageBucket: "testform-efd1a.firebasestorage.app",
    messagingSenderId: "233228132297",
    appId: "1:233228132297:web:4163f19cf2e84c4fd11218",
    measurementId: "G-5SQYCGSRX3"
}; 

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// Obtener elementos del formulario de contacto
const btnEnviar = document.getElementById("btnEnviar");
const inputName = document.getElementById("inputName");
const inputEmail = document.getElementById("inputEmail");
const inputPhone = document.getElementById("inputPhone");
const resultado = document.getElementById("resultado");

/*const idArt = document.getquerySelector("#idArt");
const nombreArt = document.getqueryselector("#nombreArt");
const marcaArt = document.getqueryselector("#marcaArt");
const precioArt = document.getqueryselector("#precioArt");*/
const btnAdd = document.getElementById("btnAdd");
const resultadoA = document.getElementById("resultadoA");
const btnBuscar = document.getElementById("btnBuscar");
const idArt = document.getElementById("idArt");
const nombreArt = document.getElementById("nombreArt");
const tipoArt = document.getElementById("tipoArt");
const precioArt = document.getElementById("precioArt");
const imagenArt = document.getElementById("imagenArt");

if (btnEnviar) {
    btnEnviar.addEventListener("click", async function(){
        try {
            // Validar que los campos no estén vacíos
            if (!inputName?.value || !inputEmail?.value || !inputPhone?.value) {
                resultado.innerHTML = "Por favor, completa todos los campos.";
                resultado.style.backgroundColor = "rgba(255, 0, 0, 0.1)";
                resultado.style.color = "#ff3333";
                resultado.classList.add("visible");
                return;
            }

            // Crear un ID único basado en la fecha y hora
            const contactoRef = doc(db, "Contactos", inputEmail.value);

            // Usar setDoc para guardar los datos
            await setDoc(contactoRef, {
                nombre: inputName.value,
                email: inputEmail.value,
                mensaje: inputPhone.value,
            });

            resultado.innerHTML = "¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.";
            resultado.style.backgroundColor = "rgba(75, 181, 67, 0.1)";
            resultado.style.color = "#4BB543";
            resultado.classList.add("visible");

            // Limpiar los campos del formulario
            inputName.value = "";
            inputEmail.value = "";
            inputPhone.value = "";

            // Ocultar el mensaje después de 5 segundos
            setTimeout(() => {
                resultado.classList.remove("visible");
            }, 5000);

        } catch (error) {
            resultado.innerHTML = "Error al enviar el mensaje: " + error.message;
            resultado.style.backgroundColor = "rgba(255, 0, 0, 0.1)";
            resultado.style.color = "#ff3333";
            resultado.classList.add("visible");
        }
    });
}

//Agregar articulos
if (btnAdd) {
    btnAdd.addEventListener("click", async function() {
        try {

            const productRef = doc(db, "Articulos", idArt.value);

            await setDoc(productRef, {
                nombreArt: nombreArt.value,
                tipoArt: tipoArt.value,
                precioArt: precioArt.value,
                imagenArt: `./img/${imagenArt.value}.jpg`
            });

            resultadoA.innerHTML = "PRODUCTO AGREGADO EXITOSAMENTE";
            resultadoA.style.backgroundColor = "rgba(75, 181, 67, 0.1)";
            resultadoA.style.color = "#4BB543";
            resultadoA.classList.add("visible");

            idArt.value = "";
            nombreArt.value = "";
            tipoArt.value = "";
            precioArt.value = "";
            imagenArt.value = "";

        }   
        
        catch (error) {
            resultadoA.innerHTML = "ERROR AL AGREGAR PRODUCTO " + error.message;
            resultadoA.style.backgroundColor = "rgba(255, 0, 0, 0.1)";
            resultadoA.style.color = "#ff3333";
            resultadoA.classList.add("visible");
        }
        
    });

    btnBuscar.addEventListener("click", async function(){
        // Puedes agregar más palabras clave al array
        const tiposBuscar = ["control", "audifono", "cargador","volante"]; // Ejemplo: busca estos tipos
        const q = query(collection(db, "Articulos"), where("tipoArt", "in", tiposBuscar));

        const querySnapshot = await getDocs(q);
        querySnapshot.forEach((doc) => {
            // doc.data() is never undefined for query doc snapshots
            console.log(doc.id, " => ", doc.data());
        });
    })

}

// Solo mostrar productos tipo "control" en index.html y controllers.html
const currentPage = window.location.pathname.split('/').pop();
const shouldShowControls = (currentPage === '' || currentPage === 'index.html' || currentPage === 'controllers.html');
/*const shouldShowHeadsets = (currentPage === '' || currentPage === 'index.html' || currentPage === 'headsets.html');
const shouldShowChargers = (currentPage === '' || currentPage === 'index.html' || currentPage === 'chargers.html');
const shouldShowWheels = (currentPage === '' || currentPage  === 'index.html' || currentPage === 'wheels.html');*/
const shouldShowHeadsets = (currentPage === 'headsets.html');
const shouldShowChargers = (currentPage === 'chargers.html');
const shouldShowWheels = (currentPage === 'wheels.html');

if (shouldShowControls) {
    document.addEventListener('DOMContentLoaded', async () => {
        const q = query(collection(db, "Articulos"), where("tipoArt", "==", "control"));
        const querySnapshot = await getDocs(q);
        products.length = 0; // Limpia el array antes de llenarlo
        querySnapshot.forEach((doc) => {
            products.push(doc.data());
        });
        displayProducts();
        renderCarouselProducts(products); 
    });
}

if (shouldShowHeadsets) {
    document.addEventListener('DOMContentLoaded', async () => {
        const q = query(collection(db, "Articulos"), where("tipoArt", "==", "audifono"));
        const querySnapshot = await getDocs(q);
        products.length = 0; // Limpia el array antes de llenarlo
        querySnapshot.forEach((doc) => {
            products.push(doc.data());
        });
        displayProducts();
        renderCarouselProducts(products); 
    });
}

if (shouldShowChargers) {
    document.addEventListener('DOMContentLoaded', async () => {
        const q = query(collection(db, "Articulos"), where("tipoArt", "==", "cargador"));
        const querySnapshot = await getDocs(q);
        products.length = 0; // Limpia el array antes de llenarlo
        querySnapshot.forEach((doc) => {
            products.push(doc.data());
        });
        displayProducts();              
        renderCarouselProducts(products); 
    });
}

if (shouldShowWheels) {
    document.addEventListener('DOMContentLoaded', async () => {
        const q = query(collection(db, "Articulos"), where("tipoArt", "==", "volante"));
        const querySnapshot = await getDocs(q);
        products.length = 0; // Limpia el array antes de llenarlo
        querySnapshot.forEach((doc) => {
            products.push(doc.data());
        });
        displayProducts();
        renderCarouselProducts(products); 
    });
}



//Mostrar productos
function displayProducts() {
    const productGrid = document.getElementById('products-container');
    if (!productGrid) return;

    // Solo estilos de grid, SIN fondo blanco, SIN border-radius, SIN box-shadow
    productGrid.style.display = 'grid';
    productGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';
    productGrid.style.gap = '2rem';
    productGrid.style.maxWidth = '1200px';
    productGrid.style.margin = '2rem auto';
    productGrid.style.padding = '2rem';
    productGrid.style.background = 'none';
    productGrid.style.borderRadius = '0';
    productGrid.style.boxShadow = 'none';
    productGrid.style.alignItems = 'stretch';

    productGrid.innerHTML = products.map(product => `
        <div class="product-card" style="
            background: #fff;
            border-radius: 15px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.18);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            padding: 1.5rem 1rem 1rem 1rem;
            min-height: 420px;
            max-width: 350px;
            margin: auto;
            transition: box-shadow 0.3s;
        ">
            <div style="
                width: 100%;
                height: 220px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: #f9f9f9;
                border-radius: 12px 12px 0 0;
                overflow: hidden;
                margin-bottom: 1rem;
            ">
                <img src="${product.imagenArt || product.image}" alt="${product.nombreArt || product.name}" style="
                    max-width: 100%;
                    max-height: 100%;
                    object-fit: contain;
                    display: block;
                ">
            </div>
            <h3 style="
                font-size: 1.1rem;
                color: #222;
                margin: 0 0 0.5rem 0;
                text-align: center;
                min-height: 2.5em;
            ">${product.nombreArt || product.name}</h3>
            <p style="
                font-size: 1.05rem;
                font-weight: bold;
                color: #2575fc;
                margin: 0 0 1rem 0;
            ">$${(product.precioArt || product.price || 0).toString()}</p>
            <button class="add-to-cart" style="
                background: linear-gradient(90deg, #6a11cb, #2575fc);
                color: #fff;
                border: none;
                padding: 0.7rem 1.2rem;
                border-radius: 8px;
                cursor: pointer;
                font-weight: bold;
                margin-top: auto;
                transition: background 0.3s, transform 0.3s;
            ">Agregar al Carrito</button>
        </div>
    `).join("");
}

// Nueva función para renderizar productos en el carrusel
function renderCarouselProducts(productsToRender) {
    const carouselWrapper = document.querySelector('#product-carousel .swiper-wrapper');
    if (!carouselWrapper) return;
    carouselWrapper.innerHTML = '';
    productsToRender.forEach(product => {
        const slide = document.createElement('div');
        slide.classList.add('swiper-slide');
        // Usa el mismo diseño de tarjeta que en displayProducts()
        slide.innerHTML = `
            <div class="product-card" style="
                background: #fff;
                border-radius: 15px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.18);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: flex-start;
                padding: 1.5rem 1rem 1rem 1rem;
                min-height: 420px;
                max-width: 350px;
                margin: auto;
                transition: box-shadow 0.3s;
            ">
                <div style="
                    width: 100%;
                    height: 220px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #f9f9f9;
                    border-radius: 12px 12px 0 0;
                    overflow: hidden;
                    margin-bottom: 1rem;
                ">
                    <img src="${product.imagenArt || product.image}" alt="${product.nombreArt || product.name}" style="
                        max-width: 100%;
                        max-height: 100%;
                        object-fit: contain;
                        display: block;
                    ">
                </div>
                <h3 style="
                    font-size: 1.1rem;
                    color: #222;
                    margin: 0 0 0.5rem 0;
                    text-align: center;
                    min-height: 2.5em;
                ">${product.nombreArt || product.name}</h3>
                <p style="
                    font-size: 1.05rem;
                    font-weight: bold;
                    color: #2575fc;
                    margin: 0 0 1rem 0;
                ">$${(product.precioArt || product.price || 0).toString()}</p>
                <button class="add-to-cart" style="
                    background: linear-gradient(90deg, #6a11cb, #2575fc);
                    color: #fff;
                    border: none;
                    padding: 0.7rem 1.2rem;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: bold;
                    margin-top: auto;
                    transition: background 0.3s, transform 0.3s;
                ">Agregar al Carrito</button>
            </div>
        `;
        carouselWrapper.appendChild(slide);
    });
    if (window.swiper) {
        window.swiper.update();
    }
}


class ProductCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                 :host {
                    display: flex;
                    width: 100%;
                }
                .product-card {
                    background-color: var(--card-background);
                    border-radius: 15px;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                    width: 100%;
                    color: var(--text-color);
                }
                .product-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 8px 25px rgba(0,0,0,0.35);
                }
                .product-image-container {
                    background-color: #f9f9f9;
                    border-radius: 15px 15px 0 0;
                    padding: 1rem;
                    height: 250px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .product-image {
                    max-width: 100%;
                    max-height: 100%;
                    object-fit: contain;
                }
                .product-content {
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    flex-grow: 1;
                }
                .product-name {
                    font-size: 1.2rem;
                    margin: 0 0 0.5rem 0;
                    color: var(--secondary-color);
                }
                .product-price {
                    font-size: 1.1rem;
                    font-weight: bold;
                    color: var(--primary-color);
                    margin: 0.5rem 0;
                }
                .buy-button {
                    background: linear-gradient(90deg, #6a11cb, #2575fc);
                    color: white;
                    border: none;
                    padding: 0.8rem 1.5rem;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: bold;
                    transition: background 0.3s, transform 0.3s;
                    margin-top: 1rem;
                }
                .buy-button:hover {
                    background: linear-gradient(90deg, #2575fc, #6a11cb);
                    transform: scale(1.05);
                }
            </style>
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${this.dataset.image}" alt="${this.dataset.name}" class="product-image">
                </div>
                <div class="product-content">
                    <h3 class="product-name">${this.dataset.name}</h3>
                    <p class="product-price">$${this.dataset.price}</p>
                    <button class="buy-button">Add to Cart</button>
                </div>
            </div>
        `;
    }
}
customElements.define('product-card', ProductCard);

document.addEventListener('DOMContentLoaded', () => {
    const carouselWrapper = document.querySelector('#product-carousel .swiper-wrapper');
    const gridContainer = document.getElementById('products-container');
    const searchInput = document.getElementById('search-input');

    let activeContainer = null;
    let isSwiper = false;
    let category = null;

    if (carouselWrapper) {
        activeContainer = carouselWrapper;
        isSwiper = true;
    } else if (gridContainer) {
        activeContainer = gridContainer;
        category = gridContainer.dataset.category;
        // Aplica estilos modernos y responsivos al grid principal
        gridContainer.style.display = 'grid';
        gridContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';
        gridContainer.style.gap = '2rem';
        gridContainer.style.maxWidth = '1200px';
        gridContainer.style.margin = '2rem auto';
        gridContainer.style.padding = '2rem';
        gridContainer.style.background = 'var(--background, #fff)';
        gridContainer.style.borderRadius = '20px';
        gridContainer.style.boxShadow = '0 4px 24px rgba(0,0,0,0.10)';
        gridContainer.style.alignItems = 'stretch';
    }

    const renderProducts = (productsToRender, targetContainer) => {
        if (!targetContainer) return;
        targetContainer.innerHTML = '';
        productsToRender.forEach(product => {
            const productCard = document.createElement('product-card');
            productCard.dataset.name = product.name;
            productCard.dataset.image = product.image;
            productCard.dataset.price = product.price;
            productCard.dataset.description = product.description;

            if (isSwiper) {
                const swiperSlide = document.createElement('div');
                swiperSlide.classList.add('swiper-slide');
                swiperSlide.appendChild(productCard);
                targetContainer.appendChild(swiperSlide);
            } else {
                targetContainer.appendChild(productCard);
            }
        });
    };

    const initialProducts = category ? products.filter(p => p.category === category) : products.slice(0, 3);

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            const productSource = category ? products.filter(p => p.category === category) : products;

            const filteredProducts = productSource.filter(p => p.name.toLowerCase().includes(searchTerm));
            renderProducts(filteredProducts, activeContainer);
            if (isSwiper && window.swiper) {
                window.swiper.update();
            }
        });
    }

    if (activeContainer) {
        renderProducts(initialProducts, activeContainer);
    }

    if (isSwiper) {
        window.swiper = new Swiper('#product-carousel', {
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            observer: true,
            observeParents: true,
            breakpoints: {
                320: { slidesPerView: 1, spaceBetween: 20 },
                768: { slidesPerView: 2, spaceBetween: 30 },
                1024: { slidesPerView: 3, spaceBetween: 30 }
            }
        });
    }
});

