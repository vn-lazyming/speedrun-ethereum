import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const { deployer } = env.namedAccounts;
    const diceGame = env.get("DiceGame");

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGame.address],
    });

    // Give the wallet used in the frontend the right to call withdraw().
    // Set FRONTEND_ADDRESS in packages/hardhat/.env, otherwise the deployer stays the owner.
    const frontendAddress = process.env.FRONTEND_ADDRESS as `0x${string}` | undefined;
    if (frontendAddress) {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: [frontendAddress],
        account: deployer,
      });
    }
  },
  { tags: ["RiggedRoll"] },
);
