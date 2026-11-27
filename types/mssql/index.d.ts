// @credit COLSA Corporation <http://www.colsa.com/>

/// <reference types="node" />

import events = require("events");
import { Readable, ReadableOptions } from "stream";
import tds = require("tedious");
import { Pool } from "tarn";
import { CallbackOrPromise, PoolOptions } from "tarn/dist/Pool";
export interface ISqlType {
    type: ISqlTypeFactory;
}
export interface ISqlTypeWithNoParams extends ISqlType {
    type: ISqlTypeFactoryWithNoParams;
}
export interface ISqlTypeWithLength extends ISqlType {
    type: ISqlTypeFactoryWithLength;
    length: number;
}
export interface ISqlTypeWithScale extends ISqlType {
    type: ISqlTypeFactoryWithScale;
    scale: number;
}
export interface ISqlTypeWithPrecisionScale extends ISqlType {
    type: ISqlTypeFactoryWithPrecisionScale;
    precision: number;
    scale: number;
}
export interface ISqlTypeWithTvpType extends ISqlType {
    type: ISqlTypeFactoryWithTvpType;
    tvpType: any;
}

export interface ISqlTypeFactory {
}
export interface ISqlTypeFactoryWithNoParams extends ISqlTypeFactory {
    (): ISqlTypeWithNoParams;
}
export interface ISqlTypeFactoryWithLength extends ISqlTypeFactory {
    (length?: number): ISqlTypeWithLength;
}
export interface ISqlTypeFactoryWithScale extends ISqlTypeFactory {
    (scale?: number): ISqlTypeWithScale;
}
export interface ISqlTypeFactoryWithPrecisionScale extends ISqlTypeFactory {
    (precision?: number, scale?: number): ISqlTypeWithPrecisionScale;
}
export interface ISqlTypeFactoryWithTvpType extends ISqlTypeFactory {
    (tvpType?: any): ISqlTypeWithTvpType;
}

export declare var VarChar: ISqlTypeFactoryWithLength;
export declare var NVarChar: ISqlTypeFactoryWithLength;
export declare var Text: ISqlTypeFactoryWithNoParams;
export declare var Int: ISqlTypeFactoryWithNoParams;
export declare var BigInt: ISqlTypeFactoryWithNoParams;
export declare var TinyInt: ISqlTypeFactoryWithNoParams;
export declare var SmallInt: ISqlTypeFactoryWithNoParams;
export declare var Bit: ISqlTypeFactoryWithNoParams;
export declare var Float: ISqlTypeFactoryWithNoParams;
export declare var Numeric: ISqlTypeFactoryWithPrecisionScale;
export declare var Decimal: ISqlTypeFactoryWithPrecisionScale;
export declare var Real: ISqlTypeFactoryWithNoParams;
export declare var Date: ISqlTypeFactoryWithNoParams;
export declare var DateTime: ISqlTypeFactoryWithNoParams;
export declare var DateTime2: ISqlTypeFactoryWithScale;
export declare var DateTimeOffset: ISqlTypeFactoryWithScale;
export declare var SmallDateTime: ISqlTypeFactoryWithNoParams;
export declare var Time: ISqlTypeFactoryWithScale;
export declare var UniqueIdentifier: ISqlTypeFactoryWithNoParams;
export declare var SmallMoney: ISqlTypeFactoryWithNoParams;
export declare var Money: ISqlTypeFactoryWithNoParams;
export declare var Binary: ISqlTypeFactoryWithLength;
export declare var VarBinary: ISqlTypeFactoryWithLength;
export declare var Image: ISqlTypeFactoryWithNoParams;
export declare var Xml: ISqlTypeFactoryWithNoParams;
export declare var Char: ISqlTypeFactoryWithLength;
export declare var NChar: ISqlTypeFactoryWithLength;
export declare var NText: ISqlTypeFactoryWithNoParams;
export declare var TVP: ISqlTypeFactoryWithTvpType;
export declare var UDT: ISqlTypeFactoryWithNoParams;
export declare var Geography: ISqlTypeFactoryWithNoParams;
export declare var Geometry: ISqlTypeFactoryWithNoParams;
export declare var Variant: ISqlTypeFactoryWithNoParams;

