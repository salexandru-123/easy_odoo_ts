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

export type OdooType<T extends OdooFieldType> = OdooFieldTypeMap[T];
type OdooFieldTypeMap = {
    char: string;
    text: string;
    html: string;
    selection: string;
    boolean: boolean;
    integer: number;
    float: number;
    monetary: number;
    date: string;
    datetime: string;
    many2one: number | false;
    one2many: number[];
    many2many: number[];
    binary: string | false;
    properties: Record<string, unknown> | false;
};

type OdooFieldType = keyof OdooFieldTypeMap;

export type ModelClass = (typeof Models)[keyof typeof Models];

type Field<T extends ModelClass> = keyof T & string; //ModelField<InstanceType<T>>;

type FieldType<T extends ModelClass> = keyof T;

export type OdooDomain<T extends ModelClass> = [Field<T>, Operator, FieldType<T>][] | [];

export type OdooOptions = {
    limit?: number;
    fields?: string[];
    order?: string;
    offset?: number;
    [propname: string]: any;
};

export type OdooValues = Record<string, unknown> | Record<string, unknown>[];

type UncapitalizeFirst<S extends string> = S extends `${infer First}${infer Rest}`
    ? `${Lowercase<First>}${Rest}`
    : S;

type RemoveModelSuffix<S extends string> = S extends `${infer Name}Model`
    ? UncapitalizeFirst<Name>
    : UncapitalizeFirst<S>;

export type ModelConstructor = new (client: OdooClient) => BaseOdooModel<ModelClass>;

export type ModelRegistry = typeof Models;

export type ModelInstances = {
    [K in keyof ModelRegistry as RemoveModelSuffix<K & string>]: InstanceType<ModelRegistry[K]>;
};
