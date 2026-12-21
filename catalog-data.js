const catalog = [
 ['Peptilian Prep Kit','Kit',10], ['Raw GHK-Cu','1 g',20],
 ['PT-141','10 mg',20], ['AHK-Cu','50 mg',20], ['AOD','5 mg',30],
 ['Lipo-C (Fat Blaster)','10 ml',25], ['Healthy Hair Blend','10 ml',25],
 ['DSIP','10 mg',25], ['Selank','10 mg',25], ['Klow','80 mg',50],
 ['NAD+','500 mg',25], ['SS-31','10 mg',25],
 ['RATA','10 mg',30], ['RATA','20 mg',40], ['RATA','30 mg',50,false], ['RATA','40 mg',60],
 ['Elora','5 mg',50], ['Elora','10 mg',65], ['Wolverine','Blend',25],
 ['Pharma Grade Gluta (FUAN)','1000 mg',25], ['Tira','20 mg',50], ['Tira','40 mg',60], ['Tira','60 mg',70],
 ['50Amino','50 mg',25], ['Cagri','10 mg',50], ['KPV','10 mg',30], ['KPV','20 mg',45],
 ['Japanese Glutathione (Shira Yuki)','1 vial',20,false],
 ['Japanese Glutathione (Shira Yuki)','10 vials',150,false],
 ['GHK-Cu','100 mg',28], ['Tesa','5 mg',30,false], ['Tesa','10 mg',45,false],
 ['Mota-C','10 mg',20], ['Lipo-C + B12','10 ml',20], ['Semax','5 mg',15], ['Semax','10 mg',20],
 ['BAC Water','3 ml',6], ['BAC Water','10 ml',8], ['AA (Acetic Acid Water)','3 ml',6]
];
function normalizeCatalogEntry(entry, i) {
  if (!Array.isArray(entry)) return entry;
  const [name, size, price, stock = true] = entry;
  return {id:String(i), name:name + ' · ' + size,
    category:/water|prep kit/i.test(name) ? 'Supplies' : 'Products',
    description:'', price, stock, image_url:''};
}
