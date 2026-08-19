# Where i go?

Aplicativo multiplataforma de navegação interna para eventos, shoppings, supermercados e grandes espaços. O MVP identifica uma localidade por geofence, oferece busca e filtros de pontos de interesse e calcula uma rota interna pelo grafo de corredores.

## O que já funciona

- localização em primeiro plano com explicação de privacidade;
- detecção de venue por raio geográfico e modo demonstração;
- mapas internos vetoriais, andares, pontos de interesse e acessibilidade básica;
- busca por nome/descrição e filtros por categoria;
- menor rota com Dijkstra, distância e estimativa de caminhada;
- cenários demonstrativos de evento e shopping;
- configuração Expo/EAS para iOS, Android e web;
- identidade visual, ícones e textos iniciais das lojas.

## Executar

Requer Node.js atual e pnpm.

```sh
pnpm install
pnpm start
```

Use Expo Go para testar no dispositivo ou `pnpm web` para abrir no navegador. A tela inicial também permite entrar no modo demonstração sem conceder localização.

## Validar

```sh
pnpm typecheck
pnpm test
pnpm export:web
```

## Publicação

1. Vincule o projeto a uma conta Expo com `eas init`.
2. Confirme que `com.phmpilz.whereigo` está disponível e substitua o identificador se necessário.
3. Gere builds com `eas build --platform all --profile production`.
4. Complete URLs legais, classificação indicativa, screenshots finais e dados das contas das lojas.
5. Envie com `eas submit --platform ios` e `eas submit --platform android`.

Veja [docs/architecture.md](docs/architecture.md), [docs/brand-guidelines.md](docs/brand-guidelines.md) e [store-listing/README.md](store-listing/README.md).
