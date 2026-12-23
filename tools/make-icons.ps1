# Generates the 16/48/128 px extension icons from assets/icon-source.jpg
# (the user-supplied artwork). Uses System.Drawing, no extra dependencies.
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$source = Join-Path $root 'assets\icon-source.jpg'
$outDir = Join-Path $root 'icons'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$src = [System.Drawing.Image]::FromFile($source)
try {
  foreach ($size in @(128, 48, 16)) {
    # Downscale in two steps for small sizes so the photo stays crisp.
    $workSize = if ($size -lt 64) { 256 } else { $size }
    $bmp = New-Object System.Drawing.Bitmap($workSize, $workSize, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    try {
      $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
      $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      $g.Clear([System.Drawing.Color]::Transparent)
      $g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $workSize, $workSize)))
    } finally { $g.Dispose() }

    if ($workSize -ne $size) {
      $small = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
      $g2 = [System.Drawing.Graphics]::FromImage($small)
      try {
        $g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g2.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g2.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g2.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g2.Clear([System.Drawing.Color]::Transparent)
        $g2.DrawImage($bmp, (New-Object System.Drawing.Rectangle(0, 0, $size, $size)))
      } finally { $g2.Dispose() }
      $bmp.Dispose()
      $bmp = $small
    }

    $out = Join-Path $outDir ("icon{0}.png" -f $size)
    $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Output ("icons/icon{0}.png  {1} bytes" -f $size, (Get-Item $out).Length)
    $bmp.Dispose()
  }
} finally {
  $src.Dispose()
}
