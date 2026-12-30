# Changelog

All notable changes to PapaSearch are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.21.3] - 2026-12-30

### Improved

- **Search keeps showing results during brief outages.** If the search engine is briefly unavailable, for example while it restarts, shoppers now see the most recent results for their search and filters instead of an empty page or an error. Prices stay hidden from guests when that setting is on.

## [1.21.2] - 2026-12-29

### Fixed

- **Search stays responsive during temporary slowdowns.** When one of the services behind search is briefly slow, search, filters and suggestions now answer within a few seconds instead of waiting up to 30 seconds and showing an error.

## [1.21.1] - 2026-12-16

### Fixed

- **Cleaner search suggestions.** Suggestions taken from product text written as a list no longer show the list's commas — for example **Kenworth 1:64 Scale** instead of **Kenworth, 1:64 Scale**. Commas inside numbers such as **1,150** stay.

## [1.21.0] - 2026-12-16

### Added

- **Search results header with removable tags.** Turn on **Settings → Products → Layout → Show search results header** to show a breadcrumb, the search term, the number of results and one tag per active filter above the results — for example **Search: kenworth ×** and **Brands: Diecast Masters ×**. Shoppers remove a single filter, or the search term itself, with its **×**, or everything with **Clear All**. It is off by default.
- **Products per row on desktop and tablet.** Choose **Settings → Products → Layout → Products per row on desktop** (Auto, 2–5) and **on tablet** (Auto, 1–3) to set how many products each row of search, category and brand results shows. **Auto** keeps today's layout. Themes from PapaThemes keep their own column setting on category pages.

### Improved

- **Suggestions keep your product wording.** Search suggestions now show keywords the way they are written in your catalog — for example **Kenworth 1:64** instead of **kenworth 1 64**. Existing stores get this after their keywords are refreshed.
- **Deleted suggestions stay deleted.** Keywords you delete from search suggestions no longer come back when your products are synced again.

### Fixed

- **Pre-order products say "Pre-Order Now".** Products set to pre-order in BigCommerce now show **Pre-Order Now** instead of **Add to Cart** in search results, like your theme does.
- **Header and footer stay visible on more themes.** On themes that place the header and footer inside the page's main area, PapaSearch no longer hides parts of them on the search page.
- **Search pages opened from Page Builder show results.** Links that carry Page Builder's preview parameters no longer return "No products found".
- **Safer search suggestions.** Suggestion text is always shown as plain text.

## [1.20.1] - 2026-12-09

### Fixed

- **Accurate quota notices on the Dashboard.** When a store goes over its monthly search quota, the Dashboard now shows how much has been used — for example **224,236 / 100,000** — and confirms that search keeps working, instead of saying search requests will be blocked. You can close the notice.
- **Upgrade links in quota notices open the plan page.** Clicking **View plans** or **Upgrade now** in a quota notice opens **Plans & Pricing** in the app, instead of showing "Authentication token not found".

## [1.20.0] - 2026-12-02

### Added

- **Two products per row on phones.** Turn on **Settings → Products → Layout → Show two products per row on mobile** to show search, category and brand results in two columns on phones instead of one. Cards are made more compact and product descriptions are hidden in this layout. It is off by default, so nothing changes until you turn it on.

### Fixed

- **Trustpilot review summary opens in full.** Clicking a product's Trustpilot review count now opens the full rating summary above the card, instead of being cut off or hidden behind the **Add to Cart** button. On the two-column phone layout the stars and review count stay on one line.

## [1.19.0] - 2026-12-01

### Added

- **Trustpilot product ratings.** If your store uses the Trustpilot app, PapaSearch can show each product's Trustpilot stars and review count on search, category and brand results and in quick search, using Trustpilot's own widget. Turn it on in **Settings → Products → Trustpilot product rating**; products without Trustpilot reviews show no rating. The Rating filter and Top rated sort keep using your BigCommerce reviews.

## [1.18.1] - 2026-12-01

### Fixed

- **Products priced on their variants show their real price.** Products whose price is set only on their options (the product price in BigCommerce is $0) showed $0.00 in search results, quick search and the AI chat. They now show the price range of their options, like your theme does — for example **$219.00 - $409.51** — and the price filter and price sorting use the lowest option price.
- **Clear All keeps your default filters.** Clicking **Clear All** removes the shopper's own selections but keeps the filters you set as selected by default, such as **In stock**, so the results go back to what shoppers see when they open the page. The button only appears when there is something to clear.
- **No more price filter that cannot filter.** The price filter is hidden when every product in the results has the same price or no price, instead of showing a range like $0 – $1,000.
- **Complete AI chat answers.** The AI chat no longer cuts a product's reason off in the middle of a word, and an answer that mentions a price it cannot confirm now keeps the rest of its sentences instead of being replaced by a generic reply.

## [1.18.0] - 2026-11-30

### Added

