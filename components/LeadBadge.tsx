
import React from 'react';
import { LeadStatus } from '../types';
import { STATUS_COLORS } from '../constants';

interface LeadBadgeProps {
  status: LeadStatus;
}

export const LeadBadge: React.FC<LeadBadgeProps> = ({ status }) => {
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[status]}`}>
      {status}
    </span>
  );
};