// Upper-case aliases of the data types above, for example XML for Xml.
export declare var VARCHAR: ISqlTypeFactoryWithLength;
export declare var NVARCHAR: ISqlTypeFactoryWithLength;
export declare var TEXT: ISqlTypeFactoryWithNoParams;
export declare var INT: ISqlTypeFactoryWithNoParams;
export declare var BIGINT: ISqlTypeFactoryWithNoParams;
export declare var TINYINT: ISqlTypeFactoryWithNoParams;
export declare var SMALLINT: ISqlTypeFactoryWithNoParams;
export declare var BIT: ISqlTypeFactoryWithNoParams;
export declare var FLOAT: ISqlTypeFactoryWithNoParams;
export declare var NUMERIC: ISqlTypeFactoryWithPrecisionScale;
export declare var DECIMAL: ISqlTypeFactoryWithPrecisionScale;
export declare var REAL: ISqlTypeFactoryWithNoParams;
export declare var DATE: ISqlTypeFactoryWithNoParams;
export declare var DATETIME: ISqlTypeFactoryWithNoParams;
export declare var DATETIME2: ISqlTypeFactoryWithScale;
export declare var DATETIMEOFFSET: ISqlTypeFactoryWithScale;
export declare var SMALLDATETIME: ISqlTypeFactoryWithNoParams;
export declare var TIME: ISqlTypeFactoryWithScale;
export declare var UNIQUEIDENTIFIER: ISqlTypeFactoryWithNoParams;
export declare var SMALLMONEY: ISqlTypeFactoryWithNoParams;
export declare var MONEY: ISqlTypeFactoryWithNoParams;
export declare var BINARY: ISqlTypeFactoryWithLength;
export declare var VARBINARY: ISqlTypeFactoryWithLength;
export declare var IMAGE: ISqlTypeFactoryWithNoParams;
export declare var XML: ISqlTypeFactoryWithNoParams;
export declare var CHAR: ISqlTypeFactoryWithLength;
export declare var NCHAR: ISqlTypeFactoryWithLength;
export declare var NTEXT: ISqlTypeFactoryWithNoParams;
export declare var GEOGRAPHY: ISqlTypeFactoryWithNoParams;
export declare var GEOMETRY: ISqlTypeFactoryWithNoParams;
export declare var VARIANT: ISqlTypeFactoryWithNoParams;

export type Connection = tds.Connection;

export declare var TYPES: {
    VarChar: ISqlTypeFactoryWithLength;
    NVarChar: ISqlTypeFactoryWithLength;
    Text: ISqlTypeFactoryWithNoParams;
    Int: ISqlTypeFactoryWithNoParams;
    BigInt: ISqlTypeFactoryWithNoParams;
    TinyInt: ISqlTypeFactoryWithNoParams;
    SmallInt: ISqlTypeFactoryWithNoParams;
    Bit: ISqlTypeFactoryWithNoParams;
    Float: ISqlTypeFactoryWithNoParams;
    Numeric: ISqlTypeFactoryWithPrecisionScale;
    Decimal: ISqlTypeFactoryWithPrecisionScale;
    Real: ISqlTypeFactoryWithNoParams;
    Date: ISqlTypeFactoryWithNoParams;
    DateTime: ISqlTypeFactoryWithNoParams;
    DateTime2: ISqlTypeFactoryWithScale;
    DateTimeOffset: ISqlTypeFactoryWithScale;
    SmallDateTime: ISqlTypeFactoryWithNoParams;
    Time: ISqlTypeFactoryWithScale;
    UniqueIdentifier: ISqlTypeFactoryWithNoParams;
    SmallMoney: ISqlTypeFactoryWithNoParams;
    Money: ISqlTypeFactoryWithNoParams;
    Binary: ISqlTypeFactoryWithLength;
    VarBinary: ISqlTypeFactoryWithLength;
    Image: ISqlTypeFactoryWithNoParams;
    Xml: ISqlTypeFactoryWithNoParams;
    Char: ISqlTypeFactoryWithLength;
    NChar: ISqlTypeFactoryWithLength;
    NText: ISqlTypeFactoryWithNoParams;
    TVP: ISqlTypeFactoryWithTvpType;
    UDT: ISqlTypeFactoryWithNoParams;
    Geography: ISqlTypeFactoryWithNoParams;
    Geometry: ISqlTypeFactoryWithNoParams;
    Variant: ISqlTypeFactoryWithNoParams;
};

