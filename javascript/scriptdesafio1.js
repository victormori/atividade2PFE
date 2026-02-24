function validar() {
            let senha1 = document.getElementById("senha1").value;
            let senha2 = document.getElementById("senha2").value;
            let mensagem = document.getElementById("mensagem");

            if (senha1.length >= 8 && senha1 === senha2) {
                mensagem.innerHTML = "Senha válida!";
                mensagem.style.color = "green";
            } else {
                mensagem.innerHTML = "Senha inválida! Mínimo 8 caracteres e senhas iguais.";
                mensagem.style.color = "red";
            }
        }