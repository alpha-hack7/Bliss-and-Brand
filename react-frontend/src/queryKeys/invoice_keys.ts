export const InvoiceKeys = {
  all: ["invoices"],
  supplier: () => [...InvoiceKeys.all, "supplier"],
  client: () => [...InvoiceKeys.all, "client"],
  list: () => [...InvoiceKeys.all, "list"],
  detail: (id: string | number) => [...InvoiceKeys.all, "detail", id],
};
