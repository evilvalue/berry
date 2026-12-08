// BerryTrip: торты и золотые яблоки стакаются до 26 штук.
// max_stack_size — компонент предмета, поэтому правка живёт в startup-скрипте.
// KubeJS 7 (2101.x) не знает свойства maxStackSize у ItemEvents.modification:
// размер стопки задаётся компонентом через setMaxStackSize.
ItemEvents.modification(event => {
  ;['minecraft:cake', 'minecraft:golden_apple', 'minecraft:enchanted_golden_apple'].forEach(id => {
    event.modify(id, item => {
      item.setMaxStackSize(26)
    })
  })
})
