var inc= document.getElementsByClassName("fa-plus-circle")
var dec= document.getElementsByClassName("fa-minus-circle")
var quantity= document.getElementsByClassName("quantity")

var remove= document.getElementsByClassName("fa-trash-alt")
var card= document.getElementsByClassName("c")
var parentel= document.getElementsByClassName("list-products")[0]

var heart= document.getElementsByClassName("fa-heart")

var sumproduct=[0,0,0]

for (let i = 0; i < quantity.length; i++) {
 
  inc[i].addEventListener("click", function addquantity() {
    var q=quantity[i].innerHTML
    q++
    quantity[i].innerHTML=q
    calculsumProduct(i)
})

dec[i].addEventListener("click", function decqun() {
    var q=quantity[i].innerHTML
    if (q != 0) {
        q--
        quantity[i].innerHTML=q
        calculsumProduct(i)
    }
})

remove[i].addEventListener("click", function remove() {

    sumproduct[i]=0
    CalculTotal()
   // parentel.removeChild(card[i]) fausse
   card[i].style.display="none"
    
})

heart[i].addEventListener("click",function like() {
    if (heart[i].style.color=="black") {
        heart[i].style.color="red"
    }
    else heart[i].style.color="black"
})
 
}

var total=document.getElementsByClassName("total")[0]
var price=document.getElementsByClassName("unit-price")


function CalculTotal() {
    let TotalPrice=0
    for (let i = 0; i < sumproduct.length; i++) {
        TotalPrice +=parseInt(sumproduct[i])
    }
    total.innerHTML=TotalPrice+" $"
}

function calculsumProduct(i) {

    sumproduct[i] = parseInt(quantity[i].textContent)*parseInt(price[i].textContent)
    CalculTotal()
}