// ========================================
// ТОВАРЫ
// ========================================

const products = [

    {
        id: 1,
        name: "Футболка базовая",
        price: 4990,
        image: "images/products/1.jpg",
        colors: ["white", "gray", "black"],
        type: "popular"
    },

    {
        id: 2,
        name: "Джинсы Urban",
        price: 12990,
        image: "images/products/1.jpg",
        colors: ["blue", "black"],
        type: "popular"
    },

    {
        id: 3,
        name: "Толстовка Basic",
        price: 8990,
        image: "images/products/1.jpg",
        colors: ["white", "gray", "black"],
        type: "popular"
    },

    {
        id: 4,
        name: "Кроссовки Urban",
        price: 15990,
        image: "images/products/1.jpg",
        colors: ["white", "black"],
        type: "popular"
    },

    {
        id: 5,
        name: "Куртка Oversize",
        price: 19990,
        image: "images/products/1.jpg",
        colors: ["black", "green"],
        type: "popular"
    },

    {
        id: 5,
        name: "Куртка Oversize",
        price: 19990,
        image: "images/products/1.jpg",
        colors: ["black", "green"],
        type: "popular"
    },


    {
        id: 6,
        name: "Футболка Oversize",
        price: 5990,
        image: "images/products/1.jpg",
        colors: ["white", "gray", "black"],
        type: "new"
    },

    {
        id: 7,
        name: "Худи Urban",
        price: 9990,
        image: "images/products/1.jpg",
        colors: ["black", "gray"],
        type: "new"
    },
    {
        id: 7,
        name: "Худи Urban",
        price: 9990,
        image: "images/products/1.jpg",
        colors: ["black", "gray"],
        type: "new"
    },

    {
        id: 8,
        name: "Новые джинсы",
        price: 13990,
        image: "images/products/1.jpg",
        colors: ["blue", "black"],
        type: "new"
    },

    {
        id: 9,
        name: "Рубашка Oversize",
        price: 7990,
        image: "images/products/1.jpg",
        colors: ["white", "black"],
        type: "new"
    },

    {
        id: 10,
        name: "Свитшот Urban",
        price: 8990,
        image: "images/products/1.jpg",
        colors: ["gray", "black"],
        type: "new"
    }

];


// ========================================
// КОЛЛЕКЦИИ
// ========================================

const collections = [

    {
        id: 1,
        title: "Весна / Лето 2026",
        description: "Легкие образы<br>для теплых дней",
        image: "images/collection/removebg-preview.png",
        link: "#"
    },

    {
        id: 2,
        title: "Urban Street",
        description: "Стильные образы<br>для города",
        image: "images/collection/removebg-preview.png",
        link: "#"
    },

    {
        id: 3,
        title: "Everyday",
        description: "Комфортная одежда<br>на каждый день",
        image: "images/collection/removebg-preview.png",
        link: "#"
    }

];


// ========================================
// СОЗДАНИЕ КАРТОЧКИ ТОВАРА
// ========================================

function createProductCard(product) {

    const card = document.createElement("div");

    card.classList.add("product-card");

    card.innerHTML = `

        <div class="product-images">

            <img 
                src="${product.image}" 
                alt="${product.name}"
            >

            <button class="favorite">

                <i class="fa-regular fa-heart"></i>

            </button>

        </div>


        <div class="product-info">

            <h3>
                ${product.name}
            </h3>

            <p class="price">
                ${product.price.toLocaleString("ru-RU")} тг
            </p>


            <div class="colors">

                ${product.colors.map(color => `
                    
                    <span 
                        style="background-color: ${color};"
                    ></span>

                `).join("")}

            </div>


            <button class="card-btn">
                В корзину
            </button>

        </div>

    `;

    return card;
}


// ========================================
// РЕНДЕР ТОВАРОВ
// ========================================

function renderProducts() {

    const popularContainer =
        document.querySelector("#popular-products");

    const newContainer =
        document.querySelector("#new-products");


    products.forEach(product => {

        const card = createProductCard(product);


        // Популярные товары

        if (product.type === "popular") {

            popularContainer.appendChild(card);

        }


        // Новинки

        if (product.type === "new") {

            newContainer.appendChild(card);

        }

    });

}


// ========================================
// СОЗДАНИЕ КАРТОЧКИ КОЛЛЕКЦИИ
// ========================================

function createCollectionCard(collection) {

    const card = document.createElement("div");

    card.classList.add("collection-card");


    card.innerHTML = `

        <div class="collection-info">

            <h3>
                ${collection.title}
            </h3>


            <p>
                ${collection.description}
            </p>


            <a href="${collection.link}">

                Смотреть коллекцию

                <i class="fa-solid fa-arrow-right"></i>

            </a>

        </div>


        <div class="collection-image">

            <img
                src="${collection.image}"
                alt="${collection.title}"
            >

        </div>

    `;


    return card;
}


// ========================================
// РЕНДЕР КОЛЛЕКЦИЙ
// ========================================

function renderCollections() {

    const container =
        document.querySelector("#collections-list");


    collections.forEach(collection => {

        const card =
            createCollectionCard(collection);


        container.appendChild(card);

    });

}


// ========================================
// ЗАПУСК
// ========================================

renderProducts();

renderCollections();