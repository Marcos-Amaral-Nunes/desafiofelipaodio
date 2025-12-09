        function classificarHeroi() {
            let nome = document.getElementById("nomeHeroi").value;
            let xp = Number(document.getElementById("xpHeroi").value);
            let nivel = "";

            // Estrutura de decisão
            if (xp < 1000) {
                nivel = "Ferro";
            } else if (xp <= 2000) {
                nivel = "Bronze";
            } else if (xp <= 5000) {
                nivel = "Prata";
            } else if (xp <= 7000) {
                nivel = "Ouro";
            } else if (xp <= 8000) {
                nivel = "Platina";
            } else if (xp <= 9000) {
                nivel = "Ascendente";
            } else if (xp <= 10000) {
                nivel = "Imortal";
            } else {
                nivel = "Radiante";
            }

            // Exemplo de uso de laço (não é necessário, mas incluído como pedido)
            let mensagem = "";
            for (let i = 0; i < 1; i++) {
                mensagem = `O Herói de nome <strong>${nome}</strong> está no nível de <strong>${nivel}</strong>`;
            }

            document.getElementById("resultado").innerHTML = mensagem;
        }
