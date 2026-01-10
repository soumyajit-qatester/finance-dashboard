import { CreditCard as CreditCardIcon, AlertCircle, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard } from '@/types/finance';

interface CreditCardListProps {
  creditCards: CreditCard[];
}

export function CreditCardList({ creditCards }: CreditCardListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <Card className="card-hover">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <div className="p-2 rounded-lg bg-chart-2/20">
            <CreditCardIcon className="w-5 h-5 text-chart-2" />
          </div>
          Credit Cards
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {creditCards.map((card) => {
          const usagePercent = (card.currentUsage / card.creditLimit) * 100;
          const daysUntilDue = getDaysUntilDue(card.dueDate);
          const isUrgent = daysUntilDue <= 7;

          return (
            <div
              key={card.id}
              className="relative overflow-hidden rounded-xl p-4 transition-all hover:scale-[1.02]"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${card.cardColor} opacity-90`} />
              <div className="relative text-white">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm opacity-80">{card.issuer}</p>
                    <p className="font-mono text-lg tracking-wider">
                      •••• {card.lastFourDigits}
                    </p>
                  </div>
                  <CreditCardIcon className="w-8 h-8 opacity-80" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="opacity-80">Usage</span>
                    <span className="font-mono">
                      {formatCurrency(card.currentUsage)} / {formatCurrency(card.creditLimit)}
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full transition-all duration-500"
                      style={{ width: `${usagePercent}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/20">
                  <div className="flex items-center gap-1.5 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>Due: {formatDate(card.dueDate)}</span>
                  </div>
                  {isUrgent && (
                    <div className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full">
                      <AlertCircle className="w-3 h-3" />
                      <span>{daysUntilDue}d left</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
