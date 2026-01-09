import {cart} from '../../data/cart.js'
import { getProduct } from '../../data/products.js';
import { deliveryOptions, getDeliveryOption } from '../../data/deliveryoption.js';

export function renderPaymentSummary(){
   let productPriceCents=0
   let shippingPriceCents=0
    cart.forEach((cartItem)=>{
        const product=getProduct(cartItem.productId)
        productPriceCents+= product.priceCents*cartItem.quantity
        const deliveryOption=getDeliveryOption(cartItem.deliveryOptionId)
        shippingPriceCents+= deliveryOption.priceCents
    })
   const totalBeforeTaxCents=productPriceCents+shippingPriceCents
    const taxCents = totalBeforeTaxCents*0.1
    const totalCents=totalBeforeTaxCents+taxCents
}