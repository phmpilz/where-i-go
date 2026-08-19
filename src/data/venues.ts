import { colors } from '../theme';
import { Category, Venue } from '../types';

export const categoryLabels: Record<Category, string> = {
  ativacao: 'Ativações', alimentacao: 'Comer', servico: 'Serviços', loja: 'Lojas', produto: 'Produtos',
};

const routeNodes = [
  { id: 'entrance', x: 48, y: 86, links: ['south'] },
  { id: 'south', x: 48, y: 72, links: ['entrance', 'center', 'food'] },
  { id: 'center', x: 48, y: 52, links: ['south', 'north', 'west', 'east'] },
  { id: 'north', x: 48, y: 28, links: ['center', 'stage', 'help'] },
  { id: 'west', x: 25, y: 52, links: ['center', 'brand', 'coffee'] },
  { id: 'east', x: 74, y: 52, links: ['center', 'lab', 'restroom'] },
  { id: 'stage', x: 48, y: 14, links: ['north'] },
  { id: 'help', x: 27, y: 28, links: ['north'] },
  { id: 'brand', x: 16, y: 40, links: ['west'] },
  { id: 'coffee', x: 16, y: 66, links: ['west'] },
  { id: 'lab', x: 84, y: 38, links: ['east'] },
  { id: 'restroom', x: 85, y: 66, links: ['east'] },
  { id: 'food', x: 69, y: 79, links: ['south'] },
];

export const venues: Venue[] = [
  {
    id: 'expo-future', name: 'Expo Future 2026', shortName: 'Expo Future', kind: 'evento', city: 'São Paulo, SP',
    address: 'São Paulo Expo · Pavilhão 2', latitude: -23.6437, longitude: -46.6302, radiusMeters: 650,
    floors: ['Térreo', 'Mezanino'], routeNodes,
    pois: [
      { id: 'brand', name: 'Brand Experience', category: 'ativacao', floor: 'Térreo', description: 'Experiência imersiva e brindes', nodeId: 'brand', x: 13, y: 34, color: colors.coral },
      { id: 'lab', name: 'Innovation Lab', category: 'ativacao', floor: 'Térreo', description: 'Demonstrações a cada 30 min', nodeId: 'lab', x: 84, y: 32, color: colors.mint },
      { id: 'coffee', name: 'Café Central', category: 'alimentacao', floor: 'Térreo', description: 'Cafés, bebidas e snacks', nodeId: 'coffee', x: 13, y: 72, color: colors.warning },
      { id: 'food', name: 'Praça de alimentação', category: 'alimentacao', floor: 'Térreo', description: '12 opções · mesas disponíveis', nodeId: 'food', x: 75, y: 83, color: colors.warning },
      { id: 'restroom', name: 'Banheiros', category: 'servico', floor: 'Térreo', description: 'Acessível e fraldário', nodeId: 'restroom', x: 88, y: 70, color: colors.route },
      { id: 'help', name: 'Informações', category: 'servico', floor: 'Térreo', description: 'Achados e perdidos e suporte', nodeId: 'help', x: 22, y: 23, color: colors.route },
      { id: 'stage', name: 'Palco Principal', category: 'ativacao', floor: 'Térreo', description: 'Próxima palestra às 15:30', nodeId: 'stage', x: 48, y: 9, color: colors.coral },
    ],
  },
  {
    id: 'shopping-demo', name: 'Shopping Alameda', shortName: 'Alameda', kind: 'shopping', city: 'São Paulo, SP',
    address: 'Alameda Central · Entrada Norte', latitude: -23.5629, longitude: -46.6544, radiusMeters: 350,
    floors: ['Piso 1', 'Piso 2', 'Piso 3'], routeNodes,
    pois: [
      { id: 'brand', name: 'Livraria Horizonte', category: 'loja', floor: 'Piso 1', description: 'Livros, presentes e café', nodeId: 'brand', x: 13, y: 34, color: colors.coral },
      { id: 'lab', name: 'Casa Tech', category: 'loja', floor: 'Piso 1', description: 'Eletrônicos e assistência', nodeId: 'lab', x: 84, y: 32, color: colors.mint },
      { id: 'coffee', name: 'Café do Pátio', category: 'alimentacao', floor: 'Piso 1', description: 'Café especial e confeitaria', nodeId: 'coffee', x: 13, y: 72, color: colors.warning },
      { id: 'food', name: 'Praça Alameda', category: 'alimentacao', floor: 'Piso 1', description: '18 restaurantes', nodeId: 'food', x: 75, y: 83, color: colors.warning },
      { id: 'restroom', name: 'Banheiros', category: 'servico', floor: 'Piso 1', description: 'Ao lado dos elevadores', nodeId: 'restroom', x: 88, y: 70, color: colors.route },
      { id: 'help', name: 'Concierge', category: 'servico', floor: 'Piso 1', description: 'Atendimento ao cliente', nodeId: 'help', x: 22, y: 23, color: colors.route },
    ],
  },
];
