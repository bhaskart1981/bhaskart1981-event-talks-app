const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data', 'talks.json');
const templatePath = path.join(__dirname, 'src', 'templates', 'index.html.template');
const cssPath = path.join(__dirname, 'src', 'css', 'style.css');
const jsPath = path.join(__dirname, 'src', 'js', 'script.js');

const publicDir = path.join(__dirname, 'public');

// Ensure public directory exists
if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
}

// 1. Read data
const talksData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// 2. Read template
let htmlTemplate = fs.readFileSync(templatePath, 'utf8');

// 3. Generate HTML content from data and template
// In this simple case, the JS will handle rendering, so we just need to ensure the JS file has the data.
// For a more complex template, we'd inject content directly into the HTML here.
// For now, the script.js has the hardcoded data, but if we wanted to dynamically inject it:
// We could replace a placeholder in the HTML template like `<!-- TALKS_DATA -->`
// with `<script>const talks = ${JSON.stringify(talksData)};</script>`

// 4. Copy CSS and JS
fs.copyFileSync(cssPath, path.join(publicDir, 'style.css'));
fs.copyFileSync(jsPath, path.join(publicDir, 'script.js'));

// 5. Write final index.html
// Since script.js already contains the data for rendering, we just write the template as is.
fs.writeFileSync(path.join(publicDir, 'index.html'), htmlTemplate);

console.log('Website generated successfully in the "public" directory!');
console.log('You can now serve it using: npm start');
