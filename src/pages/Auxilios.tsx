import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, HandHeart, CheckCircle } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const Auxilios = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromMode = location.state?.from || "/acessibilidade";

  const beneficios = [
    {
      nome: "Bolsa Família",
      valor: "R$ 600,00",
      status: "Ativo",
      proximoPagamento: "05/12/2025",
      description: "Programa de transferência de renda",
    },
    {
      nome: "Vale Gás",
      valor: "R$ 102,00",
      status: "Ativo",
      proximoPagamento: "15/12/2025",
      description: "Auxílio para compra de gás de cozinha",
    },
    {
      nome: "Auxílio Brasil",
      valor: "R$ 400,00",
      status: "Pendente",
      proximoPagamento: "Aguardando análise",
      description: "Programa de auxílio social",
    },
  ];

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
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <HandHeart className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Auxílios e Benefícios
              </h1>
              <p className="text-muted-foreground">
                Consulte seus benefícios sociais
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {beneficios.map((beneficio, index) => (
              <Card
                key={index}
                className={`p-6 border-2 ${
                  beneficio.status === "Ativo"
                    ? "border-accent/30 bg-accent/5"
                    : "border-border"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold">{beneficio.nome}</h3>
                      {beneficio.status === "Ativo" && (
                        <span className="flex items-center gap-1 text-sm bg-accent/20 text-accent-foreground px-3 py-1 rounded-full">
                          <CheckCircle className="w-4 h-4" />
                          Ativo
                        </span>
                      )}
                      {beneficio.status === "Pendente" && (
                        <span className="text-sm bg-muted text-muted-foreground px-3 py-1 rounded-full">
                          Pendente
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground mb-3">
                      {beneficio.description}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Valor mensal
                    </p>
                    <p className="text-2xl font-bold text-primary">
                      {beneficio.valor}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Próximo pagamento
                    </p>
                    <p className="text-lg font-semibold">
                      {beneficio.proximoPagamento}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Atenção:</strong> Os valores são creditados automaticamente
              em sua conta nas datas informadas. Para mais informações, entre em
              contato com o atendimento.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Auxilios;
