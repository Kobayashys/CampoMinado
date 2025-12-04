class BoardManager {
    constructor(game) {
        this.game = game;
    }

    createBoard() {
        try {
            this.validateGameState();
            this.initializeBoardData();
            this.renderBoard();
        } catch (error) {
            console.error('Erro ao criar tabuleiro:', error);
            this.game.display.showGameStatus('Erro ao criar tabuleiro', 'error');
        }
    }

    validateGameState() {
        if (!this.game) {
            throw new Error('Jogo não inicializado');
        }
        
        if (!this.game.rows || !this.game.cols) {
            throw new Error('Dimensões do tabuleiro não definidas');
        }
        
        if (this.game.rows <= 0 || this.game.cols <= 0) {
            throw new Error('Dimensões do tabuleiro inválidas');
        }
    }

    initializeBoardData() {
        try {
            this.game.board = [];
            for (let row = 0; row < this.game.rows; row++) {
                this.game.board[row] = [];
                for (let col = 0; col < this.game.cols; col++) {
                    this.game.board[row][col] = {
                        isMine: false,
                        isRevealed: false,
                        isFlagged: false,
                        value: 0
                    };
                }
            }
        } catch (error) {
            console.error('Erro ao inicializar dados do tabuleiro:', error);
            throw new Error('Falha na inicialização do tabuleiro');
        }
    }

    renderBoard() {
        try {
            const boardElement = document.getElementById('game-board');
            if (!boardElement) {
                throw new Error('Elemento do tabuleiro não encontrado');
            }
            
            boardElement.style.gridTemplateColumns = `repeat(${this.game.cols}, 30px)`;
            boardElement.innerHTML = '';
            
            for (let row = 0; row < this.game.rows; row++) {
                for (let col = 0; col < this.game.cols; col++) {
                    this.createCellElement(row, col, boardElement);
                }
            }
        } catch (error) {
            console.error('Erro ao renderizar tabuleiro:', error);
            throw error;
        }
    }

    createCellElement(row, col, boardElement) {
        try {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = row;
            cell.dataset.col = col;
            
            cell.addEventListener('click', () => {
                try {
                    this.game.eventManager.handleCellClick(row, col);
                } catch (error) {
                    console.error('Erro no clique da célula:', error);
                }
            });
            
            cell.addEventListener('contextmenu', (e) => {
                try {
                    e.preventDefault();
                    this.game.eventManager.handleCellRightClick(row, col);
                } catch (error) {
                    console.error('Erro no clique direito da célula:', error);
                }
            });
            
            boardElement.appendChild(cell);
        } catch (error) {
            console.error('Erro ao criar elemento da célula:', error);
        }
    }

    placeMines(firstRow, firstCol) {
        try {
            this.validateCoordinates(firstRow, firstCol);
            this.resetMines();
            this.distributeMines(firstRow, firstCol);
            this.calculateNumbers();
        } catch (error) {
            console.error('Erro ao colocar minas:', error);
            throw new Error('Falha na distribuição de minas');
        }
    }

    validateCoordinates(row, col) {
        if (row < 0 || row >= this.game.rows || col < 0 || col >= this.game.cols) {
            throw new Error(`Coordenadas inválidas: (${row}, ${col})`);
        }
    }

    resetMines() {
        try {
            for (let row = 0; row < this.game.rows; row++) {
                for (let col = 0; col < this.game.cols; col++) {
                    this.game.board[row][col].isMine = false;
                    this.game.board[row][col].value = 0;
                }
            }
        } catch (error) {
            console.error('Erro ao resetar minas:', error);
            throw error;
        }
    }

    distributeMines(firstRow, firstCol) {
        try {
            let minesPlaced = 0;
            let attempts = 0;
            const maxAttempts = this.game.mines * 10; // Prevenir loop infinito
            
            while (minesPlaced < this.game.mines && attempts < maxAttempts) {
                const row = Math.floor(Math.random() * this.game.rows);
                const col = Math.floor(Math.random() * this.game.cols);
                
                if (this.isSafeFirstClickArea(row, col, firstRow, firstCol) && 
                    !this.game.board[row][col].isMine) {
                    this.game.board[row][col].isMine = true;
                    minesPlaced++;
                }
                attempts++;
            }
            
            if (minesPlaced < this.game.mines) {
                throw new Error(`Não foi possível colocar todas as minas. Colocadas: ${minesPlaced}/${this.game.mines}`);
            }
        } catch (error) {
            console.error('Erro na distribuição de minas:', error);
            throw error;
        }
    }

    isSafeFirstClickArea(row, col, firstRow, firstCol) {
        try {
            return !((row === firstRow && col === firstCol) || 
                    (Math.abs(row - firstRow) <= 1 && Math.abs(col - firstCol) <= 1));
        } catch (error) {
            console.error('Erro ao verificar área segura:', error);
            return false;
        }
    }

    calculateNumbers() {
        try {
            for (let row = 0; row < this.game.rows; row++) {
                for (let col = 0; col < this.game.cols; col++) {
                    if (!this.game.board[row][col].isMine) {
                        this.game.board[row][col].value = this.countAdjacentMines(row, col);
                    }
                }
            }
        } catch (error) {
            console.error('Erro ao calcular números:', error);
            throw error;
        }
    }

    countAdjacentMines(row, col) {
        try {
            let count = 0;
            
            for (let r = Math.max(0, row - 1); r <= Math.min(this.game.rows - 1, row + 1); r++) {
                for (let c = Math.max(0, col - 1); c <= Math.min(this.game.cols - 1, col + 1); c++) {
                    if (this.game.board[r][c].isMine) {
                        count++;
                    }
                }
            }
            
            return count;
        } catch (error) {
            console.error('Erro ao contar minas adjacentes:', error);
            return 0;
        }
    }

    revealCell(row, col) {
        try {
            if (this.isInvalidReveal(row, col)) return;

            if (this.game.firstClick) {
                this.handleFirstClick(row, col);
            }

            this.performReveal(row, col);
        } catch (error) {
            console.error('Erro ao revelar célula:', error);
        }
    }

    isInvalidReveal(row, col) {
        try {
            return this.game.gameOver || 
                   this.game.gameWon || 
                   this.game.board[row][col].isRevealed || 
                   this.game.board[row][col].isFlagged;
        } catch (error) {
            console.error('Erro ao verificar revelação:', error);
            return true; // Em caso de erro, previne a revelação
        }
    }

    handleFirstClick(row, col) {
        try {
            this.game.firstClick = false;
            this.placeMines(row, col);
            this.game.timer.start();
        } catch (error) {
            console.error('Erro no primeiro clique:', error);
            this.game.display.showGameStatus('Erro ao iniciar jogo', 'error');
        }
    }

    performReveal(row, col) {
        try {
            const cell = this.game.board[row][col];
            cell.isRevealed = true;

            const cellElement = this.getCellElement(row, col);
            cellElement.classList.add('revealed');

            if (cell.isMine) {
                this.handleMineReveal(cellElement);
                return;
            }

            this.revealCellContent(row, col, cell);
            this.game.eventManager.checkWin();
        } catch (error) {
            console.error('Erro na revelação da célula:', error);
        }
    }

    handleMineReveal(cellElement) {
        try {
            cellElement.classList.add('mine');
            this.game.gameOver = true;
            this.revealAllMines();
            this.game.display.showGameStatus('Você perdeu! 💥', 'lose');
            this.game.timer.stop();
        } catch (error) {
            console.error('Erro ao revelar mina:', error);
        }
    }

    revealCellContent(row, col, cell) {
        try {
            if (cell.value > 0) {
                this.showCellValue(row, col, cell.value);
            } else {
                this.revealAdjacentCells(row, col);
            }
        } catch (error) {
            console.error('Erro ao revelar conteúdo da célula:', error);
        }
    }

    showCellValue(row, col, value) {
        try {
            const cellElement = this.getCellElement(row, col);
            cellElement.textContent = value;
            cellElement.dataset.value = value;
        } catch (error) {
            console.error('Erro ao mostrar valor da célula:', error);
        }
    }

    revealAdjacentCells(row, col) {
        try {
            for (let r = Math.max(0, row - 1); r <= Math.min(this.game.rows - 1, row + 1); r++) {
                for (let c = Math.max(0, col - 1); c <= Math.min(this.game.cols - 1, col + 1); c++) {
                    if (!this.game.board[r][c].isRevealed && !this.game.board[r][c].isFlagged) {
                        this.revealCell(r, c);
                    }
                }
            }
        } catch (error) {
            console.error('Erro ao revelar células adjacentes:', error);
        }
    }

    flagCell(row, col) {
        try {
            if (this.isInvalidFlag(row, col)) return;

            const cell = this.game.board[row][col];
            const cellElement = this.getCellElement(row, col);

            this.toggleFlag(cell, cellElement);
            this.game.display.update(this.game.mines, this.game.flags);
            this.game.eventManager.checkWin();
        } catch (error) {
            console.error('Erro ao colocar bandeira:', error);
        }
    }

    isInvalidFlag(row, col) {
        try {
            return this.game.gameOver || 
                   this.game.gameWon || 
                   this.game.board[row][col].isRevealed;
        } catch (error) {
            console.error('Erro ao verificar bandeira:', error);
            return true;
        }
    }

    toggleFlag(cell, cellElement) {
        try {
            if (!cell.isFlagged && this.game.flags < this.game.mines) {
                cell.isFlagged = true;
                cellElement.classList.add('flagged');
                this.game.flags++;
            } else if (cell.isFlagged) {
                cell.isFlagged = false;
                cellElement.classList.remove('flagged');
                this.game.flags--;
            }
        } catch (error) {
            console.error('Erro ao alternar bandeira:', error);
        }
    }

    getCellElement(row, col) {
        try {
            const element = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
            if (!element) {
                throw new Error(`Célula não encontrada: (${row}, ${col})`);
            }
            return element;
        } catch (error) {
            console.error('Erro ao obter elemento da célula:', error);
            throw error;
        }
    }

    revealAllMines() {
        try {
            for (let row = 0; row < this.game.rows; row++) {
                for (let col = 0; col < this.game.cols; col++) {
                    if (this.game.board[row][col].isMine) {
                        const cellElement = this.getCellElement(row, col);
                        cellElement.classList.add('revealed', 'mine');
                    }
                }
            }
        } catch (error) {
            console.error('Erro ao revelar todas as minas:', error);
        }
    }

    flagAllMines() {
        try {
            for (let row = 0; row < this.game.rows; row++) {
                for (let col = 0; col < this.game.cols; col++) {
                    if (this.game.board[row][col].isMine && !this.game.board[row][col].isFlagged) {
                        this.game.board[row][col].isFlagged = true;
                        this.getCellElement(row, col).classList.add('flagged');
                    }
                }
            }
            this.game.flags = this.game.mines;
            this.game.display.update(this.game.mines, this.game.flags);
        } catch (error) {
            console.error('Erro ao marcar todas as minas:', error);
        }
    }
}