import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useBank } from "@/contexts/BankContext";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";
import logo from "@/assets/logo.png";

const investmentSchema = z.object({
  amount: z.number().min(100, "Valor mínimo para investimento é R$ 100,00"),
});

const Investir = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromMode = location.state?.from || "/acessibilidade";
  const { balance, addTransaction } = useBank();
  const [amount, setAmount] = useState("");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const investmentOptions = [
    {
      id: "poupanca",
      name: "Poupança",
      rate: "0,5% ao mês",
      risk: "Baixo",
      description: "Rendimento garantido e seguro",
    },
    {
      id: "cdb",
      name: "CDB",
      rate: "1,2% ao mês",
      risk: "Baixo",
      description: "Certificado de Depósito Bancário",
    },
    {
      id: "fundos",
      name: "Fundos de Investimento",
      rate: "Até 2% ao mês",
      risk: "Médio",
      description: "Diversificação em vários ativos",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!selectedOption) {
        toast({
          title: "Selecione uma opção",
          description: "Escolha um tipo de investimento",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      const data = investmentSchema.parse({
        amount: parseFloat(amount),
      });

      if (data.amount > balance) {
        toast({
          title: "Saldo insuficiente",
          description: "Você não possui saldo suficiente para este investimento",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      const option = investmentOptions.find((opt) => opt.id === selectedOption);

      addTransaction({
        type: "debit",
        category: "Investimento",
        description: `Investimento em ${option?.name}`,
        amount: data.amount,
      });

      toast({
        title: "Investimento realizado!",
        description: `R$ ${data.amount.toFixed(2)} investido em ${option?.name}`,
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
      <div className="max-w-3xl mx-auto space-y-6">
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Investir</h1>
          <p className="text-muted-foreground mb-6">
            Saldo disponível: R$ {balance.toFixed(2)}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <Label className="text-lg">Escolha uma opção de investimento</Label>
              <div className="grid gap-4">
                {investmentOptions.map((option) => (
                  <Card
                    key={option.id}
                    className={`p-4 cursor-pointer transition-all border-2 ${
                      selectedOption === option.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedOption(option.id)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{option.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {option.description}
                        </p>
                        <div className="flex gap-4 text-sm">
                          <span className="text-accent-foreground font-medium">
                            Rendimento: {option.rate}
                          </span>
                          <span className="text-muted-foreground">
                            Risco: {option.risk}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount" className="text-lg">
                Valor do investimento
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="100,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.01"
                min="100"
                className="text-lg p-6"
                required
              />
              <p className="text-sm text-muted-foreground">
                Valor mínimo: R$ 100,00
              </p>
            </div>

            <Button
              type="submit"
              className="w-full text-lg py-6"
              size="lg"
              disabled={loading}
            >
              {loading ? "Processando..." : "Confirmar Investimento"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Investir;
