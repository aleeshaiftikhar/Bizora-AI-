/* Business kits: when a new owner tells us their business, we suggest categories,
   ready captions, hashtags and posting tips. {biz} and {city} are filled in automatically. */

export const KITS = [
  {
    id: 'bakery', type: 'Home Bakery', emoji: '🎂', color: '#ff9bb8', words: /bak|cake|cupcake|brownie|cookie|dessert|pastry|sweet|mithai|donut|bread/,
    tagline: 'Cakes, cupcakes and sweet treats',
    cats: [['Cakes', '🎂'], ['Cupcakes', '🧁'], ['Brownies', '🍫'], ['Cookies', '🍪'], ['Cheesecakes', '🍰'], ['Custom Theme Cakes', '🎉']],
    captions: [
      ['Fresh bake', 'Fresh out of the oven and made with love 🎂\nEvery cake from {biz} is baked to order, so it reaches you soft, fresh and ready to celebrate.\n\nDM us to book your date 💌'],
      ['Birthday booking', 'Birthday coming up? 🎉 Let {biz} make it sweeter.\nChoose your flavour, tell us your theme, and we will do the rest.\n\nSlots fill up fast, so book 3 days ahead. Order on WhatsApp 📲'],
      ['Behind the scenes', 'Flour, butter, a lot of patience, and a little magic ✨\nThis is how every {biz} cake is made. Which flavour should we bake next? Tell us below 👇'],
    ],
    tags: ['homebaker', 'cakesofinstagram', 'birthdaycake', 'customcakes', 'dessertlover', 'freshlybaked'],
    tips: ['Post a short video of frosting or cutting the cake', 'Take advance booking with 50% payment', 'Share a "slots left this week" story every Monday'],
  },
  {
    id: 'clothing', type: 'Clothing Boutique', emoji: '👗', color: '#b69bff', words: /cloth|boutique|dress|kurta|lawn|abaya|hijab|scarf|fashion|stitch|suit|shalwar|frock/,
    tagline: 'Dresses, kurtas and fashion',
    cats: [['Lawn Suits', '👗'], ['Kurtas', '🥻'], ['Formal Wear', '✨'], ['Abayas and Hijabs', '🧕'], ['Kids Wear', '🧒'], ['Accessories', '👜']],
    captions: [
      ['New arrival', 'New arrival alert ✨\nSoft fabric, clean cuts and colours that look good in every light. Now available at {biz}.\n\nSizes S to XL. DM to order 💌'],
      ['Style it', 'One outfit, three ways to wear it 👗\nCasual lunch, family dinner or a wedding guest look. Which one is your pick? Comment 1, 2 or 3 👇'],
      ['Limited stock', 'Only a few pieces left from this collection 🔥\nWhen it is gone, it is gone. Message {biz} to reserve yours today.'],
    ],
    tags: ['ootd', 'pakistanifashion', 'newarrivals', 'lawncollection', 'boutiquefashion', 'stylegoals'],
    tips: ['Post a photo on a model and a close-up of the fabric', 'Share size chart in highlights', 'Run a "Friday new arrivals" routine'],
  },
  {
    id: 'jewellery', type: 'Jewellery Shop', emoji: '💍', color: '#ffc46b', words: /jewel|ring|necklace|earring|bangle|bracelet|pendant|jhumka|gold|silver|pearl/,
    tagline: 'Rings, earrings and accessories',
    cats: [['Earrings', '✨'], ['Necklaces', '📿'], ['Rings', '💍'], ['Bangles', '🔮'], ['Bridal Sets', '👑'], ['Gift Sets', '🎁']],
    captions: [
      ['Statement piece', 'Small piece. Big shine ✨\nOur latest collection at {biz} is made to be noticed, and made to last.\n\nDM for price and delivery 💌'],
      ['Gift idea', 'Looking for a gift she will actually wear? 💍\nA {biz} piece comes in a ready gift box. Tell us the budget and we will help you choose.'],
      ['Care tip', 'Tip: keep your jewellery away from perfume and water 💧\nIt will shine like new for years. Want more care tips? Follow {biz}.'],
    ],
    tags: ['jewellerylover', 'handcraftedjewellery', 'earringsoftheday', 'bridaljewellery', 'giftforher', 'accessories'],
    tips: ['Use natural light and a plain background', 'Show the piece being worn', 'Offer a gift box with each order'],
  },
  {
    id: 'gifts', type: 'Custom Gift Store', emoji: '🎁', color: '#7fd6c2', words: /gift|hamper|custom|personal|mug|frame|surprise|bouquet|present/,
    tagline: 'Hampers and personalised gifts',
    cats: [['Gift Hampers', '🎁'], ['Custom Mugs', '☕'], ['Photo Frames', '🖼️'], ['Birthday Boxes', '🎈'], ['Wedding Gifts', '💐'], ['Corporate Gifts', '💼']],
    captions: [
      ['Make it personal', 'The best gifts have a name on them 🎁\nAt {biz} we personalise mugs, frames and hampers just for your person.\n\nSend us the details on DM 💌'],
      ['Last minute', 'Forgot the gift? We got you 😄\n{biz} can pack a hamper within 24 hours. Message us your budget and date.'],
      ['Unboxing', 'The moment they open it ✨\nEvery {biz} box is wrapped by hand. Tag someone who deserves a surprise 👇'],
    ],
    tags: ['customgifts', 'personalisedgifts', 'gifthamper', 'giftideas', 'surpriseforher', 'smallbusinesspk'],
    tips: ['Post unboxing videos', 'Create ready packages at 3 price points', 'Start gift promotions 10 days before big dates'],
  },
  {
    id: 'cosmetics', type: 'Cosmetics Seller', emoji: '💄', color: '#ff8fa3', words: /cosmetic|makeup|skin|beauty|lip|serum|cream|perfume|nail|hair/,
    tagline: 'Makeup, skincare and beauty',
    cats: [['Lipsticks', '💄'], ['Skincare', '🧴'], ['Makeup Kits', '🎨'], ['Perfumes', '🌸'], ['Hair Care', '💇'], ['Nail Care', '💅']],
    captions: [
      ['Glow routine', 'Your 3 step glow routine ✨\nCleanse, treat, protect. Everything you need is at {biz}.\n\nOrder on DM, delivery all over Pakistan 🚚'],
      ['Shade pick', 'Which shade is your mood today? 💄\nSwipe to see all colours and comment your favourite. We will pick one lucky winner!'],
      ['Real results', 'Real customer. Real glow 🌟\nThank you for trusting {biz}. Want yours? Message us to order.'],
    ],
    tags: ['beautyessentials', 'makeuplover', 'skincareroutine', 'glowup', 'lipstickaddict', 'selfcare'],
    tips: ['Swatch photos on real skin sell best', 'Share ingredients clearly', 'Collect customer reviews in stories'],
  },
  {
    id: 'handmade', type: 'Handmade Products', emoji: '🧵', color: '#9bd37f', words: /handmade|craft|candle|crochet|knit|embroider|resin|art|paint|woven|pottery/,
    tagline: 'Crafts, candles and handmade art',
    cats: [['Candles', '🕯️'], ['Crochet', '🧶'], ['Resin Art', '💎'], ['Paintings', '🎨'], ['Home Decor', '🏡'], ['Embroidery', '🪡']],
    captions: [
      ['Made by hand', 'Every piece is made by hand, one at a time 🧵\nThat is why no two {biz} products are the same.\n\nDM to order yours 💌'],
      ['Process video', 'From a plain idea to a finished piece ✨\nWatch how we make it at {biz}. Which one should we make next?'],
      ['Small maker', 'Behind {biz} is one person, a table and a lot of love 🤍\nThank you for supporting small makers.'],
    ],
    tags: ['handmadewithlove', 'supportsmallmakers', 'craftsofinstagram', 'handmadegifts', 'artisan', 'madebyhand'],
    tips: ['Process videos get the most views', 'Mention making time so price feels fair', 'Offer custom colours'],
  },
  {
    id: 'mehndi', type: 'Mehndi and Beauty Services', emoji: '🌿', color: '#c9a36b', words: /mehndi|mehendi|henna|bridal|makeup artist|salon|parlour|parlor|beautician/,
    tagline: 'Mehndi, bridal and beauty services',
    cats: [['Bridal Mehndi', '👰'], ['Party Mehndi', '🎉'], ['Arabic Designs', '🌿'], ['Mehndi Cones', '🖋️'], ['Bridal Makeup', '💄'], ['Hair Styling', '💇']],
    captions: [
      ['Booking open', 'Bookings open for the wedding season 🌿\nIntricate designs, natural dark stain and a smooth finish by {biz}.\n\nDM your date to reserve a slot 💌'],
      ['Design menu', 'Pick your style 👇\nBridal, Arabic or simple party designs. All done by hand at {biz}, in {city} and nearby.'],
      ['Aftercare', 'Want a darker stain? 🤎\nKeep it on for 6 hours and avoid water. Follow {biz} for more mehndi tips.'],
    ],
    tags: ['mehndidesign', 'bridalmehndi', 'hennaart', 'mehndiartist', 'weddingseason', 'bridalmakeup'],
    tips: ['Post close-up videos of the cone work', 'Share design packages with prices', 'Show before and after of the stain'],
  },
  {
    id: 'food', type: 'Food and Catering', emoji: '🍲', color: '#ff9f6b', words: /food|cater|biryani|snack|restaurant|kitchen|meal|frozen|pizza|burger|desi/,
    tagline: 'Home kitchen, frozen food and catering',
    cats: [['Main Course', '🍲'], ['Biryani and Rice', '🍛'], ['Snacks', '🥟'], ['Frozen Food', '❄️'], ['Party Trays', '🎊'], ['Drinks', '🥤']],
    captions: [
      ['Today menu', 'Today at {biz} 🍲\nHot, fresh and cooked the home way. Order before 2 pm for evening delivery.\n\nWhatsApp to order 📲'],
      ['Party order', 'Planning a get together? 🎊\n{biz} makes party trays for 10, 20 or 50 people. Tell us the date and we will send a menu.'],
      ['Family favourite', 'The taste that feels like home 🤍\nThank you for ordering from {biz}. Tell us your favourite dish below 👇'],
    ],
    tags: ['homemadefood', 'foodiesofpakistan', 'desifood', 'cateringservice', 'foodlover', 'homekitchen'],
    tips: ['Post the menu every morning', 'Close orders at a fixed time', 'Use delivery area map in highlights'],
  },
  {
    id: 'general', type: 'Other', emoji: '🛍️', color: '#8f7bff', words: /.*/,
    tagline: 'Any other small business',
    cats: [['Best Sellers', '🔥'], ['New Arrivals', '✨'], ['Gift Ideas', '🎁'], ['Offers', '🏷️'], ['Custom Orders', '🛠️']],
    captions: [
      ['New in', 'Something new at {biz} ✨\nMade with care and ready for you.\n\nDM to order 💌'],
      ['Thank you', 'Thank you for supporting {biz} 🤍\nEvery order means the world to a small business. Tell us what you want to see next 👇'],
      ['Offer', 'This week only at {biz} 🏷️\nSpecial price for the first 10 orders. Message us to grab yours.'],
    ],
    tags: ['smallbusiness', 'shoplocal', 'supportsmallbusiness', 'newarrivals', 'madewithlove', 'pakistan'],
    tips: ['Post at the same time every day', 'Reply to every DM within an hour', 'Share a customer review each week'],
  },
];

export const BUSINESS_TYPE_LIST = KITS.map((k) => k.type);

/* Find the right kit from a saved business type or from free text the owner typed */
export function kitFor(text) {
  const t = String(text || '').toLowerCase();
  const exact = KITS.find((k) => k.type.toLowerCase() === t);
  if (exact) return exact;
  return KITS.slice(0, -1).find((k) => k.words.test(t)) || KITS[KITS.length - 1];
}

export const fillKit = (s, user) => s.replace(/\{biz\}/g, user?.business_name || 'our shop').replace(/\{city\}/g, user?.city || 'your city');

/* Categories the owner chose (saved in this browser, per account) */
const key = (uid) => 'bz_cats_' + uid;
export const loadCats = (uid) => { try { return JSON.parse(localStorage.getItem(key(uid)) || '[]'); } catch (e) { return []; } };
export const saveCats = (uid, cats) => { try { localStorage.setItem(key(uid), JSON.stringify(cats)); } catch (e) { /* ignore */ } };
export const onboardKey = (uid) => 'bz_onboarded_' + uid;
