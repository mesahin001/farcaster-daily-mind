// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

/**
 * @title MindBadge
 * @dev Soulbound NFT badges for Daily Mind achievements
 * Badge types: 7-day, 30-day, 100-day streaks
 */
contract MindBadge is ERC721, ERC721URIStorage, Ownable {
    using Strings for uint256;
    
    uint256 private _tokenIdCounter;
    
    // Badge type enum
    enum BadgeType {
        STREAK_7,   // 7-day streak
        STREAK_30,  // 30-day streak
        STREAK_100, // 100-day streak
        CHALLENGES_10,  // 10 challenges completed
        CHALLENGES_50,  // 50 challenges completed
        CHALLENGES_100, // 100 challenges completed
        PERFECT_WEEK,   // 7 perfect answers in a row
        EARLY_ADOPTER,  // First 1000 users
        REFERRAL_5,     // 5 referrals
        REFERRAL_10     // 10 referrals
    }
    
    // Mapping from token ID to badge type
    mapping(uint256 => BadgeType) public tokenBadgeType;
    
    // Mapping from user to badge type to token ID
    mapping(address => mapping(BadgeType => uint256)) public userBadges;
    
    // Mapping to track authorized minters (backend wallets)
    mapping(address => bool) public authorizedMinters;
    
    // Base URI for metadata
    string private _baseTokenURI;
    
    event BadgeMinted(address indexed user, uint256 tokenId, BadgeType badgeType);
    event MinterAdded(address indexed minter);
    event MinterRemoved(address indexed minter);
    event BaseURIUpdated(string newBaseURI);
    
    constructor(address initialOwner) ERC721("Mind Badge", "MBADGE") Ownable(initialOwner) {
        _baseTokenURI = "https://dailymind.xyz/metadata/";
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
     * @dev Mint badge to user
     * @param to Address to receive badge
     * @param badgeType Type of badge to mint
     */
    function mintBadge(address to, BadgeType badgeType) external onlyMinter returns (uint256) {
        require(userBadges[to][badgeType] == 0, "Badge already owned");
        
        _tokenIdCounter++;
        uint256 tokenId = _tokenIdCounter;
        
        _safeMint(to, tokenId);
        tokenBadgeType[tokenId] = badgeType;
        userBadges[to][badgeType] = tokenId;
        
        emit BadgeMinted(to, tokenId, badgeType);
        return tokenId;
    }
    
    /**
     * @dev Check if user has a specific badge
     * @param user Address to check
     * @param badgeType Badge type to check
     */
    function hasBadge(address user, BadgeType badgeType) external view returns (bool) {
        return userBadges[user][badgeType] != 0;
    }
    
    /**
     * @dev Get all badges owned by user
     * @param user Address to check
     */
    function getUserBadges(address user) external view returns (BadgeType[] memory) {
        uint256 count = 0;
        
        // Count badges
        for (uint256 i = 0; i < 10; i++) {
            if (userBadges[user][BadgeType(i)] != 0) {
                count++;
            }
        }
        
        // Collect badges
        BadgeType[] memory badges = new BadgeType[](count);
        uint256 index = 0;
        for (uint256 i = 0; i < 10; i++) {
            if (userBadges[user][BadgeType(i)] != 0) {
                badges[index] = BadgeType(i);
                index++;
            }
        }
        
        return badges;
    }
    
    /**
     * @dev Get badge metadata name
     * @param badgeType Badge type
     */
    function getBadgeName(BadgeType badgeType) public pure returns (string memory) {
        if (badgeType == BadgeType.STREAK_7) return "7-Day Warrior";
        if (badgeType == BadgeType.STREAK_30) return "30-Day Master";
        if (badgeType == BadgeType.STREAK_100) return "100-Day Champion";
        if (badgeType == BadgeType.CHALLENGES_10) return "Challenge Novice";
        if (badgeType == BadgeType.CHALLENGES_50) return "Challenge Expert";
        if (badgeType == BadgeType.CHALLENGES_100) return "Challenge Legend";
        if (badgeType == BadgeType.PERFECT_WEEK) return "Perfect Week";
        if (badgeType == BadgeType.EARLY_ADOPTER) return "Early Adopter";
        if (badgeType == BadgeType.REFERRAL_5) return "Social Butterfly";
        if (badgeType == BadgeType.REFERRAL_10) return "Community Leader";
        return "Unknown Badge";
    }
    
    /**
     * @dev Override tokenURI to return metadata
     */
    function tokenURI(uint256 tokenId) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        require(ownerOf(tokenId) != address(0), "Token does not exist");
        BadgeType badgeType = tokenBadgeType[tokenId];
        return string(abi.encodePacked(_baseTokenURI, uint256(badgeType).toString(), ".json"));
    }
    
    /**
     * @dev Set base URI for metadata
     * @param newBaseURI New base URI
     */
    function setBaseURI(string memory newBaseURI) external onlyOwner {
        _baseTokenURI = newBaseURI;
        emit BaseURIUpdated(newBaseURI);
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
     * @dev Override transfer to make badges soulbound (non-transferable)
     */
    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        address from = _ownerOf(tokenId);
        if (from != address(0) && to != address(0)) {
            revert("Soulbound: Transfer not allowed");
        }
        return super._update(to, tokenId, auth);
    }
    
    /**
     * @dev The following functions are overrides required by Solidity
     */
    function supportsInterface(bytes4 interfaceId) public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
