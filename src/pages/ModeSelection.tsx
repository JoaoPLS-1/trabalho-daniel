import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accessibility, TrendingUp } from "lucide-react";
import logo from "@/assets/logo.png";

const ModeSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="max-w-4xl w-full p-8 md:p-12 space-y-8">
        <div className="text-center space-y-4">
          <img src={logo} alt="Logo" className="w-24 h-24 mx-auto" />
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Bem-vindo ao Seu Banco Digital
          </h1>
          <p className="text-lg text-muted-foreground">
            Escolha como você deseja utilizar o aplicativo
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card
            className="p-8 space-y-6 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary"
            onClick={() => navigate("/acessibilidade")}
          >
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Accessibility className="w-10 h-10 text-primary" />
              </div>
            </div>
            <div className="text-center space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                Modo Acessibilidade
              </h2>
              <p className="text-muted-foreground">
                Interface simplificada e intuitiva, ideal para quem prefere uma
                navegação mais guiada e direta
              </p>
            </div>
            <Button className="w-full" size="lg">
              Selecionar
            </Button>
          </Card>

          <Card
            className="p-8 space-y-6 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-secondary"
            onClick={() => navigate("/exploracao")}
          >
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center">
                <TrendingUp className="w-10 h-10 text-primary" />
              </div>
            </div>
            <div className="text-center space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                Modo Exploração
              </h2>
              <p className="text-muted-foreground">
                Interface completa com todas as funcionalidades de um banco
                digital moderno
              </p>
            </div>
            <Button className="w-full" variant="secondary" size="lg">
              Selecionar
            </Button>
          </Card>
        </div>
      </Card>
    </div>
  );
};

export default ModeSelection;
