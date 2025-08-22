const fs = require('fs');
const path = require('path');
const db = require('../config/db');

const schema = fs.readFileSync(path.resolve(__dirname, 'schema.sql')).toString();
const seed = fs.readFileSync(path.resolve(__dirname, 'seed.sql')).toString();

db.serialize(() => {
    db.exec(schema, (err) => {
        if (err) console.error('Schema error:', err);
        else {
            db.exec(seed, (err2) => {
                if (err2) console.error('Seed error:', err2);
                else console.log('DB seeded successfully');
            });
        }
    });
});
