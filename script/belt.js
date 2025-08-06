var products = [
    {
        id:1 ,
        img:"./images/Belt/1.webp" ,
        name:"Product belt one",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:2,
        img:"./images/Belt/2.webp" ,
        name:"Product belt two",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:3 ,
        img:"./images/Belt/3.webp" ,
        name:"Product belt Three",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:4 ,
        img:"./images/Belt/635a30ff3f0cf04ae881f6014e5be3a5.webp" ,
        name:"Product belt Four",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:5 ,
        img:"./images/Belt/7ebb8fbf5d9beb38996cc1f049d457f7.webp" ,
        name:"Product belt Fiv",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:6 ,
        img:"./images/Belt/86c5229dd29a01fd5b440d75895067dc.webp" ,
        name:"Product belt Six",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:7 ,
        img:"./images/Belt/961091a849c237bfa68c542167762bfd.webp" ,
        name:"Product belt Seven",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:8 ,
        img:"./images/Belt/e.webp" ,
        name:"Product belt Eight",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:9 ,
        img:"./images/Belt/e0e4635c-0a60-46de-b574-1d843576fae8_1200x1200.webp" ,
        name:"Product belt Nine",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:10 ,
        img:"./images/Belt/e5997fd073715cce84cc865884a59973.webp" ,
        name:"Product belt Ten",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:11 ,
        img:"./images/Belt/e7afb4f6c1a37a1674abf0868e694376.webp" ,
        name:"Product belt Eleven",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:12 ,
        img:"./images/Belt/eda62a48-34bb-416d-a2b8-dac95d09bec1_1200x1200.webp" ,
        name:"Product belt Twelve",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:13 ,
        img:"./images/Belt/ee.webp" ,
        name:"Product belt Thirteen",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:14 ,
        img:"./images/Belt/f697310ba169bfa1a5c0b5605dd58f4e.webp" ,
        name:"Product belt Fourteen",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:15 ,
        img:"./images/Belt/f8e3c80b4ab056e10d870d625bfbfad6.webp" ,
        name:"Product belt Fifteen",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:16 ,
        img:"./images/Belt/r.webp" ,
        name:"Product belt Sixteen",
        price:400,
        quantity:1,
        totall:400,
    },
    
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
console.log(storedData);


function addToCart(index) {
      const productToAdd = products[index]; // المنتج اللي هنضيفه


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
