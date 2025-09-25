export const PREDICTION_TARGET_PRICE = 3000;
export const MIN_BET_AMOUNT = 1;
export const MAX_BET_AMOUNT = 1000;
export const PLATFORM_FEE_PERCENTAGE = 5;

export const MOCK_ETH_PRICE = 3175.50;
export const MOCK_POLL_DATA = {
  pollId: 'eth-prediction-001',
  question: 'Will ETH be above $3,000 tomorrow?',
  predictionCutoffTimestamp: Date.now() + (24 * 60 * 60 * 1000), // 24 hours from now
  resultVerified: false,
  currentPrice: MOCK_ETH_PRICE,
  targetPrice: PREDICTION_TARGET_PRICE,
  totalYesVotes: 156,
  totalNoVotes: 89,
  totalStaked: 2450,
};

export const MOCK_USER_STATS = {
  totalBetsPlaced: 12,
  totalWinnings: 340.50,
  currentStreak: 3,
  winRate: 75,
};
