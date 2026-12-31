# Custom fields

Fields added by Odoo modules may not exist in the library's built-in record
type. Add them to a particular query's result type with a TypeScript
intersection; this changes compile-time typing only and does not add fields to
the Odoo request.

```typescript
import type { TResPartner } from 'easy_odoo_ts';

type TPartnerWithExternalCode = TResPartner & {
    x_external_code?: string;
};

const partners = await odoo.models.resPartner.searchRead<TPartnerWithExternalCode>(
    [['is_company', '=', true]],
    { fields: ['name', 'x_external_code'] },
);
```

The generic type tells TypeScript about the returned records. Ensure the field
is installed on the target Odoo database and requested in `fields` when using
an explicit field list.

See [partner examples](./examples/partners.md) and the
[`searchRead()` reference](./api-reference.md#baseodoomodel).
