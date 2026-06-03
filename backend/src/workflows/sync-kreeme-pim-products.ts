import { createProductsWorkflow } from "@medusajs/medusa/core-flows";
import {
  createStep,
  createWorkflow,
  StepResponse,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { Modules } from "@medusajs/framework/utils";
import { KREEME_PIM_MODULE } from "../modules/kreeme-pim";
import KreemePimModuleService, { type KreemePimProduct } from "../modules/kreeme-pim/service";

type ExistingMedusaProduct = {
  external_id?: string | null;
};

const getProductsFromPimStep = createStep("get-products-from-kreeme-pim", async (_, { container }) => {
  const pimService = container.resolve<KreemePimModuleService>(KREEME_PIM_MODULE);
  const products = await pimService.getProducts();

  return new StepResponse(products);
});

const filterExistingProductsStep = createStep(
  "filter-existing-kreeme-pim-products",
  async (pimProducts: KreemePimProduct[], { container }) => {
    const productModuleService = container.resolve(Modules.PRODUCT);
    const externalIds = pimProducts.map((product) => product.external_id);
    const existingProducts = (await productModuleService.listProducts({
      external_id: externalIds,
    })) as ExistingMedusaProduct[];
    const existingExternalIds = new Set(existingProducts.map((product) => product.external_id));

    return new StepResponse(
      pimProducts.filter((product) => !existingExternalIds.has(product.external_id)),
    );
  },
);

export const syncKreemePimProductsWorkflow = createWorkflow("sync-kreeme-pim-products", () => {
  const pimProducts = getProductsFromPimStep();
  const missingProducts = filterExistingProductsStep(pimProducts);
  const productsToCreate = transform({ missingProducts }, (data) =>
    data.missingProducts.map((product) => ({
      title: product.title,
      handle: product.handle,
      description: product.description ?? undefined,
      external_id: product.external_id,
      status: product.status,
      thumbnail: product.thumbnail ?? undefined,
      images: product.images,
      metadata: product.metadata,
      variants: product.variants.map((variant) => ({
        title: variant.title,
        sku: variant.sku,
        manage_inventory: variant.manage_inventory,
        inventory_quantity: variant.inventory_quantity,
        prices: variant.prices,
        metadata: variant.metadata,
      })),
    })),
  );

  createProductsWorkflow.runAsStep({
    input: {
      products: productsToCreate,
    },
  });

  return new WorkflowResponse({
    fetched: pimProducts,
    created: missingProducts,
  });
});
