// const selectedRooms = document.getElementById("selected-rooms");
const roomImage = document.getElementById("room-image");
const proceedToBooking = document.getElementById("proceedToBooking");
const roomData = document.getElementById("room-data");
const roomCards = document.getElementById("room-cards");
const total = document.getElementById("totalPriceNumber");
const addToCart = document.getElementById("addToCart");
const promoCode = document.getElementById("promo-code");
const applyBtn = document.getElementById("applyBtn");
const discountContainer = document.getElementById("discount");
const promoCodeInput = document.getElementById("inputCoupone");
const alertBox = document.getElementById("alertbox");
const EmptyRooms = document.getElementById("EmptyRooms");
const items = document.getElementById("items");
const discountedTotalPrice = document.getElementById("discountedTotal");

alertBox.hidden = true;

promoCode.hidden = true; // Example promo code

proceedToBooking.hidden = true;
let totalPrice = 0;

const room = [];


const handleClick = (data) => {
  room.push(data);
  items.innerText = room.length;
  

  promoCode.hidden = false;
  roomData.hidden = true;
  proceedToBooking.hidden = false;
  const type = data.childNodes[7].childNodes[3].innerText;

  const name = data.childNodes[7].childNodes[5].innerText;
  const details = data.childNodes[7].childNodes[1].childNodes[1].innerText;
  const priceWithType =
    data.childNodes[7].childNodes[1].childNodes[3].innerText;

  const price = priceWithType.split(" ")[0];

  const priceNumber = parseInt(price);
  totalPrice = totalPrice + priceNumber;
  total.innerText = totalPrice + " tk";

  // console.log(price);

  const div = document.createElement("div");
  div.innerHTML = `

  <div class="bg-gray-200 grid grid-cols-1 gap-3 mb-4 p-4 rounded-lg">
  <h2 class="text-xl flex justify-between"><span class="font-bold">${type}</span><span>${priceWithType}</span></h2>
  <h1 class="text-xl">${name}</h1>
  <p class="text-blue-600 bg-blue-200 w-30 px-5 py-1 rounded-lg text-center font-bold">${details}</p></div>
`;
  roomImage.appendChild(div);
};

addToCart.addEventListener("click", () => {
  handleClick(roomOne);
});
addToCart2.addEventListener("click", () => {
  handleClick(roomTwo);
});
addToCart3.addEventListener("click", () => {
  handleClick(roomThree);
});
addToCart4.addEventListener("click", () => {
  handleClick(roomFour);
});
addToCart5.addEventListener("click", () => {
  handleClick(roomFive);
});
addToCart6.addEventListener("click", () => {
  handleClick(roomSix);
});
addToCart7.addEventListener("click", () => {
  handleClick(roomSeven);
});
addToCart8.addEventListener("click", () => {
  handleClick(roomEight);
});
addToCart9.addEventListener("click", () => {
  handleClick(roomNine);
});

proceedToBooking.addEventListener("click", () => {
  // Handle the booking process
  alert(alertBox.innerText);
  roomData.hidden = true;
  roomImage.innerHTML = ""; // Clear the room image container

  total.innerText = "0 tk";
 discountContainer.innerText = "0%";
 promoCodeInput.value = " ";
 promoCode.hidden = true;
 roomData.hidden = true;
 items.innerText = "0";
 discountedTotalPrice.innerText = "0.00 tk";


});



applyBtn.addEventListener("click", () => {

  const coupone = promoCodeInput.value.trim();
  if (coupone === " ") {
      alert("please enter your coupone code");
      return;
    }

    if (coupone === "DISCOUNT20") {
      const discountRate = 0.2;
      const discount = totalPrice * discountRate;
      const discountedTotal = totalPrice - discount;
      const discountPrice = totalPrice - discountedTotal;
      discountContainer.innerText = discountPrice.toFixed(2) + " tk";
      discountedTotalPrice.innerText = discountedTotal.toFixed(2) + " tk";
    } else {
      alert("Coupone dose not mach");
    }
});
