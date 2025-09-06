import React, { useState, useEffect } from "react";
import { currencyConverter } from "../API/api";
import axios from "axios";

const CurrencyConverter = () => {
  const [fromCurrency, setFromCurrency] = useState("USD"); //aount to convert
  const [toCurrency, setToCurrency] = useState("INR"); // base curency
  const [amount, setAmount] = useState(1); //target currency
  const [covertedAmount, setConvertedAmount] = useState(null); // converted amount as you want
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Loading state

  const handleConvert = async () => {
    if (!amount || isNaN(amount)) {
      setError("Please enter a valid amount.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
      );
      setConvertedAmount(response.data.rates[toCurrency]);
    } catch (error) {
      console.error("Error fetching exchange rate:", error);
      setError("Failed to fetch exchange rate. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
      <button onClick={handleConvert} disabled={loading}>
        {loading ? "Coverting.." : "Convert"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {covertedAmount && (
        <div>
          <h2>
            {amount}
            {fromCurrency} ={covertedAmount.toFixed(2)}
            {toCurrency}
          </h2>
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;
