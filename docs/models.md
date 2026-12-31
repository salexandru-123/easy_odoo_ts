# Built-in models

The library provides typed model classes for many standard Odoo models. Once
connected, access a model through `odoo.models` using its camel-cased model
name. For example:

| Odoo model        | Client property              |
| ----------------- | ---------------------------- |
| `product.product` | `odoo.models.productProduct` |
| `res.partner`     | `odoo.models.resPartner`     |
| `sale.order`      | `odoo.models.saleOrder`      |

The model registry is generated from the model classes exported by the package.
The property name is derived from the class name by removing a trailing
`Model` and lowercasing its first letter.

Model operations use the corresponding TypeScript record type. For example,
`searchRead()` on `productProduct` returns product records:

```typescript
const products = await odoo.models.productProduct.searchRead([['active', '=', true]], {
    fields: ['name', 'list_price'],
    limit: 10,
    order: 'name',
});
```

Use the methods inherited from [`BaseOdooModel`](./api-reference.md#baseodoomodel)
to search, read, create, update, and delete records. Odoo model availability and
fields still depend on the Odoo instance and its installed modules.

For complete model-specific workflows, see the [examples](./getting-started.md#next-steps).
