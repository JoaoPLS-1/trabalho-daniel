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

const depositSchema = z.object({
  amount: z.number().min(0.01, "Valor mínimo é R$ 0,01").max(100000, "Valor máximo é R$ 100.000,00"),
});

const Depositar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromMode = location.state?.from || "/acessibilidade";
  const { balance, addTransaction } = useBank();
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = depositSchema.parse({
        amount: parseFloat(amount),
      });

      addTransaction({
        type: "credit",
        category: "Depósito",
        description: "Depósito em conta",
        amount: data.amount,
      });

      toast({
        title: "Depósito realizado!",
        description: `R$ ${data.amount.toFixed(2)} adicionado à sua conta`,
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
            Depositar Dinheiro
          </h1>
          <p className="text-muted-foreground mb-6">
            Saldo atual: R$ {balance.toFixed(2)}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-lg">
                Valor do depósito
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.01"
                min="0.01"
                max="100000"
                className="text-lg p-6"
                required
              />
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                O valor será creditado imediatamente em sua conta
              </p>
            </div>

            <Button
              type="submit"
              className="w-full text-lg py-6"
              size="lg"
              disabled={loading}
            >
              {loading ? "Processando..." : "Confirmar Depósito"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Depositar;
