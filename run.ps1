# MedFlow Spring Boot Portable Launcher
$mavenVersion = "3.9.6"
$mavenDir = Join-Path $PSScriptRoot ".maven"
$mvnExe = Join-Path $mavenDir "apache-maven-$mavenVersion\bin\mvn.cmd"

if (-not (Get-Command mvn -ErrorAction SilentlyContinue)) {
    if (-not (Test-Path $mvnExe)) {
        Write-Host "Maven not found on system PATH. Downloading portable Apache Maven $mavenVersion..." -ForegroundColor Yellow
        New-Item -ItemType Directory -Force -Path $mavenDir | Out-Null
        $zipPath = Join-Path $mavenDir "maven.zip"
        $url = "https://archive.apache.org/dist/maven/maven-3/$mavenVersion/binaries/apache-maven-$mavenVersion-bin.zip"
        
        Write-Host "Downloading Maven from Apache archive..." -ForegroundColor Cyan
        Invoke-WebRequest -Uri $url -OutFile $zipPath
        
        Write-Host "Extracting Maven..." -ForegroundColor Cyan
        Expand-Archive -Path $zipPath -DestinationPath $mavenDir -Force
        Remove-Item $zipPath -Force
        Write-Host "Apache Maven installed successfully in local project directory!" -ForegroundColor Green
    }
    $env:PATH = "$(Join-Path $mavenDir "apache-maven-$mavenVersion\bin");$env:PATH"
}

Write-Host "Launching Java Spring Boot Application on http://localhost:8080 ..." -ForegroundColor Green
mvn spring-boot:run
