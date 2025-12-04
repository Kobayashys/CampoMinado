class EventManager {
    constructor(game) {
        try {
            this.game = game;
            this.setupEventListeners();
        } catch (error) {
            console.error('Erro na inicialização do EventManager:', error);
            throw error;
        }
    }

    setupEventListeners() {
        try {
            this.setupResetButton();
            this.setupDifficultyButtons();
        } catch (error) {
            console.error('Erro na configuração de eventos:', error);
        }
    }

    setupResetButton() {
        try {
            const resetBtn = document.getElementById('reset-btn');
            if (!resetBtn) {
                throw new Error('Botão de reset não encontrado');
            }
            
            resetBtn.addEventListener('click', () => {
                try {
                    this.game.resetGame();
                } catch (error) {
                    console.error('Erro no botão de reset:', error);
                    this.game.display.showGameStatus('Erro ao reiniciar', 'error');
                }
            });
        } catch (error) {
            console.error('Erro ao configurar botão de reset:', error);
        }
    }

    setupDifficultyButtons() {
        try {
            const diffButtons = document.querySelectorAll('.diff-btn');
            if (diffButtons.length === 0) {
                throw new Error('Botões de dificuldade não encontrados');
            }
            
            diffButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    try {
                        this.game.changeDifficulty(e.target.dataset.difficulty);
                    } catch (error) {
                        console.error('Erro ao mudar dificuldade:', error);
                        this.game.display.showGameStatus('Erro ao mudar dificuldade', 'error');
                    }
                });
            });
        } catch (error) {
            console.error('Erro ao configurar botões de dificuldade:', error);
        }
    }

    handleCellClick(row, col) {
        try {
            this.game.boardManager.revealCell(row, col);
        } catch (error) {
            console.error('Erro no clique da célula:', error);
            this.game.display.showGameStatus('Erro na jogada', 'error');
        }
    }

    handleCellRightClick(row, col) {
        try {
            this.game.boardManager.flagCell(row, col);
        } catch (error) {
            console.error('Erro no clique direito da célula:', error);
        }
    }

    checkWin() {
        try {
            if (this.hasPlayerWon()) {
                this.handleWin();
            }
        } catch (error) {
            console.error('Erro ao verificar vitória:', error);
        }
    }

    hasPlayerWon() {
        try {
            let allMinesFlagged = true;
            let allSafeRevealed = true;

            for (let row = 0; row < this.game.rows; row++) {
                for (let col = 0; col < this.game.cols; col++) {
                    const cell = this.game.board[row][col];
                    
                    if (cell.isMine && !cell.isFlagged) {
                        allMinesFlagged = false;
                    }
                    
                    if (!cell.isMine && !cell.isRevealed) {
                        allSafeRevealed = false;
                    }
                }
            }

            return allMinesFlagged || allSafeRevealed;
        } catch (error) {
            console.error('Erro na verificação de vitória:', error);
            return false;
        }
    }

    handleWin() {
        try {
            this.game.gameWon = true;
            this.game.display.showGameStatus('Parabéns! Você venceu! 🎉', 'win');
            this.game.timer.stop();
            this.game.boardManager.flagAllMines();
            
            // Log da vitória com data/hora
            const winTime = new Date().toLocaleString('pt-BR');
            console.log(`Vitória registrada em: ${winTime}`);
            
        } catch (error) {
            console.error('Erro ao processar vitória:', error);
        }
    }
}