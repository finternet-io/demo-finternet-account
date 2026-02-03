import React from 'react';
import { Check, Clock, Shield, CreditCard, Building } from 'lucide-react';
import { AuditEntry } from '@/types/finternet';

interface AuditTrailProps {
  entries: AuditEntry[];
}

const iconMap = {
  check: Check,
  clock: Clock,
  shield: Shield,
  'credit-card': CreditCard,
  building: Building,
};

const AuditTrail: React.FC<AuditTrailProps> = ({ entries }) => {
  return (
    <div className="section-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">Audit Trail</h3>
      
      <div className="space-y-3">
        {entries.map((entry, index) => {
          const Icon = iconMap[entry.icon];
          const isLast = index === entries.length - 1;
          
          return (
            <div key={entry.id} className="flex gap-3">
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    entry.status === 'completed' ? 'bg-success/10' : 'bg-warning/10'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      entry.status === 'completed' ? 'text-success' : 'text-warning'
                    }`}
                  />
                </div>
                {!isLast && <div className="w-0.5 h-6 bg-border mt-1" />}
              </div>
              
              {/* Content */}
              <div className="flex-1 pb-2">
                <p className="text-sm font-medium text-foreground">{entry.action}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(entry.timestamp).toLocaleTimeString('en-NG', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              
              {/* Status */}
              <div className="flex items-start">
                <span
                  className={`px-2 py-0.5 rounded-full text-xs ${
                    entry.status === 'completed'
                      ? 'bg-success/10 text-success'
                      : 'bg-warning/10 text-warning'
                  }`}
                >
                  {entry.status === 'completed' ? 'Done' : 'Pending'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AuditTrail;
