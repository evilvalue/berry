// BerryTrip: торты и золотые яблоки стакаются до 26 штук.
// Размер стопки в 1.21.1 — это data component max_stack_size, поэтому правка
// живёт в startup-скрипте: она меняет компонент при регистрации предметов и
// уезжает и клиенту, и серверу вместе с реестром.
// KubeJS 7 (2101.x): у ItemEvents.modification свойство maxStackSize меняет
// именно компонент (kubejs.com/wiki/tutorials/item-modification).
ItemEvents.modification(event => {
  const stack26 = ['minecraft:cake', 'minecraft:golden_apple', 'minecraft:enchanted_golden_apple']

  stack26.forEach(id => {
    event.modify(id, item => {
      item.maxStackSize = 26
    })
  })
})
