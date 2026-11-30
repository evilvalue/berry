# Проверяет уже проиндексированный коммит пака и сайта: если в нём есть файл
# с секретом или строка, похожая на токен/приватный ключ, публикация отменяется.
# Вызывается из PUBLISH.bat после `git add -A`.

$ErrorActionPreference = 'Stop'

# Сам страж в коммите, конечно, есть — его не считаем секретом.
$selfPattern = '(?i)^scripts/check-secrets\.ps1$'

$namePattern = '(?i)(^|/)(\.env(\..*)?|config\.json|.*\.(p12|pfx|pem|key|jks)|.*secret.*|.*token.*)$'

$contentPatterns = @(
    'BEGIN [A-Z ]*PRIVATE KEY',
    '[0-9]{8,10}:[A-Za-z0-9_-]{35}',
    '(?i)(bot_?token|botToken|api_?key|apiKey)\s*=\s*"[^"]{16,}"'
)

$files = @(git diff --cached --name-only)
$bad = @($files | Where-Object { $_ -match $namePattern -and $_ -notmatch $selfPattern })

$hits = @()
foreach ($file in $files) {
    if ($file -match $selfPattern) { continue }
    $found = @(git diff --cached -U0 -- $file | Select-String -Pattern $contentPatterns)
    if ($found.Count -gt 0) { $hits += $file }
}

if ($bad.Count -gt 0) {
    Write-Host ("SECRET FILES IN COMMIT: " + (($bad | Sort-Object -Unique) -join ', '))
}
if ($hits.Count -gt 0) {
    Write-Host ("SECRET-LIKE LINES IN: " + (($hits | Sort-Object -Unique) -join ', '))
}

if ($bad.Count -gt 0 -or $hits.Count -gt 0) {
    Write-Host "PUBLISH BLOCKED: секреты не должны уходить игрокам и в GitHub."
    exit 1
}

Write-Host "OK: секретов в коммите нет."
exit 0
