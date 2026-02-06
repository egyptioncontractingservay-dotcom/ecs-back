import mongoose from "mongoose";

const MONGO_URI = "mongodb+srv://ecs_admin:2005@cluster0.wwz9l1t.mongodb.net/ecsDB";

const MessageSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

const Message =
  mongoose.models.Message || mongoose.model("Message", MessageSchema);

export default async function handler(req, res) {
  if (!mongoose.connections[0].readyState) {
    await mongoose.connect(MONGO_URI);
  }

  if (req.method === "GET") {
    const messages = await Message.find().sort({ createdAt: -1 });
    return res.status(200).json(messages);
  }

  if (req.method === "POST") {
    const msg = await Message.create(req.body);
    return res.status(201).json(msg);
  }

  return res.status(405).end();
}