export declare function getTypeByValue(value: unknown): () => ISqlType;

export declare var MAX: number;
export declare var fix: boolean;
export declare var Promise: any;

interface IMap extends Array<{ js: any; sql: any }> {
    register(jstype: any, sql: any): void;
}

export declare var map: IMap;

/** Per-type handlers that transform result values. Handlers receive `null` for SQL `NULL` values. */
export declare const valueHandler: Map<ISqlTypeFactory, (value: any) => unknown>;

export declare var DRIVERS: string[];
export interface IColumnMetadata {
    [name: string]: {
        index: number;
        name: string;
        length: number;
        type: (() => ISqlType) | ISqlType;
        udt?: any;
        scale?: number | undefined;
        precision?: number | undefined;
        nullable: boolean;
        caseSensitive: boolean;
        identity: boolean;
        readOnly: boolean;
    };
}
export interface IResult<T> {
    recordsets: T extends any[] ? { [P in keyof T]: IRecordSet<T[P]> } : Array<IRecordSet<T>>;
    recordset: IRecordSet<T extends any[] ? T[0] : T>;
    rowsAffected: number[];
    output: { [key: string]: any };
    /** Column metadata of each recordset. Only query() and execute() set it, in arrayRowMode. */
    columns?: Array<Array<IColumnMetadata[string]>> | undefined;
}

export interface IBulkResult {
    rowsAffected: number;
}

export interface IProcedureResult<T> extends IResult<T> {
    returnValue: any;
}
export interface IRecordSet<T> extends Array<T> {
    columns: IColumnMetadata;
    toTable(name?: string): Table;
}

type IIsolationLevel = number;

export declare var ISOLATION_LEVEL: {
    READ_UNCOMMITTED: IIsolationLevel;
    READ_COMMITTED: IIsolationLevel;
    REPEATABLE_READ: IIsolationLevel;
    SERIALIZABLE: IIsolationLevel;
    SNAPSHOT: IIsolationLevel;
};

/**
 * Names of the channels that mssql publishes to with `node:diagnostics_channel`.
 * `TRACE_*` names are TracingChannel names.
 */
export declare const CHANNELS: {
    readonly TRACE_QUERY: "mssql:query";
    readonly TRACE_BATCH: "mssql:batch";
    readonly TRACE_EXECUTE: "mssql:execute";
    readonly TRACE_BULK: "mssql:bulk";
    readonly TRACE_CONNECT: "mssql:connect";
    readonly TRACE_POOL_ACQUIRE: "mssql:pool:acquire";
    readonly TRACE_PREPARED_STATEMENT_PREPARE: "mssql:prepared-statement:prepare";
    readonly TRACE_PREPARED_STATEMENT_EXECUTE: "mssql:prepared-statement:execute";
    readonly CONNECTION_ACQUIRE: "mssql:connection:acquire";
    readonly CONNECTION_RELEASE: "mssql:connection:release";
    readonly CONNECTION_CREATE: "mssql:connection:create";
    readonly CONNECTION_DESTROY: "mssql:connection:destroy";
    readonly POOL_CLOSE: "mssql:pool:close";
    readonly TRANSACTION_BEGIN: "mssql:transaction:begin";
    readonly TRANSACTION_COMMIT: "mssql:transaction:commit";
    readonly TRANSACTION_ROLLBACK: "mssql:transaction:rollback";
    readonly REQUEST_CANCEL: "mssql:request:cancel";
    readonly PREPARED_STATEMENT_UNPREPARE: "mssql:prepared-statement:unprepare";
};

