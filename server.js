const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(session({
    secret: 'dayli-secret',
    resave: false,
    saveUninitialized: true
}));

// Rutas básicas
app.get('/', (req, res) => res.send('¡Servidor Dayli funcionando!'));

const PORT = 5000;
app.listen(PORT, () => console.log(`Servidor activo en http://dayli:${PORT}`));
