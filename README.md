# BerryTrip Pack (packwiz)

Сборка для сервера `135.181.126.167:25737`, NeoForge 21.1.267 / MC 1.21.1, 192 мода.

Create и все его аддоны (включая физику Sable/Aeronautics) из сборки убраны.
Этот же репозиторий — не только исходник пака, но и **хостинг**: GitHub Pages
отдаёт `pack.toml`, `index.toml`, `mods/*.pw.toml` и файлы, по которым
обновляются инстансы игроков. Там же лежит сайт (`index.html`, `img/`, `fonts/`),
он исключён из манифеста через `.packwizignore`.

## Вход через Telegram

`mods/berryauth-1.3.6.jar` (BerryTrip Auth) едет и клиентам, и серверу. Лаунчер
просит у мода одноразовую ссылку, бот @killberriesbot по `/start` сразу привязывает
ник к Telegram и добавляет его в вайтлист, а лаунчер забирает готовый токен.
На сервере настройка — в `config/berryauth-server.toml`, ключ подписи создаётся сам;
API лаунчера слушает порт `authApiPort` (25712, запасной — 25738).

## Секреты

Токены и ключи лежат в `.env` в корне рабочей папки (шаблон — `.env.example`).
Файл не коммитится и не входит в пак: его исключают `.gitignore` и
`.packwizignore`. `PUBLISH.bat` перед коммитом запускает
`scripts/check-secrets.ps1` и отменяет публикацию, если в изменениях оказался
секретный файл или строка, похожая на токен/приватный ключ.

## Как обновить моды

```bash
packwiz modrinth add <slug>      # добавить мод с Modrinth
packwiz update --all             # обновить все моды до свежих версий
packwiz remove <name>            # убрать мод
packwiz refresh                  # пересчитать index.toml (обязательно после правок вручную)
git add -A && git commit -m "update mods" && git push
```

Моды, которых нет на Modrinth, лежат прямо в `mods/*.jar` — их достаточно заменить
файлом и выполнить `packwiz refresh`. Мод, удалённый из `mods/`, дописывается в
`berry-retired.txt` вместе с хешем: лаунчер удалит его у игроков, иначе старый jar
объявит каналы, которых нет на сервере, и NeoForge откажет во входе.

Файлы, которые игроки получают из пака, но не моды (конфиги, ресурспаки, эмоции),
попадают в пак через `berry-devtools/push.py` (модуль разработчика, ставится отдельно). Для свежих установок он же обновляет
`instance.zip` и `configs.zip` в `launcher/`; существующие игроки получают их
по индексу.

### Свои моды и папка new-mods

1. Положить jar в `mods/` (папка `new-mods/` — вход для `PUBLISH.bat addmods`:
   он копирует оттуда jar-ы в `mods/`, чтобы не искать их по диску).
2. `packwiz refresh` — без этого `index.toml` не узнает о новом файле, и у игроков
   не сойдётся контрольная сумма.
3. `PUBLISH.bat publish` — коммит и push; Pages пересоберёт пак за ~минуту.

## BerryTrip Launcher

Новый лаунчер для игроков — самостоятельный форк Prism Launcher:
<https://github.com/evilvalue/prism-berry>. Отдельный Prism, Java и ручная
сборка не нужны: лаунчер сам скачивает Java, пак и обновления.

Скачать: <https://github.com/evilvalue/prism-berry/releases/latest>

Сайт отдаёт установщик и портативный zip из последнего GitHub-релиза через
JavaScript; статические ссылки ведут на страницу релизов, поэтому страница
не ломается при смене версии. SHA-256 берётся из поля `digest` GitHub API.
Статус сервера на сайте — через `api.mcstatus.io`, запасной — `api.mcsrvstat.us`.

Страница — один документ: запуск, возможности, экземпляр, редактор сборки
(`berry-devtools`), скачивание, правила и FAQ; навигация — якоря `#start`,
`#features`, `#instance`, `#devtools`, `#download`, `#rules`, `#faq`. Публичного
архива модуля нет, и сайт так и говорит: скачивание — только лаунчер.

### Зеркала и их проверка

Если Pages не ответил или отказал на конкретный файл, лаунчер берёт этот же
файл со следующего зеркала: `raw.githubusercontent.com/evilvalue/berry/main`,
затем `cdn.jsdelivr.net/gh/evilvalue/berry@main` (пофайловый откат, `job.mirror`
в `BerryPackSync.cpp`); весь пак на другое зеркало не переезжает. Важное
ограничение: jsDelivr блокирует расширение `.jar` (403 на любой jar любого
репозитория), так что третий источник годится только для `pack.toml` и
`index.toml` — моды с него не скачиваются. Два первых зеркала отдают всё.

После каждого `PUBLISH.bat publish` скрипт сам сбрасывает кеш jsDelivr
(ветка `@main` кешируется до 12 часов) и сверяет все три источника:
`scripts/check-mirrors.ps1` сравнивает версию пака, sha256 `index.toml` и
sha256 своего `berryauth-*.jar`, а при расхождении Pages/raw завершается с
кодом 1. Вручную: `powershell -NoProfile -File scripts\check-mirrors.ps1`.

Старый лаунчер BerryUp снят с поддержки: его файлы (`launcher/BerryUp.*`,
`launcher/latest*.json`) удалены, сайт и пак на них не ссылаются. В
`launcher/` остались только `instance.zip` и `configs.zip` для свежих
установок BerryTrip.

### Как обновить сайт

1. Измени `index.html` или файлы в `img/`/`fonts/`.
2. `git add -A && git commit -m "site: ..." && git push` — GitHub Pages
   пересоберёт страницу автоматически.
3. Проверь <https://evilvalue.github.io/berry/> и ссылки на релиз.

Исходники лаунчера: <https://github.com/evilvalue/prism-berry>.
