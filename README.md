# Speedrun Ethereum

Bài làm challenge 0 đến 5 trên https://speedrunethereum.com.

| # | Challenge | Contract chính |
|---|---|---|
| 0 | [Tokenization](challenge-tokenization) | `YourCollectible.sol` |
| 1 | [Crowdfunding](challenge-crowdfunding) | `CrowdFund.sol` |
| 2 | [Token Vendor](challenge-token-vendor) | `YourToken.sol`, `Vendor.sol` |
| 3 | [Dice Game](challenge-dice-game) | `RiggedRoll.sol` |
| 4 | [Build a DEX](challenge-dex) | `DEX.sol` |
| 5 | [Oracles](challenge-oracles) | `WhitelistOracle.sol`, `StakingOracle.sol`, `OptimisticOracle.sol` |

Contract nằm trong `packages/hardhat/contracts` của mỗi challenge.

Demo của nhóm (sandwich attack và slippage limit) nằm trong `challenge-dex`:
`contracts/demo/ProtectedDEX.sol` và `test/SandwichDemo.ts`.

## Chạy

Cần Node >= 22.13 và Yarn.

```sh
cd challenge-dex        # hoặc challenge khác
yarn install
yarn test               # chạy test
yarn test --grep "Demo" # chỉ chạy demo của nhóm (challenge-dex)

yarn chain              # terminal 1: blockchain cục bộ
yarn deploy             # terminal 2: deploy contract
yarn start              # terminal 3: http://localhost:3000
```
