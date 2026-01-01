import mysql from "mysql2/promise";

export async function initSqlDb() {
  const initConnection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    port: 3306,
  });

  const CREATE_DB_QUERY = `CREATE DATABASE IF NOT EXISTS CipherVault;`;
  const USE_DB_QUERY = "USE CipherVault;";

  const CREATE_TABLE_QUERY = `CREATE TABLE IF NOT EXISTS orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(45),
    cipher_type VARCHAR(15),
    encrypted_text VARCHAR(500),
    inserted_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );`;

  await initConnection.query(CREATE_DB_QUERY);
  await initConnection.query(USE_DB_QUERY);
  await initConnection.query(CREATE_TABLE_QUERY);

  await initConnection.end();
}

let sqlConn = null;

export async function getMysqlConnection() {
  if (sqlConn) return sqlConn;
  else {
    const sqlConn = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "root",
      port: 3306,
      database: "CipherVault",
    });
    return sqlConn;
  }
}
