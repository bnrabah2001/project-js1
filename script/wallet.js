var products = [
    {
        id:1 ,
        img:"./images/wallet/1.webp" ,
        name:"Product wallet one",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:2,
        img:"./images/wallet/2.webp" ,
        name:"Product wallet two",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:3 ,
        img:"./images/wallet/265e1c89f8e5f05e4137c05fbff8eff8.webp" ,
        name:"Product wallet Three",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:4 ,
        img:"./images/wallet/3.webp" ,
        name:"Product wallet Four",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:5 ,
        img:"./images/wallet/85926eee64aa3dce622b13c3ff39baf5.webp" ,
        name:"Product wallet Five",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:6 ,
        img:"./images/wallet/961a559a-ea56-42d0-bb16-84edd75701bd_800x800.webp" ,
        name:"Product wallet Six",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:7 ,
        img:"./images/wallet/98266a305f425f3796a80496a9dd8318.webp" ,
        name:"Product wallet Seven",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:8 ,
        img:"./images/wallet/9b85d83af488b86ed7d58c2f773f859c.webp" ,
        name:"Product wallet Eight",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:9 ,
        img:"./images/wallet/a7056e5656d55d29a0b52dcf3e24cfa9.webp" ,
        name:"Product wallet Nine",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:10 ,
        img:"./images/wallet/bcf00f17ea5aa6b2f6d75a9cb6d85ca9.webp" ,
        name:"Product wallet Ten",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:11 ,
        img:"./images/wallet/da4e0d061527635838a12b2731b29804.webp" ,
        name:"Product wallet Eleven",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:12 ,
        img:"./images/wallet/ebd3144ede51ce05853ec823490aa684.webp" ,
        name:"Product wallet Twelve",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:13 ,
        img:"./images/wallet/f98e96542299427240965816b9b7186e.webp" ,
        name:"Product wallet Thirteen",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:14 ,
        img:"./images/wallet/fca83b93-8f22-4cbd-91a2-29727666c7fb_800x800.webp" ,
        name:"Product wallet Fourteen",
        price:400,quantity:1,
        totall:400,
    },
    {
        id:15 ,
        img:"./images/wallet/uti.webp" ,
        name:"Product wallet Fifteen",
        price:400,quantity:1,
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
