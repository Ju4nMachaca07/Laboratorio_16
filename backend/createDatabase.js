const { Sequelize } = require('sequelize');

async function createDatabase() {
    // Primero conectar sin base de datos
    const sequelize = new Sequelize('', 'root', '', {
        host: 'localhost',
        dialect: 'mysql',
        logging: true
    });

    try {
        // Crear la base de datos
        await sequelize.query('CREATE DATABASE IF NOT EXISTS semana15');
        console.log('Base de datos "semana15" creada exitosamente');
        
        // Cerrar conexión temporal
        await sequelize.close();
        
        // Conectar a la base de datos recién creada
        const sequelizeDB = new Sequelize('semana15', 'root', '', {
            host: 'localhost',
            dialect: 'mysql',
            logging: false
        });
        
        // Verificar conexión
        await sequelizeDB.authenticate();
        console.log('Conexión a MySQL establecida correctamente');
        
        return sequelizeDB;
    } catch (error) {
        console.error('Error:', error.message);
        throw error;
    }
}

// Ejecutar solo si se llama directamente
if (require.main === module) {
    createDatabase()
        .then(() => {
            console.log('Base de datos lista para usar!');
            process.exit(0);
        })
        .catch(err => {
            console.error('Error fatal:', err);
            process.exit(1);
        });
}

module.exports = createDatabase;