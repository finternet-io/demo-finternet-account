import React from 'react';
import { Calendar, Stethoscope, FileText, User, HeartPulse, Pill, ClipboardCheck } from 'lucide-react';
import { HealthRecord, HealthPolicy, MedicalCondition, OngoingTreatment, DoctorRecommendation } from '@/types/finternet';

const healthProfile = {
  age: 34,
  gender: 'Male',
  bloodType: 'O+',
  allergies: 'None reported',
};

const medicalConditions: MedicalCondition[] = [
  {
    id: '1',
    condition: 'Hypertension',
    diagnosedDate: '2023-06-15',
    status: 'managed',
  },
];

const ongoingTreatments: OngoingTreatment[] = [
  {
    id: '1',
    treatment: 'Blood pressure monitoring',
    frequency: 'Daily',
    startDate: '2023-06-20',
  },
  {
    id: '2',
    treatment: 'Amlodipine 5mg',
    frequency: 'Once daily',
    startDate: '2023-06-20',
  },
];

const doctorRecommendations: DoctorRecommendation[] = [
  {
    id: '1',
    recommendation: 'Home BP monitor recommended for daily tracking',
    doctor: 'Dr. Adebayo Okonkwo',
    date: '2024-11-15',
    priority: 'high',
  },
  {
    id: '2',
    recommendation: 'Regular blood glucose monitoring advised',
    doctor: 'Dr. Adebayo Okonkwo',
    date: '2024-11-15',
    priority: 'medium',
  },
];

const pastVisits: HealthRecord[] = [
  {
    id: '1',
    date: '2024-11-15',
    type: 'General Checkup',
    description: 'Routine health examination - BP elevated',
    provider: 'Lagos General Hospital',
  },
  {
    id: '2',
    date: '2024-08-22',
    type: 'Vaccination',
    description: 'COVID-19 Booster',
    provider: 'Federal Health Center',
  },
  {
    id: '3',
    date: '2024-03-10',
    type: 'Lab Test',
    description: 'Blood glucose and cholesterol panel',
    provider: 'MedLab Diagnostics',
  },
];

const existingPolicies: HealthPolicy[] = [];

const HealthRecordsTab: React.FC = () => {
  return (
    <div className="space-y-4 p-4">
      {/* Medical Profile */}
      <div className="section-card">
        <div className="flex items-center gap-2 mb-3">
          <User className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Medical Profile</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-secondary/50 rounded-lg p-3">
            <span className="text-xs text-muted-foreground">Age</span>
            <p className="text-sm font-medium text-foreground">{healthProfile.age} years</p>
          </div>
          <div className="bg-secondary/50 rounded-lg p-3">
            <span className="text-xs text-muted-foreground">Gender</span>
            <p className="text-sm font-medium text-foreground">{healthProfile.gender}</p>
          </div>
          <div className="bg-secondary/50 rounded-lg p-3">
            <span className="text-xs text-muted-foreground">Blood Type</span>
            <p className="text-sm font-medium text-foreground">{healthProfile.bloodType}</p>
          </div>
          <div className="bg-secondary/50 rounded-lg p-3">
            <span className="text-xs text-muted-foreground">Allergies</span>
            <p className="text-sm font-medium text-foreground">{healthProfile.allergies}</p>
          </div>
        </div>
      </div>

      {/* Medical Conditions */}
      <div className="section-card">
        <div className="flex items-center gap-2 mb-3">
          <HeartPulse className="w-4 h-4 text-destructive" />
          <h3 className="text-sm font-semibold text-foreground">Diagnosed Conditions</h3>
        </div>
        <div className="space-y-2">
          {medicalConditions.map((condition) => (
            <div
              key={condition.id}
              className="bg-destructive/5 border border-destructive/20 rounded-lg p-3"
            >
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-semibold text-foreground">{condition.condition}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  condition.status === 'managed' 
                    ? 'bg-warning/20 text-warning' 
                    : condition.status === 'active'
                    ? 'bg-destructive/20 text-destructive'
                    : 'bg-success/20 text-success'
                }`}>
                  {condition.status.charAt(0).toUpperCase() + condition.status.slice(1)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Diagnosed: {new Date(condition.diagnosedDate).toLocaleDateString('en-NG', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Ongoing Treatment */}
      <div className="section-card">
        <div className="flex items-center gap-2 mb-3">
          <Pill className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Ongoing Treatment</h3>
        </div>
        <div className="space-y-2">
          {ongoingTreatments.map((treatment) => (
            <div
              key={treatment.id}
              className="bg-secondary/50 rounded-lg p-3 border-l-2 border-primary"
            >
              <p className="text-sm font-medium text-foreground">{treatment.treatment}</p>
              <p className="text-xs text-muted-foreground">
                {treatment.frequency} • Since {new Date(treatment.startDate).toLocaleDateString('en-NG', {
                  year: 'numeric',
                  month: 'short',
                })}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Doctor Recommendations */}
      <div className="section-card">
        <div className="flex items-center gap-2 mb-3">
          <ClipboardCheck className="w-4 h-4 text-success" />
          <h3 className="text-sm font-semibold text-foreground">Doctor Recommendations</h3>
        </div>
        <div className="space-y-2">
          {doctorRecommendations.map((rec) => (
            <div
              key={rec.id}
              className={`rounded-lg p-3 border-l-3 ${
                rec.priority === 'high' 
                  ? 'bg-success/10 border-l-success border border-success/20' 
                  : rec.priority === 'medium'
                  ? 'bg-warning/10 border-l-warning border border-warning/20'
                  : 'bg-secondary/50 border-l-muted-foreground'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <p className="text-sm font-medium text-foreground">{rec.recommendation}</p>
                {rec.priority === 'high' && (
                  <span className="text-xs px-2 py-0.5 bg-success/20 text-success rounded-full whitespace-nowrap">
                    High Priority
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {rec.doctor} • {new Date(rec.date).toLocaleDateString('en-NG', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Past Visits */}
      <div className="section-card">
        <div className="flex items-center gap-2 mb-3">
          <Stethoscope className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Past Visits</h3>
        </div>
        <div className="space-y-2">
          {pastVisits.map((visit) => (
            <div
              key={visit.id}
              className="bg-secondary/50 rounded-lg p-3 border-l-2 border-primary"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                <Calendar className="w-3 h-3" />
                <span>{new Date(visit.date).toLocaleDateString('en-NG', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}</span>
              </div>
              <p className="text-sm font-medium text-foreground">{visit.type}</p>
              <p className="text-xs text-muted-foreground">{visit.description}</p>
              <p className="text-xs text-primary mt-1">{visit.provider}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Existing Policies */}
      <div className="section-card">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Health Policies</h3>
        </div>
        {existingPolicies.length === 0 ? (
          <div className="bg-secondary/50 rounded-lg p-4 text-center">
            <p className="text-sm text-muted-foreground">No active health policies</p>
          </div>
        ) : (
          <div className="space-y-2">
            {existingPolicies.map((policy) => (
              <div key={policy.id} className="bg-secondary/50 rounded-lg p-3">
                <p className="text-sm font-medium text-foreground">{policy.name}</p>
                <p className="text-xs text-muted-foreground">{policy.provider}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthRecordsTab;
