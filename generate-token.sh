#!/bin/bash
# Bash Script to Generate Upstox Access Token
# This script automates the OAuth 2.0 token generation process

echo "=================================================="
echo "   Upstox API - Access Token Generator"
echo "=================================================="
echo ""

# Configuration
API_KEY="11a42458-12bc-434f-ac4b-c8fceb1c77a2"
API_SECRET="gcfe3i6co4"
REDIRECT_URI="https://google.com"

# Step 1: Generate Authorization URL
AUTH_URL="https://api.upstox.com/v2/login/authorization/dialog?client_id=$API_KEY&redirect_uri=$REDIRECT_URI&response_type=code"

echo "STEP 1: Get Authorization Code"
echo "================================"
echo ""
echo "1. Open this URL in your browser:"
echo ""
echo "$AUTH_URL"
echo ""
echo "2. After you authorize, you'll be redirected to:"
echo "   https://google.com?code=XXXXXXXXXX"
echo ""
echo "3. Copy the 'code' parameter from the URL"
echo ""

# Get authorization code from user
read -p "Paste the authorization code here: " AUTH_CODE

if [ -z "$AUTH_CODE" ]; then
    echo "Error: No authorization code provided!"
    exit 1
fi

echo ""
echo "STEP 2: Exchange Code for Access Token"
echo "======================================="
echo ""
echo "Requesting access token..."

# Make API request
RESPONSE=$(curl -s -X POST "https://api.upstox.com/v2/login/authorization/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "code=$AUTH_CODE" \
  -d "client_id=$API_KEY" \
  -d "client_secret=$API_SECRET" \
  -d "redirect_uri=$REDIRECT_URI" \
  -d "grant_type=authorization_code")

# Check if jq is available for JSON parsing
if command -v jq &> /dev/null; then
    ACCESS_TOKEN=$(echo $RESPONSE | jq -r '.access_token')
    TOKEN_TYPE=$(echo $RESPONSE | jq -r '.token_type')
    EXPIRES_IN=$(echo $RESPONSE | jq -r '.expires_in')
    
    if [ "$ACCESS_TOKEN" != "null" ] && [ ! -z "$ACCESS_TOKEN" ]; then
        echo ""
        echo "SUCCESS! Access Token Generated"
        echo "==============================="
        echo ""
        echo "Your Access Token:"
        echo "$ACCESS_TOKEN"
        echo ""
        echo "Token Type: $TOKEN_TYPE"
        echo "Expires In: $EXPIRES_IN seconds (24 hours)"
        echo ""
        echo "STEP 3: Update Your App"
        echo "======================="
        echo ""
        echo "1. Open file: src/services/upstoxAPI.ts"
        echo "2. Find this line:"
        echo "   const ACCESS_TOKEN = 'YOUR_UPSTOX_ACCESS_TOKEN';"
        echo ""
        echo "3. Replace with:"
        echo "   const ACCESS_TOKEN = '$ACCESS_TOKEN';"
        echo ""
        
        # Save to file
        echo "$ACCESS_TOKEN" > upstox_token.txt
        echo "Token saved to: upstox_token.txt"
        echo ""
        echo "IMPORTANT NOTES:"
        echo "- This token expires in 24 hours"
        echo "- You'll need to regenerate it daily"
        echo "- Keep this token secure and private"
        echo ""
    else
        echo ""
        echo "ERROR: Failed to generate token"
        echo "========================"
        echo ""
        echo "Response:"
        echo "$RESPONSE"
        echo ""
        echo "Possible Issues:"
        echo "1. Invalid authorization code (they expire quickly)"
        echo "2. Code already used (can only be used once)"
        echo "3. Redirect URI mismatch"
        echo ""
        echo "Solution: Run this script again to get a fresh code"
        exit 1
    fi
else
    # jq not available, show raw response
    echo ""
    echo "Response:"
    echo "$RESPONSE"
    echo ""
    echo "Note: Install 'jq' for better JSON parsing"
    echo ""
    echo "Extract the 'access_token' value from above and update:"
    echo "src/services/upstoxAPI.ts"
fi

echo ""
echo "=================================================="
echo "   Token Generation Complete!"
echo "=================================================="
