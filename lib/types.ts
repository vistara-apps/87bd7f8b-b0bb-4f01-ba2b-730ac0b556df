export interface User {
  farcasterId: string;
  walletAddress: string;
  totalBetsPlaced: number;
  totalWinnings: number;
}

export interface Bet {
  betId: string;
  userId: string;
  prediction: 'yes' | 'no';
  amountStaked: number;
  timestamp: number;
  outcome?: 'win' | 'lose';
  status: 'pending' | 'completed' | 'cancelled';
}

export interface Poll {
  pollId: string;
  question: string;
  predictionCutoffTimestamp: number;
  resultVerified: boolean;
  winningOutcome?: 'yes' | 'no';
  currentPrice?: number;
  targetPrice: number;
  totalYesVotes: number;
  totalNoVotes: number;
  totalStaked: number;
}

export interface PredictionStats {
  totalParticipants: number;
  yesPercentage: number;
  noPercentage: number;
  totalPrizePool: number;
  timeRemaining: number;
}
