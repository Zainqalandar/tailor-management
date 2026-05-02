const mongoose = require('mongoose');

const connectDb = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URL as string);

		console.log('✅ MongoDB Connected');
	} catch (error: any) {
		console.error('❌ DB Error:', error);
		process.exit(1);
	}
};

module.exports = connectDb;
