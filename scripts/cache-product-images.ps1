param([switch]$Refresh, [int]$Worker = 0, [int]$Workers = 1)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$repoRoot = Split-Path -Parent $PSScriptRoot
$photoRoot = Join-Path $repoRoot 'public\images\products'
New-Item -ItemType Directory -Path $photoRoot -Force | Out-Null
Add-Type -AssemblyName System.Drawing

Push-Location $repoRoot
try {
  $catalogJson = @'
import { products } from './src/data/products.js';
console.log(JSON.stringify(products.map(({id,name,remoteImage,productSource}) => ({id,name,remoteImage,productSource}))));
'@ | node --input-type=module
  if ($LASTEXITCODE -ne 0) { throw 'Could not read the product catalog.' }
  $allProducts = $catalogJson | ConvertFrom-Json
  $catalog = @()
  for ($index = 0; $index -lt $allProducts.Count; $index++) {
    if (($index % $Workers) -eq $Worker) { $catalog += $allProducts[$index] }
  }
  $jpegEncoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
  $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]86)
  $failed = @()

  foreach ($product in $catalog) {
    $target = Join-Path $photoRoot ($product.id + '.jpg')
    if ((Test-Path -LiteralPath $target) -and -not $Refresh) {
      try {
        $existing = [System.Drawing.Image]::FromFile($target)
        $validSize = $existing.Width -ge 100 -and $existing.Height -ge 100
        $existing.Dispose()
        if (-not $validSize) { throw 'Cached photo is too small.' }
        Write-Output ('CACHED ' + $product.id)
        continue
      } catch { }
    }
    $rawPath = Join-Path ([System.IO.Path]::GetTempPath()) ([Guid]::NewGuid().ToString() + '.product-image')
    $image = $null
    $bitmap = $null
    $graphics = $null
    try {
      & curl.exe --noproxy '*' -L --fail -sS -A 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36' -e $product.productSource -H 'Accept: image/jpeg,image/png;q=0.9' --connect-timeout 8 --max-time 60 $product.remoteImage -o $rawPath
      if ($LASTEXITCODE -ne 0) { throw ('Download failed with curl exit code ' + $LASTEXITCODE) }
      $image = [System.Drawing.Image]::FromFile($rawPath)
      if ($image.Width -lt 100 -or $image.Height -lt 100) { throw 'Source photo is too small.' }
      $ratio = [Math]::Min([double]1, [double]1000 / [double]([Math]::Max($image.Width, $image.Height)))
      $width = [Math]::Max(1, [int]($image.Width * $ratio))
      $height = [Math]::Max(1, [int]($image.Height * $ratio))
      $bitmap = New-Object System.Drawing.Bitmap($width, $height)
      $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
      $graphics.Clear([System.Drawing.Color]::White)
      $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      $graphics.DrawImage($image, 0, 0, $width, $height)
      $bitmap.Save($target, $jpegEncoder, $encoderParams)
      Write-Output ('OK ' + $product.id + ' ' + $width + 'x' + $height + ' ' + (Get-Item -LiteralPath $target).Length + ' bytes')
    } catch {
      $failed += $product.id
      Write-Output ('FAILED ' + $product.id + ': ' + $_.Exception.Message)
    } finally {
      if ($graphics) { $graphics.Dispose() }
      if ($bitmap) { $bitmap.Dispose() }
      if ($image) { $image.Dispose() }
      if (Test-Path -LiteralPath $rawPath) { Remove-Item -LiteralPath $rawPath -Force }
    }
  }
  $encoderParams.Dispose()
  if ($failed.Count -gt 0) { throw ('Photos still missing: ' + ($failed -join ', ')) }
  Write-Output ('All ' + $catalog.Count + ' product photos are cached locally.')
} finally {
  Pop-Location
}
