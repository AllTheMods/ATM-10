// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
  let mi = allthemods.recipes.modern_industrialization;

  allthemods.forEachRecipe({ type: 'ars_nouveau:imbuement' }, (r) => {
    let recipeID = `${r.id}`;
    let raw = r.json.toString();
    let data = JSON.parse(raw);
    let recipe = mi.auto_enchanting_apparatus(512, 100);

    if (data.input.item) {
      recipe.itemIn(`${data.input.count || 1}x ${data.input.item}`);
    } else {
      recipe.itemIn(`${data.input.count || 1}x #${data.input.tag}`);
    }
    recipe.fluidIn(`${data.source / 2}x sauce:source_fluid`);
    for (let item of data.pedestalItems) {
      if (item.item) {
        recipe.itemIn(`${item.count || 1}x ${item.item}`, 0);
      } else {
        recipe.itemIn(`${item.count || 1}x #${item.tag}`, 0);
      }
    }
    recipe
      .itemOut(`${data.output.count}x ${data.output.id}`)
      .id(`allthemods:auto_enchanting_apparatus/${recipeID.replace(':', '/')}`);
  });

  mi.auto_enchanting_apparatus(1024, 200)
    .itemIn('ars_nouveau:fire_essence')
    .itemIn('ars_nouveau:earth_essence')
    .itemIn('ars_nouveau:air_essence')
    .itemIn('ars_nouveau:water_essence')
    .itemIn('2x allthemodium:piglich_heart')
    .itemIn('#c:ingots/allthemodium')
    .itemIn('#c:ingots/unobtainium')
    .fluidIn('10000x sauce:source_fluid')
    .itemOut('allthemodium:unobtainium_allthemodium_alloy_ingot')
    .id('allthemods:auto_enchanting_apparatus/alloy_ingot');

  mi.auto_enchanting_apparatus(1024, 200)
    .itemIn('kubejs:fire_essence_block')
    .itemIn('kubejs:earth_essence_block')
    .itemIn('kubejs:air_essence_block')
    .itemIn('kubejs:water_essence_block')
    .itemIn('2x allthemodium:piglich_heart_block')
    .itemIn('#c:storage_blocks/allthemodium')
    .itemIn('#c:storage_blocks/unobtainium')
    .fluidIn('90000x sauce:source_fluid')
    .itemOut('allthemodium:unobtainium_allthemodium_alloy_block')
    .id('allthemods:auto_enchanting_apparatus/alloy_block');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
