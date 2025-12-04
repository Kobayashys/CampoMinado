class GameTimer {
    constructor() {
        this.startTime = null;
        this.timerInterval = null;
    }

    start() {
        try {
            if (this.timerInterval) {
                throw new Error('Timer já está em execução!');
            }
            
            this.startTime = Date.now();
            this.timerInterval = setInterval(() => {
                try {
                    this.updateTimerDisplay();
                } catch (error) {
                    console.error('Erro ao atualizar timer:', error);
                    this.stop(); // Para o timer em caso de erro
                }
            }, 1000);
            
        } catch (error) {
            console.error('Erro ao iniciar timer:', error);
        }
    }

    updateTimerDisplay() {
        try {
            if (!this.startTime) {
                throw new Error('Timer não foi iniciado corretamente');
            }
            
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            const timerElement = document.getElementById('timer');
            
            if (!timerElement) {
                throw new Error('Elemento do timer não encontrado');
            }
            
            timerElement.textContent = elapsed;
            
        } catch (error) {
            console.error('Erro ao atualizar display do timer:', error);
            throw error; // Propaga o erro para o setInterval
        }
    }

    stop() {
        try {
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
            }
        } catch (error) {
            console.error('Erro ao parar timer:', error);
        }
    }

    reset() {
        try {
            this.stop();
            const timerElement = document.getElementById('timer');
            
            if (timerElement) {
                timerElement.textContent = '0';
            } else {
                throw new Error('Elemento do timer não encontrado para reset');
            }
            
            this.startTime = null;
        } catch (error) {
            console.error('Erro ao resetar timer:', error);
        }
    }

    getElapsedTime() {
        try {
            if (!this.startTime) {
                return 0;
            }
            return Math.floor((Date.now() - this.startTime) / 1000);
        } catch (error) {
            console.error('Erro ao calcular tempo decorrido:', error);
            return 0;
        }
    }
}