export const OrderKeys = {
  all: ["orders"],

  client: () => [...OrderKeys.all, "client"],
  supplier: () => [...OrderKeys.all, "supplier"],

  list: () => [...OrderKeys.all, "list"],

  clientList: () => [...OrderKeys.all, "client-list"],
  supplierList: () => [...OrderKeys.all, "supplier-list"],

  clientDetail: (id: string | number) => [
    ...OrderKeys.all,
    "client-detail",
    id,
  ],
  supplierDetail: (id: string | number) => [
    ...OrderKeys.all,
    "supplier-detail",
    id,
  ],
};
