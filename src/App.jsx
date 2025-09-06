import React from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import TaskList from "./TaskList";
import Converter from "./CurrencyConverter/Converter";
import CurrencyConverter from "./CurrencyConverterClick/CurrencyConverter";

const App = () => {
  return (
    <>
      <Provider store={store}>
        <TaskList />
      </Provider>
      {/* <Converter /> */}
      {/* <CurrencyConverter /> */}
    </>
  );
};

export default App;
