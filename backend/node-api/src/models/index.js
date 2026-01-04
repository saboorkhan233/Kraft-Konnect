import { Sequelize, DataTypes } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Initialize Sequelize with SQLite
export const sequelize = new Sequelize({
	dialect: 'sqlite',
	storage: './data/database.sqlite',
	logging: false,
});

// Define Order model
export const Order = sequelize.define('Order', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true,
	},
	amount: {
		type: DataTypes.FLOAT,
		allowNull: false,
	},
	status: {
		type: DataTypes.STRING,
		defaultValue: 'pending_payment',
	},
}, {
	timestamps: true,
});

// Define Payment model
export const Payment = sequelize.define('Payment', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true,
	},
	transaction_id: {
		type: DataTypes.STRING,
		unique: true,
		allowNull: false,
	},
	order_id: {
		type: DataTypes.INTEGER,
		allowNull: false,
	},
	amount: {
		type: DataTypes.FLOAT,
		allowNull: false,
	},
	gateway: {
		type: DataTypes.STRING,
		defaultValue: 'paypro',
	},
	status: {
		type: DataTypes.STRING,
		defaultValue: 'pending',
	},
}, {
	timestamps: true,
});

// Define Escrow model
export const Escrow = sequelize.define('Escrow', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true,
	},
	order_id: {
		type: DataTypes.INTEGER,
		unique: true,
		allowNull: false,
	},
	gross_amount: {
		type: DataTypes.FLOAT,
		allowNull: false,
	},
	platform_fee: {
		type: DataTypes.FLOAT,
		allowNull: false,
	},
	craftsman_amount: {
		type: DataTypes.FLOAT,
		allowNull: false,
	},
	status: {
		type: DataTypes.STRING,
		defaultValue: 'HOLDING',
	},
	dispute_reason: {
		type: DataTypes.TEXT,
		allowNull: true,
	},
}, {
	timestamps: true,
});

// Define Product model
export const Product = sequelize.define('Product', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true,
	},
	name: {
		type: DataTypes.STRING,
		allowNull: false,
	},
	title: { // For backward compatibility
		type: DataTypes.STRING,
		allowNull: true,
	},
	description: {
		type: DataTypes.TEXT,
		allowNull: false,
	},
	price: {
		type: DataTypes.FLOAT,
		allowNull: false,
	},
	originalPrice: {
		type: DataTypes.FLOAT,
		allowNull: true,
	},
	category: {
		type: DataTypes.STRING,
		allowNull: false,
	},
	stock: {
		type: DataTypes.INTEGER,
		defaultValue: 0,
	},
	featured: {
		type: DataTypes.BOOLEAN,
		defaultValue: false,
	},
	artist: {
		type: DataTypes.STRING,
		allowNull: true,
	},
	image: { // Main image URL
		type: DataTypes.STRING,
		allowNull: true,
	},
	images: { // JSON array of image URLs
		type: DataTypes.JSON,
		allowNull: true,
	},
	views: {
		type: DataTypes.INTEGER,
		defaultValue: 0,
	},
	orders: {
		type: DataTypes.INTEGER,
		defaultValue: 0,
	},
	rating: {
		type: DataTypes.FLOAT,
		defaultValue: 0,
	},
	reviews: {
		type: DataTypes.INTEGER,
		defaultValue: 0,
	},
}, {
	timestamps: true,
});

// Set up associations
Order.hasOne(Payment, { foreignKey: 'order_id' });
Order.hasOne(Escrow, { foreignKey: 'order_id' });
Payment.belongsTo(Order, { foreignKey: 'order_id' });
Escrow.belongsTo(Order, { foreignKey: 'order_id' });
