# PowerShell Script to Generate Upstox Access Token
# This script automates the OAuth 2.0 token generation process

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   Upstox API - Access Token Generator" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

# Configuration
$API_KEY = "11a42458-12bc-434f-ac4b-c8fceb1c77a2"
$API_SECRET = "gcfe3i6co4"
$REDIRECT_URI = "https://google.com"

# Step 1: Generate Authorization URL
$authUrl = "https://api.upstox.com/v2/login/authorization/dialog?client_id=$API_KEY&redirect_uri=$REDIRECT_URI&response_type=code"

Write-Host "STEP 1: Get Authorization Code" -ForegroundColor Yellow
Write-Host "================================" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Opening authorization URL in your browser..." -ForegroundColor Green
Write-Host ""
Write-Host "URL: $authUrl" -ForegroundColor White
Write-Host ""

# Open browser
Start-Process $authUrl

Write-Host "2. After you authorize the app, you'll be redirected to:" -ForegroundColor Green
Write-Host "   https://google.com?code=XXXXXXXXXX" -ForegroundColor White
Write-Host ""
Write-Host "3. Copy the 'code' parameter from the URL" -ForegroundColor Green
Write-Host ""

# Get authorization code from user
$authCode = Read-Host "Paste the authorization code here"

if ([string]::IsNullOrWhiteSpace($authCode)) {
    Write-Host "Error: No authorization code provided!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "STEP 2: Exchange Code for Access Token" -ForegroundColor Yellow
Write-Host "=======================================" -ForegroundColor Yellow
Write-Host ""

# Prepare request body
$body = @{
    code = $authCode
    client_id = $API_KEY
    client_secret = $API_SECRET
    redirect_uri = $REDIRECT_URI
    grant_type = "authorization_code"
}

try {
    Write-Host "Requesting access token..." -ForegroundColor Green
    
    # Make API request
    $response = Invoke-RestMethod -Uri "https://api.upstox.com/v2/login/authorization/token" `
        -Method POST `
        -Body $body `
        -ContentType "application/x-www-form-urlencoded"
    
    Write-Host ""
    Write-Host "SUCCESS! Access Token Generated" -ForegroundColor Green
    Write-Host "===============================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your Access Token:" -ForegroundColor Cyan
    Write-Host $response.access_token -ForegroundColor White
    Write-Host ""
    Write-Host "Token Type: $($response.token_type)" -ForegroundColor Gray
    Write-Host "Expires In: $($response.expires_in) seconds (24 hours)" -ForegroundColor Gray
    Write-Host ""
    Write-Host "STEP 3: Update Your App" -ForegroundColor Yellow
    Write-Host "=======================" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. Open file: src/services/upstoxAPI.ts" -ForegroundColor Green
    Write-Host "2. Find this line:" -ForegroundColor Green
    Write-Host "   const ACCESS_TOKEN = 'YOUR_UPSTOX_ACCESS_TOKEN';" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. Replace with:" -ForegroundColor Green
    Write-Host "   const ACCESS_TOKEN = '$($response.access_token)';" -ForegroundColor White
    Write-Host ""
    
    # Save to clipboard if available
    try {
        Set-Clipboard -Value $response.access_token
        Write-Host "Token copied to clipboard!" -ForegroundColor Magenta
    } catch {
        # Clipboard not available
    }
    
    # Save to file
    $tokenFile = "upstox_token.txt"
    $response.access_token | Out-File -FilePath $tokenFile -NoNewline -Encoding UTF8
    Write-Host "Token saved to: $tokenFile" -ForegroundColor Magenta
    Write-Host ""
    Write-Host "IMPORTANT NOTES:" -ForegroundColor Red
    Write-Host "- This token expires in 24 hours" -ForegroundColor Yellow
    Write-Host "- You'll need to regenerate it daily" -ForegroundColor Yellow
    Write-Host "- Keep this token secure and private" -ForegroundColor Yellow
    Write-Host ""
    
} catch {
    Write-Host ""
    Write-Host "ERROR: Failed to generate token" -ForegroundColor Red
    Write-Host "========================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Error Details:" -ForegroundColor Yellow
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
    
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Response:" -ForegroundColor Yellow
        Write-Host $responseBody -ForegroundColor Red
    }
    
    Write-Host ""
    Write-Host "Possible Issues:" -ForegroundColor Yellow
    Write-Host "1. Invalid authorization code (they expire quickly)" -ForegroundColor White
    Write-Host "2. Code already used (can only be used once)" -ForegroundColor White
    Write-Host "3. Redirect URI mismatch" -ForegroundColor White
    Write-Host ""
    Write-Host "Solution: Run this script again to get a fresh code" -ForegroundColor Green
    
    exit 1
}

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   Token Generation Complete!" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
