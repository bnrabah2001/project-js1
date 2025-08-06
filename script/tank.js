var products = [
    {
        id:1 ,
        img:"./images/tank top/061b0afffa946871d6f9a95e82d667c0.webp" ,
        name:"Product tankTop one",
        price:150,
        quantity:1,
        totall:150,
    },
    {
        id:2,
        img:"./images/tank top/1.png" ,
        name:"Product tankTop two",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:3 ,
        img:"./images/tank top/2.png" ,
        name:"Product tankTop Three",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:4 ,
        img:"./images/tank top/4690bde32b015caa66cd2ea486230b41.webp" ,
        name:"Product tankTop Four",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:5 ,
        img:"./images/tank top/65b884a7e4554fd041f9907d3cf2c2a3.webp" ,
        name:"Product tankTop Five",
        price:400,
        quantity:1,
        totall:400,
    },
    {
        id:6 ,
        img:"./images/tank top/773854ce32b225829b1f71fd56191c99.webp" ,
        name:"Product tankTop Six",
        price:250,
        quantity:1,
        totall:250,
    },
    {
        id:7 ,
        img:"./images/tank top/a09298395bab52ea215cadee8581884e.webp" ,
        name:"Product tankTop Seven",
        price:310,
        quantity:1,
        totall:310,
    },
    {
        id:8 ,
        img:"./images/tank top/e8f156bc17d52ed394d06eacdec0074b.webp" ,
        name:"Product tankTop Eight",
        price:330,
        quantity:1,
        totall:330,
    },
    {
        id:9 ,
        img:"./images/tank top/f2c9bee070eac7202958988bf929bb3b.webp" ,
        name:"Product tankTop Nine",
        price:300,
        quantity:1,
        totall:400,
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
