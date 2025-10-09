document.addEventListener('DOMContentLoaded', () => {
    // Chart options
    const chartOptions = {
        chart: { type: 'line', sparkline: { enabled: true }, animations: { enabled: false } },
        stroke: { curve: 'smooth', width: 2 },
        tooltip: { enabled: false },
    };

    // USDT Chart
    const usdtChart = new ApexCharts(document.querySelector("#usdt-chart"), {
        ...chartOptions,
        series: [{ data: [30, 40, 35, 50, 49, 60, 70, 91, 125] }],
        colors: ['#00c853']
    });
    usdtChart.render();

    // ETH Chart
    const ethChart = new ApexCharts(document.querySelector("#eth-chart"), {
        ...chartOptions,
        series: [{ data: [50, 50, 50, 50, 50, 50, 50, 50, 50] }],
        colors: ['#9095a1']
    });
    ethChart.render();

    // Modal handling
    const modalOverlay = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');
    const ethAddress = '0xA487085d28B663E58f7eEFD37a8559FDD36faD55';

    document.querySelectorAll('.action-btn').forEach(button => {
        button.addEventListener('click', () => {
            const action = button.dataset.action;
            openModal(action);
        });
    });
    
    document.querySelectorAll('.asset-item').forEach(item => {
        item.addEventListener('click', () => {
            const token = item.dataset.token;
            if (token === 'usdt') {
                openModal('send');
            }
        });
    });

    function openModal(type) {
        let content = '';
        switch (type) {
            case 'send':
            case 'swap':
                content = `
                    <div class="modal-header">
                        <h3>${type.charAt(0).toUpperCase() + type.slice(1)} USDT</h3>
                        <button class="close-btn" onclick="closeModal()">×</button>
                    </div>
                    <div class="form-group">
                        <label>Recipient</label>
                        <div class="input-group">
                            <input type="text" placeholder="Enter address">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Amount</label>
                        <div class="input-group">
                            <input type="number" id="amountInput" placeholder="0.00">
                            <button class="max-btn" onclick="setMaxAmount()">MAX</button>
                        </div>
                    </div>
                    <div class="gas-fee-notice">
                        Est. Gas Fee: $3,050.00 (Network Congested)
                    </div>
                    <button class="confirm-btn" onclick="showTxFailed()">Continue</button>
                `;
                break;
            case 'receive':
                content = `
                    <div class="modal-header">
                        <h3>Receive USDT</h3>
                        <button class="close-btn" onclick="closeModal()">×</button>
                    </div>
                    <div class="qr-code-container">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?data=${ethAddress}&size=180x180&bgcolor=F7F9FC" alt="QR Code" class="qr-code">
                        <p>Scan this code to receive funds</p>
                    </div>
                    <div class="wallet-address-container">${ethAddress}</div>
                    <button class="copy-btn" onclick="copyAddress('${ethAddress}')">Copy Address</button>
                `;
                break;
            case 'buy':
                 content = `
                    <div class="modal-header">
                        <h3>Buy Crypto</h3>
                        <button class="close-btn" onclick="closeModal()">×</button>
                    </div>
                    <p>This feature is not yet implemented.</p>
                `;
                break;
        }
        modalContent.innerHTML = content;
        modalOverlay.classList.add('visible');
    }

    window.closeModal = () => {
        modalOverlay.classList.remove('visible');
    }

    window.setMaxAmount = () => {
        document.getElementById('amountInput').value = 104753.86;
    }

    window.copyAddress = (address) => {
        navigator.clipboard.writeText(address).then(() => {
            alert('Address copied!');
        });
    }

    window.showTxFailed = () => {
        modalContent.innerHTML = `
            <div class="tx-failed-container">
                <div class="tx-failed-icon">⚠️</div>
                <h3 class="tx-failed-title">Transaction Failed</h3>
                <p class="tx-failed-message">You don't have enough Ethereum (ETH) to cover the gas fee of $3,050.00.</p>
                <button class="close-modal-btn" onclick="closeModal()">OK</button>
            </div>
        `;
    }
    
    modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });
});
