import React from 'react';
export default function App(){
  return (<div>
    <button id="checkout-btn" onClick={()=>fetch('/api/checkout',{method:'POST'})}>Checkout</button>
    <button id="signup-btn">Sign Up</button>
    <a href="/pricing">Pricing</a>
  </div>);
}
