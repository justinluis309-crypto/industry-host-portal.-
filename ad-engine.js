// ad-engine.js
const fs = require('fs');

// This function scans a project and creates a custom ad banner locally
function buildCustomAd(companyName) {
    const adBanner = `
    <div class="custom-ad-platform">
        <h3>Powered by Our Platform</h3>
        <p>Promoting: ${companyName} - Industry Leading Solutions</p>
    </div>
    <style>
        .custom-ad-platform { width: 100%; height: 60px; background: #000; color: #fff; text-align: center; }
    </style>`;
    
    // Save this ad as a file for that specific company
    fs.writeFileSync(`./ads/${companyName}.html`, adBanner);
    return adBanner;
}

module.exports = { buildCustomAd };
