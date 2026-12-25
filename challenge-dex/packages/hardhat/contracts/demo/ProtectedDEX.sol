// SPDX-License-Identifier: MIT
pragma solidity 0.8.20;

import "../DEX.sol";

// Group demo: the challenge DEX plus a swap with a minimum output.
contract ProtectedDEX is DEX {
    error SlippageExceeded(uint256 output, uint256 minOutput);

    constructor(address tokenAddr) DEX(tokenAddr) {}

    // Cancels the swap if the price moved too far against the user.
    function ethToTokenMin(uint256 minTokens) external payable returns (uint256 tokenOutput) {
        tokenOutput = ethToToken();
        if (tokenOutput < minTokens) revert SlippageExceeded(tokenOutput, minTokens);
    }
}
