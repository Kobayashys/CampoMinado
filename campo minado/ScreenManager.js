class ScreenManager {
    constructor() {
        try {
            this.profileScreen = document.getElementById('profile-screen');
            this.gameScreen = document.getElementById('game-screen');
            this.playerNameInput = document.getElementById('player-name');
            this.startGameBtn = document.getElementById('start-game-btn');
            
            this.validateElements();
            
        } catch (error) {
            console.error('Erro na inicialização do ScreenManager:', error);
            throw new Error('Falha na inicialização da interface');
        }
    }

    validateElements() {
        const missingElements = [];
        
        if (!this.profileScreen) missingElements.push('profile-screen');
        if (!this.gameScreen) missingElements.push('game-screen');
        if (!this.playerNameInput) missingElements.push('player-name');
        if (!this.startGameBtn) missingElements.push('start-game-btn');
        
        if (missingElements.length > 0) {
            throw new Error(`Elementos DOM não encontrados: ${missingElements.join(', ')}`);
        }
    }

    init(playerManager, game) {
        try {
            this.startGameBtn.addEventListener('click', () => {
                try {
                    const playerName = this.playerNameInput.value;
                    if (playerManager.setPlayer(playerName)) {
                        this.showGameScreen();
                        playerManager.updateDisplay();
                        game.initializeGame();
                    }
                } catch (error) {
                    console.error('Erro ao iniciar jogo:', error);
                    this.showError('Erro ao iniciar jogo. Tente novamente.');
                }
            });

            this.playerNameInput.addEventListener('keypress', (e) => {
                try {
                    if (e.key === 'Enter') {
                        this.startGameBtn.click();
                    }
                } catch (error) {
                    console.error('Erro no evento de tecla:', error);
                }
            });
            
        } catch (error) {
            console.error('Erro na inicialização de eventos:', error);
            throw error;
        }
    }

    showProfileScreen() {
        try {
            this.profileScreen.classList.add('active');
            this.gameScreen.classList.remove('active');
            this.playerNameInput.value = '';
            
            // Foca no input após um pequeno delay para garantir transição
            setTimeout(() => {
                try {
                    this.playerNameInput.focus();
                } catch (focusError) {
                    console.error('Erro ao focar no input:', focusError);
                }
            }, 100);
            
        } catch (error) {
            console.error('Erro ao mostrar tela de perfil:', error);
        }
    }

    showGameScreen() {
        try {
            this.profileScreen.classList.remove('active');
            this.gameScreen.classList.add('active');
        } catch (error) {
            console.error('Erro ao mostrar tela do jogo:', error);
        }
    }

    showError(message) {
        try {
            alert(message);
        } catch (alertError) {
            console.error('Erro ao mostrar mensagem de erro:', alertError);
        }
    }
}