var products = [
    {
        id:1 ,
        img:"./images/sunglasses/1.webp" ,
        name:"Product sun one",
        price:200,
        quantity:1,
        totall:200,


    },
    {
        id:2 ,
        img:"./images//sunglasses/2.webp" ,
        name:"Product sun  Two",
        price:200,
                quantity:1,
        totall:200,

    },
    {
        id:3 ,
        img:"./images/sunglasses/3.webp" ,
        name:"Product sun Three",
        price:200,
                quantity:1,
        totall:200,

    },
    {
        id:4 ,
        img:"./images/sunglasses/4.webp" ,
        name:"Product sun Four",
        price:200,
                quantity:1,
        totall:200,

    },
    {
        id:5 ,
        img:"./images/sunglasses/5.webp" ,
        name:"Product sun Five ",
        price:200,
                quantity:1,
        totall:200,

    },
    {
        id:6 ,
        img:"./images/sunglasses/6.webp" ,
        name:"Product sun Six",
        price:200,
                quantity:1,
        totall:200,

    }
    
]
let shortsContanier=document.querySelector('.shorts .contanier')
function setIemsOnDom(){
    let card=''
    for(let i=0;i<products.length;i++){
        card+=`<div class="cerds">
                   <div class="three-3">
                 <img src="${products[i].img}" alt="">
                   </div>
                   <div class="two-2">
                 <b>${products[i].name}</b>
                 <p>Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex tempore dolor in, accusantium laudantium accusamus</p>
                 <div>
                    <span>$${products[i].price}</span>
                 <button onclick="addToCart(${i})"<i class="fa-solid fa-cart-shopping"></i>Add To Cart</button>
                 </div>
                     </div>
               </div>`
    }
    shortsContanier.innerHTML=card
}
setIemsOnDom()
let cardContanier=document.querySelector('.cart_product')
let tota =document.querySelector('.asd')
let storedData =localStorage.getItem('cardData')

if(storedData){
    cart = JSON.parse(storedData)
}else{
    cart = []
}

function addToCart(index) {
      const productToAdd = products[index];

  const existingProduct = cart.find(products => products.name === productToAdd.name);

  if (existingProduct) {
    
    existingProduct.quantity++;
  } else {
    productToAdd.quantity = 1; 
    cart.push(productToAdd);
  }
    displayProducts(); 
}
 displayProducts()

function displayProducts(){
    let totall=0
    let totalItems =0
  let product =cart.map((value ,index)=>{
    totall +=value.price *value.quantity
    totalItems +=value.quantity;
   return `<div class="append">
                        <div class="details_one">
                            <img src="${value.img}" alt="">
                            <div>
                                <p>${ value.name}</p>
                                <p>$${ value.price}</p>
                            </div>
                        </div>
                        <div class="details_two">
                            <div>
                                <button id="minus"  onclick="changequantity(${index} , ${value.quantity -  1} ,${value.id})"  >-</button>
                                 <span class=" "  >${value.quantity}</span>

                                <button id="plus" onclick="changequantity(${index} , ${value.quantity + 1} , ${value.id})" >+</button>
                            </div>
                            <i onclick="deleteProducts(${index})" class="fa-solid fa-trash"></i>
                        </div>
                    </div>`
  }).join('')
 if( cart.length >0){
      cardContanier.innerHTML=product
  
 }else{
    cardContanier.innerHTML=`Your Cart Is Empty `
 }

      tota.innerHTML=`$${totall}`;
      document.querySelector('.qwe').innerHTML=totalItems
      document.querySelector('.ert').innerHTML=`$${totall}`
      localStorage.setItem( 'cardData' , JSON.stringify( cart ))

}
function deleteProducts(index){
    cart.splice(index,1)
 displayProducts()

}
function changequantity(index , quantity ,id){
    if(quantity == 0){
        cart.splice(index,1)
    }else{
        cart[index].quantity = quantity ;
        cart[index].totall = quantity * cart[index].price;
    }
    displayProducts()
   
}
const menuicon =document.querySelector('.fa-bars')
const menulist =document.querySelector('nav ul')
menuicon.addEventListener('click',function(){
  this.classList.toggle('open')
  menulist.classList.toggle('open')
})
document.querySelector(".a").onclick = function(){
    document.querySelector("body").classList.add("open")
}
document.querySelector(".fa-circle-xmark").onclick = function(){
    document.querySelector("body").classList.remove("open")
}
AOS.init();