export interface IOptions extends Omit<tds.ConnectionOptions, "useColumnNames"> {
    beforeConnect?: void | undefined;
    connectionString?: string | undefined;
    trustedConnection?: boolean | undefined;
}

export interface PoolOpts<T> extends Omit<PoolOptions<T>, "create" | "destroy" | "min" | "max"> {
    create?: CallbackOrPromise<T> | undefined;
    destroy?: ((resource: T) => any) | undefined;
    min?: number | undefined;
    max?: number | undefined;
}

export interface config {
    driver?: string | undefined;
    user?: string | undefined;
    password?: string | undefined;
    server: string;
    port?: number | undefined;
    domain?: string | undefined;
    database?: string | undefined;
    connectionTimeout?: number | undefined;
    requestTimeout?: number | undefined;
    stream?: boolean | undefined;
    parseJSON?: boolean | undefined;
    options?: IOptions | undefined;
    pool?: PoolOpts<Connection> | undefined;
    arrayRowMode?: boolean | undefined;
    authentication?: tds.ConnectionAuthentication | undefined;
    validateConnection?: "socket" | boolean | undefined;
    /**
     * Invoked before opening the connection. The parameter conn is the configured
     * tedious Connection. It can be used for attaching event handlers.
     */
    beforeConnect?: ((conn: Connection) => void) | undefined;
}

/**
 * Error codes that mssql and tedious set. mssql keeps the code of a tedious or
 * socket error, for example ECONNRESET, so other codes can also occur.
 */
export type MSSQL_ERROR_CODE =
    | "ELOGIN"
    | "ETIMEOUT"
    | "EDRIVER"
    | "ENOTOPEN"
    | "EINSTLOOKUP"
    | "ESOCKET"
    | "EENCRYPT"
    | "ETDS"
    | "EINTERFACENOTSUPP"
    | "ECONNCLOSED"
    | "ECLOSING"
    | "ECONNECTING"
    | "ENOTBEGUN"
    | "EALREADYBEGUN"
    | "EREQINPROG"
    | "EABORT"
    | "EREQUEST"
    | "ECANCEL"
    | "EINVALIDSTATE"
    | "EARGS"
    | "EINJECT"
    | "ENOCONN"
    | "EDUPEPARAM"
    | "EDEPRECATED"
    | "EPARAM"
    | "EJSON"
    | "ENAME"
    | "EALREADYPREPARED"
    | "ENOTPREPARED"
    | (string & {});

export declare class MSSQLError extends Error {
    constructor(message: Error | string, code?: MSSQL_ERROR_CODE);
    public code: MSSQL_ERROR_CODE;
    public name: string;
    public originalError?: Error | undefined;
}

export declare class ConnectionPool extends events.EventEmitter {
    public readonly connected: boolean;
    public readonly connecting: boolean;
    public readonly healthy: boolean;
    public readonly driver: string;
    public readonly size: number;
    public readonly available: number;
    public readonly pending: number;
    public readonly borrowed: number;
    public readonly pool: Pool<Connection>;
    public static parseConnectionString(
        connectionString: string,
    ): config & { options: IOptions; pool: Partial<PoolOpts<Connection>> };
    public constructor(
        configOrConnectionString: config | string,
        callback?: (err?: any, pool?: ConnectionPool) => void,
    );
    public query(command: string): Promise<IResult<any>>;
    public query(strings: readonly string[], ...interpolations: any[]): Promise<IResult<any>>;
    public query<Entity>(command: string): Promise<IResult<Entity>>;
    public query<Entity>(strings: readonly string[], ...interpolations: any[]): Promise<IResult<Entity>>;
    public query<Entity>(command: string, callback: (err?: Error, recordset?: IResult<Entity>) => void): void;
    public batch(batch: string): Promise<IResult<any>>;
    public batch(strings: readonly string[], ...interpolations: any[]): Promise<IResult<any>>;
    public batch(batch: string, callback: (err?: Error, recordset?: IResult<any>) => void): void;
    public batch<Entity>(batch: string): Promise<IResult<Entity>>;
    public batch<Entity>(strings: readonly string[], ...interpolations: any[]): Promise<IResult<Entity>>;
    public connect(): Promise<ConnectionPool>;
    public connect(callback: (err: any, pool?: ConnectionPool) => void): void;
    public close(): Promise<void>;
    public close(callback: (err: any) => void): void;
    public request(overrides?: IRequestOverrides): Request;
    public transaction(overrides?: IRequestOverrides): Transaction;
}

