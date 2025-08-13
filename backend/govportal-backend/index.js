const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Подключение к Supabase
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Регистрация
app.post("/register", async (req, res) => {
  const { nickname, static_id, faction, password } = req.body;
  
  const { data, error } = await supabase
    .from("users")
    .insert([{ nickname, static_id, faction, password_hash: password, role: "citizen" }]);

  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "Регистрация успешна" });
});

// Логин
app.post("/login", async (req, res) => {
  const { nickname, password } = req.body;

  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("nickname", nickname)
    .eq("password_hash", password)
    .single();

  if (error || !data) return res.status(401).json({ error: "Неверный логин или пароль" });

  const token = jwt.sign({ id: data.id, role: data.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token });
});

app.get("/", (req, res) => {
  res.send("Backend работает!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
