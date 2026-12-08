// BerryTrip: торты и золотые яблоки стакаются до 26 штук.
// max_stack_size — компонент предмета, поэтому правка живёт в startup-скрипте:
// применяется при регистрации предметов и уезжает клиенту вместе с реестром.
ItemEvents.modification(event => {
  event.modify('minecraft:cake', item => {
    item.maxStackSize = 26
  })
  event.modify('minecraft:golden_apple', item => {
    item.maxStackSize = 26
  })
  event.modify('minecraft:enchanted_golden_apple', item => {
    item.maxStackSize = 26
  })
})
