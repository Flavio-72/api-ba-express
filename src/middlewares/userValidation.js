const validateUser = (req, res, next) => {
    const { username, email, password } = req.body;
    const isUpdate = req.method === 'PUT' || req.method === 'PATCH';

    // 1. Validación para REGISTRO (POST) - Todo obligatorio
    if (!isUpdate) {
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Faltan campos obligatorios: username, email, password' });
        }
    }

    // 2. Validaciones de formato (si el campo está presente)

    // Validar Email
    if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Formato de correo electrónico inválido' });
        }
    }

    // Validar Password (SEGURIDAD: mínimo 6 caracteres)
    if (password) {
        if (password.length < 6) {
            return res.status(400).json({ message: 'La contraseña debe tener al menos 6 caracteres' });
        }
    }

    // Validar Username (opcional: longitud mínima)
    if (username && username.length < 3) {
        return res.status(400).json({ message: 'El nombre de usuario debe tener al menos 3 caracteres' });
    }

    next();
};

export default validateUser;
