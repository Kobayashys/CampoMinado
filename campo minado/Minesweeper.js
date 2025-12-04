class Minesweeper {
    constructor() {
        try {
            this.difficulties = {
                beginner: { rows: 9, cols: 9, mines: 10 },
                intermediate: { rows: 16, cols: 16, mines: 40 },
                expert: { rows: 16, cols: 30, mines: 99 }
            };
            
            this.currentDifficulty = 'beginner';
            this.board = [];
            this.gameOver = false;
            this.gameWon = false;
            this.firstClick = true;
            this.flags = 0;
            
            // Inicializar módulos
            this.playerManager = new PlayerManager();
            this.screenManager = new ScreenManager();
            this.timer = new GameTimer();
            this.display = new GameDisplay();
            this.boardManager = new BoardManager(this);
            this.eventManager = new EventManager(this);
            
            this.init();
            
        } catch (error) {
            console.error('Erro crítico na inicialização do jogo:', error);
            this.showCriticalError('Falha na inicialização do jogo');
        }
    }

    init() {
        try {
            this.screenManager.init(this.playerManager, this);
            this.screenManager.showProfileScreen();
        } catch (error) {
            console.error('Erro na inicialização da interface:', error);
            this.showCriticalError('Erro na interface do jogo');
        }
    }

    initializeGame() {
        try {
            const config = this.difficulties[this.currentDifficulty];
            if (!config) {
                throw new Error(`Dificuldade não encontrada: ${this.currentDifficulty}`);
            }
            
            this.rows = config.rows;
            this.cols = config.cols;
            this.mines = config.mines;
            this.flags = 0;
            
            this.boardManager.createBoard();
            this.display.update(this.mines, this.flags);
            this.timer.reset();
            
            this.gameOver = false;
            this.gameWon = false;
            this.firstClick = true;
            this.display.showGameStatus('', '');
            
        } catch (error) {
            console.error('Erro ao inicializar jogo:', error);
            this.display.showGameStatus('Erro ao iniciar jogo', 'error');
        }
    }

    resetGame() {
        try {
            this.timer.stop();
            this.timer.reset();
            this.screenManager.showProfileScreen();
            
            // Salva o resultado do jogo atual antes de resetar
            if (this.gameOver || this.gameWon) {
                const result = this.gameWon ? 'win' : 'lose';
                const endTime = new Date().toLocaleString('pt-BR');
                console.log(`Jogo finalizado em ${endTime} - Resultado: ${result}`);
                
                this.playerManager.addToHistory(this.playerManager.currentPlayer, result);
                this.playerManager.saveToStorage();
            }
        } catch (error) {
            console.error('Erro ao resetar jogo:', error);
        }
    }

    changeDifficulty(difficulty) {
        try {
            if (!this.difficulties[difficulty]) {
                throw new Error(`Dificuldade inválida: ${difficulty}`);
            }
            
            this.currentDifficulty = difficulty;
            this.display.updateDifficultyButtons(difficulty);
            
        } catch (error) {
            console.error('Erro ao mudar dificuldade:', error);
            this.display.showGameStatus('Erro ao mudar dificuldade', 'error');
        }
    }

    showCriticalError(message) {
        try {
            // Tenta mostrar um erro crítico para o usuário
            const errorElement = document.createElement('div');
            errorElement.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                background: #dc3545;
                color: white;
                padding: 20px;
                text-align: center;
                font-size: 18px;
                z-index: 10000;
            `;
            errorElement.textContent = `ERRO CRÍTICO: ${message}`;
            document.body.appendChild(errorElement);
        } catch (fallbackError) {
            // Último recurso se tudo falhar
            alert(`ERRO CRÍTICO: ${message}`);
        }
    }

    // Método para debug - informações do jogo
    getGameInfo() {
        try {
            return {
                difficulty: this.currentDifficulty,
                player: this.playerManager.currentPlayer,
                timer: this.timer.getElapsedTime ? this.timer.getElapsedTime() : 0,
                date: new Date().toLocaleString('pt-BR'),
                flags: this.flags,
                mines: this.mines
            };
        } catch (error) {
            console.error('Erro ao obter informações do jogo:', error);
            return { error: 'Falha ao obter informações' };
        }
    }
}