import axios from "axios";

const api = axios.create({
  baseURL: "https://api.exchangerate-api.com/v4/latest/",
});

//creating a get request function
export const currencyConverter = (fromCurrency, toCurrency, amount) => {
  return api.get(`${fromCurrency}/${toCurrency}/${amount}}}`);
};
