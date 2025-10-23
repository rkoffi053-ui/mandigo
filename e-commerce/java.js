// sliders

// sliders
//const slider = document.querySelector('.slider');
//const slides = document.querySelectorAll('.slide');
//const slideWidth = slides[0].offsetwidth;

//let currentIndex = 0

//function nexSlide() {
    //currentIndex++;
    //if (currentIndex >= slides.length) {
      //  currentIndex = 0; 
    //}
  //  updateSlider();
//}

//function updateSlider() {
    //slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    //const dots = document.querySelectorAll('.dot');
    //dots.forEach((dot,index) => {
    //    dot.classList.toggle('active',index === currentIndex);
  //  })
//}

//const slideDots = document.querySelector('.slider-dots');

//for (let i = 0; i < slides.length; i++) {
   // const dot = document.createElement('div');
    //dot.classList.add('dot');
    //dot.addEventListener('click', () => {
       // currentIndex = i;
        //updateSlider();
   // });
   // slideDots.appendChild(dot);
//}

//setInterval(nexSlide, 3000)//






//panier
function afficherPanierd(){
    const panierCart = document.getElementById("cart-Count")
    if (panierCart) {
        panierCart.textContent = `panier : ${panier.length} article(s)`;
    }
}

function afficherPaniec(){
    const total = document.getElementById("totalPanier");
    let totalPrix = 0;

    panier.forEach(p => {
        const li = document.createElement("li");
        li.textContent = `${p.nom} - ${p.prix} FCFA`;
        liste.appendChild(li);
        totalPrix += p.prix;
    });
    total.textContent = totalPrix.toFixed(2);
}



let cart = [];
let cartCount = 0;

function updateCartCount(){
    cartCountElement.texContent = cartCount;
}


function addTocart(e){
    const productId = parseInt(e.target.getAttruibte('data-id'));
    const product = product.find(p => p.id === productId);

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    }
    else{
        cart.push({
            ...product,
            quantity: 1
        })
    }
    cartCount++;
    
    updateCartCount();

    e.target.texContent = 'Ajouté !';
    e.target.style.backgroundColor = '#2ecc71';

    setTimeout(() => {
       e.target.texContent = 'Ajouter au panier';
   e.target.style.backgroundColor = '#3498db';
    })
}





function ajouterAuPanier(nom, prix){
    let panier=JSON.parse(localStorage.getItem("panier"))||[];
    panier.push({nom,prix});
    localStorage.setItem("panier",JSON.stringify(panier))
    ;alert(nom+" a été ajouté au panier !");
}

function afficherPanier(){
    let panier=JSON.parse(localStorage.getItem("panier"))||[];
    let html="<ul>";
    let total=0;
    panier.forEach((p,i)=>{html+=`<li>${p.nom} - ${p.prix} FCFA <button onclick="retirer(${i})">retirer du panier</button></li>`;total+=p.prix});
    html+=`</ul><p>Total : ${total} FCFA</p>`;
    document.getElementById("panier").innerHTML=html;
}

function retirer(i){
    let p=JSON.parse(localStorage.getItem("panier"))||[];
    p.splice(i,1);localStorage.setItem("panier",JSON.stringify(p));location.reload();
}

function validerCommande(){
    let num="ShopCMD"+Math.floor(Math.random()*100000);
    localStorage.setItem("numCommande",num);
    window.location.href="confimation.html";return false;
}
function filtrerProduits(){
    let q=document.getElementById(".search").value.toLowerCase();
    let produits=document.querySelectorAll(".produit");
    produits.forEach(p=>{p.style.display=p.dataset.nom.includes(q)?"inline-block":"none"});
}

window.onload=function(){
    if(document.getElementById("panier"))afficherPanier();
    let n=localStorage.getItem("numCommande");
    if(document.getElementById("numCommande")&&n)document.getElementById("numCommande").textContent=n;
}







//document.getElementById("ajouter").addEventListener("click", function() {
   // let panier = document.getElementById("panier");
    //let nouvelElement = document.createElement("div");
    //nouvelElement.className = "item"; // Ajout d'une classe CSS
   // nouvelElement.textContent = "Produit ajouté !";
    //panier.appendChild(nouvelElement);
//})
