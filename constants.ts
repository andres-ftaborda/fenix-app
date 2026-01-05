
import { LeadStatus } from './types';

export const STATUS_COLORS: Record<LeadStatus, string> = {
  [LeadStatus.PRODUCCION]: 'bg-green-100 text-green-700 border-green-200',
  [LeadStatus.BOCETO_PROCESO]: 'bg-blue-100 text-blue-700 border-blue-200',
  [LeadStatus.REPETICIONES]: 'bg-orange-100 text-orange-700 border-orange-200',
  [LeadStatus.BOCETO_ATRASADO]: 'bg-red-100 text-red-700 border-red-200',
  [LeadStatus.PENDIENTE_PAGO]: 'bg-purple-100 text-purple-700 border-purple-200',
};

export const AVAILABLE_TAGS = [
  'muestra_enviada',
  'muestra_revisada',
  'prioridad_alta',
  'cliente_antiguo',
  'referido'
];
