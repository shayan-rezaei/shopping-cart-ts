import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import DetailsProduct from "./pages/DetailsProduct";
import Cart from "./pages/Cart";

const App = () => {
  const queryClient = new QueryClient();

  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:id" element={<DetailsProduct />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </QueryClientProvider>
    </div>
  );
};

export default App;
