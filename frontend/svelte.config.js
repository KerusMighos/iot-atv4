import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// Configuração do adaptador estático
		adapter: adapter({
			// Pasta de saída para os arquivos estáticos
			pages: 'build',
			// Pasta para assets estáticos
			assets: 'build',
			// Arquivo de fallback para SPAs (Single Page Applications)
			fallback: 'index.html',
			// Pré-comprimir arquivos
			precompress: false,
			// Definir se deve fazer strict mode
			strict: true
		})
	}
};

export default config;
