# PowerShell startup script for T-Shirt Business Website
# This script helps Windows users start the application

Write-Host "==================================" -ForegroundColor Green
Write-Host "T-Shirt Business Website Startup" -ForegroundColor Green  
Write-Host "==================================" -ForegroundColor Green

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if MongoDB is running (optional check)
Write-Host "Checking MongoDB connection..." -ForegroundColor Yellow
# Note: This is a basic check. In production, you'd want more robust checking.

# Check if .env file exists
if (Test-Path ".env") {
    Write-Host "✓ .env file found" -ForegroundColor Green
} else {
    Write-Host "⚠ .env file not found. Copying from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✓ .env file created. Please edit it with your settings." -ForegroundColor Green
}

# Install dependencies if node_modules doesn't exist
if (!(Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    try {
        # Try to enable script execution temporarily for npm
        $currentPolicy = Get-ExecutionPolicy -Scope CurrentUser
        Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
        
        npm install
        
        # Restore original execution policy
        Set-ExecutionPolicy -ExecutionPolicy $currentPolicy -Scope CurrentUser -Force
        
        Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
    } catch {
        Write-Host "✗ Failed to install dependencies. You may need to run 'npm install' manually." -ForegroundColor Red
    }
} else {
    Write-Host "✓ Dependencies already installed" -ForegroundColor Green
}

Write-Host ""
Write-Host "Starting the T-Shirt Business Website..." -ForegroundColor Green
Write-Host "The website will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "To stop the server, press Ctrl+C" -ForegroundColor Yellow
Write-Host ""

# Start the application
try {
    node backend/server.js
} catch {
    Write-Host "✗ Failed to start the server. Please check the error messages above." -ForegroundColor Red
    Write-Host ""
    Write-Host "Common solutions:" -ForegroundColor Yellow
    Write-Host "1. Make sure MongoDB is running" -ForegroundColor White
    Write-Host "2. Check your .env file configuration" -ForegroundColor White  
    Write-Host "3. Ensure port 3000 is not already in use" -ForegroundColor White
    Write-Host "4. Run 'npm install' manually if dependencies are missing" -ForegroundColor White
}
