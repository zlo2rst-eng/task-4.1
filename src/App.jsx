import { ethers } from "ethers";
import './App.css';
import BalanceReader from "./BalanceReader";
import BlockExplorer from "./BlockExplorer";
import VendingMachine from "./VendingMachine";
import TokenReader from "./TokenReader";

// Точка доступа к сети Ethereum (тестовая сеть Sepolia).
const providerUrl = "https://ethereum-sepolia-rpc.publicnode.com";
const provider = new ethers.JsonRpcProvider(providerUrl);

function App() {
  return (
    <>
      <BalanceReader provider={provider} />
      <BlockExplorer provider={provider} />
      <VendingMachine provider={provider} />
      <TokenReader provider={provider} />
    </>
  );
}

export default App;
