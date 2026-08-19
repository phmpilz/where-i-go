# Arquitetura do MVP

O app usa Expo/React Native e mantém a lógica de navegação independente da interface. Cada local possui coordenadas geográficas, raio de detecção, andares, pontos de interesse e um grafo de corredores. A localização externa seleciona o local; a posição interna demonstrativa começa na entrada; Dijkstra calcula o menor caminho até o nó ligado ao destino.

## Evolução para produção

- **Posicionamento indoor:** GPS não é preciso dentro de edifícios. Integrar BLE beacons, Wi‑Fi RTT, QR codes de recalibração, UWB ou um SDK de indoor positioning conforme o local.
- **Mapas e conteúdo:** mover venues, plantas, grafos e POIs para um CMS versionado com validação e modo offline.
- **Roteamento:** adicionar acessibilidade (elevadores, rampas), sentido de fluxo, áreas temporariamente fechadas e rotas entre andares.
- **Operação:** telemetria com consentimento, alertas de qualidade do mapa, cache, feature flags e painel para organizadores.
- **Privacidade:** reter apenas a posição necessária à sessão; não ativar localização em segundo plano sem um caso de uso e novo consentimento.

## Estrutura

- `src/data`: venues demonstrativos;
- `src/utils/routing.ts`: geofence, menor caminho e distância;
- `src/components`: marca, mapa interno e descoberta;
- `store-listing`: textos e checklist de publicação.
