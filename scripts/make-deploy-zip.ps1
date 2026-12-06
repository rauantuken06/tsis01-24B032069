<#
Builds deploy/portfolio-site.zip from the current src/ (production build output).

Why this script exists (Task 08 post-deployment finding, 2026-12-06):
PowerShell's Compress-Archive writes ZIP entry names with a backslash
("assets\favicon.svg") on Windows. That is not a valid ZIP path separator;
InfinityFree's extractor took it as a literal filename rather than a nested
path, so index.html extracted correctly but every nested asset did not.
This script builds the archive directly with System.IO.Compression.ZipArchive
instead, so every entry name is forced to use a forward slash, and an
explicit zero-length directory entry is written for each folder before its
files, for maximum extractor compatibility.

Usage (from the repository root):
    npm run build
    powershell -File scripts\make-deploy-zip.ps1
#>

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$srcRoot = Join-Path $repoRoot 'src'
$deployDir = Join-Path $repoRoot 'deploy'
$zipPath = Join-Path $deployDir 'portfolio-site.zip'

if (-not (Test-Path $srcRoot)) {
    throw "src/ not found at $srcRoot - run 'npm run build' first."
}
if (-not (Test-Path $deployDir)) {
    New-Item -ItemType Directory -Path $deployDir | Out-Null
}
if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$srcRootResolved = (Resolve-Path $srcRoot).Path
$fsOut = [System.IO.File]::Open($zipPath, [System.IO.FileMode]::Create)
$archive = New-Object System.IO.Compression.ZipArchive($fsOut, [System.IO.Compression.ZipArchiveMode]::Create)

try {
    # Explicit directory entries first (forward-slash names ending in "/").
    $dirs = Get-ChildItem -Path $srcRootResolved -Recurse -Directory | Sort-Object FullName
    foreach ($d in $dirs) {
        $rel = $d.FullName.Substring($srcRootResolved.Length + 1) -replace '\\', '/'
        [void]$archive.CreateEntry("$rel/", [System.IO.Compression.CompressionLevel]::Optimal)
    }

    # Then every file, with forward-slash relative names - never backslash.
    $files = Get-ChildItem -Path $srcRootResolved -Recurse -File | Sort-Object FullName
    foreach ($f in $files) {
        $rel = $f.FullName.Substring($srcRootResolved.Length + 1) -replace '\\', '/'
        $entry = $archive.CreateEntry($rel, [System.IO.Compression.CompressionLevel]::Optimal)
        $entryStream = $entry.Open()
        try {
            $fileBytes = [System.IO.File]::ReadAllBytes($f.FullName)
            $entryStream.Write($fileBytes, 0, $fileBytes.Length)
        } finally {
            $entryStream.Close()
        }
    }
} finally {
    $archive.Dispose()
    $fsOut.Close()
}

$zipInfo = Get-Item $zipPath
Write-Output "Created $($zipInfo.FullName) ($($zipInfo.Length) bytes)."
