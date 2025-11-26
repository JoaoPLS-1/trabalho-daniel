import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, DollarSign } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useBank } from "@/contexts/BankContext";
import logo from "@/assets/logo.png";

const Extrato = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromMode = location.state?.from || "/acessibilidade";
  const { transactions, balance } = useBank();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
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
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Extrato Bancário
            </h1>
            <p className="text-xl text-muted-foreground">
              Saldo atual: <span className="font-bold text-foreground">R$ {balance.toFixed(2)}</span>
            </p>
          </div>

          <div className="space-y-3">
            {transactions.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhuma transação encontrada
              </p>
            ) : (
              transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        transaction.type === "credit"
                          ? "bg-accent/20"
                          : "bg-destructive/10"
                      }`}
                    >
                      <DollarSign
                        className={`w-6 h-6 ${
                          transaction.type === "credit"
                            ? "text-accent-foreground"
                            : "text-destructive"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-lg">
                        {transaction.description}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {transaction.category} • {formatDate(transaction.date)}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-bold text-lg ${
                      transaction.type === "credit"
                        ? "text-accent-foreground"
                        : "text-destructive"
                    }`}
                  >
                    {transaction.type === "credit" ? "+" : "-"}R${" "}
                    {transaction.amount.toFixed(2)}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Extrato;
