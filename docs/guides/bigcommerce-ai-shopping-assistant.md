---
title: "AI Shopping Assistant for BigCommerce: Let Shoppers Ask, Compare and Add to Cart"
description: "Add an Ask AI chat to your BigCommerce search box. Shoppers ask in their own words, compare products, pick options and add to cart. Answers come from your catalog."
---

<!-- Facts from docs ch.16 + changelog 1.18.0/1.18.1 as of 2026-12-03. Video embeds: add YouTube IDs after upload. -->

# AI Shopping Assistant for BigCommerce

Some shoppers know the product name. Many don't. They type "waterproof boots for kids" or "a gift under $50" and hope the search box understands.

The PapaSearch AI Shopping Assistant adds an **Ask AI** button to your storefront search box. Shoppers ask in their own words, get a short answer with product cards from your catalog, compare products, choose options and add the right item to the cart without leaving the page.

The full reference is [Chapter 16: AI Shopping Assistant](../16-ai-shopping-assistant.md).

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1rem 0;">
  <iframe src="https://www.youtube.com/embed/kZAKWMmQL-A" title="AI Shopping Assistant for BigCommerce: full shopper walkthrough" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;"></iframe>
</div>

## What shoppers can do

| Shopper asks | What happens |
|---|---|
| "gears under $10" | A short answer with matching products from your catalog |
| "which one is cheaper?" | The assistant compares the products already in the chat |
| "oval pool, large" | The product card opens with **Large** already selected |
| "pick one for my 15x30 yard" | Suggested options are marked **Suggested**, with a short reason |
| "add 3 of these to my cart" | An **Add to your cart?** card with the options and quantity; nothing is added until the shopper clicks **Add to Cart** |

Product cards show the image, name and price and link to the product page. After **Add to Cart**, the card shows **Added ✓ · View cart** and the cart count in your theme's header updates.

## Answers come from your catalog

The assistant answers from your product names, prices, descriptions, options, SKUs and stock status. It does not see orders, carts or customer accounts.

Answers are written by AI and can be wrong, so the chat always shows: "AI-generated answers may be inaccurate. Please check the product page before buying."

Products that need personal input (an engraving text, a required checkbox) or have more than 4 options show **Choose Options**. That opens the product page with the options the shopper already chose preselected (themes based on Cornerstone), and the shopper finishes there.

## Turn it on

The assistant is included in the AI plans: Starter AI, Growth AI, Scale AI and Ultra AI.

1. From the PapaSearch Dashboard, click **AI Shopping Assistant**.
2. Switch on **Enable AI Shopping Assistant** and click **Save**. The setting applies to the channel selected at the top of the app.
3. Optional: write a **Greeting message** and up to three **Suggested prompts**. The **Shopper preview** shows the chat as shoppers will see it.
4. Optional: lower the **Message limits** per shopper and per store.

Turn the switch off at any time to remove the Ask AI button.

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1rem 0;">
  <iframe src="https://www.youtube.com/embed/sTtHPNm4MsI" title="Set up the AI Shopping Assistant on BigCommerce: tokens, pay-as-you-go and limits" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;"></iframe>
</div>

## What it costs

Each AI plan includes monthly AI tokens. One message uses about 2,700 tokens.

| Plan | Monthly AI tokens | About |
|---|---|---|
| Starter AI | 5,400,000 | 2,000 messages |
| Growth AI | 16,000,000 | 5,900 messages |
| Scale AI | 40,000,000 | 14,800 messages |
| Ultra AI | 80,000,000 | 29,600 messages |

When the monthly tokens run out, the optional **AI Token Add-on** can keep the assistant answering: **$0.75 per 1M tokens**, charged to your wallet in 1M-token blocks. Turn it on and set a **Monthly Limit** (default $10) in **Plans & Pricing › Add-ons**. When the next block would go over the limit, or your wallet balance cannot cover it, the assistant stops answering until the next cycle, until you raise the limit or until you top up. With the add-on off, the assistant pauses when the monthly tokens run out.

The AI Shopping Assistant page shows tokens used, tokens remaining, estimated messages left and a month-by-month usage table.

## FAQ

### Does the assistant replace my search box?

No. Search and filters work as before. The Ask AI button sits inside the search box, sized and colored to match your theme's search icon.

### Can shoppers add products with options from the chat?

Yes. Options the shopper mentions are selected for them, the rest show as buttons on the card, and out-of-stock values look faded. Once every option is chosen the card shows that combination's price.

### Does it respect minimum and maximum order quantities?

Yes. Add to Cart in the chat starts at the product's minimum quantity and never goes above its maximum.

### What about stores with several currencies?

Prices in the chat use the symbol and format of the currency the shopper picked.

### Can I limit how many messages it answers?

Yes. Lower **Messages per shopper per 10 minutes** and **Messages per store per hour** on the AI Shopping Assistant page, and cap pay-as-you-go spending with the add-on's **Monthly Limit**.

**Read next:** [Chapter 16: AI Shopping Assistant](../16-ai-shopping-assistant.md) for every setting, and [Chapter 10: Plans & Pricing](../10-plans-pricing.md) for add-ons and the wallet. All four videos are in one playlist: [PapaSearch AI Shopping Assistant for BigCommerce](https://www.youtube.com/playlist?list=PLYXAJm7ZU2Q4).
