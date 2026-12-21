export interface CardRef {
  id: string;
  qty?: number;
  amount?: number;
}

export interface ResolvedCard {
  id: string;
  name: string;
  set?: string;
  localId?: string;
  image?: string;
  qty: number;
  kind?: 'card' | 'cash';
  amount?: number;
}

interface TcgdexCard {
  id?: string;
  name?: string;
  localId?: string;
  image?: string;
  set?: { name?: string };
}

const cardCache = new Map<string, Promise<ResolvedCard>>();

export function cardImageSrc(image?: string): string | undefined {
  return image ? `${image}/high.webp` : undefined;
}

export function cardImageFallback(image?: string): string | undefined {
  return image ? `${image}/high.png` : undefined;
}

export function formatCashAmount(amount?: number): string | undefined {
  if (amount == null || Number.isNaN(amount)) return undefined;
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

export function isCashCard(card: { id?: string; kind?: string }): boolean {
  return card.kind === 'cash' || card.id === 'cash';
}

async function fetchCard(id: string): Promise<ResolvedCard> {
  try {
    const response = await fetch(`https://api.tcgdex.net/v2/en/cards/${encodeURIComponent(id)}`);
    if (!response.ok) {
      return { id, name: id, qty: 1 };
    }

    const card = (await response.json()) as TcgdexCard;
    return {
      id,
      name: card.name ?? id,
      set: card.set?.name,
      localId: card.localId,
      image: card.image,
      qty: 1,
    };
  } catch {
    return { id, name: id, qty: 1 };
  }
}

export async function resolveCard(ref: CardRef): Promise<ResolvedCard> {
  if (isCashCard(ref)) {
    return {
      id: 'cash',
      name: 'Cash',
      qty: 1,
      kind: 'cash',
      amount: ref.amount,
    };
  }

  const pending = cardCache.get(ref.id) ?? fetchCard(ref.id);
  cardCache.set(ref.id, pending);
  const card = await pending;
  return { ...card, qty: ref.qty && ref.qty > 0 ? ref.qty : 1, kind: 'card' };
}

export async function resolveCards(refs: CardRef[] = []): Promise<ResolvedCard[]> {
  return Promise.all(refs.map((ref) => resolveCard(ref)));
}
