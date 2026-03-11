import obterRespostaReceita from "../services/openai.service.js";

export const perguntarReceita = async (req, res) => {
    try {
        const { pergunta } = req.body;

        if (!pergunta) {
            return res.status(400).json({
                erro: "É obrigatório enviar uma pergunta"
            });
        }

        // Corrigido o nome da variável para 'resposta'
        const resposta = await obterRespostaReceita(pergunta);

        // Agora o nome da variável bate com o que você envia no JSON
        return res.json({ resposta });

    } catch (error) {
        // Agora você verá no terminal se o erro é 'insufficient_quota' (saldo)
        // ou se a API Key está inválida.
        console.error("ERRO REAL DETECTADO:", error); 
        
        return res.status(500).json({
            erro: "Erro ao processar a solicitação de receita",
            mensagem: error.message 
        });
    }
};