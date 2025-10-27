const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Starting deployment to Base Testnet...\n");

  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);
  console.log("💰 Account balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)), "ETH\n");

  // Deploy DailyMindToken
  console.log("📦 Deploying DailyMindToken...");
  const DailyMindToken = await hre.ethers.getContractFactory("DailyMindToken");
  const token = await DailyMindToken.deploy(deployer.address);
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("✅ DailyMindToken deployed to:", tokenAddress);

  // Deploy MindBadge
  console.log("\n📦 Deploying MindBadge...");
  const MindBadge = await hre.ethers.getContractFactory("MindBadge");
  const badge = await MindBadge.deploy(deployer.address);
  await badge.waitForDeployment();
  const badgeAddress = await badge.getAddress();
  console.log("✅ MindBadge deployed to:", badgeAddress);

  // Get contract details
  const tokenSymbol = await token.symbol();
  const tokenName = await token.name();
  const badgeName = await badge.name();
  const badgeSymbol = await badge.symbol();

  console.log("\n📊 Contract Details:");
  console.log("─────────────────────────────────────────");
  console.log(`Token Name: ${tokenName}`);
  console.log(`Token Symbol: ${tokenSymbol}`);
  console.log(`Token Address: ${tokenAddress}`);
  console.log("");
  console.log(`Badge Name: ${badgeName}`);
  console.log(`Badge Symbol: ${badgeSymbol}`);
  console.log(`Badge Address: ${badgeAddress}`);
  console.log("─────────────────────────────────────────\n");

  // Save deployment info
  const deploymentInfo = {
    network: hre.network.name,
    chainId: (await hre.ethers.provider.getNetwork()).chainId.toString(),
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: {
      DailyMindToken: {
        address: tokenAddress,
        name: tokenName,
        symbol: tokenSymbol,
      },
      MindBadge: {
        address: badgeAddress,
        name: badgeName,
        symbol: badgeSymbol,
      },
    },
  };

  // Create deployments directory if it doesn't exist
  const deploymentsDir = path.join(__dirname, "..", "deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  // Save to JSON file
  const filename = `deployment-${hre.network.name}-${Date.now()}.json`;
  const filepath = path.join(deploymentsDir, filename);
  fs.writeFileSync(filepath, JSON.stringify(deploymentInfo, null, 2));
  console.log("💾 Deployment info saved to:", filepath);

  // Save to environment file
  const envContent = `
# Smart Contract Addresses - ${hre.network.name}
# Deployed on ${new Date().toISOString()}
NEXT_PUBLIC_TOKEN_CONTRACT_ADDRESS=${tokenAddress}
NEXT_PUBLIC_BADGE_CONTRACT_ADDRESS=${badgeAddress}
NEXT_PUBLIC_CHAIN_ID=${(await hre.ethers.provider.getNetwork()).chainId}
`;

  const envFilePath = path.join(__dirname, "..", ".env.contracts");
  fs.writeFileSync(envFilePath, envContent.trim());
  console.log("💾 Contract addresses saved to .env.contracts\n");

  // Verification instructions
  console.log("🔍 To verify contracts on Basescan, run:");
  console.log(`npx hardhat verify --network ${hre.network.name} ${tokenAddress} "${deployer.address}"`);
  console.log(`npx hardhat verify --network ${hre.network.name} ${badgeAddress} "${deployer.address}"`);
  
  console.log("\n✨ Deployment complete!\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
