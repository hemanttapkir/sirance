const handleCheckout = async (variantId: string, email: string) => {
    const response = await fetch("/api/checkout", {
      method: "POST",
      body: JSON.stringify({ variantId, userEmail: email }),
    });
  
    const { url } = await response.json();
    
    // Redirect user to the secure Lemon Squeezy payment page
    if (url) window.location.href = url;
  };