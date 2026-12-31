import { OdooClient } from 'odoo-xmlrpc-ts';
import * as Models from '../models';
import { BaseOdooModel } from '../models/odoo';
type Operator =
    | '='
    | '!='
    | 'like'
    | 'not like'
    | '>'
    | '>='
    | '<'
    | '<='
    | '=?'
    | '=like'
    | 'ilike'
    | '=ilike'
    | 'not ilike'
    | 'in'
    | 'not in'
    | 'child_of'
    | 'parent_of'
    | 'any'
    | 'not any';

export type Field<T extends object> = keyof T & string;

type Term<T> = keyof T & string;

export type OdooDomainBase<T extends object, K extends Term<T> = Term<T>> = K extends keyof T
    ? [K, Operator, T[K] | T[K][] | boolean]
    : never;

export type OdooDomain<T extends object> = OdooDomainBase<T>[];

export type OdooOptions = {
    limit?: number;
    fields?: string[];
    order?: string;
    offset?: number;
    [propname: string]: any;
};

type UncapitalizeFirst<S extends string> = S extends `${infer First}${infer Rest}`
    ? `${Lowercase<First>}${Rest}`
    : S;

type RemoveModelSuffix<S extends string> = S extends `${infer Name}Model`
    ? UncapitalizeFirst<Name>
    : UncapitalizeFirst<S>;

export type ModelClass = (typeof Models)[keyof typeof Models];

export type ModelConstructor = new (client: OdooClient) => BaseOdooModel<ModelClass>;

export type ModelRegistry = typeof Models;

export type ModelInstances = {
    [K in keyof ModelRegistry as RemoveModelSuffix<K & string>]: InstanceType<ModelRegistry[K]>;
};
