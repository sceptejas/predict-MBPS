// Contract ABI - This will be generated when you compile your contract
const contractABI = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "bettor",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "betId",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "predictedSpeed",
                "type": "uint256"
            }
        ],
        "name": "BetPlaced",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "bettor",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "betId",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "PrizeClaimed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "roundId",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "actualSpeed",
                "type": "uint256"
            }
        ],
        "name": "ResultSet",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "MARGIN_OF_ERROR",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "MAX_SPEED",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "betFee",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "betIdCounter",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "roundId",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "betIndex",
                "type": "uint256"
            }
        ],
        "name": "claimPrize",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "currentRoundId",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "generateRandomSpeed",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "roundId",
                "type": "uint256"
            }
        ],
        "name": "getRoundBets",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "address",
                        "name": "bettor",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "amount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "predictedSpeed",
                        "type": "uint256"
                    },
                    {
                        "internalType": "bool",
                        "name": "claimed",
                        "type": "bool"
                    }
                ],
                "internalType": "struct InternetSpeedBet.Bet[]",
                "name": "",
                "type": "tuple[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "user",
                "type": "address"
            }
        ],
        "name": "getUserBets",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "predictedSpeed",
                "type": "uint256"
            }
        ],
        "name": "placeBet",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "roundFinalized",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "roundResults",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "actualSpeed",
                "type": "uint256"
            }
        ],
        "name": "setRoundResult",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "newFee",
                "type": "uint256"
            }
        ],
        "name": "updateBetFee",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "userBets",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "withdrawFees",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];

// Contract address on Base Sepolia testnet
const contractAddress = "0x0970ae1b0cd85c13e9e48031a9e649d01d157cf6";

// Global variables
let web3;
let contract;
let userAccount;
let provider;

// DOM Elements
const connectWalletBtn = document.getElementById('connect-wallet');
const walletAddressEl = document.getElementById('wallet-address');
const bettingSection = document.getElementById('betting-section');
const currentRoundEl = document.getElementById('current-round');
const userBalanceEl = document.getElementById('user-balance');
const speedPredictionEl = document.getElementById('speed-prediction');
const predictionValueEl = document.getElementById('prediction-value');
const betAmountEl = document.getElementById('bet-amount');
const placeBetBtn = document.getElementById('place-bet');
const userBetsEl = document.getElementById('user-bets');
const resultModal = new bootstrap.Modal(document.getElementById('resultModal'));
const actualSpeedEl = document.getElementById('actual-speed');
const resultMessageEl = document.getElementById('result-message');
const claimPrizeBtn = document.getElementById('claim-prize');

// Initialize the app
window.addEventListener('load', async () => {
    // Update prediction value display
    speedPredictionEl.addEventListener('input', () => {
        predictionValueEl.textContent = `${speedPredictionEl.value} Mbps`;
    });

    // Connect wallet button
    connectWalletBtn.addEventListener('click', connectWallet);

    // Place bet button
    placeBetBtn.addEventListener('click', placeBet);

    // Claim prize button
    claimPrizeBtn.addEventListener('click', claimPrize);
    
    // Check if Web3 is injected
    if (typeof window.ethereum !== 'undefined' || typeof window.web3 !== 'undefined') {
        console.log('Web3 detected!');
        // Set up event listeners for account changes
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', function (accounts) {
                if (accounts.length > 0) {
                    userAccount = accounts[0];
                    walletAddressEl.textContent = `Connected: ${userAccount.substring(0, 6)}...${userAccount.substring(38)}`;
                } else {
                    // User disconnected their wallet
                    resetWalletConnection();
                }
            });
            
            window.ethereum.on('chainChanged', function () {
                window.location.reload();
            });
        }
    } else {
        console.log('No Web3 detected. Fallback to WalletConnect');
    }
});

// Function to reset wallet connection
function resetWalletConnection() {
    userAccount = null;
    web3 = null;
    contract = null;
    provider = null;
    
    // Reset UI
    walletAddressEl.textContent = '';
    connectWalletBtn.textContent = 'Connect Wallet';
    connectWalletBtn.disabled = false;
    bettingSection.style.display = 'none';
}

// Base Sepolia network configuration
const baseSepoliaConfig = {
    chainId: '0x14a34', // 84532 in hex
    chainName: 'Base Sepolia Testnet',
    nativeCurrency: {
        name: 'ETH',
        symbol: 'ETH',
        decimals: 18
    },
    rpcUrls: ['https://sepolia.base.org'],
    blockExplorerUrls: ['https://sepolia.basescan.org']
};

