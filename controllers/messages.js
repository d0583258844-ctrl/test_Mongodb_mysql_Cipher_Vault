export const encryptMessage = async (req, res) => {
  try {
    const { username, password, cipher_type, encrypted_text } = req.body;
    const checkRegister = await req.mongoConn.collection("users").findOne({
      username: username,
      password: password,
    });
    if (!username || !password) {
      return res
        .status(400)
        .json({ error: "Missing required fields. UserName or Password" });
    }
    if (!checkRegister) {
      return res.status(404).json({ message: "Username/Id not found" });
    }
    encrypted_text = encrypted_text.split("").reverse().join("");
    console.log(encrypted_text)
    const sqlConn = req.sqlConn;
    const [result] = await sqlConn.execute(
      "INSERT INTO CipherVault (username, cipher_type, encrypted_text ) VALUES (?, ?, ?)",
      [username, cipher_type, encrypted_text,]
    );
  } catch (error) {
    return res.status(500).json({});
  }
};
