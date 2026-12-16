$content = Get-Content D:\AI\project\diginoron\data\blog.ts -Raw -Encoding UTF8

# Fix 1: Тригер (Trigger) -> تریگر (Trigger)
$content = $content -replace '那些 — Тригер \(Trigger\)', 'خیر — تریگر (Trigger)'

# Fix 2: اشتراک‌سازی و پورت那些特 -> اشتراک‌سازی و قابلیت انتقال
$content = $content -replace 'اشتراک‌سازی و پорт那些特', 'اشتراک‌سازی و قابلیت انتقال'

# Fix 3: quy trình那些 -> فرآیندهای
$content = $content -replace 'quy trình那些', 'فرآیندهای'

[System.IO.File]::WriteAllText('D:\AI\project\diginoron\data\blog.ts', $content, [System.Text.Encoding]::UTF8)
Write-Host "Done"