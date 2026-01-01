export const encryptMessage = async (req, res) => {
  try {
    const { username, password, message } = req.body;
    const checkRegister = await req.mongoConn.findOne({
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
    
  } catch (error) {
    return res.status(500).json({});
  }
};


// ● id
// ● username
// ● cipher_type
// ● encrypted_text
// ● inserted_at