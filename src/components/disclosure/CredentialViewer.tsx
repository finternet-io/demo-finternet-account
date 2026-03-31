import React from 'react';
import { Shield, Calendar, MapPin, CreditCard, User, CheckCircle } from 'lucide-react';
import { VerifiableCredential } from '@/types/credentials';

interface CredentialViewerProps {
  credential: VerifiableCredential;
}

const fieldIcons: Record<string, React.ElementType> = {
  kycStatus: CheckCircle,
  jurisdiction: MapPin,
  dateOfBirth: Calendar,
  ageOver: User,
  creditScore: CreditCard,
  accreditedInvestor: Shield,
};

const CredentialViewer: React.FC<CredentialViewerProps> = ({ credential }) => {
  const subject = credential.credentialSubject;

  const fields = [
    { key: 'kycStatus', label: 'KYC Status', value: subject.kycStatus },
    { key: 'jurisdiction', label: 'Jurisdiction', value: subject.jurisdiction },
    { key: 'dateOfBirth', label: 'Date of Birth', value: subject.dateOfBirth },
    { key: 'ageOver', label: 'Age Over', value: String(subject.ageOver) },
    { key: 'creditScore', label: 'Credit Score', value: String(subject.creditScore) },
    { key: 'accreditedInvestor', label: 'Accredited Investor', value: subject.accreditedInvestor ? 'Yes' : 'No' },
  ];

  return (
    <div className="section-card animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Your KYC Credential</h2>
          <p className="text-xs text-muted-foreground">
            Issued by {credential.issuer.name}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {fields.map((field) => {
          const Icon = fieldIcons[field.key] || Shield;
          return (
            <div
              key={field.key}
              className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg"
            >
              <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{field.label}</p>
                <p className="text-sm font-medium text-foreground">{field.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
        <span>Valid: {credential.validFrom.split('T')[0]}</span>
        <span>→</span>
        <span>{credential.validUntil.split('T')[0]}</span>
      </div>
    </div>
  );
};

export default CredentialViewer;
