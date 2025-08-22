const request = require('supertest');
const express = require('express');
const bodyParser = require('body-parser');
const counselRoutes = require('../routes/counsel');

const app = express();
app.use(bodyParser.json());
app.use('/api/counsel', counselRoutes);

test('maps acne scars query', async () => {
    const res = await request(app).post('/api/counsel').send({ q: 'I have acne scars on cheeks' });
    expect(res.body.query).toBe('I have acne scars on cheeks');
    expect(res.body.mapped_concern).toBe('acne scars');
    expect(res.body.curated.length).toBeGreaterThan(0);
});

test('maps tummy scar query', async () => {
    const res = await request(app).post('/api/counsel').send({ q: 'saggy tummy scar from surgery' });
    expect(res.body.mapped_concern).toBe('tummy scar');
    const packageIds = res.body.curated.map(p => p.package.id);
    expect(packageIds).toContain(3);
});
