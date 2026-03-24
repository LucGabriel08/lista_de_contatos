import { Provider } from "react-redux";
import { store } from "./store/store";
import Cadastro from "./pages/Cadastro";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GlobalStyle from "./styles";
import EditarContato from "./containers/EditarContato";

function App() {
  return (
    <Provider store={store}>
      <GlobalStyle />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/novo" element={<Cadastro />} />
          <Route path="/editar/:id" element={<EditarContato />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
