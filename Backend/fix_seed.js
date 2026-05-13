const fs = require('fs');
const filePath = 'c:/Users/HP/Desktop/RishServe/Backend/seedMeenu.js';

let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/https:\/\/source\.unsplash\.com\/400x300\/\?([a-zA-Z0-9-]+)/g, (match, word) => `https://picsum.photos/seed/${word}/400/300`);
fs.writeFileSync(filePath, content);
console.log('seedMeenu.js updated successfully.');
