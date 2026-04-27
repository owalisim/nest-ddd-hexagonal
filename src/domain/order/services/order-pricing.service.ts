import { Money } from '../value-objects/money.vo';

/**
 * Domain service example:
 * Keeps pricing policies in domain language. Real projects can inject
 * discount policies or tax strategies here without leaking framework code.
 */
export class OrderPricingService {
  calculateLineTotal(unitPrice: number, quantity: number): Money {
    return Money.from(unitPrice).multiply(quantity);
  }
}
