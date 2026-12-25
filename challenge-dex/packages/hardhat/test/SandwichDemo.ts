// Group demo: sandwich attack on the DEX and the slippage limit that stops it.
// Run with: yarn test --grep "Demo"
import { network } from "hardhat";
import { expect } from "chai";

describe("Demo: sandwich attack", function () {
  let ethers: Awaited<ReturnType<typeof network.create>>["ethers"];

  before(async function () {
    ({ ethers } = await network.create());
  });

  const eth = (value: string) => ethers.parseEther(value);
  const show = (value: bigint) => Number(ethers.formatEther(value)).toFixed(4);

  // A pool with 100 ETH and 100 BAL. The victim wants to swap 10 ETH.
  async function deployPool() {
    const [, victim, attacker] = await ethers.getSigners();
    const balloons = await ethers.deployContract("Balloons");
    const dex = await ethers.deployContract("ProtectedDEX", [await balloons.getAddress()]);
    await balloons.approve(await dex.getAddress(), eth("100"));
    await dex.init(eth("100"), { value: eth("100") });
    const quote = await dex.price(eth("10"), eth("100"), eth("100"));
    return { victim, attacker, balloons, dex, quote };
  }

  it("Demo 1: the attacker takes money from an unprotected swap", async function () {
    const { victim, attacker, balloons, dex, quote } = await deployPool();

    // 1. The attacker buys first, which raises the price.
    await dex.connect(attacker).ethToToken({ value: eth("10") });
    // 2. The victim buys at the worse price.
    await dex.connect(victim).ethToToken({ value: eth("10") });
    // 3. The attacker sells everything back.
    const bought = await balloons.balanceOf(attacker.address);
    await balloons.connect(attacker).approve(await dex.getAddress(), bought);
    const poolBefore = await ethers.provider.getBalance(await dex.getAddress());
    await dex.connect(attacker).tokenToEth(bought);
    const poolAfter = await ethers.provider.getBalance(await dex.getAddress());

    const received = await balloons.balanceOf(victim.address);
    const profit = poolBefore - poolAfter - eth("10");
    console.log(`      victim expected ${show(quote)} BAL, received ${show(received)} BAL`);
    console.log(`      attacker profit: ${show(profit)} ETH (gas not counted)`);
    expect(received).to.be.lessThan(quote);
    expect(profit).to.be.greaterThan(0n);
  });

  it("Demo 2: with a 1% slippage limit the attacked swap is cancelled", async function () {
    const { victim, attacker, balloons, dex, quote } = await deployPool();
    const minTokens = (quote * 99n) / 100n;

    await dex.connect(attacker).ethToToken({ value: eth("10") });
    await expect(dex.connect(victim).ethToTokenMin(minTokens, { value: eth("10") })).to.be.revertedWithCustomError(
      dex,
      "SlippageExceeded",
    );
    expect(await balloons.balanceOf(victim.address)).to.equal(0n);
  });

  it("Demo 3: without an attack the protected swap works normally", async function () {
    const { victim, balloons, dex, quote } = await deployPool();
    await dex.connect(victim).ethToTokenMin((quote * 99n) / 100n, { value: eth("10") });
    expect(await balloons.balanceOf(victim.address)).to.equal(quote);
  });
});
