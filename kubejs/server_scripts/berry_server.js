// BerryTrip: подтверждения команд видит только тот, кто их ввёл.
//
// В ванили /tp, /gamemode, /give, /locate ... шлют результат и автору, и всем
// игрокам (это делает gamerule logAdminCommands=true, по умолчанию).
// sendCommandFeedback управляет ТОЛЬКО сообщением автору, поэтому его выключение
// прятало подтверждение у автора, а чужим игрокам всё равно рассылало.
// Правильная пара: sendCommandFeedback=true (автор видит свой результат)
// + logAdminCommands=false (остальным не рассылается).
// Побочный эффект: админ-команды больше не пишутся в лог сервера.
// Вывод командных блоков скрыт отдельно — commandBlockOutput.
ServerEvents.loaded(event => {
  const server = event.server

  server.runCommandSilent('gamerule sendCommandFeedback true')
  server.runCommandSilent('gamerule logAdminCommands false')
  server.runCommandSilent('gamerule commandBlockOutput false')
})

// Книга квестов выдаётся один раз при первом входе: без неё игрок
// не увидит, с чего начать, а крафтить её отдельным рецептом незачем.
PlayerEvents.loggedIn(event => {
  const player = event.player
  const data = player.persistentData
  if (data.getBoolean('berry_quest_book')) return
  data.putBoolean('berry_quest_book', true)
  player.give('ftbquests:book')
})
