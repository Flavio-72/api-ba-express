import users from '../data/usersData.js';

const checkDuplicateUser = (req, res, next) => {
    const { username, email } = req.body;
    const userId = req.params.id; // Para UPDATE (lo usaremos después)

    // Verificar si el username ya existe
    const existingUsername = users.find(user => {
        // Si estamos actualizando, ignorar el usuario actual
        if (userId && user.id === parseInt(userId)) {
            return false;
        }
        return user.username === username;
    });

    if (existingUsername) {
        return res.status(409).json({
            message: 'El nombre de usuario ya está en uso',
            field: 'username'
        });
    }

    // Verificar si el email ya existe
    const existingEmail = users.find(user => {
        // Si estamos actualizando, ignorar el usuario actual
        if (userId && user.id === parseInt(userId)) {
            return false;
        }
        return user.email === email;
    });

    if (existingEmail) {
        return res.status(409).json({
            message: 'El correo electrónico ya está en uso',
            field: 'email'
        });
    }

    // Si no hay duplicados, continuar
    next();
};

export default checkDuplicateUser;