export declare class ConnectionError extends MSSQLError {}

export interface IColumnOptions {
    nullable?: boolean | undefined;
    primary?: boolean | undefined;
    identity?: boolean | undefined;
    readOnly?: boolean | undefined;
    length?: number | undefined;
}

export interface IColumn extends ISqlType {
    name: string;
    nullable: boolean;
    primary: boolean;
}

declare class columns extends Array<IColumn> {
    public add(name: string, type: (() => ISqlType) | ISqlType, options?: IColumnOptions): number;
}

type IRow = Array<string | number | boolean | Date | Buffer | undefined | null>;

declare class rows extends Array<IRow> {
    public add(...row: IRow): number;
    public clear(): void;
}

export declare class Table {
    public create: boolean;
    public columns: columns;
    public rows: rows;
    public constructor(tableName?: string);
    public schema?: string | undefined;
    public database?: string | undefined;
    public name?: string | undefined;
    public path?: string | undefined;
    public temporary?: boolean | undefined;
    /** Returns the `create table` statement for this table. */
    public declare(): string;
}

interface IRequestParameters {
    [name: string]: {
        name: string;
        type: (() => ISqlType) | ISqlType;
        io: number;
        value: any;
        length: number;
        scale: number;
        precision: number;
        tvpType: any;
    };
}

/**
 * Settings that override the connection config for a request, transaction or prepared statement.
 */
export interface IRequestOverrides {
    /** Request timeout in ms. It does not apply to the data transfer of `bulk()`. */
    requestTimeout?: number | undefined;
}

/**
 * Options object to be passed through to driver (currently tedious only)
 */
export interface IBulkOptions {
    /** Honors constraints during bulk load, using T-SQL CHECK_CONSTRAINTS. (default: false) */
    checkConstraints?: boolean | undefined;
    /** Honors insert triggers during bulk load, using the T-SQL FIRE_TRIGGERS. (default: false) */
    fireTriggers?: boolean | undefined;
    /** Honors null value passed, ignores the default values set on table, using T-SQL KEEP_NULLS. (default: false) */
    keepNulls?: boolean | undefined;
    /** Places a bulk update(BU) lock on table while performing bulk load, using T-SQL TABLOCK. (default: false) */
    lockTable?: boolean | undefined;
    /** Sort order of the data, using T-SQL ORDER, to make the bulk load faster. Keys are not quoted. (default: {}) */
    order?: { [columnName: string]: "ASC" | "DESC" } | undefined;
    /** @deprecated Ignored by tedious. Use `lockTable`. */
    tableLock?: boolean | undefined;
}

