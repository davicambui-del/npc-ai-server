import express from "express";

const app = express();
app.use(express.json());

app.post("/api/chat", async (req, res) => {
    const npc = req.body;

    const reply = `Yo... I heard you say "${npc.message}". That's interesting.`;

    res.json({ reply });
});

app.get("/", (req, res) => {
    res.send("Server online 😈");
});

app.listen(3000, () => console.log("Rodando na porta 3000"));
