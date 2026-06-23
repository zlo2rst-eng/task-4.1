import { useState, useEffect } from "react";
import { ethers } from "ethers";

// Задание 2: собственный компонент для взаимодействия с ERC20-смарт-контрактом.
// Используем верифицированный токен ChainLink (LINK) в тестовой сети Sepolia.
const tokenAddress = "0x779877A7B0D9E8603169DdbD7836e478b4624789";

// Стандартный набор read-only методов ERC20.
const erc20Abi = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address account) view returns (uint256)"
];

function TokenReader({ provider }) {
  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [decimals, setDecimals] = useState(0);
  const [totalSupply, setTotalSupply] = useState("");
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("");

  // При загрузке читаем общие данные токена.
  useEffect(() => {
    async function loadTokenInfo() {
      const contract = new ethers.Contract(tokenAddress, erc20Abi, provider);
      const name = await contract.name();
      const symbol = await contract.symbol();
      const decimals = await contract.decimals();
      const supply = await contract.totalSupply();

      setName(name);
      setSymbol(symbol);
      setDecimals(Number(decimals));
      // Форматируем supply с учётом decimals в человекочитаемый вид.
      setTotalSupply(ethers.formatUnits(supply, decimals));
    }
    loadTokenInfo();
  }, []);

  // По введённому адресу читаем баланс токена.
  async function onChange(evt) {
    const address = evt.target.value;
    setAddress(address);
    try {
      const contract = new ethers.Contract(tokenAddress, erc20Abi, provider);
      const raw = await contract.balanceOf(address);
      setBalance(ethers.formatUnits(raw, decimals));
    } catch (err) {
      console.log(err);
      setBalance("");
    }
  }

  return (
    <div className="container">
      <h1>ERC20 Token Reader</h1>
      <div className="block-details">
        <p>Name: {name}</p>
        <p>Symbol: {symbol}</p>
        <p>Decimals: {decimals}</p>
        <p>Total supply: {totalSupply} {symbol}</p>
      </div>
      <label>
        Address:
        <input placeholder="Type any address" value={address} onChange={onChange}></input>
      </label>
      <div className="balance">Balance: {balance} {symbol}</div>
    </div>
  );
}

export default TokenReader;
