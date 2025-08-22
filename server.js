const express = require('express');
const bodyParser = require('body-parser');
const counselRoutes = require('./routes/counsel');
const cors = require('cors');
const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(express.static('public'));

app.use('/api/counsel', counselRoutes);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
