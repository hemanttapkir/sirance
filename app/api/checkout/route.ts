import { createCheckout } from "@lemonsqueezy/lemonsqueezy.js";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { variantId, userEmail, productName } = await req.json();

    // Generate a checkout session
    const checkout = await createCheckout(
      process.env.LEMON_SQUEEZY_STORE_ID!, 
      variantId, 
      {
        checkoutData: {
          email: userEmail,
          custom: { product_name: productName }
        },
        productOptions: {
          redirectUrl: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
        },
      }
    );

    return NextResponse.json({ url: checkout.data.data.attributes.url });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create checkout" }, { status: 500 });
  }
}