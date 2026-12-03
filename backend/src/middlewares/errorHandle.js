function erroHandle(error, req, res, next) {
    console.error("Erro: ", error.message);

    res.status(500).json({
        mensagem: "Erro interno do servidor."
    });
}

module.exports = erroHandle;