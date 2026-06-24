let allProducts = [];
let currentProducts = [];

/* ==================================
   API 1 : GET ALL PRODUCTS
================================== */

fetch("https://dummyjson.com/products?limit=194")
.then(res => res.json())
.then(data => {

    allProducts = data.products;
    currentProducts = [...allProducts];

    renderProducts(currentProducts);
});


/* ==================================
   API 2 : GET ALL CATEGORIES
================================== */

fetch("https://dummyjson.com/products/categories")
.then(res => res.json())
.then(categories => {

    const select =
    document.getElementById("categorySelect");

    categories.forEach(cat => {

        const option =
        document.createElement("option");

        option.value = cat.slug;
        option.textContent = cat.name;

        select.appendChild(option);
    });
});


/* ==================================
   CATEGORY FILTER
================================== */

document
.getElementById("categorySelect")
.addEventListener("change", function(){

    const category = this.value;

    if(category === "all"){

        currentProducts = [...allProducts];

        renderProducts(currentProducts);

        return;
    }

    /* API 3 */

    fetch(`https://dummyjson.com/products/category/${category}`)
    .then(res => res.json())
    .then(data => {

        currentProducts = data.products;

        renderProducts(currentProducts);
    });

});


/* ==================================
   SEARCH
================================== */

document
.getElementById("search")
.addEventListener("input", function(){

    const value =
    this.value.toLowerCase();

    const filtered =
    currentProducts.filter(product =>
        product.title
        .toLowerCase()
        .includes(value)
    );

    renderProducts(filtered);
});


/* ==================================
   RENDER PRODUCTS
================================== */

function renderProducts(products){

    const box =
    document.getElementById("products");

    box.innerHTML = "";

    products.forEach(product => {

        const card =
        document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <img src="${product.thumbnail}">

            <div class="info">

                <div class="title">
                    ${product.title}
                </div>

                <p>
                    <strong>Brand:</strong>
                    ${product.brand || "N/A"}
                </p>

                <p>
                    <strong>Category:</strong>
                    ${product.category}
                </p>

                <p>
                    ⭐ ${product.rating}
                </p>

                <div class="price">
                    $${product.price}
                </div>

            </div>

        `;

        card.onclick = () =>
        showDetails(product.id);

        box.appendChild(card);
    });
}


/* ==================================
   API 4 : PRODUCT DETAILS
================================== */

function showDetails(id){

    fetch(`https://dummyjson.com/products/${id}`)
    .then(res => res.json())
    .then(product => {

        const gallery =
        product.images
        .map(img => `<img src="${img}">`)
        .join("");

        const reviews =
        product.reviews
        ? product.reviews.map(r => `
            <div class="review">
                <strong>${r.reviewerName}</strong>
                <br>
                ⭐ ${r.rating}
                <br>
                ${r.comment}
            </div>
        `).join("")
        : "No Reviews";

        document
        .getElementById("details")
        .style.display = "block";

        document
        .getElementById("details")
        .innerHTML = `

        <button
        class="back"
        onclick="closeDetails()">
        ← Back to Products
        </button>

        <div class="detail-container">

            <div class="detail-image">

                <img
                src="${product.thumbnail}">

                <div class="gallery">
                    ${gallery}
                </div>

            </div>

            <div class="detail-info">

                <h1>${product.title}</h1>

                <p>
                <strong>Brand:</strong>
                ${product.brand || "N/A"}
                </p>

                <p>
                <strong>Description:</strong>
                ${product.description}
                </p>

                <p>
                <strong>Category:</strong>
                ${product.category}
                </p>

                <p>
                <strong>Price:</strong>
                $${product.price}
                </p>

                <p>
                <strong>Discount:</strong>
                ${product.discountPercentage}%
                </p>

                <p>
                <strong>Rating:</strong>
                ⭐ ${product.rating}
                </p>

                <p>
                <strong>Stock:</strong>
                ${product.stock}
                </p>

                <p>
                <strong>Weight:</strong>
                ${product.weight || "N/A"} g
                </p>

                <p>
                <strong>SKU:</strong>
                ${product.sku || "N/A"}
                </p>

                <p>
                <strong>Availability:</strong>
                ${product.availabilityStatus || "In Stock"}
                </p>

                <p>
                <strong>Shipping:</strong>
                ${product.shippingInformation || "N/A"}
                </p>

                <p>
                <strong>Warranty:</strong>
                ${product.warrantyInformation || "N/A"}
                </p>

                <p>
                <strong>Return Policy:</strong>
                ${product.returnPolicy || "N/A"}
                </p>

                <p>
                <strong>Minimum Order:</strong>
                ${product.minimumOrderQuantity || "N/A"}
                </p>

                <p>
                <strong>Tags:</strong>
                ${product.tags?.join(", ") || "N/A"}
                </p>

                <p>
                <strong>Barcode:</strong>
                ${product.meta?.barcode || "N/A"}
                </p>

                <p>
                <strong>Created:</strong>
                ${product.meta?.createdAt || "N/A"}
                </p>

                <p>
                <strong>Updated:</strong>
                ${product.meta?.updatedAt || "N/A"}
                </p>

                <div class="btns">
                    <button>Add To Cart</button>
                    <button>Buy Now</button>
                </div>

                <div class="reviews">
                    <h3>Customer Reviews</h3>
                    ${reviews}
                </div>

            </div>

        </div>
        `;
    });
}


function closeDetails(){

    document
    .getElementById("details")
    .style.display = "none";
}