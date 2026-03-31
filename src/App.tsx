import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WalletProvider } from "@/context/WalletContext";
import Index from "./pages/Index";
import Health from "./pages/Health";
import EligibilityCheck from "./pages/EligibilityCheck";
import VoucherUse from "./pages/VoucherUse";
import Vouchers from "./pages/Vouchers";
import Outcome from "./pages/Outcome";
import Pay from "./pages/Pay";
import ReimbursePay from "./pages/ReimbursePay";
import NotFound from "./pages/NotFound";
import SelectiveDisclosure from "./pages/SelectiveDisclosure";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <WalletProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/health" element={<Health />} />
            <Route path="/selective-disclosure" element={<SelectiveDisclosure />} />
            <Route path="/eligibility-check" element={<EligibilityCheck />} />
            <Route path="/voucher-use" element={<VoucherUse />} />
            <Route path="/voucher-use/:voucherId" element={<VoucherUse />} />
            <Route path="/vouchers" element={<Vouchers />} />
            <Route path="/outcome" element={<Outcome />} />
            <Route path="/pay" element={<Pay />} />
            <Route path="/reimburse" element={<ReimbursePay />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </WalletProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
