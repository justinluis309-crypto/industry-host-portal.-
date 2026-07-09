const express = require('express');
const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');

const app = express();
const PORT = 8158;
const PROJECTS_DIR = path.join(__dirname, 'projects');
const WATCH_DIR = '/sdcard/IndustryProjects/';

// 1. File Watcher: Automatically detects new ZIPs in the folder
const watcher = chokidar.watch(WATCH_DIR, { ignored: /(^|[\/\\])\../, persistent: true });

watcher.on('add', (filePath) => {
    const fileName = path.basename(filePath);
    console.log(`\n🚀 New project detected: ${fileName}`);
    console.log(`Deploying automatically to: http://localhost:${PORT}/${path.parse(fileName).name}`);
    
    // Here you would add logic to unzip the file into the /projects directory
    // For now, it logs the deployment trigger
});

// 2. Hosting & Ad-Injection Engine
app.get('/:company', (req, res) => {
    const company = req.params.company;
    const filePath = path.join(PROJECTS_DIR, company, 'index.html');

    fs.readFile(filePath, 'utf8', (err, content) => {
        if (err) {
            return res.status(404).send("Company project not found. Please ensure it is deployed.");
        }

        // Automated Ad Injection
        const adScript = `
        <div style="position:fixed; bottom:0; width:100%; background:black; color:white; text-align:center; padding:10px; z-index:9999;">
            <h3>Advertisement for ${company}</h3>
        </div>`;
        
        const finalHTML = content.replace('</body>', adScript + '</body>');
        res.send(finalHTML);
    });
});

// 3. Serve main dashboard
app.get('/', (req, res) => {
    res.send(`
        <h1>Industry Host Portal</h1>
        <p>Status: Watching for new projects...</p>
        <p>Place your ZIP file in: <b>${WATCH_DIR}</b> to go live.</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Live Platform running on http://localhost:${PORT}`);
    console.log(`Watching for new projects in: ${WATCH_DIR}`);
});