export declare class Request extends events.EventEmitter {
    public transaction: Transaction;
    public pstatement: PreparedStatement;
    public parameters: IRequestParameters;
    public verbose: boolean;
    public canceled: boolean;
    public readonly paused: boolean;
    public multiple: boolean;
    public stream: boolean;
    public arrayRowMode: boolean;
    public constructor(connection?: ConnectionPool, overrides?: IRequestOverrides);
    public constructor(transaction: Transaction, overrides?: IRequestOverrides);
    public constructor(preparedStatement: PreparedStatement, overrides?: IRequestOverrides);
    public execute(procedure: string): Promise<IProcedureResult<any>>;
    public execute<Entity>(procedure: string): Promise<IProcedureResult<Entity>>;
    public execute<Entity>(
        procedure: string,
        callback: (err?: any, recordsets?: IProcedureResult<Entity>, returnValue?: any) => void,
    ): void;
    public input(name: string, value: any): Request;
    public input(name: string, type: (() => ISqlType) | ISqlType, value: any): Request;
    public replaceInput(name: string, value: any): Request;
    public replaceInput(name: string, type: (() => ISqlType) | ISqlType, value: any): Request;
    public output(name: string, type: (() => ISqlType) | ISqlType, value?: any): Request;
    public replaceOutput(name: string, type: (() => ISqlType) | ISqlType, value?: any): Request;
    public pipe(stream: NodeJS.WritableStream): NodeJS.WritableStream;
    /** Returns the SQL of a tagged template and adds its values as input parameters. */
    public template(strings: readonly string[], ...interpolations: any[]): string;
    public query(command: string): Promise<IResult<any>>;
    public query(command: readonly string[], ...interpolations: any[]): Promise<IResult<any>>;
    public query<Entity>(command: string): Promise<IResult<Entity>>;
    public query<Entity>(command: readonly string[], ...interpolations: any[]): Promise<IResult<Entity>>;
    public query<Entity>(command: string, callback: (err?: Error, recordset?: IResult<Entity>) => void): void;
    public batch(batch: string): Promise<IResult<any>>;
    public batch(strings: readonly string[], ...interpolations: any[]): Promise<IResult<any>>;
    public batch(batch: string, callback: (err?: Error, recordset?: IResult<any>) => void): void;
    public batch<Entity>(batch: string): Promise<IResult<Entity>>;
    public batch<Entity>(strings: readonly string[], ...interpolations: any[]): Promise<IResult<Entity>>;
    public batch<Entity>(batch: string, callback: (err?: any, recordset?: IResult<Entity>) => void): void;
    public bulk(table: Table): Promise<IBulkResult>;
    public bulk(table: Table, options: IBulkOptions): Promise<IBulkResult>;
    public bulk(table: Table, callback: (err: Error, result: IBulkResult) => void): void;
    public bulk(table: Table, options: IBulkOptions, callback: (err: Error, result: IBulkResult) => void): void;
    public cancel(): boolean;
    public pause(): boolean;
    public resume(): boolean;
    public toReadableStream(streamOptions?: ReadableOptions): Readable;
}

export declare class RequestError extends MSSQLError {
    public number?: number | undefined;
    public lineNumber?: number | undefined;
    /** A number with tedious, the SQLSTATE string with msnodesqlv8. */
    public state?: number | string | undefined;
    public class?: number | undefined;
    public serverName?: string | undefined;
    public procName?: string | undefined;
    /** Errors that the same request reported before this one. */
    public precedingErrors?: RequestError[] | undefined;
}

export declare class Transaction extends events.EventEmitter {
    /**
     * Name of the transaction, at most 32 characters. Null or undefined for no name.
     * The msnodesqlv8 driver does not send it.
     */
    public name: string | null | undefined;
    public isolationLevel: IIsolationLevel;
    public constructor(connection?: ConnectionPool, overrides?: IRequestOverrides);
    /**
     * Begin a transaction.
     * @param [isolationLevel] - Controls the locking and row versioning behavior of TSQL statements issued by a connection.
     * @param [callback] A callback which is called after transaction has began, or an error has occurred. If omited, method returns Promise.
     */
    public begin(isolationLevel?: IIsolationLevel): Promise<Transaction>;
    public begin(callback: (err?: ConnectionError | TransactionError) => void): Transaction;
    public begin(
        isolationLevel?: IIsolationLevel,
        callback?: (err?: ConnectionError | TransactionError) => void,
    ): Transaction;
    public commit(): Promise<void>;
    public commit(callback: (err?: any) => void): void;
    public rollback(): Promise<void>;
    public rollback(callback: (err?: any) => void): void;
    public request(overrides?: IRequestOverrides): Request;
}

