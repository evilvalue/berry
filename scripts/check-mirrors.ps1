# Проверяет, что все зеркала, которыми пользуется лаунчер, отдают один и тот
# же пак: GitHub Pages (основной), raw.githubusercontent.com и jsDelivr
# (запасные). Сверяются версия pack.toml, sha256 index.toml и sha256 jar-а
# своего мода. Запускается из PUBLISH.bat после push, вручную — тоже можно:
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\check-mirrors.ps1
#
# После push ни одно зеркало не обновляется мгновенно: Pages собирается
# ~30-60 секунд, а jsDelivr держит ветку @main в кеше до 12 часов, пока не
# сбросить её через purge. Поэтому скрипт сначала сбрасывает кеш, а потом до
# двух минут опрашивает каждый источник, пока он не сойдётся с локальным папком.
#
# Известное ограничение jsDelivr: он блокирует расширение .jar (ответ 403
# «Forbidden» на любой jar любого репозитория), поэтому у него проверяется
# только манифест. Для модов годятся Pages и raw.
$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$packToml = Get-Content (Join-Path $root 'pack.toml') -Raw
$version = [regex]::Match($packToml, '(?m)^version\s*=\s*"([^"]+)"').Groups[1].Value
$indexHash = [regex]::Match($packToml, '(?m)^[ \t]*hash\s*=\s*"([0-9a-f]+)"').Groups[1].Value
$localIndex = (Get-FileHash (Join-Path $root 'index.toml') -Algorithm SHA256).Hash.ToLower()

$jar = Get-ChildItem (Join-Path $root 'mods') -Filter 'berryauth-*.jar' |
    Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $jar) {
    Write-Host '[!] В mods/ нет berryauth-*.jar — проверять нечего.'
    exit 1
}
$localJar = (Get-FileHash $jar.FullName -Algorithm SHA256).Hash.ToLower()

Write-Host "[*] Локально: пак $version, index $localIndex, $($jar.Name) $localJar"

# Кеш ветки @main у jsDelivr живёт до 12 часов; сбрасываем и её, и файлы,
# которые лаунчер качает первыми.
foreach ($path in @('', 'pack.toml', 'index.toml')) {
    try {
        Invoke-WebRequest -UseBasicParsing -TimeoutSec 30 `
            -Uri "https://purge.jsdelivr.net/gh/evilvalue/berry@main/$path" | Out-Null
    }
    catch {
        Write-Host "[!] Кеш jsDelivr не сбросился для '$path': $($_.Exception.Message)"
    }
}
Write-Host '[+] Кеш jsDelivr сброшен.'

$bases = @(
    @{ Name = 'Pages'; Url = 'https://evilvalue.github.io/berry'; Jar = $true },
    @{ Name = 'raw'; Url = 'https://raw.githubusercontent.com/evilvalue/berry/main'; Jar = $true },
    @{ Name = 'jsDelivr'; Url = 'https://cdn.jsdelivr.net/gh/evilvalue/berry@main'; Jar = $false }
)

$tmp = Join-Path ([System.IO.Path]::GetTempPath()) ('berry-mirror-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tmp | Out-Null

function Save-Remote([string]$url, [string]$path) {
    try {
        Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $path -TimeoutSec 60 | Out-Null
        return $true
    }
    catch {
        return $false
    }
}

$failed = $false
try {
    foreach ($base in $bases) {
        $name = $base.Name
        $url = $base.Url

        $remoteVersion = ''
        $okVersion = $false
        $okIndex = $false
        $okJar = $false
        $jarState = 'не проверялся'

        # 8 попыток по 15 секунд: Pages успевает собраться, jsDelivr — отдать
        # файл после purge.
        for ($attempt = 1; $attempt -le 8; $attempt++) {
            $cacheBust = "?cb=$([guid]::NewGuid().ToString('N'))"

            $remoteVersion = ''
            $remotePack = Join-Path $tmp "$name-pack.toml"
            if (Save-Remote "$url/pack.toml$cacheBust" $remotePack) {
                $text = Get-Content $remotePack -Raw
                $remoteVersion = [regex]::Match($text, '(?m)^version\s*=\s*"([^"]+)"').Groups[1].Value
            }
            $okVersion = $remoteVersion -eq $version

            $remoteIndex = ''
            $remoteIndexFile = Join-Path $tmp "$name-index.toml"
            if (Save-Remote "$url/index.toml$cacheBust" $remoteIndexFile) {
                $remoteIndex = (Get-FileHash $remoteIndexFile -Algorithm SHA256).Hash.ToLower()
            }
            $okIndex = $remoteIndex -eq $localIndex -and $remoteIndex -eq $indexHash

            $okJar = $false
            if ($base.Jar) {
                $remoteJar = ''
                $remoteJarFile = Join-Path $tmp "$name-$($jar.Name)"
                if (Save-Remote "$url/mods/$($jar.Name)$cacheBust" $remoteJarFile) {
                    if ((Get-Item $remoteJarFile).Length -eq $jar.Length) {
                        $remoteJar = (Get-FileHash $remoteJarFile -Algorithm SHA256).Hash.ToLower()
                    }
                    $jarState = if ($remoteJar) { 'пришёл' } else { 'не тот файл' }
                }
                else {
                    $jarState = 'не отдаётся'
                }
                $okJar = $remoteJar -eq $localJar
            }

            if ($okVersion -and $okIndex -and ($okJar -or -not $base.Jar)) { break }
            if ($attempt -lt 8) { Start-Sleep -Seconds 15 }
        }

        $indexMark = if ($okIndex) { 'ок' } else { 'НЕТ' }
        $jarMark = if (-not $base.Jar) { '403 (политика jsDelivr)' }
                   elseif ($okJar) { 'ок' }
                   else { $jarState }
        Write-Host ("[ ] {0,-8} пак {1,-7} index {2,-6} jar {3}" -f $name,
            $(if ($remoteVersion) { $remoteVersion } else { '—' }), $indexMark, $jarMark)

        if (-not ($okVersion -and $okIndex)) { $failed = $true }
        # jsDelivr блокирует .jar на своей стороне: это не ошибка пака, но
        # третий источник не годится для модов — манифест у него главное.
        if ($base.Jar -and -not $okJar) { $failed = $true }
    }
}
finally {
    Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
}

if ($failed) {
    Write-Host '[!] Зеркала расходятся больше двух минут: проверь, собрались ли Pages и прошёл ли purge jsDelivr.'
    exit 1
}
Write-Host '[+] Pages и raw отдают тот же пак и тот же jar; jsDelivr — тот же манифест.'
exit 0
