export class Money {
  private constructor(private readonly amount: number) {}

  static from(amount: number): Money {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error('Money amount must be a non-negative finite number.');
    }

    return new Money(Number(amount.toFixed(2)));
  }

  add(other: Money): Money {
    return Money.from(this.amount + other.amount);
  }

  multiply(multiplier: number): Money {
    if (!Number.isInteger(multiplier) || multiplier <= 0) {
      throw new Error('Multiplier must be a positive integer.');
    }

    return Money.from(this.amount * multiplier);
  }

  equals(other: Money): boolean {
    return this.amount === other.amount;
  }

  value(): number {
    return this.amount;
  }
}
