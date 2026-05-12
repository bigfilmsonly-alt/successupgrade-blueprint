#!/bin/bash
# =============================================================================
# SuccessUpgrade.ai Blueprint — First-time setup
# Run this script ONCE after extracting the zip.
# =============================================================================

set -e

echo ""
echo "🚀 SuccessUpgrade.ai Blueprint — Setup"
echo "======================================"
echo ""

# Check for Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is NOT installed."
  echo ""
  echo "📥 Install Node.js first:"
  echo "   1. Go to https://nodejs.org"
  echo "   2. Download the LTS version (the green button)"
  echo "   3. Run the installer"
  echo "   4. Come back and run this script again"
  echo ""
  exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js found: $NODE_VERSION"
echo ""

# Check version is 18+
NODE_MAJOR=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "⚠️  Node.js version is too old. Need v18 or newer."
  echo "   Update at https://nodejs.org"
  exit 1
fi

echo "📦 Installing dependencies (this takes 1-2 minutes)..."
echo ""
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "   1. Run:  npm run dev"
echo "   2. Open: http://localhost:3000"
echo ""
echo "📝 To edit your blueprint content:"
echo "   Open app/blueprint/data.ts and edit the text"
echo ""
