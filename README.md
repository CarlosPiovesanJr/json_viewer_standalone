# JSON Viewer - Clint

Uma aplicação React minimalista para visualização e mapeamento de estruturas JSON, desenvolvida especificamente para a Clint.

## ✨ Funcionalidades

- **📝 Input de JSON**: Cole e valide JSON em tempo real
- **🌳 Visualização em Árvore**: Estrutura hierárquica navegável
- **🔍 Busca Inteligente**: Filtre por nome, valor ou caminho
- **📁 Expand/Collapse**: Controle a visualização de nós
- **🗺️ Mapeamento**: Visualize detalhes de campos selecionados
- **📋 Copiar Mapping**: Copia mapeamento no formato Clint
- **💾 Persistência**: Salva estado no localStorage
- **📱 Responsivo**: Interface adaptável mobile-first

## 🚀 Início Rápido

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
```
Acesse: http://localhost:3000

### Build
```bash
npm run build
```

### Verificações
```bash
npm run typecheck  # Verificar tipos TypeScript
npm run lint       # Verificar qualidade do código
```

## 🛠️ Tecnologias

- **React 18** - Interface reativa
- **TypeScript** - Tipagem estática
- **Chakra UI** - Sistema de design
- **Vite** - Build tool moderno
- **ESLint** - Qualidade de código

## 🎨 Design

- **Paleta**: Gradiente purple (#a4508b → #5f0a87 → #1e2a78)
- **Estilo**: Minimalista com bordas suaves
- **Typography**: Sistema moderno com fonte mono para código
- **Layout**: Responsivo com sidebar e painel principal

## 📁 Estrutura

```
src/
├── components/     # Componentes reutilizáveis
│   ├── JsonTree.tsx      # Árvore JSON
│   ├── MappingPanel.tsx  # Painel de mapeamento
│   └── SearchInput.tsx   # Campo de busca
├── pages/         # Páginas principais
│   └── JsonViewer.tsx    # Página principal
├── types/         # Definições TypeScript
│   └── json.ts           # Tipos JSON
├── utils/         # Funções auxiliares
│   └── findAllPaths.ts   # Extração de caminhos
└── App.tsx        # App principal
```

## 🔧 Uso

1. **Cole JSON**: Insira seu JSON no textarea
2. **Analise**: Clique em "Analisar JSON"
3. **Navegue**: Use a árvore para explorar a estrutura
4. **Busque**: Filtre campos usando a busca
5. **Selecione**: Clique em campos para ver detalhes
6. **Copie**: Use o botão de copy no mapeamento

---

Desenvolvido para **Clint** com ❤️