import bcrypt from 'bcryptjs';

async function generate() {
    const p1 = await bcrypt.hash('admin123', 10);
    const p2 = await bcrypt.hash('user123', 10);
    const p3 = await bcrypt.hash('password123', 10);

    console.log('Admin (admin123):', p1);
    console.log('User1 (user123):', p2);
    console.log('User2 (password123):', p3);
}

generate();
