import React, { useState, useEffect } from "react";
import { currencyConverter } from "../API/api";
import axios from "axios";

const Converter = () => {
  const [fromCurrency, setFromCurrency] = useState("USD"); //aount to convert
  const [toCurrency, setToCurrency] = useState("INR"); // base curency
  const [amount, setAmount] = useState(1); //target currency
  const [covertedAmount, setConvertedAmount] = useState(null); // converted amount as you want
  const [exchangeRate, setExchangeRate] = useState(null);
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Loading state

  const fetchExchangeRate = async () => {
    try {
      const response = await axios.get(
        `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
      );
      setExchangeRate(response.data.rates[toCurrency]);
    } catch (error) {
      console.error("Error fetching exchange rate:", error);
    }
  };
  useEffect(() => {
    fetchExchangeRate();
  }, [fromCurrency, toCurrency]);

  useEffect(() => {
    if (exchangeRate !== null) {
      setConvertedAmount((amount * exchangeRate).toFixed(2));
    }
  });
  return (
    <div className="currency-converter">
      <h1>Currency Converter</h1>
      <div>
        <label>
          Amount:
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          From Currency:
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="INR">INR</option>
            {/* Add more currencies as needed */}
          </select>
        </label>
      </div>
      <div>
        <label>
          To Currency:
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="INR">INR</option>
            {/* Add more currencies as needed */}
          </select>
        </label>
      </div>

      <div>
        <h2>Converted Amount: {covertedAmount}</h2>
      </div>
    </div>
  );
};

export default Converter;
