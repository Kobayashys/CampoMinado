// script.js - Apenas inicialização
document.addEventListener('DOMContentLoaded', () => {
    try {
        new Minesweeper();
        console.log('Jogo Campo Minado inicializado com sucesso!');
    } catch (error) {
        console.error('Erro ao inicializar o jogo:', error);
        alert('Erro ao carregar o jogo. Verifique o console para mais detalhes.');
    }
});