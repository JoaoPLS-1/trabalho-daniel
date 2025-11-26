import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Send,
  CreditCard,
  FileText,
  Phone,
  ArrowLeft,
  Download,
  TrendingUp,
  HandHeart,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBank } from "@/contexts/BankContext";
import logo from "@/assets/logo.png";

const Acessibilidade = () => {
  const navigate = useNavigate();
  const { balance } = useBank();

  const menuItems = [
    {
      title: "Fazer Transferência",
      icon: Send,
      description: "Envie dinheiro para outras contas",
      action: () => navigate("/transferencia", { state: { from: "/acessibilidade" } }),
    },
    {
      title: "Depositar Dinheiro",
      icon: Download,
      description: "Adicione dinheiro à sua conta",
      action: () => navigate("/depositar", { state: { from: "/acessibilidade" } }),
    },
    {
      title: "Pagar Conta",
      icon: CreditCard,
      description: "Pague suas contas e boletos",
      action: () => navigate("/pagar-conta", { state: { from: "/acessibilidade" } }),
    },
    {
      title: "Investir",
      icon: TrendingUp,
      description: "Faça seu dinheiro render",
      action: () => navigate("/investir", { state: { from: "/acessibilidade" } }),
    },
    {
      title: "Ver Extrato",
      icon: FileText,
      description: "Consulte suas movimentações",
      action: () => navigate("/extrato", { state: { from: "/acessibilidade" } }),
    },
    {
      title: "Auxílios e Benefícios",
      icon: HandHeart,
      description: "Consulte seus benefícios sociais",
      action: () => navigate("/auxilios", { state: { from: "/acessibilidade" } }),
    },
    {
      title: "Falar com Atendente",
      icon: Phone,
      description: "Entre em contato conosco",
      action: () => navigate("/atendente", { state: { from: "/acessibilidade" } }),
    },
  ];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="gap-2"
            size="lg"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </Button>
          <img src={logo} alt="Logo" className="w-16 h-16" />
        </div>

        <Card className="p-6 md:p-8 bg-primary text-primary-foreground">
          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Olá! Como podemos ajudar?
            </h1>
            <p className="text-lg opacity-90">
              Escolha uma das opções abaixo de forma simples e rápida
            </p>
          </div>
          <div className="bg-primary-foreground/10 rounded-lg p-6 text-center">
            <p className="text-lg opacity-90 mb-2">Seu saldo disponível</p>
            <p className="text-4xl md:text-5xl font-bold">
              R$ {balance.toFixed(2)}
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {menuItems.map((item, index) => (
            <Card
              key={index}
              className="p-6 md:p-8 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary"
              onClick={item.action}
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <h2 className="text-xl md:text-2xl font-bold text-foreground mb-1">
                    {item.title}
                  </h2>
                  <p className="text-base md:text-lg text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Acessibilidade;
