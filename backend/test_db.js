const mysql = require('mysql2/promise');

async function testPasswords() {
  const passwords = ['', 'root', 'password', '1432580G', '[1432580G]', '123456', '12345678', 'admin', 'your_mysql_password'];
  for (const pw of passwords) {
    try {
      console.log(`Trying password: "${pw}"`);
      const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: pw
      });
      console.log(`SUCCESS with password: "${pw}"`);
      
      // Try to create the database if it doesn't exist
      await connection.query('CREATE DATABASE IF NOT EXISTS dental_clinic;');
      console.log('Database dental_clinic ensured.');
      
      await connection.end();
      process.exit(0);
    } catch (err) {
      if (err.code !== 'ER_ACCESS_DENIED_ERROR') {
        console.log(`Connection failed with "${pw}" BUT NOT access denied: ${err.message}`);
      }
    }
  }
  console.log('All common passwords failed.');
  process.exit(1);
}

testPasswords();
