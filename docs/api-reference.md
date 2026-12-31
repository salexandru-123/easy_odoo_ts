# API reference

This reference describes the public exports and ORM wrapper signatures
implemented by this package. All ORM methods below are inherited from
`BaseOdooModel<T>` and act on the Odoo model represented by the instance.

## `Odoo`

Exported from the package root.

### `new Odoo(config: OdooConfig)`

Creates an Odoo client and instantiates the built-in model registry. It does not
authenticate.

### `Odoo.connect<T extends typeof Odoo>(this: T, config: OdooConfig): Promise<InstanceType<T>>`

Authenticates and returns a connected client. The generic static `this` type
preserves the instance type when called on a subclass of `Odoo`.

### Instance properties

| Property | Type             | Description                                                            |
| -------- | ---------------- | ---------------------------------------------------------------------- |
| `client` | `OdooClient`     | Underlying client from `odoo-xmlrpc-ts`.                               |
| `models` | `ModelInstances` | Registry of built-in model instances, keyed by camel-cased model name. |

## `OdooConfig`

Re-exported from `odoo-xmlrpc-ts`. Typical connection properties are
`url`, `db`, `username`, and `password` (which may be an API key depending on
the Odoo configuration). See [Authentication](./authentication.md).

## `BaseOdooModel<T extends object>`

Extend this abstract class for a custom model. Subclasses provide a protected
`model` property containing the Odoo model name and can use the protected
`client` passed to the constructor. The methods return promises from the
underlying client; remote Odoo errors reject those promises.

`K extends T` in the signatures below allows callers to provide a narrower
record type, for example one that includes custom fields. `T` denotes the
record type associated with the model.

| Method        | Signature                                                                                      | Behavior                                                                                                                                                       |
| ------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `search`      | `search(domain?: OdooDomain<T>, opts?: OdooOptions): Promise<number[]>`                        | Searches records and returns matching IDs. An omitted domain is sent as an empty domain.                                                                       |
| `searchRead`  | `searchRead<K extends T>(domain?: OdooDomain<K>, opts?: OdooOptions): Promise<K[]>`            | Searches and reads matching records. An omitted domain is sent as an empty domain.                                                                             |
| `searchCount` | `searchCount(domain?: OdooDomain<T>): Promise<number>`                                         | Counts records matching the domain. An omitted domain is sent as an empty domain.                                                                              |
| `read`        | `read<K extends T>(ids: number[]): Promise<K[]>`                                               | Reads records by their numeric IDs.                                                                                                                            |
| `create`      | `create<K extends T>(values: K): Promise<number>`                                              | Creates one record and returns its ID.                                                                                                                         |
| `createMulti` | `createMulti<K extends T>(values: K[]): Promise<number[]>`                                     | Creates multiple records and returns their IDs.                                                                                                                |
| `write`       | `write(ids: number[], values: Partial<T>): Promise<boolean>`                                   | Writes field values to records with the given IDs.                                                                                                             |
| `unlink`      | `unlink(ids: number[]): Promise<boolean>`                                                      | Deletes records with the given IDs.                                                                                                                            |
| `execute`     | `execute<K extends T>(method: string, domain?: OdooDomain<K>, opts?: OdooOptions): Promise<K>` | Calls the named server method on this model, forwarding the second and third arguments as RPC arguments and keyword arguments. Its generic return type is `K`. |

### Domains and options

`OdooDomain<T>` is an array of typed conditions. Each condition has the shape
`[field, operator, value]`, where the field is a key of `T` and the value is
typed as `T[field]`, an array of that field's type, or a boolean. Supported
operators in the TypeScript `Operator` type are:

`=`, `!=`, `like`, `not like`, `>`, `>=`, `<`, `<=`, `=?`, `=like`, `ilike`,
`=ilike`, `not ilike`, `in`, `not in`, `child_of`, `parent_of`, `any`, and
`not any`.

`OdooOptions` supports `limit?: number`, `fields?: string[]`,
`order?: string`, and `offset?: number`; it also permits additional
string-keyed options. The options object is passed through to the underlying
client.

## Exports

The package root exports `Odoo`, `BaseOdooModel`, the built-in model classes,
the base types (including `OdooDomain`, `OdooOptions`, and `ModelInstances`),
and `OdooConfig`.

Related guides: [getting started](./getting-started.md),
[built-in models](./models.md), [custom models](./custom-models.md), and
[custom fields](./custom-fields.md).