// Function to add Base Sepolia network to MetaMask
async function addBaseSepoliaNetwork() {
    try {
        await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [baseSepoliaConfig]
        });
        console.log('Base Sepolia network added successfully');
    } catch (error) {
        console.error('Error adding Base Sepolia network:', error);
    }
}

// Function to switch to Base Sepolia network
async function switchToBaseSepolia() {
    try {
        await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: baseSepoliaConfig.chainId }]
        });
        console.log('Switched to Base Sepolia network');
        return true;
    } catch (error) {
        // If the network is not added yet, add it
        if (error.code === 4902) {
            await addBaseSepoliaNetwork();
            return await switchToBaseSepolia();
        }
        console.error('Error switching to Base Sepolia network:', error);
        return false;
    }
}

// Connect wallet function
async function connectWallet() {
    try {
        // Check if MetaMask is installed
        if (window.ethereum) {
            // Use MetaMask provider
            provider = window.ethereum;
            web3 = new Web3(provider);
            
            // Request account access
            const accounts = await provider.request({ method: 'eth_requestAccounts' });
            userAccount = accounts[0];
            
            // Switch to Base Sepolia network
            const switched = await switchToBaseSepolia();
            if (!switched) {
                alert('Please switch to Base Sepolia network to use this application');
                return;
            }
            
            // Initialize contract
            contract = new web3.eth.Contract(contractABI, contractAddress);
            
            // Update UI
            walletAddressEl.textContent = `Connected: ${userAccount.substring(0, 6)}...${userAccount.substring(38)}`;
            connectWalletBtn.textContent = 'Wallet Connected';
            connectWalletBtn.disabled = true;
            bettingSection.style.display = 'block';
            
            // Load user data
            await loadUserData();
        } else {
            // If MetaMask is not available, use WalletConnect
            try {
                provider = new WalletConnectProvider.default({
                    rpc: {
                        84532: 'https://sepolia.base.org'
                    },
                    chainId: 84532,
                    bridge: 'https://bridge.walletconnect.org'
                });
                
                // Enable session (connect)
                await provider.enable();
                
                web3 = new Web3(provider);
                const accounts = await web3.eth.getAccounts();
                userAccount = accounts[0];
                
                // Subscribe to accounts change
                provider.on("accountsChanged", (accounts) => {
                    userAccount = accounts[0];
                    console.log("Account changed:", userAccount);
                });
            } catch (error) {
                console.error("WalletConnect error:", error);
                alert("Failed to connect with WalletConnect. Please try again or use MetaMask.");
                return;
            }
            
            // Initialize contract
            contract = new web3.eth.Contract(contractABI, contractAddress);
            
            // Update UI
            walletAddressEl.textContent = `Connected: ${userAccount.substring(0, 6)}...${userAccount.substring(38)}`;
            connectWalletBtn.textContent = 'Wallet Connected';
            connectWalletBtn.disabled = true;
            bettingSection.style.display = 'block';
            
            // Load user data
            await loadUserData();
        }
    } catch (error) {
        console.error("Error connecting wallet:", error);
        alert("Failed to connect wallet. Please try again.");
    }
}

// Load user data
async function loadUserData() {
    try {
        // Get current round
        const currentRound = await contract.methods.currentRoundId().call();
        currentRoundEl.textContent = currentRound;
        
        // Get user balance
        const balance = await web3.eth.getBalance(userAccount);
        userBalanceEl.textContent = `${web3.utils.fromWei(balance, 'ether')} ETH`;
        
        // Get user bets
        await loadUserBets();
    } catch (error) {
        console.error("Error loading user data:", error);
    }
}

