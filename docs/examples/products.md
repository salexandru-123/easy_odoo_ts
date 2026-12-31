# Products

`productProduct` represents the Odoo model `product.product`.

## Search products

```typescript
const products = await odoo.models.productProduct.searchRead([['active', '=', true]], {
    fields: ['name', 'default_code', 'list_price'],
    limit: 25,
    order: 'name',
});
```

## Create and update a product

```typescript
const productId = await odoo.models.productProduct.create({
    name: 'Example product',
    product_tmpl_id: productTemplateId,
    product_variant_ids: [],
    uom_po_id: unitOfMeasureId,
});

await odoo.models.productProduct.write([productId], {
    list_price: 19.99,
});
```

The created record ID is returned by `create()`. See the
[`BaseOdooModel` API](../api-reference.md#baseodoomodel) for all available
operations and signatures.
