const express = require("express");
const cors = require("cors");

const errorHandle = require("./middlewares/errorHandle");
const ticketRoutes = require("./routes/ticketRoutes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
    res.json({
        mensagem: "API- Gerenciamento de Atendimentos funcionando."
    });
});

// Rotas da aplicação
app.use("/api/tickets", ticketRoutes);

// Tratamento de erros
app.use(errorHandle);

module.exports = app;