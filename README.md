<div align="center">

<p align="right">
  <strong>🇧🇷 Português</strong> · <a href="./README.en.md">🇺🇸 English Version</a>
</p>

# ACEBRA — Reforma Tributária | Design Engineer Case Study

**Landing page institucional de alta conversão para o treinamento presencial da ACEBRA & ACEPAR sobre IBS e CBS aplicados ao setor cerealista.**

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-032219?style=for-the-badge&logo=react&logoColor=FDB913" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-7.0-032219?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-032219?style=for-the-badge&logo=tailwindcss&logoColor=00B140" alt="Tailwind CSS v4" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-8-032219?style=for-the-badge&logo=vite&logoColor=FDB913" alt="Vite 8" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Motion-12-032219?style=for-the-badge&logo=framer&logoColor=FFFFFF" alt="Motion" /></a>
  <a href="https://www.figma.com/"><img src="https://img.shields.io/badge/Figma-Prototype-032219?style=for-the-badge&logo=figma&logoColor=00B140" alt="Figma" /></a>
</p>

<p>
  <a href="#o-projeto-e-o-problema">Projeto</a> ·
  <a href="#do-figma-ao-código">Do Figma ao Código</a> ·
  <a href="#motion-ui--tipografia">Motion UI & Tipografia</a> ·
  <a href="#stack--performance">Stack & Performance</a> ·
  <a href="#como-executar">Como Executar</a>
</p>

</div>

---

## O Projeto e o Problema

A transição para o **IBS e a CBS** exige que empresas cerealistas revisem modelos de contratação, emissão fiscal, creditamento e formação de preços. Esta aplicação traduz o protótipo navegável **ACEBRA** em uma landing page responsiva com largura máxima de `1440px` e sistema de pré-inscrição via WhatsApp.

**O que a interface resolve:**

- **Clareza imediata na primeira dobra:** destaca datas (`15 e 16 de Junho, 2026`), local (`Hotel Pestana, Curitiba/PR`) e carga horária (`16 horas presenciais · Pontua no CRC`) em um painel translúcido logo abaixo da chamada principal.
- **Comparativo direto de valor:** contrasta o risco operacional da não adequação com os diferenciais técnicos chancelados pela **ACEPAR / ACEBRA** e ministrados pela **Garcia & Moreno Consultoria Corporativa**.
- **Tabela de investimento interativa:** separa condições especiais para **Empresas Associadas** (`1`, `2` ou `3` inscrições) e **Público Geral**, permitindo calcular o total em Reais (BRL) e gerar a mensagem formatada para envio via WhatsApp com validação de formulário.

---

## Do Figma ao Código

A interface foi construída diretamente a partir do protótipo no **Figma**, expandida para grid desktop de `1440px` com ajustes proporcionais na barra de navegação fixa e nos blocos de conteúdo.

### Paleta de Cores

| Token | Hex | Aplicação na Interface |
| :--- | :--- | :--- |
| **Deep Forest** | `#032219` | Cabeçalho, rodapé institucional e cartões do acordeão de dúvidas |
| **Emerald Core** | `#005B41` | Títulos de destaque, bloco de diferenciais e barra de conversão |
| **Mint Surface** | `#ECFDF7` | Fundos alternados da seção de instrutores, módulos e tabela de associados |
| **Action Green** | `#00B140` | Botões primários de inscrição e ação final via WhatsApp |
| **Gold Amber** | `#FDB913` | Destaque principal da headline, ícone da marca e CTA da navbar |

---

## Motion UI & Tipografia

- **Tipografia global única:** fonte **Manrope** (`300` a `800`) carregada via Google Fonts e aplicada em `@theme` (`--font-sans` e `--font-display`) no `src/index.css`, com alinhamento numérico (`tabular-nums`) em métricas e valores em BRL.
- **Motion UI inspirada na NuvemUP:**
  - `ParallaxReveal` direcional (`up`, `left`, `right`, `scale`, `pricing`) com curva `cubic-bezier(0.16, 1, 0.3, 1)` (`0.85s`) via `motion/react`.
  - Respeito automático a `prefers-reduced-motion` por meio de `<MotionConfig reducedMotion="user">`.
  - Botões `.nuvem-btn` com revelação progressiva de ícone em `0.5s`, elevação suave nos cartões de módulos e acordeão animado com `AnimatePresence`.

---

## Stack & Performance

### Tecnologias e Ferramentas

- **Interface & Estado:** React 19 + TypeScript com componentização enxuta e lógica de cálculo isolada em funções puras.
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite`) com tokens e transições centralizadas em `src/index.css`.
- **Animações:** Motion (`motion/react`) e ícones vetoriais via `lucide-react`.
- **Qualidade & Testes:** suíte de testes unitários com `node:test` + `tsx --test` cobrindo formatação monetária, cálculo de pacotes e geração da mensagem de WhatsApp.

### Estrutura de Pastas

```text
acebra-reforma-tributaria/
├── public/
│   └── favicon.svg                    # Favicon oficial da ACEBRA
├── src/
│   ├── assets/images/
│   │   └── hero-bg-novo.png           # Imagem de silos do Hero extraída do projeto oficial
│   ├── components/
│   │   ├── BrandLogos.tsx             # Logotipos vetoriais ACEBRA, ACEPAR e andav
│   │   ├── ChallengeSection.tsx       # Seção O Desafio (Risco Operacional vs. Agronegócio)
│   │   ├── FaqSection.tsx             # Dúvidas frequentes em acordeão acessível
│   │   ├── HeroSection.tsx            # Dobra principal 1440px com painel de informações
│   │   ├── InvestmentSection.tsx      # Tabela de investimento Associados vs. Público Geral
│   │   ├── Navbar.tsx                 # Barra fixa translúcida com scroll-spy e menu mobile
│   │   ├── ParallaxReveal.tsx         # Wrapper reutilizável de entrada com Motion
│   │   ├── PartnersAndFooter.tsx      # Realização, Apoio e rodapé institucional
│   │   ├── RegistrationModal.tsx      # Modal de pré-inscrição com validação e WhatsApp
│   │   └── SpeakersAndModulesSection.tsx # Garcia & Moreno (50+ anos) e 4 módulos
│   ├── data/
│   │   ├── acebraContent.ts           # Dados do evento e funções puras de precificação
│   │   └── acebraContent.test.ts      # Testes unitários (node:test)
│   ├── App.tsx                        # Orquestração das seções e navegação por âncora
│   ├── index.css                      # Configuração Manrope, scrollbar e micro-interações
│   └── main.tsx
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Como Executar

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento (porta 3000)
npm run dev

# Rodar testes unitários
npm test

# Validar tipagem TypeScript e build de produção
npm run lint && npm run build
```

---

## Licença

Distribuído sob a licença **MIT**. Consulte o arquivo [`LICENSE`](./LICENSE) para mais detalhes.
