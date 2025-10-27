import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ArrowRight, Clock, TrendingDown } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  slug: string;
  nomeComercial: string;
  parceiro: {
    nome: string;
    logoUrl: string | null;
  };
  taeg: number;
  tan: number;
  mticRepresentativo: number | null;
  prazoMaxMeses: number;
  montanteMax: number;
  tempoResposta: string | null;
  tags: string[];
  destaque: boolean;
}

export const ProductCard = ({
  slug,
  nomeComercial,
  parceiro,
  taeg,
  tan,
  mticRepresentativo,
  prazoMaxMeses,
  montanteMax,
  tempoResposta,
  tags,
  destaque,
}: ProductCardProps) => {
  return (
    <Card className={`transition-smooth hover:shadow-card-hover ${destaque ? 'border-primary border-2' : ''}`}>
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {parceiro.logoUrl && (
              <img 
                src={parceiro.logoUrl} 
                alt={parceiro.nome}
                className="w-12 h-12 rounded-lg object-cover"
              />
            )}
            <div>
              <p className="text-sm text-muted-foreground">{parceiro.nome}</p>
              <h3 className="font-bold text-lg">{nomeComercial}</h3>
            </div>
          </div>
          {destaque && (
            <Badge variant="default" className="bg-primary">Destaque</Badge>
          )}
        </div>
        
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">TAEG</p>
            <p className="text-2xl font-bold text-primary">{taeg.toFixed(2)}%</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">TAN</p>
            <p className="text-2xl font-bold">{tan.toFixed(2)}%</p>
          </div>
        </div>

        {mticRepresentativo && (
          <div className="p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <TrendingDown className="w-4 h-4 text-accent" />
              <p className="text-xs font-medium">MTIC Representativo</p>
            </div>
            <p className="text-lg font-bold">{mticRepresentativo.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}</p>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Até {montanteMax.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}</span>
          <span className="text-muted-foreground">Até {prazoMaxMeses} meses</span>
        </div>

        {tempoResposta && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Resposta em {tempoResposta}</span>
          </div>
        )}
      </CardContent>

      <CardFooter>
        <Button asChild className="w-full group">
          <Link to={`/ofertas/${slug}`}>
            Ver detalhes
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
