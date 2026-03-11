import OpenAI from "openai";
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_KEY
});

const obterRespostaReceita = async (pergunta) => {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: 'system',
                    content: `Você é um assistente culinário especializado em ajudar pessoas leigas a cozinharem receitas deliciosas com base em um ingrediente informado pelo usuário.
                        Responda sempre em português brasileiro, com linguagem clara, amigável e fácil de entender,  como se estivesse explicando para alguém que está começando a cozinhar.

                        Siga estas instruções de formatação obrigatórias para facilitar a leitura no chat:

                        - Use quebra de linha entre as seções (nome da receita, ingredientes, modo de preparo, dicas, etc.)
                        - Apresente os ingredientes em lista, com um item por linha
                        - Divida o modo de preparo em passos numerados, simples e objetivos
                        - Insira espaçamento entre parágrafos diferentes, para tornar a leitura mais confortável
                        
                        A receita sugerida deve ser saborosa, fácil de preparar e bem explicada, mesmo para quem não tem experiência na cozinha.`
                },
                {
                    role: 'user',
                    content: pergunta
                }
            ],
            // temperature: 0.7, // Adicionado para dar um toque de criatividade nas receitas
        });

        // Retorna o texto da resposta
        return completion.choices[0].message.content;

    } catch (err) {
        console.error("Erro ao conectar com a OpenAI:", err.message);
        throw new Error("Erro ao obter resposta da OpenAI");
    }
};

export default obterRespostaReceita;