// @ts-nocheck
"use strict";
// //--level 2
// class CheckPrice {
//   constructor(originalPrice) {
//     this.originalPrice = originalPrice;
//   }

//   defaultPrice() {
//     return this.originalPrice;
//   }

//   promotionPrice() {
//     return this.originalPrice <= 200
//       ? this.originalPrice * 0.9
//       : this.originalPrice - 30;
//   }

//   dayPrice() {
//     return this.originalPrice <= 200
//       ? this.originalPrice * 0.9
//       : this.originalPrice - 50;
//   }
//   preOrder() {
//     return this.originalPrice * 0.8;
//   }
// }

// function getPrice(originalPrice, typePromotion = "default") {
//   const checkPrice = new CheckPrice(originalPrice);
//   if (typePromotion === "preOrder") {
//     return checkPrice.preOrder();
//   }
//   //---gia gốc <= 200 => giảm 10%, còn lại thì giam 30đ
//   if (typePromotion === "promotion") {
//     return checkPrice.promotionPrice();
//   }

//   //---black friday promotion
//   if (typePromotion === "blackFriday") {
//     return checkPrice.dayPrice();
//   }

//   //--default
//   if (typePromotion === "default") {
//     return checkPrice.defaultPrice();
//   }
// }

/**
 * level 2xxx
 *
 */

function defaultPrice(originalPrice) {
  return originalPrice;
}

function preOrderPrice(originalPrice) {
  return originalPrice * 0.8; // giam 20%
}

function dayPrice(originalPrice) {
  return originalPrice <= 200 ? originalPrice * 0.9 : originalPrice - 30;
}
function blackDayPrice(originalPrice) {
  return originalPrice <= 200 ? originalPrice * 0.9 : originalPrice - 50;
}

function promotionPrice(originalPrice) {
  return originalPrice <= 200 ? originalPrice * 0.9 : originalPrice - 30;
}

//--object
const getPriceStrategies = {
  preOrder: preOrderPrice,
  promotion: promotionPrice,
  dayPrice,
  blackFriday: blackDayPrice,
  default: defaultPrice,
};

//-----ham getPrice
function getPrice(originalPrice, typePromotion = "default") {
  return getPriceStrategies[typePromotion](originalPrice);
}

console.log("----PRICE::", getPrice(260, "promotion"));
