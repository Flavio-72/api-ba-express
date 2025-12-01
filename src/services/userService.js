import User from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import users from '../data/usersData.js';


class UserService {
    static async createUser(data) {
        const { username, email, password, role } = data;
        const hashedPassword = await bcrypt.hash(password, 10);
        const id = users.length + 1;
        const newUser = new User(id, username, email, hashedPassword, role);
        users.push(newUser);
        return this.excludePassword(newUser);
    }

    static async getAllUsers() {
        return users.map(user => this.excludePassword(user));
    }

    static async getUserById(id) {
        const user = users.find(user => user.id === parseInt(id));
        return user ? this.excludePassword(user) : null;
    }

    static async getUserByUsername(username) {
        const user = users.find(user => user.username === username);
        return user ? this.excludePassword(user) : null;
    }

    static async validateCredentials(email, password) {
        const user = users.find(user => user.email === email);
        if (!user) {
            return null;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return null;
        }

        return this.excludePassword(user);
    }

    static async updateUser(id, data) {
        const userIndex = users.findIndex(user => user.id === parseInt(id));

        if (userIndex === -1) {
            return null;
        }

        const { username, email, password, role } = data;
        const currentUser = users[userIndex];

        // Actualizar solo los campos proporcionados
        if (username !== undefined) currentUser.username = username;
        if (email !== undefined) currentUser.email = email;
        if (role !== undefined) currentUser.role = role;

        // Si se proporciona nueva contraseña, hashearla
        if (password !== undefined) {
            currentUser.password = await bcrypt.hash(password, 10);
        }

        users[userIndex] = currentUser;
        return this.excludePassword(currentUser);
    }

    static async deleteUser(id) {
        const userIndex = users.findIndex(user => user.id === parseInt(id));

        if (userIndex === -1) {
            return null;
        }

        const deletedUser = users[userIndex];
        users.splice(userIndex, 1);
        return this.excludePassword(deletedUser);
    }

    static excludePassword(user) {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
}

export default UserService;
