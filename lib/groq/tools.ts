export const tools = [
  {
    type: 'function',
    function: {
      name: 'calculate_sip',
      description: 'Calculate the future value of a Systematic Investment Plan (SIP).',
      parameters: {
        type: 'object',
        properties: {
          monthlyInvestment: { type: 'number', description: 'Monthly investment amount in ₹' },
          expectedReturnRate: { type: 'number', description: 'Expected annual return rate in % (e.g., 12)' },
          years: { type: 'number', description: 'Number of years to invest' },
        },
        required: ['monthlyInvestment', 'expectedReturnRate', 'years'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'calculate_required_sip',
      description: 'Calculate the monthly SIP required to reach a specific target corpus.',
      parameters: {
        type: 'object',
        properties: {
          targetCorpus: { type: 'number', description: 'Target amount in ₹' },
          expectedReturnRate: { type: 'number', description: 'Expected annual return rate in %' },
          years: { type: 'number', description: 'Number of years available' },
        },
        required: ['targetCorpus', 'expectedReturnRate', 'years'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_inflation_adjusted_value',
      description: 'Calculate what a future amount is worth in today\'s money, or vice versa.',
      parameters: {
        type: 'object',
        properties: {
          amount: { type: 'number', description: 'The amount to adjust' },
          years: { type: 'number', description: 'Number of years' },
          inflationRate: { type: 'number', description: 'Annual inflation rate in % (default 6%)' },
          type: { type: 'string', enum: ['future_to_present', 'present_to_future'], description: 'Direction of adjustment' },
        },
        required: ['amount', 'years', 'type'],
      },
    },
  }
];
