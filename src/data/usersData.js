import User from '../models/userModel.js'

const users = [
  // Contraseñas hasheadas con bcrypt:
  // administrador: admin123
  // johndoe: password123
  // janedoe: jane123
  new User(
    1,
    'administrador',
    'admin@example.com',
    '$2b$10$zAnOHzuVc9KPYXpXKhWjd.iHff6iJuGyf7Sb0mMagc0yRKwKbHqea',
    'admin'
  ),
  new User(
    2,
    'johndoe',
    'john@example.com',
    '$2b$10$7rFZXnxsH1fGpHGW4HRHX.7oFHa3mbW.Y34kSvJ.cGjzrrdNdkrk6',
    'user'
  ),
  new User(
    3,
    'janedoe',
    'jane@example.com',
    '$2b$10$gax1wz7WNeX6wPJ/CcVdteI/qH1zDkRf.FNA9GTlVE3i4LTqf6WYe',
    'user'
  ),
]

export default users
