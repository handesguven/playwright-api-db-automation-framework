import express from 'express';
import { pool } from './database.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/customers', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM customers');

        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({
            error: 'Internal Server Error'
        });
    }
});

app.get('/customers/:id', async (req, res) => {
    const customerId = Number(req.params.id);

    if (!Number.isInteger(customerId) || customerId <= 0) {
    return res.status(400).json({
        error: 'Invalid customer ID'
    });
}

 
try {
    const result = await pool.query(
        'SELECT * FROM customers WHERE id = $1',
        [customerId]
    );
    if (result.rows.length === 0) {
    return res.status(404).json({
        error: 'Customer not found'
    });
}
return res.status(200).json(result.rows[0]);

} catch (error) {
    console.error('Database error:', error.message);

    return res.status(500).json({
        error: 'Internal Server Error'
    });
}


});


app.post('/customers', async (req, res) => {

    const { firstName, lastName, email } = req.body;

    if (!firstName || !lastName || !email) {
    return res.status(400).json({
        error: 'First name, last name and email are required'
    });   

}
try {
    const result = await pool.query(
        `INSERT INTO customers (first_name, last_name, email)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [firstName, lastName, email]
    );
    return res.status(201).json(result.rows[0]);
}catch(error){
    if (error.code === '23505') {
    return res.status(409).json({
        error: 'Customer email already exists'
    });
}
      console.error('Database error:', error.message);

    return res.status(500).json({
        error: 'Internal Server Error'
    });

}


});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});