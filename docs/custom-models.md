# Custom models

Extend `BaseOdooModel<T>` to wrap a model provided by your own Odoo module. The
generic type describes the record fields, and the protected `model` property
must contain the exact Odoo model name.

```typescript
import { BaseOdooModel } from 'easy_odoo_ts';

type TServiceRequest = {
    name?: string;
    state?: string;
};

export class ServiceRequestModel extends BaseOdooModel<TServiceRequest> {
    protected readonly model = 'service.request';
}
```

Register the model in a client subclass so it is available alongside the
built-in models:

```typescript
import { Odoo, type OdooConfig } from 'easy_odoo_ts';
import { ServiceRequestModel } from './ServiceRequestModel';

export class CustomOdoo extends Odoo {
    readonly serviceRequest: ServiceRequestModel;

    constructor(config: OdooConfig) {
        super(config);
        this.serviceRequest = new ServiceRequestModel(this.client);
    }
}
```

Connect and use the inherited API as usual:

```typescript
const odoo = await CustomOdoo.connect(config);
const requests = await odoo.serviceRequest.searchRead([['state', '=', 'open']]);
```

You can add methods for custom server-side methods using the protected client
and the model name:

```typescript
async closeRequest(id: number): Promise<unknown> {
    return this.client.execute(this.model, 'action_close', [[id]]);
}
```

The server method's arguments and return type are defined by your Odoo module.
See [BaseOdooModel](./api-reference.md#baseodoomodel) for inherited operations.