export declare class TransactionError extends MSSQLError {}

export declare class PreparedStatement extends events.EventEmitter {
    public transaction: Transaction;
    public prepared: boolean;
    public statement: string;
    public parameters: IRequestParameters;
    public stream?: boolean | undefined;
    public arrayRowMode?: boolean | undefined;
    public constructor(connection?: ConnectionPool, overrides?: IRequestOverrides);
    public constructor(transaction: Transaction, overrides?: IRequestOverrides);
    public input(name: string, type: (() => ISqlType) | ISqlType): PreparedStatement;
    public output(name: string, type: (() => ISqlType) | ISqlType): PreparedStatement;
    public replaceInput(name: string, type: (() => ISqlType) | ISqlType): PreparedStatement;
    public replaceOutput(name: string, type: (() => ISqlType) | ISqlType): PreparedStatement;
    public prepare(statement?: string): Promise<PreparedStatement>;
    public prepare(statement?: string, callback?: (err?: Error) => void): PreparedStatement;
    public execute(values: Object): Promise<IProcedureResult<any>>;
    public execute<Entity>(values: Object): Promise<IProcedureResult<Entity>>;
    public execute(values: Object, callback: (err?: Error, result?: IProcedureResult<any>) => void): Request;
    public execute<Entity>(values: Object, callback: (err?: Error, result?: IProcedureResult<Entity>) => void): Request;
    public unprepare(): Promise<void>;
    public unprepare(callback: (err?: Error) => void): PreparedStatement;
}

export declare class PreparedStatementError extends MSSQLError {}

/**
 * Open global connection pool.
 * @param config Connection configuration object or connection string
 */
export declare function connect(config: config | string): Promise<ConnectionPool>;

/**
 * Open global connection pool.
 * @param config Connection configuration object or connection string.
 * @param callback A callback which is called after connection has established, or an error has occurred
 */
export declare function connect(
    config: config | string,
    callback?: (err?: Error, pool?: ConnectionPool) => void,
): void;

/**
 * Close the global connection pool.
 * Resolves with that pool, or with null if there is no global pool.
 */
export declare function close(): Promise<ConnectionPool | null>;

/**
 * Close the global connection pool.
 * @param callback A callback which is called after the pool has closed, or an error has occurred
 * @returns That pool, or null if there is no global pool
 */
export declare function close(callback: (err?: Error | null) => void): ConnectionPool | null;

/**
 * Attach an event handler to the global connection pool, and to the pools of later connect calls.
 * @returns The global pool, or null if there is no global pool
 */
export declare function on(event: string, handler: (...args: any[]) => void): ConnectionPool | null;

/**
 * Detach an event handler from the global connection pool, and from the pools of later connect calls.
 * @returns The global pool, or null if there is no global pool
 */
export declare function removeListener(event: string, handler: (...args: any[]) => void): ConnectionPool | null;

/**
 * Alias of removeListener.
 */
export declare function off(event: string, handler: (...args: any[]) => void): ConnectionPool | null;

export declare function query(command: string): Promise<IResult<any>>;
export declare function query(command: readonly string[], ...interpolations: any[]): Promise<IResult<any>>;
export declare function query<Entity>(command: string): Promise<IResult<Entity>>;
export declare function query<Entity>(
    command: readonly string[],
    ...interpolations: any[]
): Promise<IResult<Entity>>;
export declare function query<Entity>(
    command: string,
    callback: (err?: Error, recordset?: IResult<Entity>) => void,
): void;

export declare function batch(command: string): Promise<IResult<any>>;
export declare function batch(command: readonly string[], ...interpolations: any[]): Promise<IResult<any>>;
export declare function batch<Entity>(command: string): Promise<IResult<Entity>>;
export declare function batch<Entity>(
    command: readonly string[],
    ...interpolations: any[]
): Promise<IResult<Entity>>;
export declare function batch<Entity>(
    command: string,
    callback: (err?: Error, recordset?: IResult<Entity>) => void,
): void;
