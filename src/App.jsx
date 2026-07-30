import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./lib/store";
import './App.css'
import Product from "./components/product";
import CreateNewProduct from "./components/createNew";

function App() {
  return (
    <Provider store={store}>
      <CreateNewProduct />
      <Product />
    </Provider>
  )
}

export default App;
