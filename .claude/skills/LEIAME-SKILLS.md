# Skills de terceiros neste repo

Adicionadas em 2026-12-26 a pedido do Brenno. Cópia das fontes abaixo. Antes de entrar passaram por checagem de licença e busca por padrões perigosos (instruções escondidas, chaves, downloads, comandos); os arquivos não foram lidos um a um. Única alteração: o hook `Stop` da `taste-skill`, que rodava `gate.mjs` sozinho, foi removido. Nada aqui é publicado no site: o Jekyll do GitHub Pages ignora por padrão pastas que começam com ponto (não criar `.nojekyll`).

| Pasta | Fonte | Licença | Quando usar |
|---|---|---|---|
| gsap-* | greensock/gsap-skills | ver GSAP-SKILLS-LICENSE | Animação com GSAP |
| emil-design-eng, apple-design, animate, improve-animations, review-animations, choreograph, find-animation-opportunities, animation-performance, fix-layout-shift, animation-vocabulary | github.com/emilkowalski/skills | MIT (EMIL-SKILLS-LICENSE) | Acabamento de movimento e interação, depois do layout pronto |
| impeccable | github.com/pbakaus/impeccable | Apache 2.0 (IMPECCABLE-LICENSE) | Crítica, auditoria e polimento. Gasta muitos tokens: usar um comando por vez. O CLI baixa um binário do GitHub Releases (com checksum) só quando chamado |
| taste-skill, taste-copywriting | github.com/Leonxlnx/taste-skill | MIT (TASTE-SKILL-LICENSE) | Só site de cliente (ela manda evitar neon). Sem a pasta `assets/` (112 MB): os guias de texto e o sorteio de direção funcionam; exemplos, layouts prontos, fotos e parte dos scripts precisam do repo original. Scripts só acessam hosts listados em `scripts/lib/net.mjs` |
| web-design-guidelines | github.com/vercel-labs/agent-skills | MIT | Revisar a página contra regras de interface antes do PR |
| frontend-design, canvas-design | github.com/anthropics/skills | Apache 2.0 (LICENSE.txt em cada pasta) | Direção visual de página; peças estáticas (posts, capas) |
| remotion-* | github.com/remotion-dev/skills | ver remotion-license | Vídeo em código (Reels). Remotion é grátis para até 3 pessoas |
| seo-audit, ai-seo, schema, cold-email, prospecting, copywriting, social | github.com/coreyhaines31/marketingskills | MIT (MARKETINGSKILLS-LICENSE) | SEO e busca com IA, dados estruturados, prospecção, textos e redes |

Regras da casa continuam valendo por cima de qualquer skill daqui: identidade em `DESIGN.md` e skill `neon-visual-v3`, movimento da `emil-kowalski-motion` (easing único, só transform e opacity, `prefers-reduced-motion`), textos para cliente na `voz-do-brenno`. Nada que gaste crédito sem o ok do Brenno.
