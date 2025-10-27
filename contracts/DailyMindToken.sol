// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title DailyMindToken
 * @dev ERC20 token for Daily Mind rewards
 * Symbol: MIND
 * Decimals: 18
 */
contract DailyMindToken is ERC20, ERC20Burnable, Ownable {
    // Maximum supply: 1 billion tokens
    uint256 public constant MAX_SUPPLY = 1_000_000_000 * 10**18;
    
    // Reward rate per challenge (10 MIND tokens)
    uint256 public rewardRate = 10 * 10**18;
    
    // Mapping to track authorized minters (backend wallets)
    mapping(address => bool) public authorizedMinters;
    
    event RewardMinted(address indexed user, uint256 amount, uint256 challengeId);
    event MinterAdded(address indexed minter);
    event MinterRemoved(address indexed minter);
    event RewardRateUpdated(uint256 oldRate, uint256 newRate);
    
    constructor(address initialOwner) ERC20("Daily Mind Token", "MIND") Ownable(initialOwner) {
        // Mint initial supply to owner (10 million for liquidity and rewards pool)
        _mint(initialOwner, 10_000_000 * 10**18);
        
        // Add owner as authorized minter
        authorizedMinters[initialOwner] = true;
    }
    
    /**
     * @dev Modifier to check if caller is authorized minter
     */
    modifier onlyMinter() {
        require(authorizedMinters[msg.sender], "Not authorized minter");
        _;
    }
    
    /**
     * @dev Mint reward tokens to user
     * @param to Address to receive tokens
     * @param amount Amount of tokens to mint
     * @param challengeId ID of the challenge completed
     */
    function mintReward(address to, uint256 amount, uint256 challengeId) external onlyMinter {
        require(totalSupply() + amount <= MAX_SUPPLY, "Max supply exceeded");
        _mint(to, amount);
        emit RewardMinted(to, amount, challengeId);
    }
    
    /**
     * @dev Batch mint rewards to multiple users
     * @param recipients Array of addresses to receive tokens
     * @param amounts Array of amounts to mint
     * @param challengeIds Array of challenge IDs
     */
    function batchMintRewards(
        address[] calldata recipients,
        uint256[] calldata amounts,
        uint256[] calldata challengeIds
    ) external onlyMinter {
        require(
            recipients.length == amounts.length && amounts.length == challengeIds.length,
            "Array lengths mismatch"
        );
        
        for (uint256 i = 0; i < recipients.length; i++) {
            require(totalSupply() + amounts[i] <= MAX_SUPPLY, "Max supply exceeded");
            _mint(recipients[i], amounts[i]);
            emit RewardMinted(recipients[i], amounts[i], challengeIds[i]);
        }
    }
    
    /**
     * @dev Add authorized minter
     * @param minter Address to authorize
     */
    function addMinter(address minter) external onlyOwner {
        require(minter != address(0), "Invalid address");
        authorizedMinters[minter] = true;
        emit MinterAdded(minter);
    }
    
    /**
     * @dev Remove authorized minter
     * @param minter Address to remove
     */
    function removeMinter(address minter) external onlyOwner {
        authorizedMinters[minter] = false;
        emit MinterRemoved(minter);
    }
    
    /**
     * @dev Update reward rate
     * @param newRate New reward rate per challenge
     */
    function updateRewardRate(uint256 newRate) external onlyOwner {
        uint256 oldRate = rewardRate;
        rewardRate = newRate;
        emit RewardRateUpdated(oldRate, newRate);
    }
    
    /**
     * @dev Withdraw any accidentally sent ETH
     */
    function withdrawETH() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}
