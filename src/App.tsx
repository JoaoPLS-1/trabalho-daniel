import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BankProvider } from "./contexts/BankContext";
import ModeSelection from "./pages/ModeSelection";
import Acessibilidade from "./pages/Acessibilidade";
import Exploracao from "./pages/Exploracao";
import Transferencia from "./pages/Transferencia";
import PagarConta from "./pages/PagarConta";
import Extrato from "./pages/Extrato";
import Atendente from "./pages/Atendente";
import Depositar from "./pages/Depositar";
import Investir from "./pages/Investir";
import Auxilios from "./pages/Auxilios";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BankProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<ModeSelection />} />
            <Route path="/acessibilidade" element={<Acessibilidade />} />
            <Route path="/exploracao" element={<Exploracao />} />
            <Route path="/transferencia" element={<Transferencia />} />
            <Route path="/pagar-conta" element={<PagarConta />} />
            <Route path="/extrato" element={<Extrato />} />
            <Route path="/atendente" element={<Atendente />} />
            <Route path="/depositar" element={<Depositar />} />
            <Route path="/investir" element={<Investir />} />
            <Route path="/auxilios" element={<Auxilios />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </BankProvider>
  </QueryClientProvider>
);

export default App;
