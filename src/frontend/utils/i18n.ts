// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

// One language and one starting currency per deployment, from SHOP_LOCALE and SHOP_CURRENCY.
// The English text is the key, so a missing translation shows English.

type Dictionary = { text: Record<string, string>; products: Record<string, [name: string, description: string]> };

const fr: Dictionary = {
  text: {
    'Go Shopping': 'Voir la boutique',
    'The best telescopes to see the world closer': 'Les meilleurs télescopes pour voir le monde de plus près',
    'Hot Products': 'Produits populaires',
    'You May Also Like': 'Vous aimerez aussi',
    'Add To Cart': 'Ajouter au panier',
    'Empty Cart': 'Vider le panier',
    'Shopping Cart': 'Panier',
    'Promo code': 'Code promo',
    'Apply': 'Appliquer',
    'No discount for this code.': 'Aucune remise pour ce code.',
    'Go to Shopping Cart': 'Voir le panier',
    'Continue Shopping': 'Continuer mes achats',
    'Your shopping cart is empty': 'Votre panier est vide',
    'Your shopping cart is empty!': 'Votre panier est vide !',
    'Items you add to your shopping cart will appear here.': 'Les articles ajoutés à votre panier apparaîtront ici.',
    Close: 'Fermer',
    Cart: 'Panier',
    'Cart icon': 'Icône du panier',
    Product: 'Produit',
    Quantity: 'Quantité',
    Price: 'Prix',
    Shipping: 'Livraison',
    Total: 'Total',
    'Shipping Address': 'Adresse de livraison',
    'E-mail Address': 'Adresse e-mail',
    'Street Address': 'Adresse',
    'Zip Code': 'Code postal',
    City: 'Ville',
    State: 'Région',
    Country: 'Pays',
    'Country Name': 'Nom du pays',
    'Payment Method': 'Moyen de paiement',
    'Credit Card Number': 'Numéro de carte bancaire',
    Month: 'Mois',
    Year: 'Année',
    CVV: 'CVV',
    January: 'janvier',
    February: 'février',
    March: 'mars',
    April: 'avril',
    May: 'mai',
    June: 'juin',
    July: 'juillet',
    August: 'août',
    September: 'septembre',
    October: 'octobre',
    November: 'novembre',
    December: 'décembre',
    'Place Order': 'Commander',
    'Your order is complete!': 'Votre commande est confirmée !',
    "We've sent you a confirmation email.": 'Nous vous avons envoyé un e-mail de confirmation.',
    'Order ID:': 'Commande :',
    'Order Items': 'Articles commandés',
    'Quantity:': 'Quantité :',
    'Shipping:': 'Livraison :',
    'Total:': 'Total :',
    'Shipping Data': 'Livraison',
    'Street:': 'Adresse :',
    'City:': 'Ville :',
    'State:': 'Région :',
    'Zip Code:': 'Code postal :',
    'Country:': 'Pays :',
    'See More': 'Voir plus',
    Done: 'Terminé',
    'This website is hosted for demo purpose only. It is not an actual shop.':
      "Ce site est une démonstration. Ce n'est pas une vraie boutique.",
    'Source Code': 'Code source',
    'Otel Demo - Home': 'Otel Demo - Accueil',
    'Otel Demo - Product': 'Otel Demo - Produit',
    'Otel Demo - Cart': 'Otel Demo - Panier',
    'Otel Demo - Checkout': 'Otel Demo - Commande',
  },
  products: {
    '0PUK6V6EV0': [
      'Caméra couleur pour le système solaire',
      "Vous avez votre nouveau télescope et vous avez observé Saturne et Jupiter. L'étape suivante est de les photographier, mais par où commencer ? La caméra NexImage 10 est la solution idéale.",
    ],
    '1YMWWN1N4O': [
      'Lunette solaire de voyage Eclipsmart',
      "Lunette dédiée à l'observation du Soleil en lumière blanche, facile à emporter. Cette lunette de 50 mm utilise un filtre Solar Safe pleine ouverture, conforme aux normes ISO, pour observer le Soleil en toute sécurité. Le kit comprend la lunette, un chercheur Solar Safe, un trépied, un oculaire Kellner de 20 mm (18x) et un sac à dos en nylon. Partagez le Soleil et ses éclipses en famille, avec un grossissement bien supérieur à celui de jumelles solaires.",
    ],
    '2ZYFJ3GM2N': [
      'Jumelles à prismes en toit',
      "Des jumelles polyvalentes pour les sentiers, le stade ou tout endroit où vous voulez voir l'action de près, sans perdre en luminosité ni en détail. Idéales pour observer la nature et les oiseaux : leur verre ED révèle les marques les plus fines et leur mise au point descend à 2 mètres.",
    ],
    '66VCHSJNUP': [
      'Lunette astronomique Starsense Explorer',
      "Le premier télescope qui utilise votre smartphone pour analyser le ciel nocturne et calculer sa position en temps réel. Le StarSense Explorer est idéal pour débuter, grâce à une application simple et à des tutoriels détaillés. C'est comme avoir votre propre guide du ciel nocturne.",
    ],
    '6E92ZMYYFZ': [
      'Filtre solaire',
      "Améliorez vos observations avec le filtre solaire EclipSmart pour télescopes de 8 pouces. Deux sangles Velcro et quatre pastilles adhésives l'empêchent de se détacher par accident, pour une observation Solar Safe conforme aux normes ISO.",
    ],
    '9SIQT8TOJO': [
      'Tube optique',
      "Photographier le ciel profond n'a jamais été aussi simple qu'avec l'astrographe Rowe-Ackermann Schmidt (RASA) V2, le partenaire idéal des meilleurs reflex et caméras CCD. Ce système rapide à grand champ, ouvert à f/2.2, permet des poses plus courtes qu'à f/10, sans perte de résolution. Votre monture équatoriale a donc moins besoin d'un suivi précis, et l'autoguidage est souvent inutile.",
    ],
    HQTGWGPNH4: [
      'Le Livre des comètes',
      "Un traité du XVIe siècle sur les comètes, créé anonymement en Flandre (aujourd'hui le nord de la France) et conservé à la Universitätsbibliothek Kassel. Il est connu sous le nom de Livre des comètes (Kometenbuch en allemand). L'image vient de https://publicdomainreview.org/collection/the-comet-book, mise à disposition par la Universitätsbibliothek Kassel sous licence CC-BY SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)",
    ],
    L9ECAV7KIM: [
      "Kit de nettoyage d'optiques",
      "Éliminez la poussière, la saleté et les traces de doigts pour retrouver une vue nette. Ce kit convient à toutes les surfaces en verre et optiques : télescopes, jumelles, microscopes, objectifs photo, écrans et appareils mobiles. Il comprend une brosse rétractable, des lingettes humides et un flacon de liquide nettoyant avec un chiffon doux.",
    ],
    LS4PSXUNUM: [
      'Lampe torche rouge',
      "Cet appareil 3 en 1 réunit une lampe rouge à 3 modes, un chauffe-mains et une batterie externe pour recharger vos appareils. Soirée d'astronomie, marche de nuit ou observation de la faune : la ThermoTorch 3 Astro Red, robuste et certifiée IPX4, vous suit partout.",
    ],
    OLJCESPC7Z: [
      'Explorascope National Park Foundation',
      "L'Explorascope 60AZ de la National Park Foundation (NPF) est une lunette manuelle à monture altazimutale, parfaite pour observer le ciel en déplacement. Elle montre les planètes, la Lune, les amas d'étoiles et les objets brillants du ciel profond, comme la nébuleuse d'Orion et la galaxie d'Andromède.",
    ],
  },
};

