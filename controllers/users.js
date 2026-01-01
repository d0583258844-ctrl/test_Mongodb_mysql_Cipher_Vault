import { ObjectId } from "mongodb";
export const createUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ error: "Missing required fields. UserName or Password" });
    }
    const mongoConn = req.mongoConn;
    const collection = mongoConn.collection("users");

    const newUser = {
      username: username,
      password: password,
      encryptedMessagesCount: 0,
      createdAt: new Date(),
    };
    await collection.insertOne(newUser);
    console.log(newUser);
    res.status(200).json({
      id: { _id: new ObjectId(newUser._id) },
      username: `${newUser.username}`,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        error: "This name already exists",
      });
    }
    res.status(500).json({ message: "error" + error.message });
  }
};
