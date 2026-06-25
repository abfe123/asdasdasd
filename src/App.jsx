import React from 'react';
export default function App(){
  const handleCheckout = () => {
    fetch('/api/checkout', { method: 'POST' })
      .then((response) => {
        if (response.ok) {
          pendo.track("checkout_completed", {
            order_status: "success",
            response_ok: true
          });
        }
      });
  };

  const handleSignup = () => {
    // TODO: Add signup API call here
    pendo.track("signup_completed", {
      signup_method: "direct"
    });
  };

  return (<div>
    <button id="checkout-btn" onClick={handleCheckout}>Checkout</button>
    <button id="signup-btn" onClick={handleSignup}>Sign Up</button>
    <a href="/pricing">Pricing</a>
  </div>);
}
