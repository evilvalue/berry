// BerryTrip: кросс-рецепты между магическими модами пака.
//
// Состав: Botania Revived 2.0.4, Thaumaturge 1.1.0, Malum 1.8.2.
// Все рецепты аддитивные: базовые рецепты модов не удаляются, новые пути
// дают игроку одной школы материал другой. Ничего не требует отсутствующих
// у нас модов (Astral, Neovitae, AE2, Create).
//
// Схемы сверены с рецептами самих модов:
//   botania:mana_infusion        input {item} | [ {item}, ... ], mana, output {id,count},
//                                необязательный catalyst {type:"block", block:...}
//   botania:runic_altar          ingredients [5], mana, output {id,count}
//   thaumaturge:arcane_workbench_shapeless
//                                crystals [{aspect}], ingredients, research {entry},
//                                result {id,count}, vis
//   malum:spirit_infusion        input {item,count}, extraInputs [], spirits [{type,count}] (1..9),
//                                result {id,count}
// Стоимость подобрана под базовые рецепты: manasteel 3000 маны, mana pearl 6000,
// soul_stained_steel — железо + 4 очищенных душных камня + духи 3/1/1.

ServerEvents.recipes(event => {
  // =========================================================================
  // Botania: мана-бассейн и рунический алтарь
  // =========================================================================

  // Янтарь тауматурга конденсирует ману в порошок. Порошок в Botania дешёвый
  // (краситель + 200 маны), так что это не экономия, а удобный путь для
  // тауматурга: не нужно искать красители ради старта ботаники.
  event.custom({
    type: 'botania:mana_infusion',
    input: { item: 'thaumaturge:amber' },
    mana: 200,
    output: { count: 2, id: 'botania:mana_powder' }
  }).id('berry:mana_powder_from_amber')

  // Обратный мост: очищенный душный камень Malum под алхимическим
  // катализатором отдаёт янтарь. 1600 маны — уровень дорогих превращений
  // катализатора (медиана 400, максимум 28000), петли нет: мана тратится.
  event.custom({
    type: 'botania:mana_infusion',
    catalyst: { type: 'block', block: 'botania:alchemy_catalyst' },
    input: { item: 'malum:refined_soulstone' },
    mana: 1600,
    output: { count: 2, id: 'thaumaturge:amber' }
  }).id('berry:amber_from_soulstone')

  // Алюментум на руническом алтаре: ботаник получает топливо Thaumaturge
  // без крейбла и исследований. В самом Thaumaturge алюментум варится в
  // тигле (ignis 10 + potentia 10 + perditio 5), здесь платим 3200 маны,
  // два порошка и огненный порошок.
  event.custom({
    type: 'botania:runic_altar',
    ingredients: [
      { item: 'minecraft:charcoal' },
      { item: 'minecraft:charcoal' },
      { item: 'botania:mana_powder' },
      { item: 'botania:mana_powder' },
      { item: 'minecraft:blaze_powder' }
    ],
    mana: 3200,
    output: { count: 2, id: 'thaumaturge:alumentum' }
  }).id('berry:alumentum_runic_altar')

  // =========================================================================
  // Thaumaturge: арканный верстак (рецепты открываются исследованием)
  // =========================================================================

  // Манасталь: железо + два мана-порошка + соль мира, кристалл порядка,
  // 40 вис. Базовый путь Botania — железо + 3000 маны в бассейне, так что
  // скидка есть, но небольшая: вис дороже маны, а соль мира нужно варить.
  // В crystals допустимы только первичные аспекты (metallum — составной,
  // с ним рецепт не грузится: "is not a primal aspect").
  event.custom({
    type: 'thaumaturge:arcane_workbench_shapeless',
    crystals: [{ aspect: 'thaumaturge:ordo' }],
    ingredients: [
      { item: 'minecraft:iron_ingot' },
      { item: 'botania:mana_powder' },
      { item: 'botania:mana_powder' },
      { item: 'thaumaturge:salis_mundus' }
    ],
    research: { entry: 'thaumaturge:metallurgy' },
    result: { count: 1, id: 'botania:manasteel_ingot' },
    vis: 40
  }).id('berry:manasteel_arcane_workbench')

  // Мана-жемчуг без цветочной магии: эндер-жемчуг, три янтаря и два
  // мана-порошка, кристалл воды, 60 вис. Базовый путь — 6000 маны,
  // поэтому янтарь (руда) здесь основной ограничитель.
  event.custom({
    type: 'thaumaturge:arcane_workbench_shapeless',
    crystals: [{ aspect: 'thaumaturge:aqua' }],
    ingredients: [
      { item: 'minecraft:ender_pearl' },
      { item: 'thaumaturge:amber' },
      { item: 'thaumaturge:amber' },
      { item: 'thaumaturge:amber' },
      { item: 'botania:mana_powder' },
      { item: 'botania:mana_powder' }
    ],
    research: { entry: 'thaumaturge:base_alchemy' },
    result: { count: 1, id: 'botania:mana_pearl' },
    vis: 60
  }).id('berry:mana_pearl_arcane_workbench')

  // =========================================================================
  // Malum: спирит-инфузия
  // =========================================================================

  // Душесталь из таумия: тауматург входит в Malum, экономя один очищенный
  // душный камень (в базовом рецепте их 4 при железном слитке). Духи те же:
  // 3 вредных, 1 земляной, 1 тайный.
  event.custom({
    type: 'malum:spirit_infusion',
    extraInputs: [
      { count: 3, item: 'malum:refined_soulstone' }
    ],
    input: { count: 1, item: 'thaumaturge:ingot_thaumium' },
    result: { count: 1, id: 'malum:soul_stained_steel_ingot' },
    spirits: [
      { type: 'malum:wicked', count: 3 },
      { type: 'malum:earthen', count: 1 },
      { type: 'malum:arcane', count: 1 }
    ]
  }).id('berry:soul_stained_steel_from_thaumium')

  // =========================================================================
  // Мелкие QoL-рецепты
  // =========================================================================

  // Седельного рецепта нет ни в ванили, ни в наших модах — единственный
  // способ получить седло без торговли и лута.
  event.shaped('minecraft:saddle', [
    'ABA',
    'ACA'
  ], {
    A: 'minecraft:leather',
    B: 'minecraft:iron_ingot',
    C: 'minecraft:string'
  }).id('berry:saddle')

  // Нейм-тег: в Botania путь есть (книга + мана в бассейне), но он требует
  // бассейн и ману. Здесь дешёвый ванильный вариант, полезный в начале игры.
  event.shapeless('minecraft:name_tag', [
    'minecraft:paper',
    'minecraft:gold_nugget',
    'minecraft:string'
  ]).id('berry:name_tag')
})
