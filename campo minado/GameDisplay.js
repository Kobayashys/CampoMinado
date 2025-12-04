class GameDisplay {
    update(mines, flags) {
        document.getElementById('mine-count').textContent = mines - flags;
    }

    showGameStatus(message, type) {
        const statusElement = document.getElementById('game-status');
        statusElement.textContent = message;
        statusElement.className = `game-status ${type}`;
    }

    updateDifficultyButtons(difficulty) {
        document.querySelectorAll('.diff-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.difficulty === difficulty);
        });
    }
}

// INICIALIZAÇÃO DO JOGO
document.addEventListener('DOMContentLoaded', () => {
    new Minesweeper();
});