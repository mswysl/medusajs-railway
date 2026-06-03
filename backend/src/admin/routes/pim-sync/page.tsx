import { defineRouteConfig } from "@medusajs/admin-sdk";
import { ArrowPath, CloudArrowUp } from "@medusajs/icons";
import { Button, Container, Heading, Text } from "@medusajs/ui";
import { useMutation, useQuery } from "@tanstack/react-query";

const PimSyncPage = () => {
  const preview = useQuery({
    queryKey: ["pim-sync-preview"],
    queryFn: async () => {
      const response = await fetch("/admin/pim-sync");

      if (!response.ok) {
        throw new Error(await response.text());
      }

      return response.json() as Promise<{
        count: number;
        products: Array<{
          title: string;
          external_id: string;
        }>;
      }>;
    },
  });

  const syncProducts = useMutation({
    mutationFn: async () => {
      const response = await fetch("/admin/pim-sync", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      return response.json() as Promise<{
        fetched: number;
        created: number;
      }>;
    },
    onSuccess: () => {
      preview.refetch();
    },
  });

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h1">KreemePIM Sync</Heading>
          <Text className="text-ui-fg-subtle">
            Sync all active PIM products into Medusa products for the storefront.
          </Text>
        </div>
        <Button
          variant="primary"
          onClick={() => syncProducts.mutate()}
          disabled={syncProducts.isLoading}
        >
          {syncProducts.isLoading ? <ArrowPath /> : <CloudArrowUp />}
          Sync products
        </Button>
      </div>

      <div className="grid gap-3 px-6 py-4">
        {preview.isLoading ? <Text>Loading PIM products...</Text> : null}
        {preview.error ? <Text className="text-ui-fg-error">{String(preview.error)}</Text> : null}
        {preview.data ? (
          <>
            <Text>{preview.data.count} active PIM products available.</Text>
            <div className="grid gap-2">
              {preview.data.products.map((product) => (
                <div
                  key={product.external_id}
                  className="flex items-center justify-between rounded-md border p-3"
                >
                  <Text>{product.title}</Text>
                  <Text className="text-ui-fg-subtle">{product.external_id}</Text>
                </div>
              ))}
            </div>
          </>
        ) : null}
        {syncProducts.data ? (
          <Text>
            Sync complete: fetched {syncProducts.data.fetched}, created {syncProducts.data.created}.
          </Text>
        ) : null}
        {syncProducts.error ? (
          <Text className="text-ui-fg-error">{String(syncProducts.error)}</Text>
        ) : null}
      </div>
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "PIM Sync",
  icon: CloudArrowUp,
});

export default PimSyncPage;
