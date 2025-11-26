import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Send,
  Download,
  CreditCard,
  TrendingUp,
  DollarSign,
  HandHeart,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBank } from "@/contexts/BankContext";
import logo from "@/assets/logo.png";

const Exploracao = () => {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);
  const { balance, transactions } = useBank();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const quickActions = [
    {
      title: "Transferir",
      icon: Send,
      action: () => navigate("/transferencia", { state: { from: "/exploracao" } }),
    },
    {
      title: "Depositar",
      icon: Download,
      action: () => navigate("/depositar", { state: { from: "/exploracao" } }),
    },
    {
      title: "Pagar",
      icon: CreditCard,
      action: () => navigate("/pagar-conta", { state: { from: "/exploracao" } }),
    },
    {
      title: "Investir",
      icon: TrendingUp,
      action: () => navigate("/investir", { state: { from: "/exploracao" } }),
    },
    {
      title: "Auxílios",
      icon: HandHeart,
      action: () => navigate("/auxilios", { state: { from: "/exploracao" } }),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground p-4 md:p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="gap-2 text-primary-foreground hover:bg-primary-foreground/10"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
          <img src={logo} alt="Logo" className="w-12 h-12" />
          <div className="w-20" />
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
        <Card className="p-6 md:p-8 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg opacity-90">Saldo disponível</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowBalance(!showBalance)}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              {showBalance ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </Button>
          </div>
          <p className="text-4xl md:text-5xl font-bold">
            {showBalance ? `R$ ${balance.toFixed(2)}` : "R$ •••••"}
          </p>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {quickActions.map((action, index) => (
            <Card
              key={index}
              className="p-4 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={action.action}
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <action.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-medium">{action.title}</span>
              </div>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="extrato" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="extrato">Extrato</TabsTrigger>
            <TabsTrigger value="cartoes">Cartões</TabsTrigger>
          </TabsList>

          <TabsContent value="extrato" className="space-y-4">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Movimentações Recentes</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/extrato")}
                >
                  Ver tudo
                </Button>
              </div>
              <div className="space-y-3">
                {transactions.slice(0, 5).map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          transaction.type === "credit"
                            ? "bg-accent/20"
                            : "bg-destructive/10"
                        }`}
                      >
                        <DollarSign
                          className={`w-5 h-5 ${
                            transaction.type === "credit"
                              ? "text-accent-foreground"
                              : "text-destructive"
                          }`}
                        />
                      </div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(transaction.date)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-bold ${
                        transaction.type === "credit"
                          ? "text-accent-foreground"
                          : "text-destructive"
                      }`}
                    >
                      {transaction.type === "credit" ? "+" : "-"}R${" "}
                      {transaction.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="cartoes">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Meus Cartões</h3>
              <Card className="p-6 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                <div className="space-y-4">
                  <p className="text-sm opacity-90">Cartão de Débito</p>
                  <p className="text-2xl font-mono tracking-wider">
                    •••• •••• •••• 4829
                  </p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs opacity-75">Titular</p>
                      <p className="font-medium">João da Silva</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs opacity-75">Validade</p>
                      <p className="font-medium">12/28</p>
                    </div>
                  </div>
                </div>
              </Card>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Exploracao;
