const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "API - Gerenciador de Atendimento",
            version: "1.0.0",
            description: "Documentação da API de Atendimento."
        },

        servers: [
            {
                url: "http://localhost:3000"
            }
        ]
    },

    apis: [
        path.resolve(process.cwd(), "src/routes/ticketRoutes.js")
    ]
}

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;