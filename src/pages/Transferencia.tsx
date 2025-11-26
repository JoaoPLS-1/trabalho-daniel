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

const transferSchema = z.object({
  cpfCnpj: z
    .string()
    .min(11, "CPF/CNPJ inválido")
    .max(14, "CPF/CNPJ inválido"),
  name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres").max(100),
  amount: z.number().min(0.01, "Valor mínimo é R$ 0,01"),
  description: z.string().max(200, "Descrição muito longa"),
});

const Transferencia = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromMode = location.state?.from || "/acessibilidade";
  const { balance, addTransaction } = useBank();
  const [cpfCnpj, setCpfCnpj] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = transferSchema.parse({
        cpfCnpj: cpfCnpj.replace(/\D/g, ""),
        name,
        amount: parseFloat(amount),
        description,
      });

      if (data.amount > balance) {
        toast({
          title: "Saldo insuficiente",
          description: "Você não possui saldo suficiente para esta transferência",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      addTransaction({
        type: "debit",
        category: "Transferência",
        description: `Transferência para ${data.name}`,
        amount: data.amount,
      });

      toast({
        title: "Transferência realizada!",
        description: `R$ ${data.amount.toFixed(2)} enviado para ${data.name}`,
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
            Fazer Transferência
          </h1>
          <p className="text-muted-foreground mb-6">
            Saldo disponível: R$ {balance.toFixed(2)}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="cpfCnpj" className="text-lg">
                CPF/CNPJ do destinatário
              </Label>
              <Input
                id="cpfCnpj"
                placeholder="000.000.000-00"
                value={cpfCnpj}
                onChange={(e) => setCpfCnpj(e.target.value)}
                maxLength={18}
                className="text-lg p-6"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="name" className="text-lg">
                Nome do destinatário
              </Label>
              <Input
                id="name"
                placeholder="Nome completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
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
                placeholder="Ex: Pagamento"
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
              {loading ? "Processando..." : "Confirmar Transferência"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Transferencia;
