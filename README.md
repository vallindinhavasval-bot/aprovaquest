# QI APROVA — Versão Final v8.0

Plataforma interativa de preparação para concursos públicos com trilha de 57 fases, 6 disciplinas essenciais, teoria resumida, dicas estratégicas de banca, banco dinâmico com +1.000 questões comentadas e autenticação Google com sincronização automática de progresso.

## Estrutura do Projeto
- `src/data/curriculum.ts`: Estrutura completa das 6 disciplinas e 57 fases + gerador parametrizado de +1.000 questões comentadas.
- `src/services/firebase.ts`: Configuração do Firebase Auth (Login com Google) e Firestore (persistência automática na nuvem com fallback offline em LocalStorage).
- `src/components/`: Componentes da Trilha Gamificada, Modal de Estudo (Teoria + Dicas + Simulado Comentado) e Cabeçalho de Progresso/XP.
- `vercel.json`: Configuração de rotas SPA pronta para deploy imediato na Vercel.

## Como rodar localmente
1. Instale as dependências: `npm install`
2. Copie `.env.example` para `.env` e insira as credenciais do Firebase (opcional — o app funciona em modo demonstração/local caso as chaves não sejam informadas).
3. Inicie o servidor de desenvolvimento: `npm run dev`

## Deploy (GitHub + Vercel)
1. Suba esta pasta para o seu repositório no GitHub.
2. Importe o repositório na Vercel (Framework Preset: **Vite**).
3. Adicione as variáveis de ambiente `VITE_FIREBASE_*` nas configurações do projeto na Vercel e clique em **Deploy**.