const th: Dictionary = {
  text: {
    'Go Shopping': 'เลือกซื้อสินค้า',
    'The best telescopes to see the world closer': 'กล้องโทรทรรศน์ที่ดีที่สุด เพื่อมองโลกให้ใกล้ขึ้น',
    'Hot Products': 'สินค้ายอดนิยม',
    'You May Also Like': 'สินค้าที่คุณอาจสนใจ',
    'Add To Cart': 'เพิ่มลงตะกร้า',
    'Empty Cart': 'ล้างตะกร้า',
    'Shopping Cart': 'ตะกร้าสินค้า',
    'Promo code': 'รหัสส่วนลด',
    'Apply': 'ใช้',
    'No discount for this code.': 'ไม่มีส่วนลดสำหรับรหัสนี้',
    'Go to Shopping Cart': 'ไปที่ตะกร้าสินค้า',
    'Continue Shopping': 'เลือกซื้อสินค้าต่อ',
    'Your shopping cart is empty': 'ตะกร้าสินค้าของคุณว่างเปล่า',
    'Your shopping cart is empty!': 'ตะกร้าสินค้าของคุณว่างเปล่า!',
    'Items you add to your shopping cart will appear here.': 'สินค้าที่คุณเพิ่มลงตะกร้าจะแสดงที่นี่',
    Close: 'ปิด',
    Cart: 'ตะกร้า',
    'Cart icon': 'ไอคอนตะกร้า',
    Product: 'สินค้า',
    Quantity: 'จำนวน',
    Price: 'ราคา',
    Shipping: 'ค่าจัดส่ง',
    Total: 'ยอดรวม',
    'Shipping Address': 'ที่อยู่จัดส่ง',
    'E-mail Address': 'อีเมล',
    'Street Address': 'ที่อยู่',
    'Zip Code': 'รหัสไปรษณีย์',
    City: 'เมือง',
    State: 'จังหวัด',
    Country: 'ประเทศ',
    'Country Name': 'ชื่อประเทศ',
    'Payment Method': 'วิธีชำระเงิน',
    'Credit Card Number': 'หมายเลขบัตรเครดิต',
    Month: 'เดือน',
    Year: 'ปี',
    CVV: 'CVV',
    January: 'มกราคม',
    February: 'กุมภาพันธ์',
    March: 'มีนาคม',
    April: 'เมษายน',
    May: 'พฤษภาคม',
    June: 'มิถุนายน',
    July: 'กรกฎาคม',
    August: 'สิงหาคม',
    September: 'กันยายน',
    October: 'ตุลาคม',
    November: 'พฤศจิกายน',
    December: 'ธันวาคม',
    'Place Order': 'สั่งซื้อ',
    'Your order is complete!': 'สั่งซื้อเรียบร้อยแล้ว!',
    "We've sent you a confirmation email.": 'เราได้ส่งอีเมลยืนยันให้คุณแล้ว',
    'Order ID:': 'หมายเลขคำสั่งซื้อ:',
    'Order Items': 'รายการสินค้า',
    'Quantity:': 'จำนวน:',
    'Shipping:': 'ค่าจัดส่ง:',
    'Total:': 'ยอดรวม:',
    'Shipping Data': 'ข้อมูลการจัดส่ง',
    'Street:': 'ที่อยู่:',
    'City:': 'เมือง:',
    'State:': 'จังหวัด:',
    'Zip Code:': 'รหัสไปรษณีย์:',
    'Country:': 'ประเทศ:',
    'See More': 'ดูเพิ่มเติม',
    Done: 'เสร็จสิ้น',
    'This website is hosted for demo purpose only. It is not an actual shop.':
      'เว็บไซต์นี้จัดทำเพื่อการสาธิตเท่านั้น ไม่ใช่ร้านค้าจริง',
    'Source Code': 'ซอร์สโค้ด',
    'Otel Demo - Home': 'Otel Demo - หน้าแรก',
    'Otel Demo - Product': 'Otel Demo - สินค้า',
    'Otel Demo - Cart': 'Otel Demo - ตะกร้า',
    'Otel Demo - Checkout': 'Otel Demo - ชำระเงิน',
  },
  products: {
    '0PUK6V6EV0': [
      'กล้องถ่ายภาพสีระบบสุริยะ',
      'คุณมีกล้องโทรทรรศน์ใหม่ และได้ชมดาวเสาร์กับดาวพฤหัสบดีแล้ว ขั้นต่อไปคือการถ่ายภาพ แต่จะเริ่มจากตรงไหนดี NexImage 10 คือคำตอบที่ลงตัว',
    ],
    '1YMWWN1N4O': [
      'กล้องดูดวงอาทิตย์แบบพกพา Eclipsmart',
      'กล้องสำหรับดูดวงอาทิตย์ในแสงขาวโดยเฉพาะ พกพาสะดวก กล้องหักเหแสงขนาด 50 มม. ใช้แผ่นกรองแสง Solar Safe แบบเต็มหน้ากล้องตามมาตรฐาน ISO เพื่อความปลอดภัย ในชุดมีกล้อง กล้องเล็ง Solar Safe ขาตั้ง เลนส์ตา Kellner 20 มม. (18x) และเป้ไนลอน ชวนทั้งครอบครัวมาชมดวงอาทิตย์และสุริยุปราคาด้วยกำลังขยายที่สูงกว่ากล้องสองตาสำหรับดูดวงอาทิตย์',
    ],
    '2ZYFJ3GM2N': [
      'กล้องสองตาแบบ Roof Prism',
      'กล้องสองตาอเนกประสงค์ เหมาะสำหรับเดินป่า ชมกีฬา หรือทุกที่ที่อยากเห็นภาพใกล้ๆ โดยไม่เสียความสว่างและรายละเอียด เหมาะมากสำหรับดูธรรมชาติและดูนก เลนส์ ED ช่วยให้เห็นลวดลายเล็กๆ และโฟกัสได้ใกล้ถึง 2 เมตร',
    ],
    '66VCHSJNUP': [
      'กล้องโทรทรรศน์ Starsense Explorer',
      'กล้องโทรทรรศน์รุ่นแรกที่ใช้สมาร์ตโฟนของคุณวิเคราะห์ท้องฟ้ายามค่ำคืนและคำนวณตำแหน่งแบบเรียลไทม์ เหมาะสำหรับผู้เริ่มต้น เพราะแอปใช้งานง่ายและมีบทเรียนละเอียด เหมือนมีไกด์ส่วนตัวพาชมท้องฟ้า',
    ],
    '6E92ZMYYFZ': [
      'แผ่นกรองแสงอาทิตย์',
      'แผ่นกรองแสง EclipSmart สำหรับกล้องโทรทรรศน์ขนาด 8 นิ้ว มีสายรัด Velcro สองเส้นและแผ่นกาว Velcro สี่ชิ้น จึงไม่หลุดโดยไม่ตั้งใจ ชมดวงอาทิตย์ได้อย่างปลอดภัยตามมาตรฐาน ISO',
    ],
    '9SIQT8TOJO': [
      'ชุดลำกล้องโทรทรรศน์',
      'ถ่ายภาพวัตถุท้องฟ้าลึกได้ง่ายกว่าเดิมด้วย Rowe-Ackermann Schmidt Astrograph (RASA) V2 คู่หูของกล้อง DSLR และกล้อง CCD ชั้นนำ ระบบมุมกว้าง f/2.2 ใช้เวลาเปิดรับแสงสั้นกว่า f/10 โดยไม่เสียความละเอียด ขาตั้งจึงไม่ต้องติดตามดาวแม่นยำเป็นเวลานาน และส่วนใหญ่ไม่ต้องใช้ระบบนำอัตโนมัติ',
    ],
    HQTGWGPNH4: [
      'หนังสือดาวหาง',
      'ตำราเรื่องดาวหางจากศตวรรษที่ 16 สร้างขึ้นโดยไม่ปรากฏชื่อผู้แต่งในแฟลนเดอร์ส (ปัจจุบันคือทางเหนือของฝรั่งเศส) เก็บรักษาไว้ที่ Universitätsbibliothek Kassel รู้จักกันในชื่อ The Comet Book (ภาษาเยอรมัน Kometenbuch) ภาพจาก https://publicdomainreview.org/collection/the-comet-book เผยแพร่โดย Universitätsbibliothek Kassel ภายใต้สัญญาอนุญาต CC-BY SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)',
    ],
    L9ECAV7KIM: [
      'ชุดทำความสะอาดเลนส์',
      'เช็ดฝุ่น คราบสกปรก และรอยนิ้วมือออกจากเลนส์เพื่อภาพที่คมชัด ใช้ได้กับพื้นผิวแก้วและเลนส์ทุกชนิด ทั้งกล้องโทรทรรศน์ กล้องสองตา กล้องจุลทรรศน์ เลนส์กล้อง หน้าจอคอมพิวเตอร์ และอุปกรณ์พกพา ในชุดมีแปรงแบบเก็บได้ ผ้าเปียกเช็ดเลนส์ และน้ำยาทำความสะอาดพร้อมผ้านุ่ม',
    ],
    LS4PSXUNUM: [
      'ไฟฉายแสงสีแดง',
      'อุปกรณ์ 3 in 1 มีไฟฉายแสงสีแดง 3 โหมด ที่อุ่นมือ และแบตเตอรี่สำรองสำหรับชาร์จอุปกรณ์ของคุณ ไม่ว่าจะใช้ในงานดูดาว เดินกลางคืน หรือสำรวจสัตว์ป่า ThermoTorch 3 Astro Red แข็งแรงทนทานตามมาตรฐาน IPX4 พร้อมลุยทุกวัน',
    ],
    OLJCESPC7Z: [
      'กล้องโทรทรรศน์ Explorascope National Park Foundation',
      'Explorascope 60AZ ของ National Park Foundation (NPF) เป็นกล้องโทรทรรศน์หักเหแสงแบบปรับมือ เหมาะสำหรับชมท้องฟ้านอกสถานที่ มองเห็นดาวเคราะห์ ดวงจันทร์ กระจุกดาว และวัตถุท้องฟ้าลึกที่สว่าง เช่น เนบิวลานายพรานและดาราจักรแอนดรอเมดา',
    ],
  },
};

const dictionaries: Record<string, Dictionary> = { fr, th };

const setting = (key: 'SHOP_LOCALE' | 'SHOP_CURRENCY') =>
  (typeof window === 'undefined' ? process.env[key] : window.ENV?.[key]) || '';

export const locale = setting('SHOP_LOCALE') in dictionaries ? setting('SHOP_LOCALE') : 'en';
export const defaultCurrency = /^[A-Z]{3}$/.test(setting('SHOP_CURRENCY')) ? setting('SHOP_CURRENCY') : 'USD';

export const t = (text: string): string => dictionaries[locale]?.text[text] ?? text;

export const localizeProduct = <P extends { id: string; name: string; description: string }>(product: P): P => {
  const [name, description] = dictionaries[locale]?.products[product.id] ?? [product.name, product.description];
  return { ...product, name, description };
};

export const formatMoney = (amount: number, currency: string): string =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: currency || defaultCurrency }).format(amount);
