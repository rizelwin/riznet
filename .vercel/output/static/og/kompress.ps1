Get-ChildItem -Path *.jpg | ForEach-Object { $newName = $_.BaseName + ".jpg"; sharp --input $_.FullName --output $newName --format webp --quality 75; Write-Host "? $($_.Name) dikompres" } 
