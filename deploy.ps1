# Quick Deploy Script
Write-Host "🚀 Sales Dashboard - Quick Deploy to Vercel" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "✓ Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "  Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "  Please install Node.js from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Navigate to web-dashboard
Write-Host ""
Write-Host "✓ Navigating to web-dashboard folder..." -ForegroundColor Yellow
Set-Location -Path "web-dashboard"

# Install dependencies
Write-Host ""
Write-Host "✓ Installing dependencies (this may take 2-3 minutes)..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "  ✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host "  ✓ Dependencies installed successfully!" -ForegroundColor Green

# Check if CSV exists
Write-Host ""
Write-Host "✓ Checking for data file..." -ForegroundColor Yellow
if (Test-Path "public/sales_data_sample.csv") {
    Write-Host "  ✓ Data file found!" -ForegroundColor Green
} else {
    Write-Host "  ! Data file not found in public folder" -ForegroundColor Yellow
    Write-Host "  Copying from data folder..." -ForegroundColor Yellow
    Copy-Item "../data/sales_data_sample.csv" -Destination "public/sales_data_sample.csv"
    Write-Host "  ✓ Data file copied!" -ForegroundColor Green
}

# Build the project
Write-Host ""
Write-Host "✓ Building project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "  ✗ Build failed" -ForegroundColor Red
    exit 1
}

Write-Host "  ✓ Build successful!" -ForegroundColor Green

# Deploy options
Write-Host ""
Write-Host "════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "✨ Your dashboard is ready to deploy! ✨" -ForegroundColor Cyan
Write-Host "════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "Choose your deployment method:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. 🚀 Deploy with Vercel CLI (Fastest)" -ForegroundColor Green
Write-Host "   Run: vercel" -ForegroundColor Gray
Write-Host ""
Write-Host "2. 📱 Test locally first" -ForegroundColor Green
Write-Host "   Run: npm run dev" -ForegroundColor Gray
Write-Host "   Open: http://localhost:3000" -ForegroundColor Gray
Write-Host ""
Write-Host "3. 📖 Read deployment guide" -ForegroundColor Green
Write-Host "   Open: ../VERCEL_DEPLOYMENT_GUIDE.md" -ForegroundColor Gray
Write-Host ""
Write-Host "════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

# Ask user what to do next
$choice = Read-Host "What would you like to do? (1=Deploy, 2=Test locally, 3=Exit)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "🚀 Deploying to Vercel..." -ForegroundColor Cyan
        Write-Host ""
        
        # Check if vercel is installed
        try {
            vercel --version | Out-Null
            vercel
        } catch {
            Write-Host "Vercel CLI is not installed. Installing now..." -ForegroundColor Yellow
            npm install -g vercel
            Write-Host ""
            Write-Host "Now deploying..." -ForegroundColor Yellow
            vercel
        }
    }
    "2" {
        Write-Host ""
        Write-Host "🌐 Starting development server..." -ForegroundColor Cyan
        Write-Host "   Open http://localhost:3000 in your browser" -ForegroundColor Yellow
        Write-Host "   Press Ctrl+C to stop" -ForegroundColor Yellow
        Write-Host ""
        npm run dev
    }
    default {
        Write-Host ""
        Write-Host "✅ Setup complete!" -ForegroundColor Green
        Write-Host ""
        Write-Host "To deploy later, run:" -ForegroundColor Yellow
        Write-Host "  cd web-dashboard" -ForegroundColor Gray
        Write-Host "  vercel" -ForegroundColor Gray
        Write-Host ""
    }
}
