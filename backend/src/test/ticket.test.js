const request = require("supertest");

const app = require("../app");

describe("API de Atendimento", () => {

    test("GET - Listar atendimentos", async () => {
        const response = await request(app)
            .get("/api/tickets");
        expect(response.status).toBe(200);
    });

    test("GET - Buscar atendimento", async () => {
        const created = await request(app)
            .post("/api/tickets")
            .send({
                title: "Computador com defeito",
                description: "Não liga",
                requester: "abc12345",
                category: "Hardware",
                priority: "Alta"
            });
        
        const id = created.body.id;
        const response = await request(app)
            .get(`/api/tickets/${id}`);
            
        expect(response.status).toBe(200);
    });

    test("POST - Criar atendimento", async () => {
        const response = await request(app)
            .post("/api/tickets")
            .send({
                title: "Novo",
                description: "Teste de criação",
                requester: "Teste",
                category: "Hardware",
                priority: "Alta"
            });
        
        expect(response.status).toBe(201);
        expect(response.body.title).toBe("Novo");
    });

    test("PUT - Atualizar atendimento", async () => {
        const created = await request(app)
            .post("/api/tickets")
            .send({
                title: "Novo",
                description: "Teste de criação",
                requester: "Teste",
                category: "Hardware",
                priority: "Alta"
            });
        
        const id = created.body.id;
        const response = await request(app)
            .put(`/api/tickets/${id}`)
            .send({
                title: "Atual",
                description: "Teste de atualização",
                requester: "Teste",
                category: "Software",
                priority: "Média"
            });

        expect(response.status).toBe(200);
    });

    test("PATCH - Atualizar status", async () =>{
        const created = await request(app)
            .post("/api/tickets")
            .send({
                title: "Atual",
                description: "Teste de atualização",
                requester: "Teste",
                category: "Software",
                priority: "Média"
            });
        
        const id = created.body.id;
        
        const response = await request(app)
            .patch(`/api/tickets/${id}/status`)
            .send({
                status: "AGUARDANDO"
            });

        expect(response.status).toBe(200);
    });

    test("DELETE - Excluir atendimento", async () => {
        const created = await request(app)
            .post("/api/tickets")
            .send({
                title: "Excluir",
                description: "Excluir atendimento",
                requester: "Excluir",
                category: "Software",
                priority: "Média"
            });

        const id = created.body.id;
        const response = await request(app)
            .delete(`/api/tickets/${id}`);
        
        expect(response.status).toBe(200);
    });
});
