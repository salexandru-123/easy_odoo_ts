# Getting started

Easy Odoo TypeScript is a Node.js client for Odoo. It requires Node.js 18 or
newer and an Odoo instance that is reachable from your application.

## Install

```bash
npm install easy_odoo_ts
```

## Connect

Create an [`OdooConfig`](./api-reference.md#odoo-config) and connect with
`Odoo.connect()`. The static method authenticates before returning the client.

```typescript
import { Odoo } from 'easy_odoo_ts';

const odoo = await Odoo.connect({
    url: 'https://your-odoo-domain.com',
    db: 'odoo-db',
    username: 'your-username',
    password: 'your-password-or-api-token',
});
```

See [Authentication](./authentication.md) for credential guidance.

## Use a model

Built-in model instances are available on `odoo.models`. For example,
`productProduct` maps to Odoo's `product.product` model:

```typescript
const products = await odoo.models.productProduct.searchRead([['active', '=', true]], {
    fields: ['name', 'list_price'],
    limit: 20,
});
```

The model's result type is inferred from its built-in TypeScript definition.
See [Models](./models.md) for model access and [API reference](./api-reference.md)
for method signatures.

## Next steps

- [Product examples](./examples/products.md)
- [Partner examples](./examples/partners.md)
- [Sales order examples](./examples/sales-orders.md)
- [Create custom models](./custom-models.md)
- [Type custom fields](./custom-fields.md)
