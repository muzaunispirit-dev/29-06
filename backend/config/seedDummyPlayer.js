require('dotenv').config();
const mysql = require('mysql2/promise');

async function seedDummyPlayer() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'quizuser',
    password: process.env.DB_PASSWORD || 'QuizPass@123',
    database: process.env.DB_NAME || 'quiz_platform',
  });

  const dummyEmail = 'dummy@player.com';
  const dummyName = 'Muzammil';

  try {
    // Check if player exists
    const [existing] = await connection.query('SELECT id FROM promo_players WHERE email = ?', [dummyEmail]);
    
    let playerId;
    if (existing.length === 0) {
      const [result] = await connection.query(
        `INSERT INTO promo_players (name, email, city, pc_balance) VALUES (?, ?, ?, ?)`,
        [dummyName, dummyEmail, 'Bangalore', 1500]
      );
      playerId = result.insertId;
      console.log(`✅ Created dummy player: ${dummyEmail}`);
    } else {
      playerId = existing[0].id;
      console.log(`ℹ️ Dummy player already exists: ${dummyEmail}`);
      // Update balance just in case
      await connection.query('UPDATE promo_players SET pc_balance = 1500 WHERE id = ?', [playerId]);
    }

    // Add some dummy transactions if not present
    const [txs] = await connection.query('SELECT id FROM pc_transactions WHERE player_id = ?', [playerId]);
    if (txs.length < 3) {
      await connection.query(
        `INSERT INTO pc_transactions (player_id, type, points, note) VALUES 
        (?, 'earn', 500, 'Completed Crossword Puzzle'),
        (?, 'earn', 900, 'Tournament Win Bonus'),
        (?, 'spend', 100, 'Redeemed Swiggy Voucher')`,
        [playerId, playerId, playerId]
      );
      console.log(`✅ Added dummy transactions for ${dummyEmail}`);
    }

  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
  } finally {
    await connection.end();
  }
}

seedDummyPlayer();
