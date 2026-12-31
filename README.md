# Easy Odoo TypeScript

**Easy Odoo TypeScript** is a TypeScript and Node.js library that simplifies communication with Odoo ERP instances through a developer-friendly interface built around the Odoo ORM API.

It provides strongly typed Odoo models, convenient ORM operations, and the flexibility to extend existing models or create custom models for your Odoo modules.

Whether you're building backend applications, ERP integrations, automation tools, or custom business solutions, Easy Odoo TypeScript makes interacting with Odoo easier and more maintainable.

[![npm version](https://img.shields.io/npm/v/easy_odoo_ts)](https://www.npmjs.com/package/easy_odoo_ts)
[![npm downloads](https://img.shields.io/npm/dm/easy_odoo_ts)](https://www.npmjs.com/package/easy_odoo_ts)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## Key Features

- **TypeScript Support:** Strongly typed Odoo models and operations for better development experience and type safety.
- **Odoo ORM Integration:** Interact with Odoo models using familiar ORM operations.
- **Built-in Odoo Models:** Access predefined Odoo models without manually implementing their interfaces.
- **Custom Model Support:** Extend the library with models from your own Odoo modules.
- **Custom Field Typing:** Add TypeScript definitions for custom fields without losing existing model types.
- **Extensible Architecture:** Create custom methods and extend existing Odoo functionality.
- **Node.js Compatibility:** Integrate Odoo ERP functionality into your TypeScript and JavaScript backend applications.

## Requirements

- Node.js >= 18.0
- npm or pnpm
- Access to an Odoo instance
- Odoo database credentials or an API token

## Installation

Install Easy Odoo TypeScript using your preferred package manager.

**Using npm:**

```bash
npm install easy_odoo_ts
```

**Using pnpm:**

```bash
pnpm add easy_odoo_ts
```

## Getting Started

### 1. Connect to an Odoo Instance

Import `Odoo` from the package and configure your Odoo instance credentials.

```typescript
import { Odoo } from 'easy_odoo_ts';

const odooConfig = {
    url: 'https://your-odoo-domain.com',
    db: 'odoo-db',
    username: 'your-username',
    password: 'your-password-or-api-token',
};

const odoo = await Odoo.connect(odooConfig);
```

Once connected, you can start interacting with your Odoo instance through its models.

**Configuration properties:**

| Property   | Description                                                          |
| ---------- | -------------------------------------------------------------------- |
| `url`      | URL of your Odoo instance.                                           |
| `db`       | Name of your Odoo database.                                          |
| `username` | Odoo account username.                                               |
| `password` | Account password or API token, depending on your Odoo configuration. |

### 2. Interact with Built-in Odoo Models

Easy Odoo TypeScript provides access to predefined Odoo models through its typed model interface.

For example, you can retrieve product information using the `product.product` model:

```typescript
const products = await odoo.models.productProduct.searchRead();
```

The returned data is automatically associated with the corresponding TypeScript model definition.

For example, when working with `product.product`, TypeScript provides a definition similar to:

```typescript
interface TProductProduct {
    account_tag_ids?: number[];
    active?: boolean;
    activity_date_deadline?: string;
    activity_exception_decoration?: string;
    activity_exception_icon?: string;
    activity_ids?: number[];
    activity_state?: string;

    // Additional Odoo model fields...
}
```

This allows you to benefit from:

- TypeScript autocomplete.
- Compile-time type checking.
- Improved code readability.
- Better integration with your development environment.

You can interact with other available built-in Odoo models using the same approach.

## Working with Custom Odoo Models

Odoo allows developers to create custom models through additional modules.

Easy Odoo TypeScript makes it possible to integrate these models into your application without modifying the library itself.

The following example demonstrates how to create a custom model, extend the Odoo client, and use the new model.

### 1. Create a Custom Model

Import `BaseOdooModel` and extend it with your custom model definition.

```typescript
import { BaseOdooModel } from 'easy_odoo_ts';

type NewModelType = {
    [prop: string]: any;
};

export class NewModel extends BaseOdooModel<NewModelType> {
    readonly model = 'some.model';

    // Add custom Odoo methods when needed.
    async customMethod(args: any[], kwargs: object) {
        return await this.client.execute(this.model, 'odoo-method', args, kwargs);
    }
}
```

The `BaseOdooModel` class provides the underlying model functionality, allowing you to reuse the existing ORM operations while implementing your own methods.

### 2. Extend the Odoo Client

Create a custom client by extending the existing `Odoo` class and registering your custom model.

```typescript
import { Odoo, type OdooConfig } from 'easy_odoo_ts';
import { NewModel } from './customOdooModel';

export default class CustomClient extends Odoo {
    readonly newModel: NewModel;

    constructor(config: OdooConfig) {
        super(config);

        this.newModel = new NewModel(this.client);
    }
}
```

Your custom client now exposes the new model alongside the existing Odoo functionality.

### 3. Use Your Custom Model

You can now connect to your Odoo instance using the custom client.

```typescript
import CustomClient from '../class/customClient';
import type { OdooConfig } from 'easy_odoo_ts';

const odooConfig: OdooConfig = {
    url: 'https://your-odoo-domain.com',
    db: 'database-name',
    username: 'user',
    password: 'password',
};

const odoo: CustomClient = await CustomClient.connect(odooConfig);

const newModelResults = await odoo.newModel.searchRead();
```

Your custom model now supports the existing ORM functionality while allowing you to implement additional methods specific to your Odoo modules.

## Using Custom Fields with Built-in Odoo Models

Odoo installations frequently contain custom fields added through additional modules.

Easy Odoo TypeScript allows you to extend the TypeScript definition of an existing model directly when calling its methods.

This means you can add custom fields to the returned data without modifying the original model definitions.

For example, suppose you have added a custom field called `newField` to the `res.partner` model.

You can include this field in your TypeScript definition using an intersection type:

```typescript
const partners = await odoo.models.resPartner.searchRead<TResPartner & { newField: string }>([
    ['is_company', '=', true],
    ['name', '=', item.name],
]);
```

TypeScript will now recognize the additional field while preserving all the existing properties of the `res.partner` model.

The resulting type will be:

```typescript
const partners: (TResPartner & {
    newField: string;
})[];
```

This approach is particularly useful when working with customized Odoo installations, where different databases may contain different fields and additional modules.

## Project Structure and Extensibility

Easy Odoo TypeScript is designed to be extensible.

You can use the built-in Odoo models directly, add custom fields to existing models, or create entirely new model classes for your custom Odoo modules.

This allows you to keep your Odoo integration organized while maintaining TypeScript type definitions throughout your application.

## License

Easy Odoo TypeScript is distributed under the **MIT License**.

See the [LICENSE](LICENSE) file for more information.

## Links

- **npm package:** https://www.npmjs.com/package/easy_odoo_ts
- **GitHub repository:** https://github.com/salexandru-123/easy_odoo_ts
- **Issue tracker:** https://github.com/salexandru-123/easy_odoo_ts/issues

## Documentation

- [Getting started](docs/getting-started.md)
- [Authentication](docs/authentication.md)
- [Built-in models](docs/models.md)
- [Custom models](docs/custom-models.md)
- [Custom fields](docs/custom-fields.md)
- [API reference](docs/api-reference.md)
- Examples: [products](docs/examples/products.md), [partners](docs/examples/partners.md), and [sales orders](docs/examples/sales-orders.md)

---

**Easy Odoo TypeScript** – Simplifying Odoo ERP integrations with TypeScript and Node.js.
