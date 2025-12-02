import bcrypt from 'bcryptjs';

const run = async () => {
    console.log('admin123:', await bcrypt.hash('admin123', 10));
    console.log('john123:', await bcrypt.hash('john123', 10));
    console.log('jane123:', await bcrypt.hash('jane123', 10));
};
run();
