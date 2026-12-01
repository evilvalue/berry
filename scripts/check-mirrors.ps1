# Проверяет, что все зеркала, которыми пользуется лаунчер, отдают один и тот
# же пак: GitHub Pages (основной), raw.githubusercontent.com и jsDelivr
# (запасные). Сверяются версия pack.toml, sha256 index.toml и sha256 jar-а
# своего мода. Запускается из PUBLISH.bat после push, вручную — тоже можно:
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\check-mirrors.ps1
#
# Известное ограничение jsDelivr: он блокирует расширение .jar (ответ 403
# «Forbidden» на любой jar любого репозитория), поэтому jar с него не
# проверяется — только манифест. Лаунчер переключается на зеркало целиком, так
# что третий источник годится только для манифеста (pack.toml/index.toml).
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

# Кеш jsDelivr для плавающей ветки живёт до 12 часов; после push его надо
# сбросить, иначе первые игроки получат прошлую версию пака.
try {
    $purge = Invoke-WebRequest -UseBasicParsing -TimeoutSec 30 `
        -Uri 'https://purge.jsdelivr.net/gh/evilvalue/berry@main/'
    if ($purge.StatusCode -eq 200) { Write-Host '[+] Кеш jsDelivr сброшен.' }
}
catch {
    Write-Host "[!] Кеш jsDelivr не сбросился: $($_.Exception.Message)"
}

$bases = @(
    @{ Name = 'Pages'; Url = 'https://evilvalue.github.io/berry' },
    @{ Name = 'raw'; Url = 'https://raw.githubusercontent.com/evilvalue/berry/main' },
    @{ Name = 'jsDelivr'; Url = 'https://cdn.jsdelivr.net/gh/evilvalue/berry@main' }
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
        $cacheBust = "?cb=$([guid]::NewGuid().ToString('N'))"

        $remoteVersion = ''
        $remotePack = Join-Path $tmp "$name-pack.toml"
        if (Save-Remote "$url/pack.toml$cacheBust" $remotePack) {
            $text = Get-Content $remotePack -Raw
            $remoteVersion = [regex]::Match($text, '(?m)^version\s*=\s*"([^"]+)"').Groups[1].Value
        }

        $remoteIndex = ''
        $remoteIndexFile = Join-Path $tmp "$name-index.toml"
        if (Save-Remote "$url/index.toml$cacheBust" $remoteIndexFile) {
            $remoteIndex = (Get-FileHash $remoteIndexFile -Algorithm SHA256).Hash.ToLower()
        }

        $remoteJar = ''
        $remoteJarFile = Join-Path $tmp "$name-$($jar.Name)"
        $jarServed = Save-Remote "$url/mods/$($jar.Name)$cacheBust" $remoteJarFile
        if ($jarServed -and (Get-Item $remoteJarFile).Length -eq $jar.Length) {
            $remoteJar = (Get-FileHash $remoteJarFile -Algorithm SHA256).Hash.ToLower()
        }

        $okVersion = $remoteVersion -eq $version
        $okIndex = $remoteIndex -eq $localIndex -and $remoteIndex -eq $indexHash
        $okJar = $remoteJar -eq $localJar

        Write-Host ("[ ] {0,-8} пак {1,-7} index {2,-6} jar {3}" -f $name,
            $(if ($remoteVersion) { $remoteVersion } else { '—' }),
            $(if ($okIndex) { 'ок' } else { 'НЕТ' }),
            $(if ($okJar) { 'ок' } elseif ($name -eq 'jsDelivr') { '403 (политика jsDelivr)' }
              elseif ($jarServed) { 'не совпал' } else { 'не отдаётся' }))

        if (-not ($okVersion -and $okIndex)) { $failed = $true }
        # jsDelivr блокирует .jar на своей стороне: это не ошибка сборки пака,
        # но третий источник не годится для модов — проверяем только манифест.
        if (-not $okJar -and $name -ne 'jsDelivr') { $failed = $true }
    }
}
finally {
    Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
}

if ($failed) {
    Write-Host '[!] Зеркала расходятся: не публикуйте, пока Pages и raw не совпадут.'
    exit 1
}
Write-Host '[+] Pages и raw отдают тот же пак и тот же jar.'
exit 0