- **AI Shopping Assistant.** On AI plans, an **Ask AI** button in your storefront search box opens a chat where shoppers ask questions in their own words, compare products and add them to the cart. Answers come from your catalog and always show a note that AI can be wrong. Click **AI Shopping Assistant** on the Dashboard to turn it on, see your token usage, set the greeting and example questions, and lower message limits. See [AI Shopping Assistant](16-ai-shopping-assistant.md).
- **Choose options and add to cart in the chat.** Product cards in the AI chat let shoppers pick size, color and other options, add the right item to the cart without leaving the page, and change it later with **Replace**. Shoppers can ask for the cheapest combination, ask the assistant to suggest options, or state a quantity; nothing is added until they click Add to Cart. Products that need personal input open the product page with the chosen options preselected. See [Shopping in the Chat](16-ai-shopping-assistant.md#shopping-in-the-chat).
- **AI Token Add-on.** When your plan's monthly AI tokens run out, the assistant can keep answering on pay-as-you-go: $0.75 per 1M tokens, charged to your wallet like the other add-ons and capped by a Monthly Limit you set in **Plans & Pricing › Add-ons**.
- **AI usage statistics.** AI messages and tokens now appear in **Usage Statistics**, on the Dashboard under **This month's usage**, and month by month on the AI Shopping Assistant page.

### Improved

- **Quick search that fits your theme.** The search pop-up now opens right under your theme's search box, keeps the same width while shoppers type, and takes its accent color and rounded corners from your theme. On phones it opens as a full-screen panel with a **Close** button. Shoppers can move through suggestions with the keyboard, and screen readers announce them. The **Ask AI** icon inside the search box is now sized and colored to match your theme's search icon.
- **Works better with PapaThemes themes.** Search, filters, the cart count and the AI chat now behave correctly on Chiara, Eyeva, Kitchenary, MoonCat, Supermarket and Dinosaur, including search boxes that open from an icon and filters in full-width layouts.

### Fixed

- **Prices show the shopper's currency symbol.** On stores with more than one currency, prices in search results, the price filter, quick search and the AI chat now use the symbol and format of the currency the shopper picked (for example ₫ instead of $), and the price filter works in every currency. PapaSearch now keeps your currencies in sync when you install the app or reinstall the storefront script.
- **The AI chat respects minimum and maximum order quantities.** Add to Cart in the chat starts at the product's minimum quantity and never goes above its maximum, so BigCommerce no longer rejects the item.

## [1.17.0] - 2026-11-09

### Added

- **Show the vehicle selector only in the categories you choose.** A new **Show the selector on** option in **Settings → Vehicle fitment** lets you pick **Only these categories**: the vehicle selector appears only in those categories (and their subcategories), and a vehicle a shopper has chosen no longer filters other categories down to zero products. For example, a store that sells door closers and cabinet glass can show the closer selector on closer categories only, while glass categories list every product. The shopper's vehicle stays saved and applies again when they return to a selected category. **All search and category pages** stays the default, so nothing changes until you turn it on. See [Vehicle Fitment](14-vehicle-fitment.md#choosing-where-the-selector-appears).

## [1.16.3] - 2026-11-02

### Improved

- **Faster search box on your storefront.** PapaSearch now loads one file fewer and about 40% less data the first time a shopper visits your store, so search is ready sooner, especially on mobile.

## [1.16.2] - 2026-10-28

### Fixed

- **Merchandising Preview explains global rules.** Products moved down by **Bury products without images** are now labelled *Global rule: no image* in the Preview. A pinned product that a global price rule hides now says *Hidden by a global price rule* instead of leaving you to guess why it is missing, and the **Hidden** count no longer includes products that a global rule already hides.
- Saving **Global rules** without changing anything no longer warns that changes may take up to 10 minutes to reach your storefront.

## [1.16.1] - 2026-10-28

### Fixed

- **Broken product images fix themselves.** When you replace a product image in BigCommerce, the old image file is removed but the product is not marked as changed, so search results could keep showing the old, broken image. Now, when a product image fails to load on your storefront, PapaSearch shows the *No Image* placeholder right away, checks the image, and re-indexes that product within a few minutes so the new image appears.

## [1.16.0] - 2026-10-27

### Added

- **Global rules for merchandising.** A new **Global rules** tab on the **Merchandising** page has three switches that apply to every search and category page: **Bury products without images**, **Hide products with a zero price** and **Hide products above a price** (you choose the amount). Each switch shows how many products it affects. Products with a hidden price are never hidden by the price switches, and a product you boost with a rule stays up even without an image. All switches are off until you turn them on. See [Merchandising](15-merchandising.md#global-rules).
- **Change history.** A new **Change history** tab shows every merchandising change from the last 30 days: who made it, when, and what changed, for example *Updated rule “Summer boost”: strength high → low*. See [Merchandising](15-merchandising.md#change-history).

## [1.15.1] - 2026-10-20

### Fixed

- **Suggested Keywords** stays correct even when you delete all keywords while a keyword extraction or a new search is being recorded at the same moment. A keyword extraction that runs while the keyword list is being repaired now waits and finishes instead of failing.
- **Cache Manager** now tells you when a flush or delete did not fully take effect and asks you to try again, instead of reporting success while outdated search results could still be served for a few minutes.

## [1.15.0] - 2026-10-20

### Added

- **Turn PapaSearch off on some page types.** Three new checkboxes in **Settings → Filters** — **Disable PapaSearch on category pages**, **on brand pages** and **on the search results page** — let you keep PapaSearch filters where you want them and show your theme's own listing elsewhere, for example PapaSearch on search results but the theme's listing on category pages. Search suggestions keep working. Available since October 17. See [Settings](09-settings.md#turn-papasearch-off-on-some-pages).

- **Schedule merchandising rules.** A new **Schedule** card in the rule editor lets you set an optional **Start** and **End** date and time, in your time zone, so a rule runs only for a sale, a holiday or a launch week. The rule turns on and off on your storefront on time by itself. The rules list shows **Starts** and **Ended** next to scheduled rules, with a new **Status** filter, and the **Preview** still shows a rule that is not running yet. See [Merchandising](15-merchandising.md#schedule-a-rule).

### Fixed

- **Suggested Keywords** no longer stays empty on stores where the first keyword was added by hand right after installing PapaSearch. Existing stores in that state are repaired automatically the next time a keyword is added or extracted, without losing keywords. If the keyword list cannot be loaded, the page now shows an error instead of *No keywords found*.
- After you save **Settings**, a category's filters or **Display Products**, or run a fitment import, a search that was running at that moment can no longer bring the previous results back for up to 5 minutes. Your changes now reach new visitors right away.

### Security

- Strengthened the removal of credentials and tokens from our service logs.

## [1.14.0] - 2026-10-16

### Added

- **Pin products at fixed positions.** Merchandising rules have a new **Pin** action: choose up to 20 products and give each a position, for example a hero product at #1 and an accessory at #3. The rest of the results keep their usual order around them, every page still shows the usual number of products, and the **Preview** marks each pinned product with **Pinned at #N**. A pinned product still has to pass the shopper's filters, Hide rules win over pins, and pins apply to the default Relevance sort. See [Merchandising](15-merchandising.md#pin-products-at-fixed-positions).

### Fixed

- Shoppers arriving from Google, Google Ads, Facebook, Microsoft Ads, TikTok or an email campaign no longer see **No products found**. Tracking parameters these services add to links (`srsltid`, `gclid`, `fbclid`, `utm_source` and other `utm_` parameters, and similar) were read as filters; they are now ignored, and stay in the address bar for your analytics.
- Parameters you list under **Settings → Excluded query parameters** now apply from the first page a shopper opens, not only after they change a filter.

## [1.13.3] - 2026-10-13

### Fixed

- Saving **Display Products** for a category in **Customize Filters**, or turning **Inherit from parent** on or off, now shows on your storefront right away for new visitors. A shopper who already had that category page open may keep seeing the previous products for up to 5 minutes, until their browser refreshes its copy.

## [1.13.2] - 2026-10-13

### Fixed

- Moving, adding or deleting a category in BigCommerce now reliably updates your storefront's category pages. In rare cases, a change made while the storefront was refreshing its category list could take up to an hour to appear.

### Security

- Updated third-party components used by the app and the search service to versions with the latest security fixes.

## [1.13.1] - 2026-10-13

### Changed

- Category pages load faster. Shoppers opening a category that was viewed in the last hour no longer wait for its display setting to be looked up again, which saves up to a quarter of a second on less visited categories.

### Fixed

- Changing **Display Products** for a category in **Customize Filters**, or turning **Inherit from parent** on or off, now reaches your storefront within 5 minutes instead of up to 10. Version 1.13.3 makes it immediate for new visitors.
- Moving, adding or deleting a category in BigCommerce now updates which category's filter settings the storefront uses right away.

## [1.13.0] - 2026-10-09

### Added

- **Keep this order for boosted products.** A **Boost** rule with strength **High** that targets **Products** now has a **Keep this order** option. Tick it, then drag the products (or use the arrows) into the order you want: shoppers see them at the top of the results in exactly that order. If several such rules apply to one search, the rule created first comes first. See [Merchandising](15-merchandising.md#keep-this-order).

## [1.12.0] - 2026-10-09

### Added

- **Top Rated sorting.** Shoppers can now choose **Top Rated** in the **Sort by** menu on search and category pages to see the best-reviewed products first. Products with the same rating are ordered by sales, and products without reviews appear last. You can also pick **Top Rated** as the default sort in **Settings → Search**. See [Settings](09-settings.md).

## [1.11.3] - 2026-10-09

### Fixed

- **Plans & Pricing now shows your real subscription status.** The badge next to your plan name always said **Active**, even when the top of the app said **Subscription expired**. It now shows **Active**, **Expired**, **Cancelled** or **Suspended** to match your subscription, and the **Trial** badge only appears while your trial is running.
- The status at the top of the app now says **Subscription cancelled** or **Subscription suspended** when that applies, instead of showing a next billing date.
- After a wallet top-up reactivates your subscription, the page updates right away, without a reload.

## [1.11.2] - 2026-10-08

### Changed

- Searches and filters that are not already cached respond faster: our servers now spend about 10–30% less time preparing each result.

### Fixed

- **Switching to annual billing on the same plan now shows your annual plan after you top up.** If your subscription had expired and you switched from monthly to annual billing on the same plan, paying for the year could leave the app showing the monthly price (for example **$43.00/month** after paying **$468.00** for the year) and a usage cycle dated a year ahead. Your plan, price and usage cycle now match what you paid.

## [1.11.1] - 2026-10-07

### Fixed

- **Filter counts for the values you selected now match the product count.** On broad searches the label of a selected filter value could be lower than the results shown next to it, for example **In Stock (3088)** beside **3134 items**. A selected value now shows the number of products in the list you are looking at. When several values of the same filter are selected on a very broad search, the count is shown with a **+** (for example **Sagaform (383+)**), meaning *at least this many*.

## [1.11.0] - 2026-10-07

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1rem 0;">
  <iframe src="https://www.youtube.com/embed/UpPdfLjTL-I" title="Merchandising for BigCommerce: Boost, Bury or Hide Products" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;"></iframe>
</div>

### Added

- **Choose category scope in merchandising rules.** When a rule targets categories, each category box now cycles through **Whole branch** (the category and all its subcategories), **This category only** (products assigned directly to it) and not selected. Leave out a single subcategory of a whole branch with one click, see at a glance which branches are partly picked, expand or collapse branches, and clear every pick with **Clear all**. Existing rules keep targeting whole branches. See [Choosing categories](15-merchandising.md#choosing-categories).

### Changed

- **Redesigned Merchandising pages.** The rules list now describes each rule in one sentence and adds search, **Trigger** / **Action** / **Status** filters and bulk **Activate**, **Pause** and **Delete**. The rule editor opens as its own page with a summary sentence, a live **Preview** that shows moved, new and hidden products, and a check before you leave with unsaved changes. Deleting a rule now offers **Pause the rule instead**.
- **Category page rules apply only to category pages.** When a shopper searches for a keyword and then filters by a category, only keyword rules apply; category page rules stay on the category page itself.

### Fixed

- When a **Hide** rule removed every result for a search, shoppers could see the theme's own search page, including the products you hid. They now see **No products found**. The same applies on slow connections: if PapaSearch's results arrive late, it replaces the theme's page instead of leaving hidden products on screen.
- Search results load faster on repeat visits for stores without default filter selections: the product list and the filters are now fetched at the same time.
- **Preview** now counts and lists products a Hide rule removes from beyond the top 24 results.
- Fixed the category picker freezing when you filtered the list, and losing ticked categories that were hidden by the filter.
- Fixed the editor's breadcrumb alignment and ticking several rules quickly in the list.

## [1.10.0] - 2026-10-05

### Added

- **Merchandising rules.** A new **Merchandising** page lets you boost, bury or hide products for a search keyword or for a specific category page. Pick products, brands or categories, choose **High** (always on top or at the end), **Medium** or **Low** (a nudge among equally relevant results) or **Hide** (removed from results and filter counts), and check the effect with a side-by-side **Preview** before saving. For example, a High boost for "gearbox" on "Spacer tube 45 mm" moves it from outside the top 24 to first place. When shoppers sort by price or best-selling, boosted products come first among products with the same price or sales. Up to 200 rules per channel. See [Merchandising](15-merchandising.md).

## [1.9.2] - 2026-10-01

### Added

- **Sort the Product Indexes list.** On **Manage Indexes**, click a column heading to sort your products by **Name**, **SKU**, **Price**, **Date Created** or **Date Modified**; click again to reverse the order. Sorting covers your whole catalog, not just the current page, and stays in place as you page through the list or re-index. A new **Date Created** column shows when each product was added. The list still opens with the newest products first.

## [1.9.1] - 2026-10-01

### Added

- **Column picker on search and category pages.** On stores using a PapaThemes theme with a grid **Products display type**, shoppers can switch the product grid between 2, 3, 4, 5 and 6 columns from the PapaSearch toolbar, using the column icons next to the Grid / List buttons. This replaces the theme's own column switcher, which is not shown once PapaSearch takes over the product list. The grid starts with the layout you chose in Theme Editor, and the shopper's choice is remembered on their browser. The picker appears on screens 1261px wide and up, where the theme shows more than 2 columns.

## [1.9.0] - 2026-10-01

### Added

- **Show out-of-stock products last.** A new option in **Settings → Products → Stock** lists in-stock products first in search results and category pages, followed by out-of-stock products. Each group keeps the sort order the shopper chose, such as relevance, price or name, and paging works across both groups. It is off by default, and it has no effect while **Hide out-of-stock products from search results** is on.

## [1.8.2] - 2026-10-01

### Changed

- Search results, filters and the PapaSearch dashboard now load noticeably faster on slower connections. Data is sent compressed, so pages such as **Customize Filters** download about 85% less.

### Fixed

- Stock levels for individual variants now update in PapaSearch when shoppers buy them, not only when you edit stock in your BigCommerce control panel. Before this, a size or colour that sold out through an order could still be offered under **Size** or **Colour** until the next full sync. This matters most if you show in-stock products only and track inventory by variant.
- The **Vehicle Fitment** page no longer says the PapaSearch script is not installed after you have installed it. Before this, the message stayed until your next fitment import.

### Security

- Cache Manager actions (viewing, clearing and deleting cached entries) are now strictly limited to the store you are signed in to.

## [1.8.1] - 2026-09-30

### Fixed

- Clicking **Install Storefront Script** on the dashboard now installs the script with the settings you saved for that channel. Before this, the script was installed with default settings, so colours, currencies, container selectors and the vehicle selector reverted until you saved Settings again.

## [1.8.0] - 2026-09-30

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1rem 0;">
  <iframe src="https://www.youtube.com/embed/DO_bBfWWrbI" title="Vehicle Fitment for BigCommerce: step-by-step" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;"></iframe>
</div>

### Added

- **Vehicle fitment (Year / Make / Model).** Upload a CSV that lists which vehicles each SKU fits, and shoppers can pick their vehicle to see only the parts that fit it — in search results, category pages and filter counts. See [Vehicle Fitment](14-vehicle-fitment.md) for the file format and setup.
  - Import from the new **Vehicle Fitment** page, or set a **Source URL** in Settings and PapaSearch fetches your file once a day.
  - Choose where the vehicle selector appears: above the product list, at the top of the filter sidebar, or both.
  - Shoppers can save up to 5 vehicles and switch between them; the selected vehicle stays applied as they browse and is included in the page link.
  - Place a vehicle selector on any page (for example your home page) with a Page Builder HTML block.
  - Vehicle fitment is off until you turn it on in **Settings → Vehicle fitment**; stores that don't use it see no change.

## [1.7.5] - 2026-09-25

### Fixed

- When your PapaSearch plan is renewed, changed or expires, search on your storefront now switches to the new status right away. Before this, the old status could stay for up to 5 minutes after the change.

## [1.7.4] - 2026-09-24

### Fixed

- Filtering by an option value now shows only products that have exactly that value. Before this, choosing **S** under **Size** also showed products that only come in **XS**, **2XS** or **Small**, and choosing **0 mg** also showed **50 mg** and **20 mg** products, so the result count was higher than the number next to the value. The count next to each value now matches the products you see. This applies to product options, custom fields and modifiers.

## [1.7.3] - 2026-09-23

### Fixed

- On PapaThemes themes that have the **Theme Editor → Products → Products display type** setting, search results and category pages now follow it. Choosing **Grid - 3 Col** shows three products per row on wide screens instead of as many as fit, and the 2, 4, 5 and 6 column options, **List** and **Bulk Order** work the same way. On narrower screens PapaSearch shows two per row, as your theme does. Stores on other themes are unchanged.
- A very long product SKU no longer spills over the product next to it in search results.

## [1.7.2] - 2026-09-22

### Fixed

- When shoppers see in-stock products only (you turned on **Hide out of stock products**, or the shopper ticked **In Stock**), filtering by an option such as **Size** now shows only products where that size is still in stock. Previously a product appeared under **Size 14** even when size 14 had sold out, as long as another size was still available. The counts next to each option value now match the results. This applies to products that track inventory by variant.

## [1.7.1] - 2026-09-22

### Fixed

- If your PapaSearch plan has expired, PapaSearch no longer reads your BigCommerce catalogue every day. This daily check used part of your store's BigCommerce API limit, which your other apps share, even though PapaSearch makes no changes to an inactive plan's search results. The check starts again after you renew.

## [1.7.0] - 2026-09-22

### Changed

- In search results sorted by **Relevance**, products that sell more now appear earlier among products that match the search equally well. How well a product matches still comes first, so a best seller never moves above a product that matches the search terms more closely. PapaSearch uses the sales count BigCommerce keeps for each product, and turns this on once it has that count for nearly all of your visible products. Other sort options, and category pages without a search term, are unchanged.

## [1.6.9] - 2026-09-22

### Added

- New **Show product price** setting under **Settings → Products**. Turn it off to hide prices in PapaSearch results for every shopper, the same as turning off product prices in your BigCommerce display settings. It is on by default, so nothing changes until you turn it off.

### Fixed

- **Sync from BigCommerce** no longer resets your other PapaSearch settings. Until now, syncing and then saving turned settings you had set yourself, such as the FAST QUOTE button, search and filter options, and colors, back to their defaults. The sync now only updates the settings that come from BigCommerce: currencies, customer groups, tax display, and price and Add to Cart display.
- **Sync from BigCommerce** now picks up your price and Add to Cart display settings correctly when a storefront uses your store-wide values. Before, **Hide price from guests** could be synced as off even when it was on in BigCommerce.

## [1.6.8] - 2026-09-21

### Fixed

- Products you set to **Hide price** in BigCommerce now look the same in PapaSearch as on your own product cards. PapaSearch shows your price label (for example "Call for pricing") where the price would be, or leaves the space empty if you did not set a label. This applies to search results, filtered results and the quick search popup. Until now PapaSearch still showed the price.
- Products with a hidden price no longer turn up when shoppers filter by a price range, and they are listed after priced products when shoppers sort by price. This way the hidden price cannot be worked out from the results.
- Products set to **This product cannot be purchased in my online store** no longer show an Add to Cart button in PapaSearch results, matching your store's own product cards. Other buttons, such as a quote request button, stay where they are. Pre-order products can still be added to the cart.
- The usage figures on your PapaSearch dashboard now count every search and every indexed product. Until now part of this activity was left out, so the monthly numbers looked lower than your real usage. September's figures have been corrected.

## [1.6.7] - 2026-09-18

### Fixed

- If you turned off product suggestions in the quick search popup, the popup no longer tells shoppers "No results found" and "Check your spelling" when they type a full product name. It now offers a "Search for …" link that opens your search results page. The same link also replaces the empty popup that could appear when a shopper clicked back into a search box that already had text in it.
- With product suggestions turned off, screen readers no longer announce "0 products found" in the quick search popup. They now announce only the number of suggestions shown.
- Stores that show product suggestions in the popup are not affected.

## [1.6.6] - 2026-09-17

### Fixed

- Search now finds a brand however shoppers write its spaces, hyphens or dots. Typing "vicfirth", "RayBan" or "zman" now shows Vic Firth, Ray-Ban or Z-Man products, where before shoppers got no results. It also works the other way round: a brand saved as "fabdog" is found when a shopper types "Fab Dog".
- Brands saved with a curly apostrophe (’) are now found when shoppers type a regular one ('). Searching "Arnott's" now shows Arnott’s products first, where before it showed products from unrelated brands.
- Shoppers can type the start of a longer brand name without spaces: "FisherPrice" now finds "Fisher-Price Power Wheels".
- Searches that already found products still find them.

## [1.6.5] - 2026-09-17

### Fixed

- Filters no longer get stuck on a loading screen when a shopper's connection drops. Until now, if a filter click never got an answer, the loading overlay stayed over the old products for good. Now the storefront stops waiting after 30 seconds and shows "Error loading products. Please try again." so the shopper can simply click again.
- If the filter panel cannot refresh after a shopper picks a filter, the updated product list now still appears after the same 30-second wait. Before, the new products never showed up.
- When search results fail to load, shoppers are no longer told "No products found". A filter click shows the error message above, and a page that is just opening falls back to your store's own product list.
- The quick search popup can always be closed by clicking outside it. Before, if suggested keywords failed to load when a shopper clicked into the search box, the popup could not be dismissed until the page was reloaded.

## [1.6.4] - 2026-09-17

### Fixed

- Error messages in the PapaSearch app no longer show technical details. When something goes wrong — saving settings, managing filters, keywords or your subscription — you now see a short, clear message instead of internal system text.
- If connecting your store to PapaSearch fails, the error page now simply asks you to try again, without technical wording.
- On the Settings page, if setting up automatic product updates does not finish, the notice now simply asks you to save the setting again.

## [1.6.3] - 2026-09-16

### Fixed

- The search page no longer flickers when it opens. Until now a shopper landing on search saw your old product list appear for about a second and then vanish before the search results arrived. Search now puts up its own loading frame the moment the page opens and goes straight to the results, so there is no flicker in between.
- The search page also appears sooner: the search frame now shows up in well under half a second to about a second, instead of three to four seconds.
- Your theme's own filter panel no longer flashes into view while the page is still loading on some stores.
- If a shopper's connection stalls and search cannot load, the storefront now hands the page back to BigCommerce's own search results instead of leaving them in front of a spinner that never finishes.

## [1.6.2] - 2026-09-16

### Fixed

- Filter links written by your theme's own navigation work again. Some themes build filter links in a format search could not read, so a shopper arriving from one of those links got no products — sometimes an empty page — even when the category had matches. Those links now return the filtered set, with the matching boxes ticked in the filter panel.
- A search page with no results no longer goes blank. When search has nothing to show for a keyword, the storefront hands the page back to BigCommerce's own search results instead of leaving an empty area between your header and footer.
- When a shopper's own filter choice returns nothing, the page now says so and keeps their selection visible, instead of quietly showing an unfiltered list.

## [1.6.1] - 2026-09-15

### Changed

- Search now keeps serving your storefront while a subscription lapses, instead of switching off the moment it expires. Your shoppers are not the ones who should notice a billing gap.

### Fixed

- When search is unavailable for a store, the storefront now falls back to BigCommerce's own search and filters instead of showing an empty product grid with a technical error message. Previously a shopper could land on a search page that reported no products even though the catalog had matches.

## [1.6.0] - 2026-09-15

### Changed

- **Filter counts now follow what a shopper has already picked.** Each count shows how many products remain once the current selection is applied, so the number next to a value matches the grid a shopper gets when they tick it. Previously a value could read `DW (302)` and return 71 products.
- A filter group a shopper is currently using keeps counting as if that group were open. Ticking **In Stock** no longer drives **Out of Stock** to zero, so the other choices in the same group stay usable and a shopper can always step back.
- Values that no longer match anything are hidden, and a value a shopper has ticked always stays visible even when its count reaches zero — so a selection can always be undone.

### Fixed

- Choosing several brands at once now works. Previously it could leave the filter panel frozen on the previous numbers.
- The filter panel no longer briefly shows the previous numbers after a shopper ticks a value while the page is still loading.
- Filters on mobile now match the desktop panel exactly, including which values are ticked.

## [1.5.0] - 2026-09-10

### Added

- **Protected words** — a per-store list of words that search must never treat as common filler. Brand and product names that are also everyday words, such as "NeverLeak", "On" and "All", are now findable. Set it under Settings; no re-index needed.
- Your catalog is indexed automatically the first time you open the Dashboard after installing. Search works on your storefront straight away instead of waiting for you to find and press **Index products**.
- Installing the app now also connects it to BigCommerce's product notifications, so later catalog edits reach search on their own. Installing the storefront script on an additional channel connects that channel too.

### Changed

- Searches of several words now require a product to match most of them. Searching `over the top` no longer returns products that happen to contain only "top".
- Result ordering was rebuilt so the ranking rules actually decide it. An exact product-name match is no longer pushed below a product whose long description merely mentions the same words.
- The **Price range** filter now uses the price shoppers actually see. A product reduced to $49.90 is correctly excluded from a $50–$100 range even though its regular price is $51.50.
- Changes to **Semantic search** and **Hide out of stock products** now take effect within a minute. Previously a change could take up to an hour to reach the storefront.

### Fixed

- Products deleted in BigCommerce are now removed from search on every channel, not just the one they were deleted from.
- Products that no longer exist in your catalog are now cleared out of search results automatically, instead of lingering until the next full re-index.
- Products you edit while a sync is running are no longer skipped. Previously such an edit could stay missing from search until you changed the product again or ran a full re-index.
- A single damaged product option set no longer stops the rest of your catalog from indexing.
- Large catalogs now finish indexing. Syncs wait for BigCommerce's rate limit and resume, instead of stopping part-way through your catalog.
- Your saved settings are no longer replaced with defaults when they cannot be read.
- Reinstalling the app no longer resets your Indexing settings to their defaults.
- On a store whose subscription has lapsed, shoppers no longer see filter groups with product counts next to an empty product grid.
- Upgrading a plan using your wallet balance is now recorded in billing history with the amount paid.
- On trial accounts, a top-up made between the end of the trial and the first billing date is now applied to your balance.
- Every figure shown around **Next Billing** on the Dashboard now comes from the same charge, so they agree with each other.
- All messages shown to shoppers and merchants are in English.

### Security

- Maintenance endpoints used only by PapaSearch's own background jobs now require a credential. No action is needed on your side.

## [1.4.0] - 2026-08-21

### Added

- Search now matches partial words and tolerates typos in product names and brands. Searching `Noodl` finds "Noodle Boxes", `Never` finds "NeverLeak", and `Loomas` finds the brand "Looma's" — previously only an exact word match worked.
- Search by SKU, MPN, UPC and GTIN, including the SKUs of individual product variants. Identifiers containing hyphens, such as `LP1516-BZ`, now match correctly.
- **Best Selling** sort option on the storefront and in both default-sort settings, based on each product's lifetime total sold.
- Searches that return no products now still show brand suggestions, so shoppers have somewhere to go instead of an empty page.

### Changed

- Semantic search was rebuilt so that meaning-based matching and keyword matching no longer compete with each other. Searches return noticeably more of the relevant catalog: on a live store, `chocolate cake` went from 287 to 424 products and `coffee cups` from 73 to 128, with the closest matches still ranked first.
- **Search lowest score** is now called **Semantic match threshold**, and it applies only to meaning-based matching. Products found by keyword, SKU or brand are never removed by this setting. The valid range is 0.1 to 3.0, and the recommended value remains 1.5.
- Storefront results now scroll back to the top when shoppers change page, filter or sort, instead of leaving them at the bottom of the previous page. Screen readers announce the new page and result count.
- Plan usage now counts the products actually indexed for your store rather than estimating from catalog size, so the number shown on Plans & Pricing matches what is searchable.

### Fixed

- The storefront script is no longer removed when a settings save fails part-way. Previously this could silently uninstall search and filters from a live storefront, leaving BigCommerce's built-in search in their place.
- Filter values now keep the order you set by drag-and-drop in Edit Filters. Previously the saved order was ignored and values were shown by product count. Filters you have never reordered are unchanged.
- Products no longer disappear from search when they are removed from a channel and added back, or when a bulk product edit touches channel assignments.
- **Flush by type** in Cache Manager now also clears cached filter values. Previously only Flush All Cache cleared them, so filter changes could appear to have no effect.
- Product sync no longer skips a block of products when one page of a catalog fetch fails.
- Subscription and billing notification emails are no longer sent repeatedly for the same event.

### Security

- Settings validation errors are no longer returned before the caller is authenticated.

## [1.3.0] - 2026-05-25

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1rem 0;">
  <iframe src="https://www.youtube.com/embed/YLTUnc0tmok" title="PapaSearch v1.3.0" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;"></iframe>
</div>

### Added

- Filter indexed products by when they were last modified, with quick presets for the last 1 day, 3 days, 1 week, 1 month, or since your last full sync.
- Custom modified date range (From / To) on Manage Indexes for pinpointing exactly which products to review.
- One-click "Re-index all products matching the current filter", with a confirmation step so you can re-index a targeted set instead of your entire catalog.

### Changed

- The custom date range now applies only when you click Apply, so the list no longer reloads while you are still picking dates.
- The modified date range is pre-filled with a sensible default so you can get started without typing.

### Fixed

- Re-indexing a filtered set of products no longer changes your store's last full-sync timestamp, keeping "Index new & modified products" and the scheduled auto-index accurate.
- Re-indexing one or a few products no longer skips older outdated products on the next incremental sync.
- The product list now keeps your active search and filter after re-indexing or deleting, instead of resetting to all products.

## [1.2.0] - 2026-05-04

### Added

- Default checked values per filter, with the stock filter as the first supported case.

### Changed

- Faster inventory updates.

### Fixed

- Fixed PayPal top-up validation edge case.
- Removed an empty left column shown in the search popup zero state.
- Various stability improvements.

## [1.1.0] - 2026-04-23

### Added

- Plan quota enforcement with a soft cap and a hard stop.
- Usage statistics now reset cleanly at the start of each billing cycle.

### Changed

- Various performance improvements.

### Fixed

- Reactivating a subscription via PayPal top-up now correctly applies the next billing plan.
- Search quota now expires at the end of the billing date instead of the start.
- More accurate usage statistics across channels and billing periods.
- More reliable search filter behavior across category selections.

## [1.0.0] - 2026-04-10

### Added

- Semantic search that understands shopper intent and combines meaning-based matching with keywords for better relevance.
- BigCommerce product sync to keep search results aligned with the store catalog.
- Merchant dashboard for managing the app, monitoring usage, and reviewing activity.
- Customizable filters so merchants can tailor the storefront search experience.
- Keyword management for synonyms, redirects, and curated search terms.
- User search analytics to track shopper search queries and surface trends.
- Cache manager to inspect and refresh cached search responses.
- Settings page for merchant configuration of app preferences and integrations.
- Billing and plans with Free, Pro, and Enterprise tiers.
- Order history and invoices for reviewing past billing transactions.
- Storefront search widget with autocomplete suggestions for embedding into BigCommerce themes.
- Redesigned quick search popup.
- Fast Quote button on storefront search results, with improved product image display.
- Standalone landing page with animations and embedded videos.
- Search box visibility control on filter widgets.
- Grid layout and custom thumbnail size for option filters.
- Thumbnail upload for individual filter values.
- Show SKU and description display controls in storefront search settings.
- Color customization with grid layout, plus expand and collapse for filter groups.
- Configurable default sort order for search results.
- Category tree filter with lazy loading and SVG icons.
- Apply Filter button for the mobile filter drawer.
- Admin panel with one-time password authentication.
- Admin tools for trial extension, wallet management, and additional billing controls.
- Hide price from guests, with an option per pricing rule.
- Recent searches in the storefront quick search.
- Out of Stock badge and Add to Cart button on storefront search results.
- Compare and Quick View product action buttons on storefront search results.
- Mobile filter drawer with responsive layout updates.
- Loading and error overlays for filters and product results.
- Multi-currency price formatting with combined-prices support.
- Customer settings and customer group management.
- BigCommerce webhook management and status view.
- Auto Index Products scheduled job with settings integration.
- Email notification system with templates and scheduled delivery.
- Product short description in search results, with safe truncation.
- Brand and price-range filters with synchronization across the storefront UI.
- Excluded query parameters setting to keep tracking parameters out of search URLs.
- Custom domain setup for the merchant and search experience.

### Changed

- Faster product indexing.
- Hid BigCommerce content flash on storefront search using preloads and loading overlays.
- Faster repeat search requests.
- Removed loading overlays on page init to prevent the UI locking on slow networks.
- Faster filter handling and improved search relevance.
- Storefront search styles are now scoped to prevent conflicts with theme styles.

### Fixed

- Prevented duplicate products in search results during sync.
- Faster category tree loading.
- Prevented stuck sync tasks.
- Filter counts now match the products shown in search results.
- More reliable storefront search widget initialization.
- Fixed brand filter matching and reset of the search box visibility state on filter changes.
- More reliable saving of filter value thumbnails.
- Respected category selections when loading filters.
- Mobile clear button visibility and drawer state management.
- Filter options and custom field visibility.
- Removed a horizontal scrollbar in the search suggestion popup.
- Corrected the currency symbol shown in the suggestion popup.
- More graceful handling when filters are temporarily unavailable.
- Prevented NaN price display when prices are hidden from guests.
- Fixed quick search not redirecting to the search page when used from the homepage.
- Fixed an incorrect search query when using quick search on the Cornerstone theme.
- Corrected product counts shown in category filters.
- Added a subscription guard to the search experience.
- Various stability improvements.
