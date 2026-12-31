# Partners

`resPartner` represents the Odoo model `res.partner`.

## Search and read partners

```typescript
const companies = await odoo.models.resPartner.searchRead([['is_company', '=', true]], {
    fields: ['name', 'email', 'country_id'],
    limit: 20,
});
```

## Include a custom field in the result type

```typescript
import type { TResPartner } from 'easy_odoo_ts';

type TPartnerWithReference = TResPartner & {
    x_customer_reference?: string;
};

const partners = await odoo.models.resPartner.searchRead<TPartnerWithReference>(
    [['customer_rank', '>', 0]],
    { fields: ['name', 'x_customer_reference'] },
);
```

The custom field must exist in the connected Odoo database. This generic only
extends TypeScript's view of the result; it does not create or validate an
Odoo field. See [custom fields](../custom-fields.md).
