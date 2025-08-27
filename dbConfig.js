import mysql from "mysql2/promise"

  const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'unhhhs0018',
    database: 'db1'
  });

export default pool;

