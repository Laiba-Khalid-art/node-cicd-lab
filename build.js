
const fs = require('fs');
const path = require('path');

// Project directories
const projectDirectory = __dirname;
const buildDirectory = path.join(projectDirectory, 'dist');

// Remove previous build
if (fs.existsSync(buildDirectory)) {
    fs.rmSync(buildDirectory, {
        recursive: true,
        force: true
    });
}

// Create new build directory
fs.mkdirSync(buildDirectory, {
    recursive: true
});

// Copy app.js
fs.copyFileSync(
    path.join(projectDirectory, 'app.js'),
    path.join(buildDirectory, 'app.js')
);

// Read package.json
const project = require('./package.json');

// Create production configuration
const productionConfig = {
    name: project.name,
    version: project.version,
    description: project.description,
    main: 'app.js',
    scripts: {
        start: 'node app.js'
    }
};

// Create production package.json
fs.writeFileSync(
    path.join(buildDirectory, 'package.json'),
    JSON.stringify(productionConfig, null, 2)
);

console.log('================================');
console.log('BUILD PROCESS COMPLETED');
console.log('================================');
console.log('Build directory: dist');
console.log('Application file: app.js');
console.log('Configuration: package.json');
console.log('Application is ready for packaging!');
