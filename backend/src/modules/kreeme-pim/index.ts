import KreemePimModuleService from "./service";
import { Module } from "@medusajs/framework/utils";

export const KREEME_PIM_MODULE = "kreeme_pim";

export default Module(KREEME_PIM_MODULE, {
  service: KreemePimModuleService,
});
