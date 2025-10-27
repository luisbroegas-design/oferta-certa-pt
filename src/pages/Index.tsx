import { FilterBar, FilterValues } from "@/components/FilterBar";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, CheckCircle2, Search, Shield, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Index = () => {
  const [produtos, setProdutos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProdutos();
  }, []);

  const fetchProdutos = async (filters?: FilterValues) => {
    setLoading(true);
    
    let query = supabase
      .from("produtos_credito")
      .select(`
        *,
        parceiro:parceiros(*)
      `)
      .eq("ativo", true)
      .order("destaque", { ascending: false })
      .order("ordem", { ascending: true });

    if (filters?.montante) {
      query = query
        .lte("montante_min", filters.montante)
        .gte("montante_max", filters.montante);
    }

    if (filters?.prazo) {
      query = query
        .lte("prazo_min_meses", filters.prazo)
        .gte("prazo_max_meses", filters.prazo);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Erro ao carregar produtos:", error);
    } else {
      setProdutos(data || []);
    }
    
    setLoading(false);
  };

  const handleFilterChange = (filters: FilterValues) => {
    fetchProdutos(filters);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Compare e escolha o melhor<br />
            <span className="text-primary">crédito pessoal</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Ofertas transparentes de instituições certificadas. TAEG, MTIC e condições claras para tomar a melhor decisão.
          </p>
          <Button size="lg" className="text-lg px-8" asChild>
            <a href="#ofertas">
              Comparar ofertas
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </Button>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg">100% Seguro</h3>
              <p className="text-muted-foreground text-sm">Dados protegidos e instituições certificadas</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto">
                <Search className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-bold text-lg">Transparência Total</h3>
              <p className="text-muted-foreground text-sm">TAEG, MTIC e todas as comissões à vista</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-bold text-lg">Resposta Rápida</h3>
              <p className="text-muted-foreground text-sm">Aprovação em 24-48 horas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filtros e Lista de Produtos */}
      <section id="ofertas" className="py-16 px-4 bg-gradient-hero">
        <div className="container mx-auto max-w-6xl space-y-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ofertas disponíveis</h2>
            <p className="text-muted-foreground">Compare taxas, prazos e condições</p>
          </div>

          <FilterBar onFilterChange={handleFilterChange} />

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-pulse text-muted-foreground">A carregar ofertas...</div>
            </div>
          ) : produtos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhum produto encontrado com os filtros aplicados.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {produtos.map((produto) => (
                <ProductCard
                  key={produto.id}
                  id={produto.id}
                  slug={produto.slug}
                  nomeComercial={produto.nome_comercial}
                  parceiro={{
                    nome: produto.parceiro.nome,
                    logoUrl: produto.parceiro.logo_url,
                  }}
                  taeg={produto.taeg}
                  tan={produto.tan}
                  mticRepresentativo={produto.mtic_representativo}
                  prazoMaxMeses={produto.prazo_max_meses}
                  montanteMax={produto.montante_max}
                  tempoResposta={produto.tempo_resposta}
                  tags={produto.tags || []}
                  destaque={produto.destaque}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Prova Social */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-card rounded-2xl shadow-card p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-primary mb-2">10.000+</p>
                <p className="text-muted-foreground">Pedidos processados</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">4.8/5</p>
                <p className="text-muted-foreground">Avaliação média</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">24-48h</p>
                <p className="text-muted-foreground">Resposta média</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-4 gradient-hero">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para encontrar o seu crédito ideal?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Compare ofertas em segundos e receba propostas personalizadas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <a href="#ofertas">Ver todas as ofertas</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/pedido">Pedir contacto direto</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-8 px-4 border-t">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Marketplace Crédito. Informação não vinculativa.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-primary transition-colors">FAQ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
