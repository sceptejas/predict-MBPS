// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract TrainCardSFT is ERC1155, Ownable {
    
    struct Card {
        uint256 trainId;
        string stationName;
        uint8 level; // 1-6
        string imageUri;
        bool isActive;
    }
    
    mapping(uint256 => Card) public cards;
    uint256 public nextTokenId;
    
    constructor() ERC1155("") Ownable(msg.sender) {}
    
    function createCard(uint256 trainId, string memory stationName, uint8 level, string memory imageUri) external onlyOwner returns (uint256) {
        require(level >= 1 && level <= 6, "Invalid level");
        cards[nextTokenId] = Card(trainId, stationName, level, imageUri, true);
        return nextTokenId++;
    }
    
    function mint(address to, uint256[] memory tokenIds, uint256[] memory amounts) external{
        _mintBatch(to, tokenIds, amounts, "");
    }
}