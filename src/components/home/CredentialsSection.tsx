import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Fingerprint, Heart, Wallet, GraduationCap, Briefcase } from 'lucide-react';
import { Credential } from '@/types/finternet';

const credentials: Credential[] = [
  { id: '1', type: 'profile', label: 'Profile', verified: true },
  { id: '2', type: 'identities', label: 'Identities', verified: true },
  { id: '3', type: 'health', label: 'Health', verified: true },
  { id: '4', type: 'economic', label: 'Economic', verified: true },
  { id: '5', type: 'education', label: 'Education', verified: true },
  { id: '6', type: 'livelihood', label: 'Livelihood', verified: true },
];

const iconMap = {
  profile: User,
  identities: Fingerprint,
  health: Heart,
  economic: Wallet,
  education: GraduationCap,
  livelihood: Briefcase,
};

const CredentialsSection: React.FC = () => {
  const navigate = useNavigate();

  const handleCredentialClick = (credential: Credential) => {
    if (credential.type === 'health') {
      navigate('/health');
    }
    if (credential.type === 'identities') {
      navigate('/selective-disclosure');
    }
  };

  return (
    <div className="section-card animate-slide-in-bottom">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-base font-semibold text-foreground underline underline-offset-2">
          Verified Credentials
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {credentials.map((credential, index) => {
          const Icon = iconMap[credential.type];
          return (
            <button
              key={credential.id}
              onClick={() => handleCredentialClick(credential)}
              className="credential-tile flex items-center justify-center gap-1.5"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Icon className="w-3.5 h-3.5 text-muted-foreground" />
              <span>{credential.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CredentialsSection;
