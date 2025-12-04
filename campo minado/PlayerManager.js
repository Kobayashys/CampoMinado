class PlayerManager {
    constructor() {
        this.currentPlayer = '';
        this.lastPlayers = JSON.parse(localStorage.getItem('minesweeper_lastPlayers')) || [];
        this.maxHistory = 5;
    }

    setPlayer(name) {
        try {
            if (!name || !name.trim()) {
                throw new Error('Nome do jogador não pode estar vazio!');
            }
            
            if (name.length > 20) {
                throw new Error('Nome do jogador não pode ter mais de 20 caracteres!');
            }

            this.currentPlayer = name.trim();
            this.addToHistory(this.currentPlayer);
            this.saveToStorage();
            return true;
            
        } catch (error) {
            console.error('Erro ao definir jogador:', error.message);
            this.showErrorToUser(error.message);
            return false;
        }
    }

    addToHistory(playerName, result = '') {
        try {
            const playerRecord = {
                name: playerName,
                result: result,
                timestamp: new Date().toLocaleString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })
            };
            
            // Remove se já existir com o mesmo nome (mantém o mais recente)
            this.lastPlayers = this.lastPlayers.filter(record => record.name !== playerName);
            
            // Adiciona no início
            this.lastPlayers.unshift(playerRecord);
            
            // Mantém apenas os últimos
            this.lastPlayers = this.lastPlayers.slice(0, this.maxHistory);
            
        } catch (error) {
            console.error('Erro ao adicionar ao histórico:', error);
        }
    }

    getLastPlayer() {
        try {
            return this.lastPlayers[0] || { name: '-', result: '', timestamp: '' };
        } catch (error) {
            console.error('Erro ao recuperar último jogador:', error);
            return { name: '-', result: '', timestamp: '' };
        }
    }

    getPlayersHistory() {
        try {
            return this.lastPlayers;
        } catch (error) {
            console.error('Erro ao recuperar histórico:', error);
            return [];
        }
    }

    saveToStorage() {
        try {
            localStorage.setItem('minesweeper_lastPlayers', JSON.stringify(this.lastPlayers));
        } catch (error) {
            console.error('Erro ao salvar no localStorage:', error);
            this.showErrorToUser('Erro ao salvar dados do jogo.');
        }
    }

    showErrorToUser(message) {
        try {
            alert(`Erro: ${message}`);
        } catch (alertError) {
            console.error('Erro ao mostrar alerta:', alertError);
        }
    }

    updateDisplay() {
        try {
            const lastPlayer = this.getLastPlayer();
            
            // Atualiza jogador atual
            document.getElementById('current-player').textContent = this.currentPlayer || '-';
            
            // Atualiza último jogador
            const lastPlayerElement = document.getElementById('last-player');
            if (lastPlayer.name !== '-') {
                lastPlayerElement.innerHTML = `
                    <div class="player-name">${this.escapeHtml(lastPlayer.name)}</div>
                    <div class="player-time">${lastPlayer.timestamp}</div>
                `;
            } else {
                lastPlayerElement.innerHTML = '<div class="player-name">-</div>';
            }
            
            lastPlayerElement.className = 'last-player';
            if (lastPlayer.result === 'win') {
                lastPlayerElement.classList.add('win');
            } else if (lastPlayer.result === 'lose') {
                lastPlayerElement.classList.add('lose');
            }
            
            this.updatePlayersList();
            
        } catch (error) {
            console.error('Erro ao atualizar display:', error);
        }
    }

    updatePlayersList() {
        try {
            const playersList = document.getElementById('players-list');
            playersList.innerHTML = '';
            
            const history = this.getPlayersHistory();
            
            if (history.length === 0) {
                const li = document.createElement('li');
                li.className = 'no-players';
                li.textContent = 'Nenhum jogador recente';
                playersList.appendChild(li);
                return;
            }
            
            history.forEach((record, index) => {
                const li = this.createPlayerListItem(record, index);
                playersList.appendChild(li);
            });
        } catch (error) {
            console.error('Erro ao atualizar lista de jogadores:', error);
        }
    }

    createPlayerListItem(record, index) {
        try {
            const li = document.createElement('li');
            li.className = 'player-record';
            
            const resultIcon = this.createResultIcon(record.result);
            const playerInfo = document.createElement('div');
            playerInfo.className = 'player-info';
            
            playerInfo.innerHTML = `
                <div class="player-name">${this.escapeHtml(record.name)}</div>
                <div class="player-time">${record.timestamp}</div>
            `;
            
            li.appendChild(resultIcon);
            li.appendChild(playerInfo);
            
            return li;
        } catch (error) {
            console.error('Erro ao criar item da lista:', error);
            const li = document.createElement('li');
            li.textContent = 'Erro ao carregar';
            return li;
        }
    }

    createResultIcon(result) {
        const icon = document.createElement('div');
        icon.className = `result-icon ${result}`;
        
        try {
            if (result === 'win') {
                icon.innerHTML = '🎯';
                icon.title = 'Vitória';
            } else if (result === 'lose') {
                icon.innerHTML = '💥';
                icon.title = 'Derrota';
            } else {
                icon.innerHTML = '👤';
                icon.title = 'Jogador';
            }
        } catch (error) {
            console.error('Erro ao criar ícone:', error);
            icon.innerHTML = '❓';
        }
        
        return icon;
    }

    escapeHtml(text) {
        try {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        } catch (error) {
            return text;
        }
    }
}