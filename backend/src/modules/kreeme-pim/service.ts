type Options = {
  baseUrl?: string;
  apiKey?: string;
};

export type KreemePimProduct = {
  id: string;
  title: string;
  handle: string;
  description?: string | null;
  external_id: string;
  status: "published" | "draft";
  thumbnail?: string | null;
  images: Array<{ url: string }>;
  collection?: {
    title: string;
    handle: string;
  } | null;
  metadata: Record<string, unknown>;
  variants: Array<{
    title: string;
    sku: string;
    inventory_quantity: number;
    manage_inventory: boolean;
    prices: Array<{
      currency_code: string;
      amount: number;
    }>;
    metadata: Record<string, unknown>;
  }>;
};

export default class KreemePimModuleService {
  private baseUrl: string;
  private apiKey?: string;

  constructor(_container: unknown, options: Options = {}) {
    this.baseUrl = (options.baseUrl ?? process.env.KREEME_PIM_URL ?? "http://localhost:3000")
      .replace(/\/$/, "");
    this.apiKey = options.apiKey ?? process.env.PIM_SYNC_API_KEY;
  }

  async getProducts() {
    const response = await fetch(`${this.baseUrl}/api/medusa/products`, {
      headers: {
        ...(this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {}),
      },
    });

    if (!response.ok) {
      throw new Error(`KreemePIM product export failed: ${response.status} ${await response.text()}`);
    }

    const data = (await response.json()) as { products: KreemePimProduct[] };
    return data.products;
  }
}
