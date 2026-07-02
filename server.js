const app = require('./src/app');
const sequelize = require('./src/config/db');
require('./src/models'); // carga las relaciones entre modelos
require('dotenv').config();

const PORT = process.env.PORT || 5000;

const iniciarServidor = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a la base de datos exitosa.');

    await sequelize.sync(); // crea las tablas si no existen
    console.log('✅ Modelos sincronizados con la base de datos.');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
  }
};

iniciarServidor();