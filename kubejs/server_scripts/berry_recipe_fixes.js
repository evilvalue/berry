// BerryTrip: рецепты, которые моды пака не смогли загрузить.
//
// Сгенерировано berry-devtools/gen_recipe_fixes.py — руками не править.
// Каждый рецепт здесь — исправленная копия битого рецепта из мода: оригинал
// падает на разборе и в игру не попадает, поэтому замены, а не дубликаты.
// Для oneshot-ошибок модов (отсутствующие предметы из Create и т.п.) тут
// ничего нет: такой рецепт бессмысленен без самого мода.

ServerEvents.recipes(event => {
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:black_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:black_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_black_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:brown_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:brown_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_brown_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:cyan_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:cyan_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_cyan_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:gray_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:gray_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_gray_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:light_blue_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:light_blue_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_light_blue_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:light_gray_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:light_gray_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_light_gray_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:lime_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:lime_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_lime_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:magenta_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:magenta_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_magenta_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:orange_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:orange_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_orange_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:pink_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:pink_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_pink_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:purple_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:purple_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_purple_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "III",
      " I ",
      "III",
    ],
    key: {
      I: {
        item: "dawnoftimeextras:white_plastered_stone",
      },
    },
    result: {
      id: "dawnoftimeextras:white_plastered_stone_column",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_white_plastered_stone_column'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "II",
      "I ",
      "II",
    ],
    key: {
      I: {
        item: "minecraft:diamond",
      },
    },
    result: {
      id: "dawnoftimeextras:diamond_portcullis",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_diamond_portcullis'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "II",
      "I ",
      "II",
    ],
    key: {
      I: {
        item: "minecraft:gold_ingot",
      },
    },
    result: {
      id: "dawnoftimeextras:gold_portcullis",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_gold_portcullis'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "II",
      "I ",
      "II",
    ],
    key: {
      I: {
        item: "minecraft:netherite_ingot",
      },
    },
    result: {
      id: "dawnoftimeextras:netherite_portcullis",
      count: 8,
    },
  }).id('berry:fixed_dawnoftimeextras_netherite_portcullis'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "IiI",
      "iIi",
    ],
    key: {
      I: {
        item: "minecraft:stripped_crimson_stem",
      },
      i: {
        item: "minecraft:stick",
      },
    },
    result: {
      id: "dawnoftimeextras:crimson_fancy_railing",
      count: 6,
    },
  }).id('berry:fixed_dawnoftimeextras_crimson_fancy_railing'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "IiI",
      "III",
    ],
    key: {
      I: {
        item: "minecraft:stripped_crimson_stem",
      },
      i: {
        item: "minecraft:stick",
      },
    },
    result: {
      id: "dawnoftimeextras:crimson_railing",
      count: 6,
    },
  }).id('berry:fixed_dawnoftimeextras_crimson_railing'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "IiI",
      "iIi",
    ],
    key: {
      I: {
        item: "minecraft:stripped_warped_stem",
      },
      i: {
        item: "minecraft:stick",
      },
    },
    result: {
      id: "dawnoftimeextras:warped_fancy_railing",
      count: 6,
    },
  }).id('berry:fixed_dawnoftimeextras_warped_fancy_railing'),
  event.custom({
    type: "minecraft:crafting_shaped",
    category: "building",
    pattern: [
      "IiI",
      "III",
    ],
    key: {
      I: {
        item: "minecraft:stripped_warped_stem",
      },
      i: {
        item: "minecraft:stick",
      },
    },
    result: {
      id: "dawnoftimeextras:warped_railing",
      count: 6,
    },
  }).id('berry:fixed_dawnoftimeextras_warped_railing'),
  event.custom({
    type: "farmersdelight:cooking",
    cookingtime: 400,
    experience: 1.0,
    ingredients: [
      {
        item: "starcatcher_delight:starcaught_fillet_legendary",
      },
      {
        item: "minecraft:kelp",
      },
      {
        item: "farmersdelight:rice",
      },
      {
        item: "farmersdelight:rice",
      },
    ],
    recipe_book_tab: "meals",
    result: {
      count: 3,
      id: "starcatcher_delight:hosomaki_legendary",
    },
  }).id('berry:fixed_starcatcher_delight_farmers_delight_hosomaki_legendary'),
  event.custom({
    type: "farmersdelight:cooking",
    cookingtime: 400,
    experience: 1.0,
    ingredients: [
      {
        item: "starcatcher_delight:starcaught_fillet_legendary",
      },
      {
        item: "farmersdelight:rice",
      },
      {
        item: "farmersdelight:rice",
      },
    ],
    recipe_book_tab: "meals",
    result: {
      count: 3,
      id: "starcatcher_delight:nigiri_legendary",
    },
  }).id('berry:fixed_starcatcher_delight_farmers_delight_nigiri_legendary'),
  event.custom({
    type: "farmersdelight:cooking",
    cookingtime: 400,
    experience: 1.0,
    ingredients: [
      {
        item: "starcatcher_delight:starcaught_fillet_legendary",
      },
      {
        item: "minecraft:kelp",
      },
      {
        item: "minecraft:kelp",
      },
      {
        item: "farmersdelight:rice",
      },
      {
        item: "farmersdelight:rice",
      },
    ],
    recipe_book_tab: "meals",
    result: {
      count: 3,
      id: "starcatcher_delight:temaki_legendary",
    },
  }).id('berry:fixed_starcatcher_delight_farmers_delight_temaki_legendary'),
  event.custom({
    type: "farmersdelight:cooking",
    cookingtime: 400,
    experience: 1.0,
    ingredients: [
      {
        item: "starcatcher_delight:starcaught_fillet_legendary",
      },
      {
        item: "minecraft:kelp",
      },
      {
        item: "farmersdelight:rice",
      },
      {
        item: "farmersdelight:rice",
      },
      {
        item: "farmersdelight:rice",
      },
    ],
    recipe_book_tab: "meals",
    result: {
      count: 3,
      id: "starcatcher_delight:uramaki_legendary",
    },
  }).id('berry:fixed_starcatcher_delight_farmers_delight_uramaki_legendary'),
  event.custom({
    type: "malum:spirit_repair",
    durabilityPercentage: 1,
    repairMaterial: {
      item: "botania:manasteel_ingot",
      count: 2,
    },
    spirits: [
      {
        type: "malum:arcane",
        count: 16,
      },
    ],
    regex: {
      itemIdRegex: "manasteel_.+",
      modIdRegex: "botania",
    },
    validItems: [
      "botania:ender_dagger",
    ],
  }).id('berry:fixed_malum_malum_spirit_repair_botania_manasteel'),
  event.custom({
    type: "malum:spirit_repair",
    durabilityPercentage: 1,
    repairMaterial: {
      item: "botania:elementium_ingot",
      count: 1,
    },
    spirits: [
      {
        type: "malum:arcane",
        count: 24,
      },
    ],
    regex: {
      itemIdRegex: "elementium_.+",
      modIdRegex: "botania",
    },
    validItems: [
      "botania:elementium_sword",
      "botania:thunder_sword",
    ],
  }).id('berry:fixed_malum_malum_spirit_repair_botania_elementium'),
  event.custom({
    type: "malum:spirit_repair",
    durabilityPercentage: 1,
    repairMaterial: {
      item: "botania:terrasteel_ingot",
      count: 1,
    },
    spirits: [
      {
        type: "malum:arcane",
        count: 32,
      },
    ],
    regex: {
      itemIdRegex: "terra.+",
      modIdRegex: "botania",
    },
    validItems: [
      "botania:terrasteel_helmet",
      "botania:terrasteel_chestplate",
      "botania:terrasteel_leggings",
      "botania:terrasteel_boots",
    ],
  }).id('berry:fixed_malum_malum_spirit_repair_botania_terrasteel'),
  event.custom({
    type: "minecraft:crafting_shaped",
    key: {
      S: {
        item: "minecraft:polished_deepslate_slab",
      },
      B: {
        item: "minecraft:polished_deepslate",
      },
      T: {
        item: "minecraft:torch",
      },
    },
    pattern: [
      "S",
      "T",
      "B",
    ],
    result: {
      id: "samurai_dynasty:deepslate_lamp",
    },
  }).id('berry:fixed_samurai_dynasty_lamps_deepslate_lamp'),
  event.custom({
    type: "thaumaturge:arcane_workbench_shaped",
    vis: 4,
    crystals: [
      {
        aspect: "thaumaturge:aer",
        amount: 20,
      },
      {
        aspect: "thaumaturge:ordo",
        amount: 5,
      },
      {
        aspect: "thaumaturge:perditio",
        amount: 5,
      },
      {
        aspect: "thaumaturge:terra",
        amount: 15,
      },
    ],
    pattern: [
      " A ",
      "BCD",
      "EFG",
    ],
    key: {
      A: [
        {
          item: "minecraft:gold_ingot",
        },
        {
          tag: "c:ingots/copper",
        },
      ],
      B: {
        item: "thaumaturge:crystal_aer",
      },
      C: [
        {
          item: "minecraft:gold_ingot",
        },
        {
          tag: "c:ingots/copper",
        },
      ],
      D: {
        item: "thaumaturge:crystal_terra",
      },
      E: {
        item: "thaumaturge:log_greatwood",
      },
      F: {
        item: "thaumictinkerer:focus_telekinesis",
      },
      G: {
        item: "thaumaturge:log_greatwood",
      },
    },
    result: {
      id: "thaumictinkerer:corporeal_attractor",
    },
    research: {
      entry: "thaumictinkerer:magnets",
    },
  }).id('berry:fixed_thaumictinkerer_arcane_workbench_mob_magnet'),
  event.custom({
    type: "minecraft:crafting_shapeless",
    ingredients: [
      {
        item: "minecraft:bowl",
      },
      {
        tag: "c:grains/oats",
      },
      {
        tag: "c:milks",
      },
    ],
    result: {
      id: "croptopia:oatmeal",
      count: 1,
    },
  }).id('berry:fixed_croptopia_oatmeal'),
  event.custom({
    type: "justenoughbreeding:breeding",
    mod: "wildernature",
    input_entity: "wildernature:boar",
    inputs: [
      {
        item: "minecraft:beef",
      },
      {
        item: "minecraft:chicken",
      },
      {
        item: "minecraft:beetroot",
      },
      {
        item: "minecraft:sweet_berries",
      },
      {
        item: "minecraft:potato",
      },
      {
        item: "minecraft:cooked_cod",
      },
      {
        item: "minecraft:cooked_salmon",
      },
      {
        item: "minecraft:carrot",
      },
    ],
  }).id('berry:fixed_justenoughbreeding_breeding_wildernature_boar'),
  event.custom({
    type: "justenoughbreeding:breeding",
    mod: "wildernature",
    input_entity: "wildernature:deer",
    inputs: [
      {
        item: "minecraft:short_grass",
      },
    ],
  }).id('berry:fixed_justenoughbreeding_breeding_wildernature_deer'),
  event.custom({
    type: "justenoughbreeding:taming",
    mod: "wildernature",
    input_entity: "wildernature:red_wolf",
    inputs: [
      {
        item: "minecraft:bone",
      },
    ],
  }).id('berry:fixed_justenoughbreeding_taming_wildernature_red_wolf'),
  event.custom({
    type: "farm_and_charm:cutting_board_assembly",
    ingredients: [
      {
        item: "cornexpansion:polenta",
      },
      {
        tag: "cornexpansion:butter",
      },
    ],
    result: {
      count: 1,
      id: "cornexpansion:buttery_polenta",
    },
  }).id('berry:fixed_cornexpansion_farm_and_charm_cutting_board_assembly_buttery_polenta')
})
