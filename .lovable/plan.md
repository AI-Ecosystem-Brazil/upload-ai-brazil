# Comunicação — Ecossistema AI Brasil

## Objetivo
Substituir a comunicação de “Comunidade” por **“Ecossistema AI Brasil”** em todo o Upload AI Brasil, na home de Araras e no arquivo de São Paulo, sem publicar.

## Alterações
- Atualizar títulos, parágrafos, descrições para buscadores e textos dos botões. A ação “Continuar na comunidade” passa a **“Continuar no Ecossistema AI Brasil”**, mantendo https://ai.eco.br.
- Atualizar as referências nas apresentações da galeria, nos textos de fotos/vídeos e no rodapé, ajustando artigos e concordância.
- Na programação de Araras, alterar o nome “Comunidade AI Brasil” e o papel “Comunidade” para **“Ecossistema AI Brasil”**. Sincronizar a identificação da imagem para preservar o selo real já utilizado.
- Ajustar também as referências genéricas a comunidade/comunidades nos textos de São Paulo, mantendo o sentido histórico e evitando frases redundantes.
- Preservar todas as URLs, fotos, logos, datas, horários, títulos das atividades, demais participantes e comportamento das duas edições. Não alterar dependências, configurações, acesso ou serviços.

## Detalhes técnicos
- As ocorrências foram verificadas em `src/routes/index.tsx`, `src/routes/__root.tsx`, `src/routes/sp-agosto-2026.tsx`, `src/components/site/rsvp-button.tsx`, `src/components/site/site-footer.tsx`, `src/components/site/legacy-download-cta.tsx`, `src/data/edition-araras.ts`, `src/data/edition-sp-2026-08.ts` e `src/data/people.ts`.
- Manter nomes internos como `COMMUNITY_URL` quando não aparecem ao público: renomeá-los não melhora a experiência e ampliaria o escopo.
- Registrar a nomenclatura como preferência permanente do projeto durante a implementação.

## Critérios de aceite e verificação
- Nenhuma comunicação pública das duas páginas usa “comunidade” ou “comunidades”.
- Todos os botões de continuidade exibem “Continuar no Ecossistema AI Brasil” e preservam o destino atual.
- O encerramento de Araras mantém a imagem existente sob o novo nome.
- Conferir home e arquivo SP em computador e celular, incluindo menu, rodapé, agenda e botões fixos; verificar que o texto maior cabe sem sobreposição.
- Revisar o diff e os sinais de compilação disponíveis da prévia; executar os testes pertinentes existentes, sem instalar dependências. Informar erros preexistentes e limites das verificações.
- Entrega somente no rascunho/preview, sem publicação.
