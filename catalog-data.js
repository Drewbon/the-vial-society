const catalog = [
  {
    "id": "custom-1797817876861-snedc8bw8xj",
    "name": "Lemon Bottle",
    "category": "product",
    "price": 80,
    "description": "Lemon Bottle is an aesthetic formulation for targeted body contouring and addressing areas of stubborn fat, including the abdomen, thighs, arms, love handles and double chin.",
    "stock": true,
    "image_url": "product-images/product-1.jpg"
  },
  {
    "id": "custom-1798026133160-nya8sz5zv1s",
    "name": "LC526",
    "category": "fat blaster",
    "price": 80,
    "description": "LC526 Fat Blaster is a specialized lipotropic formulation that support fat metabolism, energy production, and overall metabolic wellness. Designed to complement an active lifestyle, balanced nutrition, and weight management goals.",
    "stock": true,
    "image_url": "product-images/product-2.jpg"
  },
  {
    "id": "custom-1798026384544-0n8by276iro9",
    "name": "LIPO C",
    "category": "product",
    "price": 80,
    "description": "Lipo-C with B12 is a lipotropic wellness blend combining methionine, inositol, choline, and vitamin B12. Formulated to support normal fat metabolism, cellular energy production, nervous system function, and overall wellness. Designed to complement a balanced diet, active lifestyle, and weight management goals.",
    "stock": true,
    "image_url": "product-images/product-3.jpg"
  },
  {
    "id": "custom-1798029733439-pq2c96ge4cr",
    "name": "VITAMIN B12",
    "category": "product",
    "price": 40,
    "description": "Vitamin B12 is an essential nutrient that supports normal energy metabolism, healthy nervous system function, and red blood cell production. It may help reduce fatigue associated with B12 deficiency while supporting overall health, vitality, and daily wellness.",
    "stock": true,
    "image_url": "product-images/product-4.jpg"
  },
  {
    "id": "custom-1798029861919-4bpuwtfuzzy",
    "name": "SUPER SHRED",
    "category": "product",
    "price": 100,
    "description": "Super Shred is an advanced wellness blend that support fat metabolism, energy production, and a leaner physique. Designed to complement weight management goals, regular exercise, and an active, healthy lifestyle.",
    "stock": true,
    "image_url": "product-images/product-5.jpg"
  },
  {
    "id": "custom-1798029936871-6vn5q1f9rag",
    "name": "HHB",
    "category": "product",
    "price": 80,
    "description": "HHB is a specialized beauty and wellness blend formulated to support healthy-looking hair, stronger nails, and radiant skin. Designed to complement your beauty routine and promote overall wellness from within.",
    "stock": true,
    "image_url": "product-images/product-6.jpg"
  },
  {
    "id": "custom-1798030098215-lof8lm740gq",
    "name": "PT~141",
    "category": "product",
    "price": 50,
    "description": "PT-141 (bremelanotide) is a peptide that acts on melanocortin receptors involved in sexual desire. It is associated with sexual wellness and libido support.",
    "stock": true,
    "image_url": "product-images/product-7.jpg"
  },
  {
    "id": "custom-1798030305335-tq4e061995",
    "name": "NAD+",
    "category": "product",
    "price": 80,
    "description": "NAD+ is a naturally occurring coenzyme that plays an essential role in cellular energy production, metabolism, and DNA repair. NAD+ 1000 mg is marketed to support cellular wellness, mental clarity, vitality, recovery, and healthy aging.",
    "stock": true,
    "image_url": "product-images/product-8.jpg"
  },
  {
    "id": "custom-1798030370591-1ynhicg0k47",
    "name": "KLOW",
    "category": "product",
    "price": 80,
    "description": "KLOW is an advanced wellness blend commonly combining GHK-Cu, BPC-157, TB-500, and KPV. Marketed for cellular rejuvenation, tissue recovery, skin radiance, and inflammatory balance, KLOW is designed to complement overall wellness and recovery goals.",
    "stock": true,
    "image_url": "product-images/product-9.jpg"
  },
  {
    "id": "custom-1798030444207-ldfwo1d0qv",
    "name": "GLOW",
    "category": "product",
    "price": 70,
    "description": "GLOW is an advanced beauty and wellness blend for skin radiance, collagen support, skin elasticity, cellular rejuvenation, and tissue recovery.",
    "stock": true,
    "image_url": "product-images/product-10.jpg"
  },
  {
    "id": "custom-1798030524759-od34im45gm",
    "name": "BAC WATER",
    "category": "product",
    "price": 10,
    "description": "Bacteriostatic Water (BAC Water) is a sterile water solution containing 0.9% benzyl alcohol as a preservative to inhibit bacterial growth. It is intended for the dilution and reconstitution of compatible medications.",
    "stock": true,
    "image_url": "product-images/product-11.jpg"
  },
  {
    "id": "custom-1798030753727-ca5na4ysx8d",
    "name": "GLUTATHIONE",
    "category": "product",
    "price": 60,
    "description": "Glutathione is a naturally occurring antioxidant that plays an important role in protecting cells against oxidative stress and supporting the body’s natural detoxification processes. Glutathione 1200 mg is  for antioxidant support, skin radiance, and overall cellular wellness.",
    "stock": true,
    "image_url": "product-images/product-12.jpg"
  }
];
function normalizeCatalogEntry(entry, i) {
  if (!Array.isArray(entry)) return entry;
  const [name, size, price, stock = true] = entry;
  return {id:String(i), name:name + ' · ' + size,
    category:/water|prep kit/i.test(name) ? 'Supplies' : 'Products',
    description:'', price, stock, image_url:''};
}
