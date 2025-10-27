-- Tabela de Parceiros (Instituições Financeiras)
CREATE TABLE public.parceiros (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  logo_url TEXT,
  url_oficial TEXT,
  nif TEXT,
  contacto_comercial TEXT,
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Tabela de Produtos de Crédito
CREATE TABLE public.produtos_credito (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parceiro_id UUID REFERENCES public.parceiros(id) ON DELETE CASCADE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  nome_comercial TEXT NOT NULL,
  montante_min DECIMAL(10,2) NOT NULL,
  montante_max DECIMAL(10,2) NOT NULL,
  prazo_min_meses INTEGER NOT NULL,
  prazo_max_meses INTEGER NOT NULL,
  tan DECIMAL(5,2) NOT NULL,
  taeg DECIMAL(5,2) NOT NULL,
  comissoes JSONB DEFAULT '{}',
  mtic_representativo DECIMAL(10,2),
  finalidade TEXT[] DEFAULT ARRAY['Lar', 'Automóvel', 'Consolidação', 'Outros'],
  elegibilidade JSONB DEFAULT '{}',
  tempo_resposta TEXT,
  documentos_exigidos TEXT[] DEFAULT ARRAY[]::TEXT[],
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  destaque BOOLEAN DEFAULT false,
  descricao_curta TEXT,
  descricao_longa TEXT,
  ativo BOOLEAN DEFAULT true,
  ordem INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Tabela de Leads (Pedidos de Contacto)
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  produto_id UUID REFERENCES public.produtos_credito(id) ON DELETE SET NULL,
  parceiro_id UUID REFERENCES public.parceiros(id) ON DELETE SET NULL,
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  telefone TEXT NOT NULL,
  montante_pretendido DECIMAL(10,2),
  prazo_meses INTEGER,
  finalidade TEXT,
  observacoes TEXT,
  origem TEXT DEFAULT 'web',
  consentimento_rgpd BOOLEAN NOT NULL DEFAULT false,
  consentimento_timestamp TIMESTAMPTZ DEFAULT now(),
  consentimento_ip TEXT,
  estado TEXT DEFAULT 'Novo' CHECK (estado IN ('Novo', 'Em Contacto', 'Fechado')),
  notas TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Índices para melhor performance
CREATE INDEX idx_produtos_parceiro ON public.produtos_credito(parceiro_id);
CREATE INDEX idx_produtos_ativo ON public.produtos_credito(ativo) WHERE ativo = true;
CREATE INDEX idx_produtos_destaque ON public.produtos_credito(destaque) WHERE destaque = true;
CREATE INDEX idx_leads_estado ON public.leads(estado);
CREATE INDEX idx_leads_created ON public.leads(created_at DESC);

-- Enable RLS
ALTER TABLE public.parceiros ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.produtos_credito ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para leitura pública (produtos e parceiros)
CREATE POLICY "Parceiros públicos"
  ON public.parceiros FOR SELECT
  USING (ativo = true);

CREATE POLICY "Produtos públicos"
  ON public.produtos_credito FOR SELECT
  USING (ativo = true);

-- Políticas para leads (apenas inserção pública, leitura futura para admins)
CREATE POLICY "Qualquer um pode criar leads"
  ON public.leads FOR INSERT
  WITH CHECK (true);

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para updated_at
CREATE TRIGGER update_parceiros_updated_at
  BEFORE UPDATE ON public.parceiros
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_produtos_updated_at
  BEFORE UPDATE ON public.produtos_credito
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_leads_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Dados de exemplo (5 parceiros)
INSERT INTO public.parceiros (nome, logo_url, url_oficial, ativo) VALUES
  ('Banco Central', 'https://api.dicebear.com/7.x/initials/svg?seed=BC&backgroundColor=1e40af', 'https://exemplo.pt', true),
  ('Crédito Rápido', 'https://api.dicebear.com/7.x/initials/svg?seed=CR&backgroundColor=059669', 'https://exemplo.pt', true),
  ('Financeira Premium', 'https://api.dicebear.com/7.x/initials/svg?seed=FP&backgroundColor=dc2626', 'https://exemplo.pt', true),
  ('Banco Atlântico', 'https://api.dicebear.com/7.x/initials/svg?seed=BA&backgroundColor=7c3aed', 'https://exemplo.pt', true),
  ('Crédito Fácil', 'https://api.dicebear.com/7.x/initials/svg?seed=CF&backgroundColor=ea580c', 'https://exemplo.pt', true);

-- Dados de exemplo (10+ produtos)
INSERT INTO public.produtos_credito (
  parceiro_id, slug, nome_comercial, montante_min, montante_max, 
  prazo_min_meses, prazo_max_meses, tan, taeg, mtic_representativo,
  tempo_resposta, tags, destaque, descricao_curta, descricao_longa, ordem
) 
SELECT 
  p.id,
  'credito-pessoal-' || lower(replace(p.nome, ' ', '-')) || '-' || num,
  'Crédito Pessoal ' || p.nome || ' ' || num,
  1000.00, 50000.00,
  12, 120,
  CASE WHEN num = 1 THEN 4.50 WHEN num = 2 THEN 5.20 ELSE 6.80 END,
  CASE WHEN num = 1 THEN 5.90 WHEN num = 2 THEN 6.50 ELSE 8.20 END,
  CASE WHEN num = 1 THEN 25000.00 WHEN num = 2 THEN 18000.00 ELSE 15000.00 END,
  CASE WHEN num = 1 THEN '24-48 horas' WHEN num = 2 THEN '48-72 horas' ELSE '3-5 dias úteis' END,
  CASE WHEN num = 1 THEN ARRAY['Sem comissão', 'Aprovação rápida', 'Online'] 
       WHEN num = 2 THEN ARRAY['Taxa competitiva', 'Flexível']
       ELSE ARRAY['Sem comissão abertura'] END,
  CASE WHEN num = 1 THEN true ELSE false END,
  'Crédito pessoal com condições competitivas e processo simplificado.',
  'Obtenha o crédito que precisa com taxas transparentes e resposta rápida. Ideal para concretizar os seus projetos pessoais com total flexibilidade de pagamento.',
  num
FROM public.parceiros p
CROSS JOIN generate_series(1, 2) AS num;