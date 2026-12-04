// BerryTrip: чистый чат без чужого вывода команд.
//
// sendCommandFeedback=false убирает из чата подтверждения команд (/tp,
// /gamemode, /give ...) — ванильный сервер иначе рассылает их всем операторам.
// Команды продолжают работать; автор команды тоже не видит подтверждения,
// но результат виден по самой игре. Команды из командных блоков скрываются
// отдельно (commandBlockOutput), а запись в лог сервера остаётся.
ServerEvents.loaded(event => {
  const server = event.server

  server.runCommandSilent('gamerule sendCommandFeedback false')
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
