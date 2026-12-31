# Authentication

`Odoo.connect()` accepts the connection configuration and authenticates before
resolving with an `Odoo` instance. Authentication errors are not converted into
a successful client result; the returned promise rejects if authentication
fails.

```typescript
import { Odoo, type OdooConfig } from 'easy_odoo_ts';

const apiKey = process.env.ODOO_API_KEY;
if (!apiKey) {
    throw new Error('Set ODOO_API_KEY before connecting.');
}

const config: OdooConfig = {
    url: 'https://your-odoo-domain.com',
    db: 'odoo-db',
    username: 'your-username',
    password: apiKey,
};

const odoo = await Odoo.connect(config);
```

`OdooConfig` is re-exported from `odoo-xmlrpc-ts`. Its connection properties
used here are:

| Property   | Purpose                                                   |
| ---------- | --------------------------------------------------------- |
| `url`      | URL of the Odoo instance.                                 |
| `db`       | Odoo database name.                                       |
| `username` | Odoo account username.                                    |
| `password` | Account password or API key, depending on the Odoo setup. |

Keep credentials outside source control. Use your deployment's secret store or
environment configuration rather than committing a real password or API key.

Constructing `new Odoo(config)` creates the client and model instances but does
not authenticate. Use `await Odoo.connect(config)` for an authenticated
connection. See the [`Odoo` API](./api-reference.md#odoo).
