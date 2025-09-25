// @ts-nocheck
"use strict";
function getPrice(originalPrice, typePromotion = "default") {
  if (typePromotion === "preOrder") {
    return originalPrice * 0.8; // discount 20%
  }
  //---gia gốc <= 200 => giảm 10%, còn lại thì giam 30đ
  if (typePromotion === "promotion") {
    return originalPrice <= 200 ? originalPrice * 0.1 : originalPrice - 30;
  }

  //---black friday promotion
  if (typePromotion === "blackFriday") {
    return originalPrice <= 200 ? originalPrice * 0.9 : originalPrice - 50;
  }

  //--default
  if (typePromotion === "default") {
    return originalPrice;
  }
}

console.log("----PRICE::", getPrice(400, "preOrder"));
