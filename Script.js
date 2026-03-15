const data = {

Electronics:[
{name:"Laptop",img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"},
{name:"Smartphone",img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
{name:"Tablet",img:"https://images.unsplash.com/photo-1585790050230-5dd28404ccb9"},
{name:"Smart Watch",img:"https://media.gettyimages.com/id/481616102/photo/apple-watch-sport.jpg?s=612x612&w=gi&k=20&c=y0vleYzoJnMML_SoO_Dbq5g4c3AyAgwBnADRTQHCTXY="},
{name:"Bluetooth Speaker",img:"https://images.unsplash.com/photo-1589003077984-894e133dabab"},
{name:"Headphones",img:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTpKLm5o9umcIhGSCDeK77cSeqf_TrWCA9vB3wMNbc-nqnVsN6f5yKChCz59JqJ_EW2j7WYP85QmZtMfJE255rlUGxewbEaFZy1lJYba3MckvkaYxoCMXcckybDVAkDERkebDqQEw&usqp=CAc"},
{name:"Gaming Mouse",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO6BPUfiLaD1Zse0ityxsFwjovPfJWCHmdYg&s"},
{name:"Keyboard",img:"https://cdn.mos.cms.futurecdn.net/E7oKNpmCRUGvQSzWqAkUXF-1920-80.jpg"},
{name:"Monitor",img:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf"},
{name:"Camera",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYjk3Lr7EzDL1TOWjZHYNTIhW4d355tvnCGA&s"}
],

Fashion:[
{name:"T-Shirts",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
{name:"Shirts",img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c"},
{name:"Jeans",img:"https://images.unsplash.com/photo-1542272604-787c3835535d"},
{name:"Jackets",img:"https://images.unsplash.com/photo-1551028719-00167b16eac5"},
{name:"Shoes",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
{name:"Sneakers",img:"https://media.istockphoto.com/id/1688015574/photo/white-sneaker-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=gz8bGn7h_eaF4uJGJjdZYYhJDrrigHAygo2Vi8tZjH8="},
{name:"Watches",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"},
{name:"Sunglasses",img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083"}
],

"Home & Kitchen":[
{name:"Mixer Grinder",img:"https://www.shop.preethi.in/cdn/shop/articles/banner-2_f1defaea-7664-4515-9c7b-abf726520d4b.jpg?v=1768550800"},
{name:"Electric Kettle",img:"https://cdn.shopify.com/s/files/1/0104/9211/7092/files/Module-2-min_82cd7e01-5bca-4044-a1bd-26a1d37c7d5b.jpg?v=1588403806"},
{name:"Air Fryer",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsUj1HVfsoHzNPCdOHQBMGJ_03H9rThkYKfw&s"},
{name:"Coffee Maker",img:"https://www.thespruceeats.com/thmb/tmFWyghk6mT-3BaeCgnt5k9_kkw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ses-product-balmuda-the-brew-coffee-maker-4-wdickey-004-90234c11f38a472a9f3a97f821a90aec.jpeg"},
{name:"Cooking Pan",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEK6K07ZHSBDUgDafMtsHYHz7WeNvO6yieaw&s"},
{name:"Dinner Set",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSowcTKICwXSXjFxJxTEmhtGGJ_MheKEL2nUQ&s"}
],

Gaming:[
{name:"Gaming Mouse",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9g9jXt029aNei4fA4n3QfXDr0S_UeBuwypw&s"},
{name:"Gaming Keyboard",img:"https://images.unsplash.com/photo-1541140532154-b024d705b90a"},
{name:"Gaming Headset",img:"https://images.unsplash.com/photo-1599669454699-248893623440"},
{name:"Gaming Chair",img:"https://ik.imagekit.io/2xkwa8s1i/img/chairs/office-chair/WSCHRMASTPGBPBRDBKBKMLR1_LS_011web.jpg?tr=w-3840"},
{name:"Controller",img:"https://cdn.mos.cms.futurecdn.net/cR9Sn7JStxm8HoDNW3J4Xn-1200-80.jpg"}
]

};

const store=document.getElementById("store");

Object.keys(data).forEach(category=>{

const title=document.createElement("div");
title.className="category-title";
title.innerText=category;

store.appendChild(title);

const container=document.createElement("div");
container.className="products";

data[category].forEach(product=>{

let price;

if(category==="Electronics"){
price=Math.floor(Math.random()*70000)+20000;
}
else{
price=Math.floor(Math.random()*3000)+500;
}

const card=document.createElement("div");
card.className="product";

card.innerHTML=`

<img src="${product.img}" alt="${product.name}">

<div class="product-info">

<h3>${product.name}</h3>

<p class="price">₹${price}</p>

<button onclick="addToCart('${product.name}',${price})">Add to Cart</button>

</div>

`;

container.appendChild(card);

});

store.appendChild(container);

});

function addToCart(name,price){

let cart=JSON.parse(localStorage.getItem("cart")) || [];

cart.push({name,price});

localStorage.setItem("cart",JSON.stringify(cart));

alert(name + " added to cart");

}