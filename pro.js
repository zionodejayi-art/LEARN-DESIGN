const menu = document.getElementById("menuToggle")
const navLinks = document.getElementById("navLinks")

menu.addEventListener("click", () => {
  navLinks.classList.toggle("show")
})


const toggle = document.getElementById("toggleSwitch")
const price = document.getElementById("price")
const summaryPrice = document.getElementById("summaryPrice")
const totalPrice = document.getElementById("totalPrice")

let yearly = false

toggle.addEventListener("click", () => {

yearly = !yearly
toggle.classList.toggle("yearly")

if(yearly){

price.innerHTML = "$290 <small>/year</small>"
summaryPrice.innerText = "$290"
totalPrice.innerText = "$290"

}else{

price.innerHTML = "$29 <small>/month</small>"
summaryPrice.innerText = "$29"
totalPrice.innerText = "$29"

}

})

// const subscribeBtn = document.getElementById("subscribeBtn")
// const successMessage = document.getElementById("successMessage")

// subscribeBtn.addEventListener("click", () => {

// subscribeBtn.classList.add("loading")
// subscribeBtn.innerText = "Processing..."

// setTimeout(() => {

// subscribeBtn.innerText = "Subscribed ✓"
// successMessage.style.display = "block"
// successMessage.innerText = "🎉 Subscribed to Design Learn Pro!"

// }, 2500)

// })

const subscribeBtn = document.getElementById("subscribeBtn")
const successMessage = document.getElementById("successMessage")
const errorMessage = document.getElementById("errorMessage")

const fullname = document.getElementById("fullname")
const email = document.getElementById("email")
const card = document.getElementById("card")
const expiry = document.getElementById("expiry")
const cvv = document.getElementById("cvv")

subscribeBtn.addEventListener("click", () => {

if(
fullname.value.trim() === "" ||
email.value.trim() === "" ||
card.value.trim() === "" ||
expiry.value.trim() === "" ||
cvv.value.trim() === ""
){

errorMessage.style.display = "block"
errorMessage.innerText = "⚠ Please fill in all payment information before subscribing."
return

}

errorMessage.style.display = "none"

subscribeBtn.classList.add("loading")
subscribeBtn.innerText = "Processing..."

setTimeout(() => {

subscribeBtn.innerText = "Subscribed ✓"
successMessage.style.display = "block"
successMessage.innerText = "🎉 Subscribed to Design Learn Pro!"

}, 2500)

})