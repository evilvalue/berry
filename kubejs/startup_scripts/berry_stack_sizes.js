// BerryTrip: торты и золотые яблоки стакаются до 26 штук.
// max_stack_size — компонент предмета, поэтому правка живёт в startup-скрипте.
// В KubeJS 7 у ItemEvents.modification нет свойства maxStackSize (оно есть только
// у билдера новых предметов): размер стопки меняется компонентом через
// setMaxStackSize. Второй вызов — страховка на случай другой сборки KubeJS.
const stack26 = ['minecraft:cake', 'minecraft:golden_apple', 'minecraft:enchanted_golden_apple']

ItemEvents.modification(event => {
  stack26.forEach(id => {
    event.modify(id, item => {
      try {
        item.setMaxStackSize(26)
      } catch (e) {
        item.kjs$setMaxStackSize(26)
      }
    })
  })
})
