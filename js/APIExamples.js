fetch('https://dummyjson.com/products?limit=20')
.then(res => res.json())
.then(data => displayProducts(data));

function displayProducts(productList)
{
    for(let product of productList.products)
    {
        createProduct(product);
    }    
}

function createProduct(product)
{
    //create elements that do not exist yet
    let section = document.getElementById("productSection");
    let article = document.createElement("article");
    let h1 = document.createElement("h1");
    let h2 = document.createElement("h2");
    let img = document.createElement("img");
    let pCategory = document.createElement("p");
    let pPrice = document.createElement("p");
    let pDescription = document.createElement("p");


//place values on elements 
h1.textContent = product.title;
h2.textContent = product.description;
img.src = product.thumbnail;
pCategory.textContent ="Category: " + product.category;
pPrice.textContent = "Price: $" + product.price;
pDescription.textContent = "Description: " + product.description;


//append elements to parent 
article.appendChild(h1);
article.appendChild(h2);
article.appendChild(img);
article.appendChild(pCategory);
article.appendChild(pPrice);
article.appendChild(pDescription);
section.appendChild(article);
}