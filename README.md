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

## Bản chạy trên Sepolia

| # | Web | Contract |
|---|---|---|
| 0 | https://speedrun-tokenization-eight.vercel.app | [YourCollectible](https://sepolia.etherscan.io/address/0x5c01839af63d7d2bd93dc1949f6bdebf6238ac89) |
| 1 | https://speedrun-crowdfunding-livid.vercel.app | [CrowdFund](https://sepolia.etherscan.io/address/0x5b205e9b57e98383919c88d43c78fd935f0d0bbe) |
| 2 | https://speedrun-token-vendor-opal.vercel.app | [Vendor](https://sepolia.etherscan.io/address/0x465e2df5ec6737239611e50a194e74cfa9cd96fc) |
| 3 | https://speedrun-dice-game-nine.vercel.app | [RiggedRoll](https://sepolia.etherscan.io/address/0x0f91366155bdf3c7643d6c692e9d47a5d985df12) |
| 4 | https://speedrun-dex-beta.vercel.app | [DEX](https://sepolia.etherscan.io/address/0xa7a76558b14ba206ec23ad1cbf69acf30d527007) |
| 5 | https://speedrun-oracles-three.vercel.app | [OptimisticOracle](https://sepolia.etherscan.io/address/0x1a21532ab0658b410816dec04c655dc2dd70bcc0) |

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
