export interface Asset {
  id: string;
  name: string;
  type: string;
  location: string;
  targetApy: number;
  occupancy: number;
  fundingProgress: number;
  minParticipationAmount: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  memo: string;
  status: 'Open' | 'Presale' | 'Closed';
}
