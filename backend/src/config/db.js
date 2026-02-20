import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        console.log('MONGODB_CONNECTION_STRING: ', process.env.MONGODB_CONNECTION_STRING);
        await mongoose.connect(
            process.env.MONGODB_CONNECTION_STRING
        );
        
        console.log('Kết nối đến MongoDB thành công');
    } catch (error) {
        console.error('Lỗi kết nối đến MongoDB:', error);   
        process.exit(1); // Thoát ứng dụng nếu không thể kết nối đến MongoDB
    }
}