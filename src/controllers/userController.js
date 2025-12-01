import UserService from '../services/userService.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

class UserController {
    static async login(req, res) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ message: 'Por favor ingrese email y contraseña' });
            }

            const user = await UserService.validateCredentials(email, password);

            if (!user) {
                return res.status(401).json({ message: 'Credenciales inválidas' });
            }

            // Generar Token JWT
            const token = jwt.sign(
                { id: user.id, username: user.username, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            res.status(200).json({
                message: 'Inicio de sesión exitoso',
                token,
                user
            });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async register(req, res) {
        try {
            const user = await UserService.createUser(req.body);
            res.status(201).json({ message: 'Usuario registrado exitosamente', user });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async getAll(req, res) {
        try {
            const users = await UserService.getAllUsers();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async getOne(req, res) {
        try {
            const user = await UserService.getUserById(req.params.id);
            if (!user) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }
            res.status(200).json(user);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async getByUsername(req, res) {
        try {
            const user = await UserService.getUserByUsername(req.params.username);
            if (!user) {
                return res.status(404).json({ message: 'Usuario con ese nombre no encontrado' });
            }
            res.status(200).json(user);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async update(req, res) {
        try {
            const user = await UserService.updateUser(req.params.id, req.body);
            if (!user) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }
            res.status(200).json({ message: 'Usuario actualizado correctamente', user });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async delete(req, res) {
        try {
            const user = await UserService.deleteUser(req.params.id);
            if (!user) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }
            res.status(200).json({ message: 'Usuario borrado correctamente', user });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default UserController;
