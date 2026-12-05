import { pool } from './database.js';

try {
    const result = await pool.query('SELECT * FROM customers');

    console.log('Customers:', result.rows);
} catch (error) {
    console.error('Database connection error:', error.message);
} finally {
    await pool.end();
}