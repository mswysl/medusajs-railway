import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { syncKreemePimProductsWorkflow } from "../../../workflows/sync-kreeme-pim-products";
import type KreemePimModuleService from "../../../modules/kreeme-pim/service";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const pimService = req.scope.resolve<KreemePimModuleService>("kreeme_pim");
  const products = await pimService.getProducts();

  res.json({
    count: products.length,
    products: products.slice(0, 10),
  });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const { result } = await syncKreemePimProductsWorkflow(req.scope).run({});

  res.json({
    fetched: result.fetched.length,
    created: result.created.length,
  });
};
