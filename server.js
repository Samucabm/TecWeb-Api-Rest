import app from "./src/app.js";
const port = 3000;

// Listening (Escuta a porta)
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
