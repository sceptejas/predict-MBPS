// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title InternetSpeedBet
 * @dev A contract for betting on internet speed results
 */
contract InternetSpeedBet is Ownable, ReentrancyGuard {
    // Struct to store bet information
    struct Bet {
        address bettor;
        uint256 amount;
        uint256 predictedSpeed;
        bool claimed;
    }

    // Events
    event BetPlaced(address indexed bettor, uint256 betId, uint256 amount, uint256 predictedSpeed);
    event ResultSet(uint256 roundId, uint256 actualSpeed);
    event PrizeClaimed(address indexed bettor, uint256 betId, uint256 amount);
    
    // State variables
    uint256 public currentRoundId;
    uint256 public betIdCounter;
    uint256 public betFee; // Fee percentage (in basis points, 100 = 1%)
    uint256 public constant MARGIN_OF_ERROR = 2; // 2 Mbps margin of error
    uint256 public constant MAX_SPEED = 25; // Maximum speed in Mbps
    
    // Mappings
    mapping(uint256 => uint256) public roundResults; // roundId => actual speed
    mapping(uint256 => bool) public roundFinalized;
    mapping(uint256 => Bet[]) public roundBets; // roundId => bets
    mapping(address => uint256[]) public userBets; // user address => betIds
    
    constructor() Ownable(msg.sender) {
        betFee = 500; // 5% fee
        currentRoundId = 1;
    }
    
    /**
     * @dev Place a bet on the internet speed
     * @param predictedSpeed The predicted internet speed in Mbps
     */
    function placeBet(uint256 predictedSpeed) external payable nonReentrant {
        require(msg.value > 0, "Bet amount must be greater than 0");
        require(predictedSpeed <= MAX_SPEED, "Predicted speed exceeds maximum");
        require(!roundFinalized[currentRoundId], "Round already finalized");
        
        // Create new bet
        Bet memory newBet = Bet({
            bettor: msg.sender,
            amount: msg.value,
            predictedSpeed: predictedSpeed,
            claimed: false
        });
        
        // Store bet
        roundBets[currentRoundId].push(newBet);
        userBets[msg.sender].push(betIdCounter);
        
        emit BetPlaced(msg.sender, betIdCounter, msg.value, predictedSpeed);
        betIdCounter++;
    }
    
    /**
     * @dev Set the actual internet speed for the current round (owner only)
     * @param actualSpeed The actual internet speed in Mbps
     */
    function setRoundResult(uint256 actualSpeed) external onlyOwner {
        require(!roundFinalized[currentRoundId], "Round already finalized");
        require(actualSpeed <= MAX_SPEED, "Actual speed exceeds maximum");
        
        roundResults[currentRoundId] = actualSpeed;
        roundFinalized[currentRoundId] = true;
        
        emit ResultSet(currentRoundId, actualSpeed);
        
        // Start new round
        currentRoundId++;
    }
    
    /**
     * @dev Generate a random internet speed (for demo purposes)
     * @return A random speed between 0 and MAX_SPEED
     */
    function generateRandomSpeed() public view returns (uint256) {
        return uint256(keccak256(abi.encodePacked(block.timestamp, block.prevrandao, msg.sender))) % (MAX_SPEED + 1);
    }
    
    /**
     * @dev Claim prize for a winning bet
     * @param roundId The round ID
     * @param betIndex The index of the bet in the round
     */
    function claimPrize(uint256 roundId, uint256 betIndex) external nonReentrant {
        require(roundFinalized[roundId], "Round not finalized yet");
        require(betIndex < roundBets[roundId].length, "Invalid bet index");
        
        Bet storage bet = roundBets[roundId][betIndex];
        require(bet.bettor == msg.sender, "Not the bettor");
        require(!bet.claimed, "Prize already claimed");
        
        uint256 actualSpeed = roundResults[roundId];
        
        // Check if the bet is within the margin of error
        bool isWinner = (
            bet.predictedSpeed >= actualSpeed - MARGIN_OF_ERROR &&
            bet.predictedSpeed <= actualSpeed + MARGIN_OF_ERROR
        );
        
        require(isWinner, "Not a winning bet");
        
        // Mark as claimed
        bet.claimed = true;
        
        // Calculate prize (original bet minus fee)
        uint256 fee = (bet.amount * betFee) / 10000;
        uint256 prize = bet.amount - fee;
        
        // Transfer prize
        (bool success, ) = payable(msg.sender).call{value: prize}("");
        require(success, "Transfer failed");
        
        emit PrizeClaimed(msg.sender, betIndex, prize);
    }
    
    /**
     * @dev Get all bets for a specific round
     * @param roundId The round ID
     * @return Array of bets for the round
     */
    function getRoundBets(uint256 roundId) external view returns (Bet[] memory) {
        return roundBets[roundId];
    }
    
    /**
     * @dev Get all bet IDs for a user
     * @param user The user address
     * @return Array of bet IDs
     */
    function getUserBets(address user) external view returns (uint256[] memory) {
        return userBets[user];
    }
    
    /**
     * @dev Withdraw fees (owner only)
     */
    function withdrawFees() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No fees to withdraw");
        
        (bool success, ) = payable(owner()).call{value: balance}("");
        require(success, "Transfer failed");
    }
    
    /**
     * @dev Update bet fee (owner only)
     * @param newFee New fee percentage in basis points
     */
    function updateBetFee(uint256 newFee) external onlyOwner {
        require(newFee <= 1000, "Fee too high"); // Max 10%
        betFee = newFee;
    }
}