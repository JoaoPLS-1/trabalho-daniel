import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useBank } from "@/contexts/BankContext";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";
import logo from "@/assets/logo.png";

const paymentSchema = z.object({
  barcode: z.string().min(47, "Código de barras inválido").max(48),
  amount: z.number().min(0.01, "Valor mínimo é R$ 0,01"),
});

const PagarConta = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromMode = location.state?.from || "/acessibilidade";
  const { balance, addTransaction } = useBank();
  const [barcode, setBarcode] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = paymentSchema.parse({
        barcode: barcode.replace(/\s/g, ""),
        amount: parseFloat(amount),
      });

      if (data.amount > balance) {
        toast({
          title: "Saldo insuficiente",
          description: "Você não possui saldo suficiente para este pagamento",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      addTransaction({
        type: "debit",
        category: "Conta",
        description: description || "Pagamento de conta",
        amount: data.amount,
      });

      toast({
        title: "Pagamento realizado!",
        description: `R$ ${data.amount.toFixed(2)} pago com sucesso`,
      });

      setTimeout(() => {
        navigate(fromMode);
      }, 1500);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Erro na validação",
          description: error.errors[0].message,
          variant: "destructive",
        });
      }
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => navigate(fromMode)}
            className="gap-2"
            size="lg"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </Button>
          <img src={logo} alt="Logo" className="w-16 h-16" />
        </div>

        <Card className="p-6 md:p-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Pagar Conta
          </h1>
          <p className="text-muted-foreground mb-6">
            Saldo disponível: R$ {balance.toFixed(2)}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="barcode" className="text-lg">
                Código de barras
              </Label>
              <Input
                id="barcode"
                placeholder="00000.00000 00000.000000 00000.000000 0 00000000000000"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                maxLength={54}
                className="text-lg p-6"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount" className="text-lg">
                Valor
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.01"
                min="0.01"
                className="text-lg p-6"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-lg">
                Descrição (opcional)
              </Label>
              <Input
                id="description"
                placeholder="Ex: Conta de luz"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={200}
                className="text-lg p-6"
              />
            </div>

            <Button
              type="submit"
              className="w-full text-lg py-6"
              size="lg"
              disabled={loading}
            >
              {loading ? "Processando..." : "Confirmar Pagamento"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default PagarConta;
