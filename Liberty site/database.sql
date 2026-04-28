-- ============================================================
-- Liberty Bordados — Estrutura do banco de dados (Supabase)
-- Execute este script no SQL Editor do painel do Supabase
-- ============================================================

-- Tabela de categorias
CREATE TABLE IF NOT EXISTS categoria (
  id   BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome TEXT NOT NULL
);

-- Tabela de produtos
CREATE TABLE IF NOT EXISTS produto (
  id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome         TEXT    NOT NULL,
  descricao    TEXT,
  categoria    TEXT    NOT NULL,
  foto_url     TEXT,
  texto_botao  TEXT    NOT NULL DEFAULT 'Fazer Orçamento',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

ALTER TABLE categoria ENABLE ROW LEVEL SECURITY;
ALTER TABLE produto   ENABLE ROW LEVEL SECURITY;

-- Qualquer pessoa pode ler as categorias e produtos (catálogo público)
CREATE POLICY "leitura_publica_categoria"
  ON categoria FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "leitura_publica_produto"
  ON produto FOR SELECT
  TO anon, authenticated
  USING (true);

-- Somente usuários autenticados (admin) podem inserir, atualizar e deletar
CREATE POLICY "admin_insert_categoria"
  ON categoria FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "admin_update_categoria"
  ON categoria FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "admin_delete_categoria"
  ON categoria FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "admin_insert_produto"
  ON produto FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "admin_update_produto"
  ON produto FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "admin_delete_produto"
  ON produto FOR DELETE
  TO authenticated
  USING (true);

-- ============================================================
-- Categorias iniciais (opcional — remova se não quiser)
-- ============================================================
-- INSERT INTO categoria (nome) VALUES
--   ('Camisas'),
--   ('Bonés'),
--   ('Jaquetas'),
--   ('Uniformes');

-- ============================================================
-- IMPORTANTE: Criar o usuário admin no Supabase
-- Vá em: Authentication > Users > Add User
-- E-mail: libertybordado@gmail.com
-- Defina uma senha segura
-- ============================================================
