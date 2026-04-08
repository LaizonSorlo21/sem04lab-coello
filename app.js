const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Motor de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
const webRoutes = require('./routes/web');
app.use('/', webRoutes);

// 404
app.use((req, res) => {
    res.status(404).render('index', { title: 'Error 404' });
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
