import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Calculator, CheckCircle2, Clock, FileText, Info, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [produto, setProduto] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [montante, setMontante] = useState<string>("10000");
  const [prazo, setPrazo] = useState<string>("60");
  const [prestacao, setPrestacao] = useState<number | null>(null);

  useEffect(() => {
    const fetchProduto = async () => {
      const { data, error } = await supabase
        .from("produtos_credito")
        .select(`
          *,
          parceiro:parceiros(*)
        `)
        .eq("slug", slug)
        .eq("ativo", true)
        .single();

      if (error) {
        toast.error("Produto não encontrado");
        navigate("/");
        return;
      }

      setProduto(data);
      setLoading(false);
    };

    fetchProduto();
  }, [slug, navigate]);

  const calcularPrestacao = () => {
    if (!produto || !montante || !prazo) return;

    const m = parseFloat(montante);
    const n = parseInt(prazo);
    const taxaMensal = produto.tan / 100 / 12;

    // Fórmula da prestação constante
    const prestacaoCalc = (m * taxaMensal * Math.pow(1 + taxaMensal, n)) / (Math.pow(1 + taxaMensal, n) - 1);
    setPrestacao(prestacaoCalc);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">A carregar...</div>
      </div>
    );
  }

  if (!produto) return null;

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar às ofertas
          </Link>
        </Button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Coluna Principal */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    {produto.parceiro.logo_url && (
                      <img 
                        src={produto.parceiro.logo_url} 
                        alt={produto.parceiro.nome}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                    )}
                    <div>
                      <p className="text-sm text-muted-foreground">{produto.parceiro.nome}</p>
                      <CardTitle className="text-2xl">{produto.nome_comercial}</CardTitle>
                    </div>
                  </div>
                  {produto.destaque && (
                    <Badge className="bg-primary">Destaque</Badge>
                  )}
                </div>

                {produto.tags && produto.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {produto.tags.map((tag: string, idx: number) => (
                      <Badge key={idx} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardHeader>

              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold mb-2">Descrição</h3>
                  <p className="text-muted-foreground">{produto.descricao_longa || produto.descricao_curta}</p>
                </div>

                <Separator />

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">TAEG</p>
                    <p className="text-3xl font-bold text-primary">{produto.taeg.toFixed(2)}%</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">TAN</p>
                    <p className="text-3xl font-bold">{produto.tan.toFixed(2)}%</p>
                  </div>
                  {produto.mtic_representativo && (
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">MTIC Representativo</p>
                      <p className="text-2xl font-bold">
                        {produto.mtic_representativo.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
                      </p>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Montante</p>
                      <p className="text-sm text-muted-foreground">
                        Entre {produto.montante_min.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })} e {produto.montante_max.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Prazo</p>
                      <p className="text-sm text-muted-foreground">
                        De {produto.prazo_min_meses} a {produto.prazo_max_meses} meses
                      </p>
                    </div>
                  </div>

                  {produto.tempo_resposta && (
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">Tempo de resposta</p>
                        <p className="text-sm text-muted-foreground">{produto.tempo_resposta}</p>
                      </div>
                    </div>
                  )}

                  {produto.documentos_exigidos && produto.documentos_exigidos.length > 0 && (
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">Documentos necessários</p>
                        <p className="text-sm text-muted-foreground">
                          {produto.documentos_exigidos.join(", ")}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-muted/50 p-4 rounded-lg flex items-start gap-3">
                  <Info className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">
                    <strong>Exemplo representativo:</strong> As taxas e condições apresentadas são indicativas. 
                    Os valores finais dependem da análise e aprovação do parceiro financeiro.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Coluna Lateral - Simulador */}
          <div className="space-y-6">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-primary" />
                  Simulador
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="montante-sim">Montante desejado (€)</Label>
                  <Input
                    id="montante-sim"
                    type="number"
                    value={montante}
                    onChange={(e) => setMontante(e.target.value)}
                    min={produto.montante_min}
                    max={produto.montante_max}
                    step="1000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prazo-sim">Prazo (meses)</Label>
                  <Input
                    id="prazo-sim"
                    type="number"
                    value={prazo}
                    onChange={(e) => setPrazo(e.target.value)}
                    min={produto.prazo_min_meses}
                    max={produto.prazo_max_meses}
                    step="12"
                  />
                </div>

                <Button onClick={calcularPrestacao} className="w-full" variant="secondary">
                  Calcular prestação
                </Button>

                {prestacao && (
                  <div className="bg-primary/10 p-4 rounded-lg space-y-2">
                    <p className="text-sm text-muted-foreground">Prestação mensal estimada</p>
                    <p className="text-3xl font-bold text-primary">
                      {prestacao.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Montante total: {(prestacao * parseInt(prazo)).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
                    </p>
                  </div>
                )}

                <Separator />

                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => navigate(`/pedido?produto=${produto.id}`)}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Pedir contacto
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Simulação indicativa. Condições finais sujeitas a aprovação.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
