var products = [
    {
        id:1 ,
        img:"./images/bag/1.webp" ,
        name:"Product bag one",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:2 ,
        img:"./images/bag/15f11d7e-65fd-4260-9c3b-5ee02757edbf_1700x1700.webp" ,
        name:"Product bag  Two",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:3 ,
        img:"./images/bag/2.webp" ,
        name:"Product bag Three",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:4 ,
        img:"./images/bag/3.webp" ,
        name:"Product bag Four",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:5 ,
        img:"./images/bag/6348314ed158abf4b8d2ed4a7a2a5ba3.webp" ,
        name:"Product bag  Five ",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:6 ,
        img:"./images/bag/6c507beaa1358c3e8f518afc93a42889.webp" ,
        name:"Product bag   Six",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:7,
        img:"./images/bag/b8a5d41a606a467ffcc06bb474bcf368.webp" ,
        name:"Product bag  Seven",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:8 ,
        img:"./images/bag/bd986852-bcaa-4ff6-a1ff-894663a23d58_1700x1700.webp" ,
        name:"Product bag  Eight",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:9 ,
        img:"./images/bag/d78f476e-93e4-420d-a5c2-487ce2d73c31_1700x1700.webp" ,
        name:"Product bag  Nine",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:10 ,
        img:"./images/bag/f51d7064-914a-4746-9614-388521b01064_1700x1700.webp" ,
        name:"Product bag  Ten",
        price:200,
        quantity:1,
        totall:200,

    },
    {
        id:11 ,
        img:"./images/bag/pp.webp" ,
        name:"Product bag  Eleven",
        price:200,
        quantity:1,
        totall:200,

    },
    
]

let shortsContanier=document.querySelector('.shorts .contanier')
function setIemsOnDom(){
    let card=''
    for(let i=0; i<products.length; i++){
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
let card
let  rabahH =localStorage.getItem('cardData');
if( rabahH){
    cart = JSON.parse(rabahH)
}else{
    cart = []
}
// console.log(storedData);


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
      document.querySelector('.ert').innerHTML=`$${totall}`;
      localStorage.setItem('cardData', JSON.stringify( cart ));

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
new WOW().init();
AOS.init();
