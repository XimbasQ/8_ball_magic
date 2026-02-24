function awnserQuestion() {
    let questionMaked = document.getElementById("makeQuestion").value;

    if(questionMaked !== "") {
        document.getElementById("resultado").innerHTML = "Pensando...";

        setTimeout(() => {
            let randomizer = Math.floor(Math.random() * 9);
            switch(randomizer) {
                case 0:
                    document.getElementById("resultado").innerHTML = "Desligando o PC pela tomada!";
                break;
                case 1:
                    document.getElementById("resultado").innerHTML = "Desista!";
                break;
                case 2:
                    document.getElementById("resultado").innerHTML = "Reinstalando o Windowns XP";
                break;
                case 3:
                    document.getElementById("resultado").innerHTML = "Bebendo um Redbull!";
                break;
                case 4:
                    document.getElementById("resultado").innerHTML = "Parando de ser beta.";
                break;
                case 5:
                    document.getElementById("resultado").innerHTML = "Assistindo Crepúsculo Amanhecer.";
                break;
                case 6:
                    document.getElementById("resultado").innerHTML = "Dando dinheiro ao Governo";
                break;
                case 7:
                    document.getElementById("resultado").innerHTML = "Virando projetista da Irrigatec";
                break;
                case 8:
                    document.getElementById("resultado").innerHTML = "Viajando pra Maldivas";
                break;
            
            }
        }, 2000); // 2000 = 2 segundos
    }
}