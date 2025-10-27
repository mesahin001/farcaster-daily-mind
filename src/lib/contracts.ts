// Smart Contract Configuration for Base Network

export const CONTRACTS = {
  MIND_TOKEN: {
    address: '0x0000000000000000000000000000000000000000', // Replace with deployed contract address
    abi: [
      'function mint(address to, uint256 amount) public',
      'function balanceOf(address account) public view returns (uint256)',
      'function transfer(address to, uint256 amount) public returns (bool)',
      'function symbol() public view returns (string)',
      'function decimals() public view returns (uint8)'
    ]
  },
  MIND_BADGE: {
    address: '0x0000000000000000000000000000000000000000', // Replace with deployed contract address
    abi: [
      'function mint(address to, uint256 tokenId, string memory metadataURI) public',
      'function balanceOf(address owner) public view returns (uint256)',
      'function tokenURI(uint256 tokenId) public view returns (string)',
      'function ownerOf(uint256 tokenId) public view returns (address)'
    ]
  }
};

export const BADGE_REQUIREMENTS = {
  WEEK_WARRIOR: {
    id: 1,
    streakRequired: 7,
    name: '7-Day Warrior',
    description: 'Complete challenges for 7 days straight',
    image: 'https://via.placeholder.com/150?text=7D'
  },
  MONTH_MASTER: {
    id: 2,
    streakRequired: 30,
    name: '30-Day Master',
    description: 'Complete challenges for 30 days straight',
    image: 'https://via.placeholder.com/150?text=30D'
  },
  CENTURY_CHAMPION: {
    id: 3,
    streakRequired: 100,
    name: '100-Day Champion',
    description: 'Complete challenges for 100 days straight',
    image: 'https://via.placeholder.com/150?text=100D'
  }
};
