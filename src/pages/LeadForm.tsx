import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import * as z from "zod";

const leadSchema = z.object({
  nome: z.string()
    .min(5, "Nome deve ter pelo menos 2 palavras")
    .regex(/^[A-Za-zÀ-ÿ\s]+$/, "Nome inválido"),
  email: z.string()
    .email("Email inválido")
    .max(255, "Email muito longo"),
  telefone: z.string()
    .regex(/^(\+351)?[29]\d{8}$/, "Telefone inválido (formato: +351 9XXXXXXXX ou 9XXXXXXXX)"),
  montante_pretendido: z.string().optional(),
  prazo_meses: z.string().optional(),
  finalidade: z.string().optional(),
  observacoes: z.string().max(1000, "Observações muito longas").optional(),
  consentimento: z.boolean().refine((val) => val === true, "Deve aceitar os termos"),
});

type LeadFormData = z.infer<typeof leadSchema>;

export default function LeadForm() {
  const [searchParams] = useSearchParams();
  const produtoId = searchParams.get("produto");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
  });

  const consentimento = watch("consentimento");

  const onSubmit = async (data: LeadFormData) => {
    setSubmitting(true);

    // Normalizar telefone para formato +351
    let telefoneNormalizado = data.telefone.trim();
    if (!telefoneNormalizado.startsWith("+351")) {
      telefoneNormalizado = `+351${telefoneNormalizado}`;
    }

    const leadData = {
      produto_id: produtoId || null,
      nome: data.nome.trim(),
      email: data.email.trim().toLowerCase(),
      telefone: telefoneNormalizado,
      montante_pretendido: data.montante_pretendido ? parseFloat(data.montante_pretendido) : null,
      prazo_meses: data.prazo_meses ? parseInt(data.prazo_meses) : null,
      finalidade: data.finalidade || null,
      observacoes: data.observacoes?.trim() || null,
      consentimento_rgpd: true,
      consentimento_timestamp: new Date().toISOString(),
      origem: "web",
    };

    const { error } = await supabase
      .from("leads")
      .insert([leadData]);

    setSubmitting(false);

    if (error) {
      console.error("Erro ao submeter pedido:", error);
      toast.error("Erro ao submeter o pedido. Tente novamente.");
      return;
    }

    setSubmitted(true);
    toast.success("Pedido enviado com sucesso!");
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-accent" />
            </div>
            <CardTitle className="text-2xl">Pedido enviado com sucesso!</CardTitle>
            <CardDescription>
              Recebemos o seu pedido de contacto. Iremos analisar a sua solicitação e entrar em contacto brevemente.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg text-left space-y-2">
              <h4 className="font-semibold">Próximos passos:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ Análise do seu pedido (24-48h)</li>
                <li>✓ Contacto telefónico ou por email</li>
                <li>✓ Apresentação de proposta personalizada</li>
              </ul>
            </div>
            <Button asChild className="w-full">
              <Link to="/">Voltar à página inicial</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Pedido de Contacto</CardTitle>
            <CardDescription>
              Preencha o formulário e entraremos em contacto para apresentar uma proposta personalizada.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Dados pessoais</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome completo *</Label>
                  <Input
                    id="nome"
                    {...register("nome")}
                    placeholder="João Silva"
                  />
                  {errors.nome && (
                    <p className="text-sm text-destructive">{errors.nome.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="joao.silva@exemplo.pt"
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telefone">Telemóvel *</Label>
                  <Input
                    id="telefone"
                    {...register("telefone")}
                    placeholder="+351 912345678 ou 912345678"
                  />
                  {errors.telefone && (
                    <p className="text-sm text-destructive">{errors.telefone.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Detalhes do crédito (opcional)</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="montante">Montante pretendido (€)</Label>
                  <Input
                    id="montante"
                    type="number"
                    {...register("montante_pretendido")}
                    placeholder="10000"
                    min="1000"
                    step="1000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prazo">Prazo (meses)</Label>
                  <Input
                    id="prazo"
                    type="number"
                    {...register("prazo_meses")}
                    placeholder="60"
                    min="12"
                    step="12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="finalidade">Finalidade</Label>
                  <Select onValueChange={(value) => setValue("finalidade", value)}>
                    <SelectTrigger id="finalidade">
                      <SelectValue placeholder="Selecione a finalidade..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Lar">Lar</SelectItem>
                      <SelectItem value="Automóvel">Automóvel</SelectItem>
                      <SelectItem value="Consolidação">Consolidação de créditos</SelectItem>
                      <SelectItem value="Outros">Outros</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="observacoes">Observações</Label>
                  <Textarea
                    id="observacoes"
                    {...register("observacoes")}
                    placeholder="Informações adicionais que considere relevantes..."
                    rows={4}
                  />
                  {errors.observacoes && (
                    <p className="text-sm text-destructive">{errors.observacoes.message}</p>
                  )}
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg space-y-4">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="consentimento"
                    checked={consentimento}
                    onCheckedChange={(checked) => setValue("consentimento", checked as boolean)}
                  />
                  <div className="space-y-1">
                    <Label htmlFor="consentimento" className="text-sm font-normal cursor-pointer">
                      Consinto o tratamento dos meus dados pessoais para efeitos de análise e resposta ao meu pedido, 
                      de acordo com a <a href="#" className="underline text-primary">Política de Privacidade</a> e 
                      os <a href="#" className="underline text-primary">Termos e Condições</a>. *
                    </Label>
                    {errors.consentimento && (
                      <p className="text-sm text-destructive">{errors.consentimento.message}</p>
                    )}
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">
                  * Campos obrigatórios. Os seus dados serão tratados de forma confidencial e segura.
                </p>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                {submitting ? "A enviar..." : "Enviar pedido"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
