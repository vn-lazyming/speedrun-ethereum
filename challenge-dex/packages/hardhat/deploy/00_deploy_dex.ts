import { parseEther } from "viem";
import { artifacts, deployScript } from "../rocketh/deploy.js";

/**
 * Deploys "Balloons" and "DEX".
 *
 * On localhost, the deployer is a test account that is already funded.
 *
 * To deploy to a live network (e.g. `yarn deploy --network sepolia`), create a deployer account
 * with `yarn generate`, fund it, and check its balance with `yarn account`.
 */
export default deployScript(
  async ({ deploy, execute, name, namedAccounts }) => {
    const { deployer } = namedAccounts;

    const balloons = await deploy("Balloons", {
      account: deployer,
      artifact: artifacts.Balloons,
      args: [],
    });

    const dex = await deploy("DEX", {
      account: deployer,
      artifact: artifacts.DEX,
      args: [balloons.address],
    });

    // Send 10 BAL to the wallet used in the frontend (FRONTEND_ADDRESS in packages/hardhat/.env).
    const frontendAddress = process.env.FRONTEND_ADDRESS as `0x${string}` | undefined;
    if (frontendAddress) {
      await execute(balloons, {
        functionName: "transfer",
        args: [frontendAddress, parseEther("10")],
        account: deployer,
      });
    }

    // Testnet ETH is scarce, so a live pool starts with much less ETH than a local one.
    const isLocal = name === "default" || name === "localhost" || name === "hardhat";
    const initialEth = parseEther(isLocal ? "5" : "0.002");

    console.log("Approving DEX (" + dex.address + ") to take Balloons from main account...");
    await execute(balloons, { functionName: "approve", args: [dex.address, parseEther("5")], account: deployer });
    console.log("INIT exchange...");
    await execute(dex, { functionName: "init", args: [parseEther("5")], value: initialEth, account: deployer });
  },
  // Tags are useful if you have multiple deploy files and only want to run one of them.
  // e.g. yarn deploy --tags DEX
  { tags: ["Balloons", "DEX"] },
);
