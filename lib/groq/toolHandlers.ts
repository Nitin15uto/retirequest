import { sipCorpus, requiredSIP } from '@/lib/calculator/calculator';

export async function handleToolCall(name: string, args: any) {
  console.log(`🛠️ Executing Tool: ${name}`, args);
  
  if (name === 'calculate_sip') {
    const corpus = sipCorpus(args.monthlyInvestment, args.expectedReturnRate, args.years);
    const invested = args.monthlyInvestment * args.years * 12;
    const returns = corpus - invested;
    return JSON.stringify({
      futureCorpus: Math.round(corpus),
      totalInvested: Math.round(invested),
      returns: Math.round(returns),
      formattedCorpus: `₹${Math.round(corpus).toLocaleString()}`,
      formattedInvested: `₹${Math.round(invested).toLocaleString()}`,
      formattedReturns: `₹${Math.round(returns).toLocaleString()}`,
      summary: `Investing ₹${args.monthlyInvestment.toLocaleString()} per month for ${args.years} years at ${args.expectedReturnRate}% return will grow to ${Math.round(corpus).toLocaleString()}.`
    });
  }

  if (name === 'calculate_required_sip') {
    const sip = requiredSIP(args.targetCorpus, args.expectedReturnRate, args.years);
    return JSON.stringify({
      requiredMonthlySIP: Math.round(sip),
      formattedSIP: `₹${Math.round(sip).toLocaleString()}`,
      summary: `To reach a target of ₹${args.targetCorpus.toLocaleString()} in ${args.years} years at ${args.expectedReturnRate}% return, you need a monthly SIP of ${Math.round(sip).toLocaleString()}.`
    });
  }

  if (name === 'get_inflation_adjusted_value') {
    const rate = (args.inflationRate || 6) / 100;
    let adjusted: number;
    if (args.type === 'future_to_present') {
      adjusted = args.amount / Math.pow(1 + rate, args.years);
    } else {
      adjusted = args.amount * Math.pow(1 + rate, args.years);
    }
    return JSON.stringify({
      adjustedValue: Math.round(adjusted),
      formattedValue: `₹${Math.round(adjusted).toLocaleString()}`,
      summary: args.type === 'future_to_present' 
        ? `₹${args.amount.toLocaleString()} in ${args.years} years is worth about ₹${Math.round(adjusted).toLocaleString()} today (6% inflation).`
        : `₹${args.amount.toLocaleString()} today will be about ₹${Math.round(adjusted).toLocaleString()} in ${args.years} years.`
    });
  }

  return JSON.stringify({ error: `Tool ${name} not found` });
}
