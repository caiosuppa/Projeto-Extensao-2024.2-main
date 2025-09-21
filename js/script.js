// Faz com que o menu mobile apareça e adicione a classe .open na section. Caso já esteja aberto, remove a classe para fechar o menu
function menuShow() {
    let menuMobile = document.querySelector('.mobile-menu');
    if (menuMobile.classList.contains('open')) {
        menuMobile.classList.remove('open');
        document.querySelector('.icon-open').src = "css/img-CSS/hamburguerWhite.png"
    } else {
        menuMobile.classList.add('open');
        document.querySelector('.icon-open').src = "css/img-CSS/closeWhite.png"
    }
}

//Faz com que link não apareça quando passamos o mouse em cima do icone do whats
function openWhatsApp() {
    const telefone = "5511980169034";
    const url = 'https://api.whatsapp.com/send?phone=5511980169034&text=Ol%C3%A1+visitei+seu+site+e+tenho+interesse+em+algum+procedimento+%21&fbclid=PAZXh0bgNhZW0CMTEAAaZk4XN5CZPt9xs-7tplGGj5kdBYED5UGXpI7gageUdFKJ8yb9modIDpRj8_aem_YuN51rgoBfCc1De1fmPSFg';
    window.open(url, "_blank");
}   

//Faz com que o conteúdo apareca em fade-in com rolagem da página
const myObserver = new IntersectionObserver( (entries) => {
    entries.forEach( (entry) => {
        if(entry.isIntersecting) {
            entry.target.classList.add('show')
        }
        else {
            entry.target.classList.remove('show')
        }
    });
});

const elements = document.querySelectorAll('.hidden');
elements.forEach((element) => myObserver.observe(element));

// Script agendamento

let categoriaSelecionada = "";
let procedimentoSelecionado = "";

function escolherProcedimento(categoria, event) {
    // Esconde todas as seções
    document.getElementById("facial").style.display = "none";
    document.getElementById("corporal").style.display = "none";
    document.getElementById("bronzeamento").style.display = "none";

    // Exibe a seção da categoria selecionada
    document.getElementById(categoria).style.display = "block";
    categoriaSelecionada = categoria;

    // Remove seleção anterior de categorias
    const categoriaCards = document.querySelectorAll(".card.categoria");
    categoriaCards.forEach(card => card.classList.remove('selecionado'));

    if (event) {
        // Se for clique do usuário, adiciona classe diretamente
        event.currentTarget.classList.add('selecionado');
    } else {
        // Se for via URL, procura o card correspondente e aplica classe
        categoriaCards.forEach(card => {
            if (card.innerText.trim().toLowerCase() === categoria.toLowerCase()) {
                card.classList.add('selecionado');
            }
        });
    }

    // Limpa seleção anterior de procedimento
    procedimentoSelecionado = "";
    document.getElementById("selecionado").innerText = "";
}

function selecionarProcedimento(categoria, procedimento, event) {
    categoriaSelecionada = categoria;
    procedimentoSelecionado = procedimento;

    // Remove seleção anterior de procedimentos
    const procedimentoCards = document.querySelectorAll(".card.procedimento");
    procedimentoCards.forEach(card => card.classList.remove('selecionado'));

    if (event) {
        // Se for clique do usuário
        event.currentTarget.classList.add('selecionado');
    } else {
        // Se for via URL
        procedimentoCards.forEach(card => {
            if (card.innerText.trim().toLowerCase() === procedimento.toLowerCase()) {
                card.classList.add('selecionado');
            }
        });
    }

    document.getElementById("selecionado").innerText = `Procedimento selecionado: ${procedimento}`;
}

function enviarParaWhatsApp() {
    if (!procedimentoSelecionado) {
        alert("Por favor, selecione um procedimento.");
        return;
    }

    const mensagem = `Olá, gostaria de agendar o procedimento ${procedimentoSelecionado} (${categoriaSelecionada})`;
    const numero = "5511980169034";
    const url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
    window.open(url, "_blank");
}

// Aplica seleções automáticas vindas da URL
document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const categoria = urlParams.get("categoria");
    const procedimento = urlParams.get("procedimento");

    if (categoria && procedimento) {
        escolherProcedimento(categoria.toLowerCase());

        setTimeout(() => {
            selecionarProcedimento(categoria.toLowerCase(), procedimento);
        }, 300);
    }
});
