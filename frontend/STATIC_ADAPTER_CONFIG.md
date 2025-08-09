# Configuração do Adaptador Estático - SvelteKit

## Resumo das Configurações

O SvelteKit foi configurado para usar o `@sveltejs/adapter-static` que gera arquivos estáticos para deployment.

### Arquivos Modificados:

1. **svelte.config.js**
   - Configurado para usar `@sveltejs/adapter-static`
   - Saída na pasta `build`
   - Fallback para `index.html` (SPA mode)

2. **src/routes/+layout.ts**
   - `prerender = 'auto'` - permite controle por rota
   - `ssr = false` - mode SPA

3. **Configurações por Rota:**
   - `+page.ts` (raiz): `prerender = true` - página inicial pré-renderizada
   - `/site/+page.ts`: `prerender = false` - depende de API
   - `/leituras/+page.ts`: `prerender = false` - depende de API
   - `/site/[siteName]/[sensorName]/+page.ts`: `prerender = false` - rota dinâmica

### Como usar:

```bash
# Build para produção
npm run build

# Preview local
npm run preview
```

### Deployment:

Os arquivos estáticos gerados ficam na pasta `build/` e podem ser servidos por qualquer servidor web estático (Nginx, Apache, Netlify, Vercel, etc.).

### Considerações:

- Rotas que dependem de APIs são renderizadas no cliente
- A página inicial é pré-renderizada para melhor SEO
- Funciona como SPA (Single Page Application)
- Fallback para `index.html` garante que roteamento funcione corretamente