// Load user bets
async function loadUserBets() {
    try {
        const betIds = await contract.methods.getUserBets(userAccount).call();
        
        if (betIds.length === 0) {
            userBetsEl.innerHTML = '<p class="text-center text-muted">No bets placed yet</p>';
            return;
        }
        
        let betsHTML = '';
        
        for (let i = 0; i < betIds.length; i++) {
            const betId = betIds[i];
            const roundId = Math.floor(betId / 1000) + 1; // This is a simplification, adjust based on your contract logic
            const bets = await contract.methods.getRoundBets(roundId).call();
            
            // Find the user's bet in this round
            const userBet = bets.find(bet => bet.bettor.toLowerCase() === userAccount.toLowerCase());
            
            if (userBet) {
                const isRoundFinalized = await contract.methods.roundFinalized(roundId).call();
                const betAmount = web3.utils.fromWei(userBet.amount, 'ether');
                
                let status = 'Pending';
                let statusClass = 'warning';
                
                if (isRoundFinalized) {
                    const actualSpeed = await contract.methods.roundResults(roundId).call();
                    const predictedSpeed = userBet.predictedSpeed;
                    const marginOfError = await contract.methods.MARGIN_OF_ERROR().call();
                    
                    const isWinner = (
                        predictedSpeed >= actualSpeed - marginOfError &&
                        predictedSpeed <= actualSpeed + marginOfError
                    );
                    
                    if (isWinner) {
                        status = userBet.claimed ? 'Claimed' : 'Winner! Claim Prize';
                        statusClass = userBet.claimed ? 'success' : 'primary';
                    } else {
                        status = 'Lost';
                        statusClass = 'danger';
                    }
                }
                
                betsHTML += `
                    <div class="list-group-item">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <h5>Round #${roundId}</h5>
                                <p class="mb-1">Predicted: ${userBet.predictedSpeed} Mbps</p>
                                <p class="mb-1">Amount: ${betAmount} ETH</p>
                            </div>
                            <span class="badge bg-${statusClass}">${status}</span>
                        </div>
                        ${status === 'Winner! Claim Prize' ? 
                            `<button class="btn btn-sm btn-primary mt-2 claim-btn" data-round="${roundId}" data-index="${i}">Claim Prize</button>` : 
                            ''}
                    </div>
                `;
            }
        }
        
        userBetsEl.innerHTML = betsHTML;
        
        // Add event listeners to claim buttons
        const claimButtons = document.querySelectorAll('.claim-btn');
        claimButtons.forEach(button => {
            button.addEventListener('click', () => {
                const roundId = button.getAttribute('data-round');
                const betIndex = button.getAttribute('data-index');
                claimPrize(roundId, betIndex);
            });
        });
    } catch (error) {
        console.error("Error loading user bets:", error);
    }
}

// Place bet function
async function placeBet() {
    try {
        const predictedSpeed = parseInt(speedPredictionEl.value);
        const betAmount = betAmountEl.value;
        
        if (isNaN(predictedSpeed) || predictedSpeed < 0 || predictedSpeed > 25) {
            alert("Please enter a valid speed prediction between 0 and 25 Mbps.");
            return;
        }
        
        if (isNaN(betAmount) || betAmount <= 0) {
            alert("Please enter a valid bet amount.");
            return;
        }
        
        // Convert ETH to Wei
        const betAmountWei = web3.utils.toWei(betAmount, 'ether');
        
        // Place bet transaction
        await contract.methods.placeBet(predictedSpeed).send({
            from: userAccount,
            value: betAmountWei
        });
        
        // For demo purposes, simulate the result immediately
        simulateResult(predictedSpeed);
        
        // Reload user data
        await loadUserData();
    } catch (error) {
        console.error("Error placing bet:", error);
        alert("Failed to place bet. Please try again.");
    }
}

// Simulate result (for demo purposes)
function simulateResult(predictedSpeed) {
    // Generate random speed between 0 and 25
    const actualSpeed = Math.floor(Math.random() * 26);
    
    // Check if the bet is within the margin of error (2 Mbps)
    const isWinner = (
        predictedSpeed >= actualSpeed - 2 &&
        predictedSpeed <= actualSpeed + 2
    );
    
    // Update modal
    actualSpeedEl.textContent = `${actualSpeed} Mbps`;
    
    if (isWinner) {
        resultMessageEl.innerHTML = `
            <div class="alert alert-success mt-3">
                <h4>Congratulations!</h4>
                <p>Your prediction was within 2 Mbps of the actual speed. You won!</p>
            </div>
        `;
        claimPrizeBtn.style.display = 'block';
    } else {
        resultMessageEl.innerHTML = `
            <div class="alert alert-danger mt-3">
                <h4>Sorry!</h4>
                <p>Your prediction was not within 2 Mbps of the actual speed. Better luck next time!</p>
            </div>
        `;
        claimPrizeBtn.style.display = 'none';
    }
    
    // Show modal
    resultModal.show();
}

// Claim prize function
async function claimPrize(roundId, betIndex) {
    try {
        await contract.methods.claimPrize(roundId, betIndex).send({
            from: userAccount
        });
        
        alert("Prize claimed successfully!");
        
        // Reload user data
        await loadUserData();
    } catch (error) {
        console.error("Error claiming prize:", error);
        alert("Failed to claim prize. Please try again.");
    }
}