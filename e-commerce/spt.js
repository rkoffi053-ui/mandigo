

//panier
let cart = [];
let cartCount = 0

function addTocart(e){
    const productId = parseInt(e.target.getAttruibte('data-id'));
    const product = products.find(p => p.id === productId);

    const existingItem = cart.find(p => p.id === productId);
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
    è
    updateCartCount();

    e.target.texContent = 'Ajouté !';
    e.target.style.backgroundColor = '#2ecc71';

    //setTimeout(() => {
       // e.target.texContent = 'Ajouter au panier';
   // e.target.style.backgroundColor = '#3498db';
   // })
}








// sliders
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const slideWidth = slides[0].offsetwidth;

let currentIndex = 0

function nexSlide() {
    currentIndex++;
    if (currentIndex >= slides.length) {
        currentIndex = 0; 
    }
    updateSlider();
}

function updateSlider() {
    slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot,index) => {
        dot.classList.toggle('active',index === currentIndex);
    })
}

const slideDots = document.querySelector('.slider-dots');

for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    dot.addEventListener('click', () => {
        currentIndex = i;
        updateSlider();
    });
    slideDots.AppendChild('dot');
}

setInterval(nexSlide, 3000)












//donnée des produits
const produits=[
    {
        id :1,
        name: "Samsung A05",
        category: "Samsung",
        price: 52000,
        oldprice: 85000,
        Image: "i3.gif",
        badge: "Promo",
    },
]

