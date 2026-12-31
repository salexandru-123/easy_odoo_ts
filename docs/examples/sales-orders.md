# Sales orders

`saleOrder` represents the Odoo model `sale.order`.

## Find confirmed orders

```typescript
const orders = await odoo.models.saleOrder.searchRead([['state', '=', 'sale']], {
    fields: ['name', 'partner_id', 'date_order', 'amount_total'],
    limit: 20,
    order: 'date_order desc',
});
```

## Read, update, or remove an order

```typescript
const order = await odoo.models.saleOrder.read([orderId]);

await odoo.models.saleOrder.write([orderId], {
    client_order_ref: 'PO-2025-001',
});
```

Use `unlink([orderId])` only when deleting the record is appropriate for your
Odoo workflow and access rights. Sales-order business actions and lifecycle
rules are enforced by the Odoo server. See the
[`BaseOdooModel` API](../api-reference.md#baseodoomodel).
