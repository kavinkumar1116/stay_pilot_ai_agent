
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model RentType
 * 
 */
export type RentType = $Result.DefaultSelection<Prisma.$RentTypePayload>
/**
 * Model PaymentMode
 * 
 */
export type PaymentMode = $Result.DefaultSelection<Prisma.$PaymentModePayload>
/**
 * Model RentConfiguration
 * 
 */
export type RentConfiguration = $Result.DefaultSelection<Prisma.$RentConfigurationPayload>
/**
 * Model ResidentRentAssignment
 * 
 */
export type ResidentRentAssignment = $Result.DefaultSelection<Prisma.$ResidentRentAssignmentPayload>
/**
 * Model ResidentRentHistory
 * 
 */
export type ResidentRentHistory = $Result.DefaultSelection<Prisma.$ResidentRentHistoryPayload>
/**
 * Model Invoice
 * 
 */
export type Invoice = $Result.DefaultSelection<Prisma.$InvoicePayload>
/**
 * Model InvoiceItem
 * 
 */
export type InvoiceItem = $Result.DefaultSelection<Prisma.$InvoiceItemPayload>
/**
 * Model Payment
 * 
 */
export type Payment = $Result.DefaultSelection<Prisma.$PaymentPayload>
/**
 * Model PaymentAllocation
 * 
 */
export type PaymentAllocation = $Result.DefaultSelection<Prisma.$PaymentAllocationPayload>
/**
 * Model SecurityDeposit
 * 
 */
export type SecurityDeposit = $Result.DefaultSelection<Prisma.$SecurityDepositPayload>
/**
 * Model DepositTransaction
 * 
 */
export type DepositTransaction = $Result.DefaultSelection<Prisma.$DepositTransactionPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const MasterStatus: {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE'
};

export type MasterStatus = (typeof MasterStatus)[keyof typeof MasterStatus]


export const InvoiceStatus: {
  DRAFT: 'DRAFT',
  UNPAID: 'UNPAID',
  PARTIALLY_PAID: 'PARTIALLY_PAID',
  PAID: 'PAID',
  OVERDUE: 'OVERDUE',
  CANCELLED: 'CANCELLED'
};

export type InvoiceStatus = (typeof InvoiceStatus)[keyof typeof InvoiceStatus]


export const DepositStatus: {
  PENDING: 'PENDING',
  COLLECTED: 'COLLECTED',
  PARTIALLY_REFUNDED: 'PARTIALLY_REFUNDED',
  REFUNDED: 'REFUNDED'
};

export type DepositStatus = (typeof DepositStatus)[keyof typeof DepositStatus]


export const DepositTxType: {
  COLLECTION: 'COLLECTION',
  DEDUCTION: 'DEDUCTION',
  REFUND: 'REFUND'
};

export type DepositTxType = (typeof DepositTxType)[keyof typeof DepositTxType]

}

export type MasterStatus = $Enums.MasterStatus

export const MasterStatus: typeof $Enums.MasterStatus

export type InvoiceStatus = $Enums.InvoiceStatus

export const InvoiceStatus: typeof $Enums.InvoiceStatus

export type DepositStatus = $Enums.DepositStatus

export const DepositStatus: typeof $Enums.DepositStatus

export type DepositTxType = $Enums.DepositTxType

export const DepositTxType: typeof $Enums.DepositTxType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more RentTypes
 * const rentTypes = await prisma.rentType.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more RentTypes
   * const rentTypes = await prisma.rentType.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.rentType`: Exposes CRUD operations for the **RentType** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RentTypes
    * const rentTypes = await prisma.rentType.findMany()
    * ```
    */
  get rentType(): Prisma.RentTypeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.paymentMode`: Exposes CRUD operations for the **PaymentMode** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PaymentModes
    * const paymentModes = await prisma.paymentMode.findMany()
    * ```
    */
  get paymentMode(): Prisma.PaymentModeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rentConfiguration`: Exposes CRUD operations for the **RentConfiguration** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RentConfigurations
    * const rentConfigurations = await prisma.rentConfiguration.findMany()
    * ```
    */
  get rentConfiguration(): Prisma.RentConfigurationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.residentRentAssignment`: Exposes CRUD operations for the **ResidentRentAssignment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResidentRentAssignments
    * const residentRentAssignments = await prisma.residentRentAssignment.findMany()
    * ```
    */
  get residentRentAssignment(): Prisma.ResidentRentAssignmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.residentRentHistory`: Exposes CRUD operations for the **ResidentRentHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResidentRentHistories
    * const residentRentHistories = await prisma.residentRentHistory.findMany()
    * ```
    */
  get residentRentHistory(): Prisma.ResidentRentHistoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.invoice`: Exposes CRUD operations for the **Invoice** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Invoices
    * const invoices = await prisma.invoice.findMany()
    * ```
    */
  get invoice(): Prisma.InvoiceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.invoiceItem`: Exposes CRUD operations for the **InvoiceItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InvoiceItems
    * const invoiceItems = await prisma.invoiceItem.findMany()
    * ```
    */
  get invoiceItem(): Prisma.InvoiceItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.payment`: Exposes CRUD operations for the **Payment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Payments
    * const payments = await prisma.payment.findMany()
    * ```
    */
  get payment(): Prisma.PaymentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.paymentAllocation`: Exposes CRUD operations for the **PaymentAllocation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PaymentAllocations
    * const paymentAllocations = await prisma.paymentAllocation.findMany()
    * ```
    */
  get paymentAllocation(): Prisma.PaymentAllocationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.securityDeposit`: Exposes CRUD operations for the **SecurityDeposit** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SecurityDeposits
    * const securityDeposits = await prisma.securityDeposit.findMany()
    * ```
    */
  get securityDeposit(): Prisma.SecurityDepositDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.depositTransaction`: Exposes CRUD operations for the **DepositTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DepositTransactions
    * const depositTransactions = await prisma.depositTransaction.findMany()
    * ```
    */
  get depositTransaction(): Prisma.DepositTransactionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    RentType: 'RentType',
    PaymentMode: 'PaymentMode',
    RentConfiguration: 'RentConfiguration',
    ResidentRentAssignment: 'ResidentRentAssignment',
    ResidentRentHistory: 'ResidentRentHistory',
    Invoice: 'Invoice',
    InvoiceItem: 'InvoiceItem',
    Payment: 'Payment',
    PaymentAllocation: 'PaymentAllocation',
    SecurityDeposit: 'SecurityDeposit',
    DepositTransaction: 'DepositTransaction',
    AuditLog: 'AuditLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "rentType" | "paymentMode" | "rentConfiguration" | "residentRentAssignment" | "residentRentHistory" | "invoice" | "invoiceItem" | "payment" | "paymentAllocation" | "securityDeposit" | "depositTransaction" | "auditLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      RentType: {
        payload: Prisma.$RentTypePayload<ExtArgs>
        fields: Prisma.RentTypeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RentTypeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RentTypeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload>
          }
          findFirst: {
            args: Prisma.RentTypeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RentTypeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload>
          }
          findMany: {
            args: Prisma.RentTypeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload>[]
          }
          create: {
            args: Prisma.RentTypeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload>
          }
          createMany: {
            args: Prisma.RentTypeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RentTypeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload>[]
          }
          delete: {
            args: Prisma.RentTypeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload>
          }
          update: {
            args: Prisma.RentTypeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload>
          }
          deleteMany: {
            args: Prisma.RentTypeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RentTypeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RentTypeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload>[]
          }
          upsert: {
            args: Prisma.RentTypeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentTypePayload>
          }
          aggregate: {
            args: Prisma.RentTypeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRentType>
          }
          groupBy: {
            args: Prisma.RentTypeGroupByArgs<ExtArgs>
            result: $Utils.Optional<RentTypeGroupByOutputType>[]
          }
          count: {
            args: Prisma.RentTypeCountArgs<ExtArgs>
            result: $Utils.Optional<RentTypeCountAggregateOutputType> | number
          }
        }
      }
      PaymentMode: {
        payload: Prisma.$PaymentModePayload<ExtArgs>
        fields: Prisma.PaymentModeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentModeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentModeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload>
          }
          findFirst: {
            args: Prisma.PaymentModeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentModeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload>
          }
          findMany: {
            args: Prisma.PaymentModeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload>[]
          }
          create: {
            args: Prisma.PaymentModeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload>
          }
          createMany: {
            args: Prisma.PaymentModeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentModeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload>[]
          }
          delete: {
            args: Prisma.PaymentModeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload>
          }
          update: {
            args: Prisma.PaymentModeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload>
          }
          deleteMany: {
            args: Prisma.PaymentModeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentModeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PaymentModeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload>[]
          }
          upsert: {
            args: Prisma.PaymentModeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentModePayload>
          }
          aggregate: {
            args: Prisma.PaymentModeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePaymentMode>
          }
          groupBy: {
            args: Prisma.PaymentModeGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentModeGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentModeCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentModeCountAggregateOutputType> | number
          }
        }
      }
      RentConfiguration: {
        payload: Prisma.$RentConfigurationPayload<ExtArgs>
        fields: Prisma.RentConfigurationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RentConfigurationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RentConfigurationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload>
          }
          findFirst: {
            args: Prisma.RentConfigurationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RentConfigurationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload>
          }
          findMany: {
            args: Prisma.RentConfigurationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload>[]
          }
          create: {
            args: Prisma.RentConfigurationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload>
          }
          createMany: {
            args: Prisma.RentConfigurationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RentConfigurationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload>[]
          }
          delete: {
            args: Prisma.RentConfigurationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload>
          }
          update: {
            args: Prisma.RentConfigurationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload>
          }
          deleteMany: {
            args: Prisma.RentConfigurationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RentConfigurationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RentConfigurationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload>[]
          }
          upsert: {
            args: Prisma.RentConfigurationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RentConfigurationPayload>
          }
          aggregate: {
            args: Prisma.RentConfigurationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRentConfiguration>
          }
          groupBy: {
            args: Prisma.RentConfigurationGroupByArgs<ExtArgs>
            result: $Utils.Optional<RentConfigurationGroupByOutputType>[]
          }
          count: {
            args: Prisma.RentConfigurationCountArgs<ExtArgs>
            result: $Utils.Optional<RentConfigurationCountAggregateOutputType> | number
          }
        }
      }
      ResidentRentAssignment: {
        payload: Prisma.$ResidentRentAssignmentPayload<ExtArgs>
        fields: Prisma.ResidentRentAssignmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResidentRentAssignmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResidentRentAssignmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload>
          }
          findFirst: {
            args: Prisma.ResidentRentAssignmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResidentRentAssignmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload>
          }
          findMany: {
            args: Prisma.ResidentRentAssignmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload>[]
          }
          create: {
            args: Prisma.ResidentRentAssignmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload>
          }
          createMany: {
            args: Prisma.ResidentRentAssignmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResidentRentAssignmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload>[]
          }
          delete: {
            args: Prisma.ResidentRentAssignmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload>
          }
          update: {
            args: Prisma.ResidentRentAssignmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload>
          }
          deleteMany: {
            args: Prisma.ResidentRentAssignmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResidentRentAssignmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResidentRentAssignmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload>[]
          }
          upsert: {
            args: Prisma.ResidentRentAssignmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentAssignmentPayload>
          }
          aggregate: {
            args: Prisma.ResidentRentAssignmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResidentRentAssignment>
          }
          groupBy: {
            args: Prisma.ResidentRentAssignmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResidentRentAssignmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResidentRentAssignmentCountArgs<ExtArgs>
            result: $Utils.Optional<ResidentRentAssignmentCountAggregateOutputType> | number
          }
        }
      }
      ResidentRentHistory: {
        payload: Prisma.$ResidentRentHistoryPayload<ExtArgs>
        fields: Prisma.ResidentRentHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResidentRentHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResidentRentHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload>
          }
          findFirst: {
            args: Prisma.ResidentRentHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResidentRentHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload>
          }
          findMany: {
            args: Prisma.ResidentRentHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload>[]
          }
          create: {
            args: Prisma.ResidentRentHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload>
          }
          createMany: {
            args: Prisma.ResidentRentHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResidentRentHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload>[]
          }
          delete: {
            args: Prisma.ResidentRentHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload>
          }
          update: {
            args: Prisma.ResidentRentHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload>
          }
          deleteMany: {
            args: Prisma.ResidentRentHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResidentRentHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResidentRentHistoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload>[]
          }
          upsert: {
            args: Prisma.ResidentRentHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentRentHistoryPayload>
          }
          aggregate: {
            args: Prisma.ResidentRentHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResidentRentHistory>
          }
          groupBy: {
            args: Prisma.ResidentRentHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResidentRentHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResidentRentHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<ResidentRentHistoryCountAggregateOutputType> | number
          }
        }
      }
      Invoice: {
        payload: Prisma.$InvoicePayload<ExtArgs>
        fields: Prisma.InvoiceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InvoiceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InvoiceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload>
          }
          findFirst: {
            args: Prisma.InvoiceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InvoiceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload>
          }
          findMany: {
            args: Prisma.InvoiceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload>[]
          }
          create: {
            args: Prisma.InvoiceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload>
          }
          createMany: {
            args: Prisma.InvoiceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InvoiceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload>[]
          }
          delete: {
            args: Prisma.InvoiceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload>
          }
          update: {
            args: Prisma.InvoiceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload>
          }
          deleteMany: {
            args: Prisma.InvoiceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InvoiceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InvoiceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload>[]
          }
          upsert: {
            args: Prisma.InvoiceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoicePayload>
          }
          aggregate: {
            args: Prisma.InvoiceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInvoice>
          }
          groupBy: {
            args: Prisma.InvoiceGroupByArgs<ExtArgs>
            result: $Utils.Optional<InvoiceGroupByOutputType>[]
          }
          count: {
            args: Prisma.InvoiceCountArgs<ExtArgs>
            result: $Utils.Optional<InvoiceCountAggregateOutputType> | number
          }
        }
      }
      InvoiceItem: {
        payload: Prisma.$InvoiceItemPayload<ExtArgs>
        fields: Prisma.InvoiceItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InvoiceItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InvoiceItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload>
          }
          findFirst: {
            args: Prisma.InvoiceItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InvoiceItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload>
          }
          findMany: {
            args: Prisma.InvoiceItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload>[]
          }
          create: {
            args: Prisma.InvoiceItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload>
          }
          createMany: {
            args: Prisma.InvoiceItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InvoiceItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload>[]
          }
          delete: {
            args: Prisma.InvoiceItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload>
          }
          update: {
            args: Prisma.InvoiceItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload>
          }
          deleteMany: {
            args: Prisma.InvoiceItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InvoiceItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InvoiceItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload>[]
          }
          upsert: {
            args: Prisma.InvoiceItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InvoiceItemPayload>
          }
          aggregate: {
            args: Prisma.InvoiceItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInvoiceItem>
          }
          groupBy: {
            args: Prisma.InvoiceItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<InvoiceItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.InvoiceItemCountArgs<ExtArgs>
            result: $Utils.Optional<InvoiceItemCountAggregateOutputType> | number
          }
        }
      }
      Payment: {
        payload: Prisma.$PaymentPayload<ExtArgs>
        fields: Prisma.PaymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          findFirst: {
            args: Prisma.PaymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          findMany: {
            args: Prisma.PaymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          create: {
            args: Prisma.PaymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          createMany: {
            args: Prisma.PaymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          delete: {
            args: Prisma.PaymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          update: {
            args: Prisma.PaymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          deleteMany: {
            args: Prisma.PaymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PaymentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          upsert: {
            args: Prisma.PaymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          aggregate: {
            args: Prisma.PaymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePayment>
          }
          groupBy: {
            args: Prisma.PaymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentCountAggregateOutputType> | number
          }
        }
      }
      PaymentAllocation: {
        payload: Prisma.$PaymentAllocationPayload<ExtArgs>
        fields: Prisma.PaymentAllocationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentAllocationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentAllocationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>
          }
          findFirst: {
            args: Prisma.PaymentAllocationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentAllocationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>
          }
          findMany: {
            args: Prisma.PaymentAllocationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>[]
          }
          create: {
            args: Prisma.PaymentAllocationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>
          }
          createMany: {
            args: Prisma.PaymentAllocationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentAllocationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>[]
          }
          delete: {
            args: Prisma.PaymentAllocationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>
          }
          update: {
            args: Prisma.PaymentAllocationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>
          }
          deleteMany: {
            args: Prisma.PaymentAllocationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentAllocationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PaymentAllocationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>[]
          }
          upsert: {
            args: Prisma.PaymentAllocationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>
          }
          aggregate: {
            args: Prisma.PaymentAllocationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePaymentAllocation>
          }
          groupBy: {
            args: Prisma.PaymentAllocationGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentAllocationGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentAllocationCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentAllocationCountAggregateOutputType> | number
          }
        }
      }
      SecurityDeposit: {
        payload: Prisma.$SecurityDepositPayload<ExtArgs>
        fields: Prisma.SecurityDepositFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SecurityDepositFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SecurityDepositFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload>
          }
          findFirst: {
            args: Prisma.SecurityDepositFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SecurityDepositFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload>
          }
          findMany: {
            args: Prisma.SecurityDepositFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload>[]
          }
          create: {
            args: Prisma.SecurityDepositCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload>
          }
          createMany: {
            args: Prisma.SecurityDepositCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SecurityDepositCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload>[]
          }
          delete: {
            args: Prisma.SecurityDepositDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload>
          }
          update: {
            args: Prisma.SecurityDepositUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload>
          }
          deleteMany: {
            args: Prisma.SecurityDepositDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SecurityDepositUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SecurityDepositUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload>[]
          }
          upsert: {
            args: Prisma.SecurityDepositUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SecurityDepositPayload>
          }
          aggregate: {
            args: Prisma.SecurityDepositAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSecurityDeposit>
          }
          groupBy: {
            args: Prisma.SecurityDepositGroupByArgs<ExtArgs>
            result: $Utils.Optional<SecurityDepositGroupByOutputType>[]
          }
          count: {
            args: Prisma.SecurityDepositCountArgs<ExtArgs>
            result: $Utils.Optional<SecurityDepositCountAggregateOutputType> | number
          }
        }
      }
      DepositTransaction: {
        payload: Prisma.$DepositTransactionPayload<ExtArgs>
        fields: Prisma.DepositTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DepositTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DepositTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload>
          }
          findFirst: {
            args: Prisma.DepositTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DepositTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload>
          }
          findMany: {
            args: Prisma.DepositTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload>[]
          }
          create: {
            args: Prisma.DepositTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload>
          }
          createMany: {
            args: Prisma.DepositTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DepositTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload>[]
          }
          delete: {
            args: Prisma.DepositTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload>
          }
          update: {
            args: Prisma.DepositTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload>
          }
          deleteMany: {
            args: Prisma.DepositTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DepositTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DepositTransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload>[]
          }
          upsert: {
            args: Prisma.DepositTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositTransactionPayload>
          }
          aggregate: {
            args: Prisma.DepositTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDepositTransaction>
          }
          groupBy: {
            args: Prisma.DepositTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<DepositTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.DepositTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<DepositTransactionCountAggregateOutputType> | number
          }
        }
      }
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AuditLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    rentType?: RentTypeOmit
    paymentMode?: PaymentModeOmit
    rentConfiguration?: RentConfigurationOmit
    residentRentAssignment?: ResidentRentAssignmentOmit
    residentRentHistory?: ResidentRentHistoryOmit
    invoice?: InvoiceOmit
    invoiceItem?: InvoiceItemOmit
    payment?: PaymentOmit
    paymentAllocation?: PaymentAllocationOmit
    securityDeposit?: SecurityDepositOmit
    depositTransaction?: DepositTransactionOmit
    auditLog?: AuditLogOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ResidentRentAssignmentCountOutputType
   */

  export type ResidentRentAssignmentCountOutputType = {
    history: number
  }

  export type ResidentRentAssignmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    history?: boolean | ResidentRentAssignmentCountOutputTypeCountHistoryArgs
  }

  // Custom InputTypes
  /**
   * ResidentRentAssignmentCountOutputType without action
   */
  export type ResidentRentAssignmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignmentCountOutputType
     */
    select?: ResidentRentAssignmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ResidentRentAssignmentCountOutputType without action
   */
  export type ResidentRentAssignmentCountOutputTypeCountHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResidentRentHistoryWhereInput
  }


  /**
   * Count Type InvoiceCountOutputType
   */

  export type InvoiceCountOutputType = {
    items: number
    payments: number
    paymentAllocations: number
  }

  export type InvoiceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | InvoiceCountOutputTypeCountItemsArgs
    payments?: boolean | InvoiceCountOutputTypeCountPaymentsArgs
    paymentAllocations?: boolean | InvoiceCountOutputTypeCountPaymentAllocationsArgs
  }

  // Custom InputTypes
  /**
   * InvoiceCountOutputType without action
   */
  export type InvoiceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceCountOutputType
     */
    select?: InvoiceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InvoiceCountOutputType without action
   */
  export type InvoiceCountOutputTypeCountItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InvoiceItemWhereInput
  }

  /**
   * InvoiceCountOutputType without action
   */
  export type InvoiceCountOutputTypeCountPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentWhereInput
  }

  /**
   * InvoiceCountOutputType without action
   */
  export type InvoiceCountOutputTypeCountPaymentAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentAllocationWhereInput
  }


  /**
   * Count Type PaymentCountOutputType
   */

  export type PaymentCountOutputType = {
    allocations: number
  }

  export type PaymentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    allocations?: boolean | PaymentCountOutputTypeCountAllocationsArgs
  }

  // Custom InputTypes
  /**
   * PaymentCountOutputType without action
   */
  export type PaymentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentCountOutputType
     */
    select?: PaymentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PaymentCountOutputType without action
   */
  export type PaymentCountOutputTypeCountAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentAllocationWhereInput
  }


  /**
   * Count Type SecurityDepositCountOutputType
   */

  export type SecurityDepositCountOutputType = {
    transactions: number
  }

  export type SecurityDepositCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactions?: boolean | SecurityDepositCountOutputTypeCountTransactionsArgs
  }

  // Custom InputTypes
  /**
   * SecurityDepositCountOutputType without action
   */
  export type SecurityDepositCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDepositCountOutputType
     */
    select?: SecurityDepositCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SecurityDepositCountOutputType without action
   */
  export type SecurityDepositCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepositTransactionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model RentType
   */

  export type AggregateRentType = {
    _count: RentTypeCountAggregateOutputType | null
    _min: RentTypeMinAggregateOutputType | null
    _max: RentTypeMaxAggregateOutputType | null
  }

  export type RentTypeMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    name: string | null
    billingFrequency: string | null
    description: string | null
    status: $Enums.MasterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RentTypeMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    name: string | null
    billingFrequency: string | null
    description: string | null
    status: $Enums.MasterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RentTypeCountAggregateOutputType = {
    id: number
    tenantId: number
    name: number
    billingFrequency: number
    description: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RentTypeMinAggregateInputType = {
    id?: true
    tenantId?: true
    name?: true
    billingFrequency?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RentTypeMaxAggregateInputType = {
    id?: true
    tenantId?: true
    name?: true
    billingFrequency?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RentTypeCountAggregateInputType = {
    id?: true
    tenantId?: true
    name?: true
    billingFrequency?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RentTypeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RentType to aggregate.
     */
    where?: RentTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RentTypes to fetch.
     */
    orderBy?: RentTypeOrderByWithRelationInput | RentTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RentTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RentTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RentTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RentTypes
    **/
    _count?: true | RentTypeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RentTypeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RentTypeMaxAggregateInputType
  }

  export type GetRentTypeAggregateType<T extends RentTypeAggregateArgs> = {
        [P in keyof T & keyof AggregateRentType]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRentType[P]>
      : GetScalarType<T[P], AggregateRentType[P]>
  }




  export type RentTypeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RentTypeWhereInput
    orderBy?: RentTypeOrderByWithAggregationInput | RentTypeOrderByWithAggregationInput[]
    by: RentTypeScalarFieldEnum[] | RentTypeScalarFieldEnum
    having?: RentTypeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RentTypeCountAggregateInputType | true
    _min?: RentTypeMinAggregateInputType
    _max?: RentTypeMaxAggregateInputType
  }

  export type RentTypeGroupByOutputType = {
    id: string
    tenantId: string
    name: string
    billingFrequency: string
    description: string | null
    status: $Enums.MasterStatus
    createdAt: Date
    updatedAt: Date
    _count: RentTypeCountAggregateOutputType | null
    _min: RentTypeMinAggregateOutputType | null
    _max: RentTypeMaxAggregateOutputType | null
  }

  type GetRentTypeGroupByPayload<T extends RentTypeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RentTypeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RentTypeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RentTypeGroupByOutputType[P]>
            : GetScalarType<T[P], RentTypeGroupByOutputType[P]>
        }
      >
    >


  export type RentTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    name?: boolean
    billingFrequency?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["rentType"]>

  export type RentTypeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    name?: boolean
    billingFrequency?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["rentType"]>

  export type RentTypeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    name?: boolean
    billingFrequency?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["rentType"]>

  export type RentTypeSelectScalar = {
    id?: boolean
    tenantId?: boolean
    name?: boolean
    billingFrequency?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RentTypeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "name" | "billingFrequency" | "description" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["rentType"]>

  export type $RentTypePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RentType"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      name: string
      billingFrequency: string
      description: string | null
      status: $Enums.MasterStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["rentType"]>
    composites: {}
  }

  type RentTypeGetPayload<S extends boolean | null | undefined | RentTypeDefaultArgs> = $Result.GetResult<Prisma.$RentTypePayload, S>

  type RentTypeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RentTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RentTypeCountAggregateInputType | true
    }

  export interface RentTypeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RentType'], meta: { name: 'RentType' } }
    /**
     * Find zero or one RentType that matches the filter.
     * @param {RentTypeFindUniqueArgs} args - Arguments to find a RentType
     * @example
     * // Get one RentType
     * const rentType = await prisma.rentType.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RentTypeFindUniqueArgs>(args: SelectSubset<T, RentTypeFindUniqueArgs<ExtArgs>>): Prisma__RentTypeClient<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RentType that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RentTypeFindUniqueOrThrowArgs} args - Arguments to find a RentType
     * @example
     * // Get one RentType
     * const rentType = await prisma.rentType.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RentTypeFindUniqueOrThrowArgs>(args: SelectSubset<T, RentTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RentTypeClient<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RentType that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentTypeFindFirstArgs} args - Arguments to find a RentType
     * @example
     * // Get one RentType
     * const rentType = await prisma.rentType.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RentTypeFindFirstArgs>(args?: SelectSubset<T, RentTypeFindFirstArgs<ExtArgs>>): Prisma__RentTypeClient<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RentType that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentTypeFindFirstOrThrowArgs} args - Arguments to find a RentType
     * @example
     * // Get one RentType
     * const rentType = await prisma.rentType.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RentTypeFindFirstOrThrowArgs>(args?: SelectSubset<T, RentTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma__RentTypeClient<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RentTypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentTypeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RentTypes
     * const rentTypes = await prisma.rentType.findMany()
     * 
     * // Get first 10 RentTypes
     * const rentTypes = await prisma.rentType.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rentTypeWithIdOnly = await prisma.rentType.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RentTypeFindManyArgs>(args?: SelectSubset<T, RentTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RentType.
     * @param {RentTypeCreateArgs} args - Arguments to create a RentType.
     * @example
     * // Create one RentType
     * const RentType = await prisma.rentType.create({
     *   data: {
     *     // ... data to create a RentType
     *   }
     * })
     * 
     */
    create<T extends RentTypeCreateArgs>(args: SelectSubset<T, RentTypeCreateArgs<ExtArgs>>): Prisma__RentTypeClient<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RentTypes.
     * @param {RentTypeCreateManyArgs} args - Arguments to create many RentTypes.
     * @example
     * // Create many RentTypes
     * const rentType = await prisma.rentType.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RentTypeCreateManyArgs>(args?: SelectSubset<T, RentTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RentTypes and returns the data saved in the database.
     * @param {RentTypeCreateManyAndReturnArgs} args - Arguments to create many RentTypes.
     * @example
     * // Create many RentTypes
     * const rentType = await prisma.rentType.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RentTypes and only return the `id`
     * const rentTypeWithIdOnly = await prisma.rentType.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RentTypeCreateManyAndReturnArgs>(args?: SelectSubset<T, RentTypeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RentType.
     * @param {RentTypeDeleteArgs} args - Arguments to delete one RentType.
     * @example
     * // Delete one RentType
     * const RentType = await prisma.rentType.delete({
     *   where: {
     *     // ... filter to delete one RentType
     *   }
     * })
     * 
     */
    delete<T extends RentTypeDeleteArgs>(args: SelectSubset<T, RentTypeDeleteArgs<ExtArgs>>): Prisma__RentTypeClient<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RentType.
     * @param {RentTypeUpdateArgs} args - Arguments to update one RentType.
     * @example
     * // Update one RentType
     * const rentType = await prisma.rentType.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RentTypeUpdateArgs>(args: SelectSubset<T, RentTypeUpdateArgs<ExtArgs>>): Prisma__RentTypeClient<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RentTypes.
     * @param {RentTypeDeleteManyArgs} args - Arguments to filter RentTypes to delete.
     * @example
     * // Delete a few RentTypes
     * const { count } = await prisma.rentType.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RentTypeDeleteManyArgs>(args?: SelectSubset<T, RentTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RentTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentTypeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RentTypes
     * const rentType = await prisma.rentType.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RentTypeUpdateManyArgs>(args: SelectSubset<T, RentTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RentTypes and returns the data updated in the database.
     * @param {RentTypeUpdateManyAndReturnArgs} args - Arguments to update many RentTypes.
     * @example
     * // Update many RentTypes
     * const rentType = await prisma.rentType.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RentTypes and only return the `id`
     * const rentTypeWithIdOnly = await prisma.rentType.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RentTypeUpdateManyAndReturnArgs>(args: SelectSubset<T, RentTypeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RentType.
     * @param {RentTypeUpsertArgs} args - Arguments to update or create a RentType.
     * @example
     * // Update or create a RentType
     * const rentType = await prisma.rentType.upsert({
     *   create: {
     *     // ... data to create a RentType
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RentType we want to update
     *   }
     * })
     */
    upsert<T extends RentTypeUpsertArgs>(args: SelectSubset<T, RentTypeUpsertArgs<ExtArgs>>): Prisma__RentTypeClient<$Result.GetResult<Prisma.$RentTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RentTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentTypeCountArgs} args - Arguments to filter RentTypes to count.
     * @example
     * // Count the number of RentTypes
     * const count = await prisma.rentType.count({
     *   where: {
     *     // ... the filter for the RentTypes we want to count
     *   }
     * })
    **/
    count<T extends RentTypeCountArgs>(
      args?: Subset<T, RentTypeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RentTypeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RentType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentTypeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RentTypeAggregateArgs>(args: Subset<T, RentTypeAggregateArgs>): Prisma.PrismaPromise<GetRentTypeAggregateType<T>>

    /**
     * Group by RentType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentTypeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RentTypeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RentTypeGroupByArgs['orderBy'] }
        : { orderBy?: RentTypeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RentTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRentTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RentType model
   */
  readonly fields: RentTypeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RentType.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RentTypeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RentType model
   */
  interface RentTypeFieldRefs {
    readonly id: FieldRef<"RentType", 'String'>
    readonly tenantId: FieldRef<"RentType", 'String'>
    readonly name: FieldRef<"RentType", 'String'>
    readonly billingFrequency: FieldRef<"RentType", 'String'>
    readonly description: FieldRef<"RentType", 'String'>
    readonly status: FieldRef<"RentType", 'MasterStatus'>
    readonly createdAt: FieldRef<"RentType", 'DateTime'>
    readonly updatedAt: FieldRef<"RentType", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RentType findUnique
   */
  export type RentTypeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * Filter, which RentType to fetch.
     */
    where: RentTypeWhereUniqueInput
  }

  /**
   * RentType findUniqueOrThrow
   */
  export type RentTypeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * Filter, which RentType to fetch.
     */
    where: RentTypeWhereUniqueInput
  }

  /**
   * RentType findFirst
   */
  export type RentTypeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * Filter, which RentType to fetch.
     */
    where?: RentTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RentTypes to fetch.
     */
    orderBy?: RentTypeOrderByWithRelationInput | RentTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RentTypes.
     */
    cursor?: RentTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RentTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RentTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RentTypes.
     */
    distinct?: RentTypeScalarFieldEnum | RentTypeScalarFieldEnum[]
  }

  /**
   * RentType findFirstOrThrow
   */
  export type RentTypeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * Filter, which RentType to fetch.
     */
    where?: RentTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RentTypes to fetch.
     */
    orderBy?: RentTypeOrderByWithRelationInput | RentTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RentTypes.
     */
    cursor?: RentTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RentTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RentTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RentTypes.
     */
    distinct?: RentTypeScalarFieldEnum | RentTypeScalarFieldEnum[]
  }

  /**
   * RentType findMany
   */
  export type RentTypeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * Filter, which RentTypes to fetch.
     */
    where?: RentTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RentTypes to fetch.
     */
    orderBy?: RentTypeOrderByWithRelationInput | RentTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RentTypes.
     */
    cursor?: RentTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RentTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RentTypes.
     */
    skip?: number
    distinct?: RentTypeScalarFieldEnum | RentTypeScalarFieldEnum[]
  }

  /**
   * RentType create
   */
  export type RentTypeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * The data needed to create a RentType.
     */
    data: XOR<RentTypeCreateInput, RentTypeUncheckedCreateInput>
  }

  /**
   * RentType createMany
   */
  export type RentTypeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RentTypes.
     */
    data: RentTypeCreateManyInput | RentTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RentType createManyAndReturn
   */
  export type RentTypeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * The data used to create many RentTypes.
     */
    data: RentTypeCreateManyInput | RentTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RentType update
   */
  export type RentTypeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * The data needed to update a RentType.
     */
    data: XOR<RentTypeUpdateInput, RentTypeUncheckedUpdateInput>
    /**
     * Choose, which RentType to update.
     */
    where: RentTypeWhereUniqueInput
  }

  /**
   * RentType updateMany
   */
  export type RentTypeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RentTypes.
     */
    data: XOR<RentTypeUpdateManyMutationInput, RentTypeUncheckedUpdateManyInput>
    /**
     * Filter which RentTypes to update
     */
    where?: RentTypeWhereInput
    /**
     * Limit how many RentTypes to update.
     */
    limit?: number
  }

  /**
   * RentType updateManyAndReturn
   */
  export type RentTypeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * The data used to update RentTypes.
     */
    data: XOR<RentTypeUpdateManyMutationInput, RentTypeUncheckedUpdateManyInput>
    /**
     * Filter which RentTypes to update
     */
    where?: RentTypeWhereInput
    /**
     * Limit how many RentTypes to update.
     */
    limit?: number
  }

  /**
   * RentType upsert
   */
  export type RentTypeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * The filter to search for the RentType to update in case it exists.
     */
    where: RentTypeWhereUniqueInput
    /**
     * In case the RentType found by the `where` argument doesn't exist, create a new RentType with this data.
     */
    create: XOR<RentTypeCreateInput, RentTypeUncheckedCreateInput>
    /**
     * In case the RentType was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RentTypeUpdateInput, RentTypeUncheckedUpdateInput>
  }

  /**
   * RentType delete
   */
  export type RentTypeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
    /**
     * Filter which RentType to delete.
     */
    where: RentTypeWhereUniqueInput
  }

  /**
   * RentType deleteMany
   */
  export type RentTypeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RentTypes to delete
     */
    where?: RentTypeWhereInput
    /**
     * Limit how many RentTypes to delete.
     */
    limit?: number
  }

  /**
   * RentType without action
   */
  export type RentTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentType
     */
    select?: RentTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentType
     */
    omit?: RentTypeOmit<ExtArgs> | null
  }


  /**
   * Model PaymentMode
   */

  export type AggregatePaymentMode = {
    _count: PaymentModeCountAggregateOutputType | null
    _min: PaymentModeMinAggregateOutputType | null
    _max: PaymentModeMaxAggregateOutputType | null
  }

  export type PaymentModeMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    propertyId: string | null
    propertyName: string | null
    provider: string | null
    name: string | null
    upiId: string | null
    merchantName: string | null
    razorpayKeyId: string | null
    razorpayKeySecret: string | null
    status: $Enums.MasterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PaymentModeMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    propertyId: string | null
    propertyName: string | null
    provider: string | null
    name: string | null
    upiId: string | null
    merchantName: string | null
    razorpayKeyId: string | null
    razorpayKeySecret: string | null
    status: $Enums.MasterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PaymentModeCountAggregateOutputType = {
    id: number
    tenantId: number
    propertyId: number
    propertyName: number
    provider: number
    name: number
    upiId: number
    merchantName: number
    razorpayKeyId: number
    razorpayKeySecret: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PaymentModeMinAggregateInputType = {
    id?: true
    tenantId?: true
    propertyId?: true
    propertyName?: true
    provider?: true
    name?: true
    upiId?: true
    merchantName?: true
    razorpayKeyId?: true
    razorpayKeySecret?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PaymentModeMaxAggregateInputType = {
    id?: true
    tenantId?: true
    propertyId?: true
    propertyName?: true
    provider?: true
    name?: true
    upiId?: true
    merchantName?: true
    razorpayKeyId?: true
    razorpayKeySecret?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PaymentModeCountAggregateInputType = {
    id?: true
    tenantId?: true
    propertyId?: true
    propertyName?: true
    provider?: true
    name?: true
    upiId?: true
    merchantName?: true
    razorpayKeyId?: true
    razorpayKeySecret?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PaymentModeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentMode to aggregate.
     */
    where?: PaymentModeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentModes to fetch.
     */
    orderBy?: PaymentModeOrderByWithRelationInput | PaymentModeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentModeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentModes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentModes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PaymentModes
    **/
    _count?: true | PaymentModeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentModeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentModeMaxAggregateInputType
  }

  export type GetPaymentModeAggregateType<T extends PaymentModeAggregateArgs> = {
        [P in keyof T & keyof AggregatePaymentMode]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePaymentMode[P]>
      : GetScalarType<T[P], AggregatePaymentMode[P]>
  }




  export type PaymentModeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentModeWhereInput
    orderBy?: PaymentModeOrderByWithAggregationInput | PaymentModeOrderByWithAggregationInput[]
    by: PaymentModeScalarFieldEnum[] | PaymentModeScalarFieldEnum
    having?: PaymentModeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentModeCountAggregateInputType | true
    _min?: PaymentModeMinAggregateInputType
    _max?: PaymentModeMaxAggregateInputType
  }

  export type PaymentModeGroupByOutputType = {
    id: string
    tenantId: string
    propertyId: string | null
    propertyName: string | null
    provider: string
    name: string
    upiId: string | null
    merchantName: string | null
    razorpayKeyId: string | null
    razorpayKeySecret: string | null
    status: $Enums.MasterStatus
    createdAt: Date
    updatedAt: Date
    _count: PaymentModeCountAggregateOutputType | null
    _min: PaymentModeMinAggregateOutputType | null
    _max: PaymentModeMaxAggregateOutputType | null
  }

  type GetPaymentModeGroupByPayload<T extends PaymentModeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentModeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentModeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentModeGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentModeGroupByOutputType[P]>
        }
      >
    >


  export type PaymentModeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    propertyId?: boolean
    propertyName?: boolean
    provider?: boolean
    name?: boolean
    upiId?: boolean
    merchantName?: boolean
    razorpayKeyId?: boolean
    razorpayKeySecret?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["paymentMode"]>

  export type PaymentModeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    propertyId?: boolean
    propertyName?: boolean
    provider?: boolean
    name?: boolean
    upiId?: boolean
    merchantName?: boolean
    razorpayKeyId?: boolean
    razorpayKeySecret?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["paymentMode"]>

  export type PaymentModeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    propertyId?: boolean
    propertyName?: boolean
    provider?: boolean
    name?: boolean
    upiId?: boolean
    merchantName?: boolean
    razorpayKeyId?: boolean
    razorpayKeySecret?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["paymentMode"]>

  export type PaymentModeSelectScalar = {
    id?: boolean
    tenantId?: boolean
    propertyId?: boolean
    propertyName?: boolean
    provider?: boolean
    name?: boolean
    upiId?: boolean
    merchantName?: boolean
    razorpayKeyId?: boolean
    razorpayKeySecret?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PaymentModeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "propertyId" | "propertyName" | "provider" | "name" | "upiId" | "merchantName" | "razorpayKeyId" | "razorpayKeySecret" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["paymentMode"]>

  export type $PaymentModePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PaymentMode"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      propertyId: string | null
      propertyName: string | null
      provider: string
      name: string
      upiId: string | null
      merchantName: string | null
      razorpayKeyId: string | null
      razorpayKeySecret: string | null
      status: $Enums.MasterStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["paymentMode"]>
    composites: {}
  }

  type PaymentModeGetPayload<S extends boolean | null | undefined | PaymentModeDefaultArgs> = $Result.GetResult<Prisma.$PaymentModePayload, S>

  type PaymentModeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PaymentModeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PaymentModeCountAggregateInputType | true
    }

  export interface PaymentModeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PaymentMode'], meta: { name: 'PaymentMode' } }
    /**
     * Find zero or one PaymentMode that matches the filter.
     * @param {PaymentModeFindUniqueArgs} args - Arguments to find a PaymentMode
     * @example
     * // Get one PaymentMode
     * const paymentMode = await prisma.paymentMode.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentModeFindUniqueArgs>(args: SelectSubset<T, PaymentModeFindUniqueArgs<ExtArgs>>): Prisma__PaymentModeClient<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PaymentMode that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaymentModeFindUniqueOrThrowArgs} args - Arguments to find a PaymentMode
     * @example
     * // Get one PaymentMode
     * const paymentMode = await prisma.paymentMode.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentModeFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentModeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentModeClient<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentMode that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentModeFindFirstArgs} args - Arguments to find a PaymentMode
     * @example
     * // Get one PaymentMode
     * const paymentMode = await prisma.paymentMode.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentModeFindFirstArgs>(args?: SelectSubset<T, PaymentModeFindFirstArgs<ExtArgs>>): Prisma__PaymentModeClient<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentMode that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentModeFindFirstOrThrowArgs} args - Arguments to find a PaymentMode
     * @example
     * // Get one PaymentMode
     * const paymentMode = await prisma.paymentMode.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentModeFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentModeFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentModeClient<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PaymentModes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentModeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PaymentModes
     * const paymentModes = await prisma.paymentMode.findMany()
     * 
     * // Get first 10 PaymentModes
     * const paymentModes = await prisma.paymentMode.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentModeWithIdOnly = await prisma.paymentMode.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentModeFindManyArgs>(args?: SelectSubset<T, PaymentModeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PaymentMode.
     * @param {PaymentModeCreateArgs} args - Arguments to create a PaymentMode.
     * @example
     * // Create one PaymentMode
     * const PaymentMode = await prisma.paymentMode.create({
     *   data: {
     *     // ... data to create a PaymentMode
     *   }
     * })
     * 
     */
    create<T extends PaymentModeCreateArgs>(args: SelectSubset<T, PaymentModeCreateArgs<ExtArgs>>): Prisma__PaymentModeClient<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PaymentModes.
     * @param {PaymentModeCreateManyArgs} args - Arguments to create many PaymentModes.
     * @example
     * // Create many PaymentModes
     * const paymentMode = await prisma.paymentMode.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentModeCreateManyArgs>(args?: SelectSubset<T, PaymentModeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PaymentModes and returns the data saved in the database.
     * @param {PaymentModeCreateManyAndReturnArgs} args - Arguments to create many PaymentModes.
     * @example
     * // Create many PaymentModes
     * const paymentMode = await prisma.paymentMode.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PaymentModes and only return the `id`
     * const paymentModeWithIdOnly = await prisma.paymentMode.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentModeCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentModeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PaymentMode.
     * @param {PaymentModeDeleteArgs} args - Arguments to delete one PaymentMode.
     * @example
     * // Delete one PaymentMode
     * const PaymentMode = await prisma.paymentMode.delete({
     *   where: {
     *     // ... filter to delete one PaymentMode
     *   }
     * })
     * 
     */
    delete<T extends PaymentModeDeleteArgs>(args: SelectSubset<T, PaymentModeDeleteArgs<ExtArgs>>): Prisma__PaymentModeClient<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PaymentMode.
     * @param {PaymentModeUpdateArgs} args - Arguments to update one PaymentMode.
     * @example
     * // Update one PaymentMode
     * const paymentMode = await prisma.paymentMode.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentModeUpdateArgs>(args: SelectSubset<T, PaymentModeUpdateArgs<ExtArgs>>): Prisma__PaymentModeClient<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PaymentModes.
     * @param {PaymentModeDeleteManyArgs} args - Arguments to filter PaymentModes to delete.
     * @example
     * // Delete a few PaymentModes
     * const { count } = await prisma.paymentMode.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentModeDeleteManyArgs>(args?: SelectSubset<T, PaymentModeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentModes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentModeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PaymentModes
     * const paymentMode = await prisma.paymentMode.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentModeUpdateManyArgs>(args: SelectSubset<T, PaymentModeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentModes and returns the data updated in the database.
     * @param {PaymentModeUpdateManyAndReturnArgs} args - Arguments to update many PaymentModes.
     * @example
     * // Update many PaymentModes
     * const paymentMode = await prisma.paymentMode.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PaymentModes and only return the `id`
     * const paymentModeWithIdOnly = await prisma.paymentMode.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PaymentModeUpdateManyAndReturnArgs>(args: SelectSubset<T, PaymentModeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PaymentMode.
     * @param {PaymentModeUpsertArgs} args - Arguments to update or create a PaymentMode.
     * @example
     * // Update or create a PaymentMode
     * const paymentMode = await prisma.paymentMode.upsert({
     *   create: {
     *     // ... data to create a PaymentMode
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PaymentMode we want to update
     *   }
     * })
     */
    upsert<T extends PaymentModeUpsertArgs>(args: SelectSubset<T, PaymentModeUpsertArgs<ExtArgs>>): Prisma__PaymentModeClient<$Result.GetResult<Prisma.$PaymentModePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PaymentModes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentModeCountArgs} args - Arguments to filter PaymentModes to count.
     * @example
     * // Count the number of PaymentModes
     * const count = await prisma.paymentMode.count({
     *   where: {
     *     // ... the filter for the PaymentModes we want to count
     *   }
     * })
    **/
    count<T extends PaymentModeCountArgs>(
      args?: Subset<T, PaymentModeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentModeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PaymentMode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentModeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PaymentModeAggregateArgs>(args: Subset<T, PaymentModeAggregateArgs>): Prisma.PrismaPromise<GetPaymentModeAggregateType<T>>

    /**
     * Group by PaymentMode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentModeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PaymentModeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentModeGroupByArgs['orderBy'] }
        : { orderBy?: PaymentModeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PaymentModeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentModeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PaymentMode model
   */
  readonly fields: PaymentModeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PaymentMode.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentModeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PaymentMode model
   */
  interface PaymentModeFieldRefs {
    readonly id: FieldRef<"PaymentMode", 'String'>
    readonly tenantId: FieldRef<"PaymentMode", 'String'>
    readonly propertyId: FieldRef<"PaymentMode", 'String'>
    readonly propertyName: FieldRef<"PaymentMode", 'String'>
    readonly provider: FieldRef<"PaymentMode", 'String'>
    readonly name: FieldRef<"PaymentMode", 'String'>
    readonly upiId: FieldRef<"PaymentMode", 'String'>
    readonly merchantName: FieldRef<"PaymentMode", 'String'>
    readonly razorpayKeyId: FieldRef<"PaymentMode", 'String'>
    readonly razorpayKeySecret: FieldRef<"PaymentMode", 'String'>
    readonly status: FieldRef<"PaymentMode", 'MasterStatus'>
    readonly createdAt: FieldRef<"PaymentMode", 'DateTime'>
    readonly updatedAt: FieldRef<"PaymentMode", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PaymentMode findUnique
   */
  export type PaymentModeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * Filter, which PaymentMode to fetch.
     */
    where: PaymentModeWhereUniqueInput
  }

  /**
   * PaymentMode findUniqueOrThrow
   */
  export type PaymentModeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * Filter, which PaymentMode to fetch.
     */
    where: PaymentModeWhereUniqueInput
  }

  /**
   * PaymentMode findFirst
   */
  export type PaymentModeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * Filter, which PaymentMode to fetch.
     */
    where?: PaymentModeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentModes to fetch.
     */
    orderBy?: PaymentModeOrderByWithRelationInput | PaymentModeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentModes.
     */
    cursor?: PaymentModeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentModes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentModes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentModes.
     */
    distinct?: PaymentModeScalarFieldEnum | PaymentModeScalarFieldEnum[]
  }

  /**
   * PaymentMode findFirstOrThrow
   */
  export type PaymentModeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * Filter, which PaymentMode to fetch.
     */
    where?: PaymentModeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentModes to fetch.
     */
    orderBy?: PaymentModeOrderByWithRelationInput | PaymentModeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentModes.
     */
    cursor?: PaymentModeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentModes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentModes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentModes.
     */
    distinct?: PaymentModeScalarFieldEnum | PaymentModeScalarFieldEnum[]
  }

  /**
   * PaymentMode findMany
   */
  export type PaymentModeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * Filter, which PaymentModes to fetch.
     */
    where?: PaymentModeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentModes to fetch.
     */
    orderBy?: PaymentModeOrderByWithRelationInput | PaymentModeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PaymentModes.
     */
    cursor?: PaymentModeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentModes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentModes.
     */
    skip?: number
    distinct?: PaymentModeScalarFieldEnum | PaymentModeScalarFieldEnum[]
  }

  /**
   * PaymentMode create
   */
  export type PaymentModeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * The data needed to create a PaymentMode.
     */
    data: XOR<PaymentModeCreateInput, PaymentModeUncheckedCreateInput>
  }

  /**
   * PaymentMode createMany
   */
  export type PaymentModeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PaymentModes.
     */
    data: PaymentModeCreateManyInput | PaymentModeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentMode createManyAndReturn
   */
  export type PaymentModeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * The data used to create many PaymentModes.
     */
    data: PaymentModeCreateManyInput | PaymentModeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentMode update
   */
  export type PaymentModeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * The data needed to update a PaymentMode.
     */
    data: XOR<PaymentModeUpdateInput, PaymentModeUncheckedUpdateInput>
    /**
     * Choose, which PaymentMode to update.
     */
    where: PaymentModeWhereUniqueInput
  }

  /**
   * PaymentMode updateMany
   */
  export type PaymentModeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PaymentModes.
     */
    data: XOR<PaymentModeUpdateManyMutationInput, PaymentModeUncheckedUpdateManyInput>
    /**
     * Filter which PaymentModes to update
     */
    where?: PaymentModeWhereInput
    /**
     * Limit how many PaymentModes to update.
     */
    limit?: number
  }

  /**
   * PaymentMode updateManyAndReturn
   */
  export type PaymentModeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * The data used to update PaymentModes.
     */
    data: XOR<PaymentModeUpdateManyMutationInput, PaymentModeUncheckedUpdateManyInput>
    /**
     * Filter which PaymentModes to update
     */
    where?: PaymentModeWhereInput
    /**
     * Limit how many PaymentModes to update.
     */
    limit?: number
  }

  /**
   * PaymentMode upsert
   */
  export type PaymentModeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * The filter to search for the PaymentMode to update in case it exists.
     */
    where: PaymentModeWhereUniqueInput
    /**
     * In case the PaymentMode found by the `where` argument doesn't exist, create a new PaymentMode with this data.
     */
    create: XOR<PaymentModeCreateInput, PaymentModeUncheckedCreateInput>
    /**
     * In case the PaymentMode was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentModeUpdateInput, PaymentModeUncheckedUpdateInput>
  }

  /**
   * PaymentMode delete
   */
  export type PaymentModeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
    /**
     * Filter which PaymentMode to delete.
     */
    where: PaymentModeWhereUniqueInput
  }

  /**
   * PaymentMode deleteMany
   */
  export type PaymentModeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentModes to delete
     */
    where?: PaymentModeWhereInput
    /**
     * Limit how many PaymentModes to delete.
     */
    limit?: number
  }

  /**
   * PaymentMode without action
   */
  export type PaymentModeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentMode
     */
    select?: PaymentModeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentMode
     */
    omit?: PaymentModeOmit<ExtArgs> | null
  }


  /**
   * Model RentConfiguration
   */

  export type AggregateRentConfiguration = {
    _count: RentConfigurationCountAggregateOutputType | null
    _avg: RentConfigurationAvgAggregateOutputType | null
    _sum: RentConfigurationSumAggregateOutputType | null
    _min: RentConfigurationMinAggregateOutputType | null
    _max: RentConfigurationMaxAggregateOutputType | null
  }

  export type RentConfigurationAvgAggregateOutputType = {
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    billingDay: number | null
    dueDay: number | null
    lateFee: Decimal | null
  }

  export type RentConfigurationSumAggregateOutputType = {
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    billingDay: number | null
    dueDay: number | null
    lateFee: Decimal | null
  }

  export type RentConfigurationMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    propertyId: string | null
    roomTypeId: string | null
    roomTypeName: string | null
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    billingDay: number | null
    dueDay: number | null
    lateFee: Decimal | null
    effectiveFrom: Date | null
    status: $Enums.MasterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RentConfigurationMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    propertyId: string | null
    roomTypeId: string | null
    roomTypeName: string | null
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    billingDay: number | null
    dueDay: number | null
    lateFee: Decimal | null
    effectiveFrom: Date | null
    status: $Enums.MasterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RentConfigurationCountAggregateOutputType = {
    id: number
    tenantId: number
    propertyId: number
    roomTypeId: number
    roomTypeName: number
    monthlyRent: number
    securityDeposit: number
    billingDay: number
    dueDay: number
    lateFee: number
    effectiveFrom: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RentConfigurationAvgAggregateInputType = {
    monthlyRent?: true
    securityDeposit?: true
    billingDay?: true
    dueDay?: true
    lateFee?: true
  }

  export type RentConfigurationSumAggregateInputType = {
    monthlyRent?: true
    securityDeposit?: true
    billingDay?: true
    dueDay?: true
    lateFee?: true
  }

  export type RentConfigurationMinAggregateInputType = {
    id?: true
    tenantId?: true
    propertyId?: true
    roomTypeId?: true
    roomTypeName?: true
    monthlyRent?: true
    securityDeposit?: true
    billingDay?: true
    dueDay?: true
    lateFee?: true
    effectiveFrom?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RentConfigurationMaxAggregateInputType = {
    id?: true
    tenantId?: true
    propertyId?: true
    roomTypeId?: true
    roomTypeName?: true
    monthlyRent?: true
    securityDeposit?: true
    billingDay?: true
    dueDay?: true
    lateFee?: true
    effectiveFrom?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RentConfigurationCountAggregateInputType = {
    id?: true
    tenantId?: true
    propertyId?: true
    roomTypeId?: true
    roomTypeName?: true
    monthlyRent?: true
    securityDeposit?: true
    billingDay?: true
    dueDay?: true
    lateFee?: true
    effectiveFrom?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RentConfigurationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RentConfiguration to aggregate.
     */
    where?: RentConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RentConfigurations to fetch.
     */
    orderBy?: RentConfigurationOrderByWithRelationInput | RentConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RentConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RentConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RentConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RentConfigurations
    **/
    _count?: true | RentConfigurationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RentConfigurationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RentConfigurationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RentConfigurationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RentConfigurationMaxAggregateInputType
  }

  export type GetRentConfigurationAggregateType<T extends RentConfigurationAggregateArgs> = {
        [P in keyof T & keyof AggregateRentConfiguration]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRentConfiguration[P]>
      : GetScalarType<T[P], AggregateRentConfiguration[P]>
  }




  export type RentConfigurationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RentConfigurationWhereInput
    orderBy?: RentConfigurationOrderByWithAggregationInput | RentConfigurationOrderByWithAggregationInput[]
    by: RentConfigurationScalarFieldEnum[] | RentConfigurationScalarFieldEnum
    having?: RentConfigurationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RentConfigurationCountAggregateInputType | true
    _avg?: RentConfigurationAvgAggregateInputType
    _sum?: RentConfigurationSumAggregateInputType
    _min?: RentConfigurationMinAggregateInputType
    _max?: RentConfigurationMaxAggregateInputType
  }

  export type RentConfigurationGroupByOutputType = {
    id: string
    tenantId: string
    propertyId: string
    roomTypeId: string
    roomTypeName: string | null
    monthlyRent: Decimal
    securityDeposit: Decimal
    billingDay: number
    dueDay: number
    lateFee: Decimal
    effectiveFrom: Date
    status: $Enums.MasterStatus
    createdAt: Date
    updatedAt: Date
    _count: RentConfigurationCountAggregateOutputType | null
    _avg: RentConfigurationAvgAggregateOutputType | null
    _sum: RentConfigurationSumAggregateOutputType | null
    _min: RentConfigurationMinAggregateOutputType | null
    _max: RentConfigurationMaxAggregateOutputType | null
  }

  type GetRentConfigurationGroupByPayload<T extends RentConfigurationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RentConfigurationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RentConfigurationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RentConfigurationGroupByOutputType[P]>
            : GetScalarType<T[P], RentConfigurationGroupByOutputType[P]>
        }
      >
    >


  export type RentConfigurationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    propertyId?: boolean
    roomTypeId?: boolean
    roomTypeName?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    billingDay?: boolean
    dueDay?: boolean
    lateFee?: boolean
    effectiveFrom?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["rentConfiguration"]>

  export type RentConfigurationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    propertyId?: boolean
    roomTypeId?: boolean
    roomTypeName?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    billingDay?: boolean
    dueDay?: boolean
    lateFee?: boolean
    effectiveFrom?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["rentConfiguration"]>

  export type RentConfigurationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    propertyId?: boolean
    roomTypeId?: boolean
    roomTypeName?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    billingDay?: boolean
    dueDay?: boolean
    lateFee?: boolean
    effectiveFrom?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["rentConfiguration"]>

  export type RentConfigurationSelectScalar = {
    id?: boolean
    tenantId?: boolean
    propertyId?: boolean
    roomTypeId?: boolean
    roomTypeName?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    billingDay?: boolean
    dueDay?: boolean
    lateFee?: boolean
    effectiveFrom?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RentConfigurationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "propertyId" | "roomTypeId" | "roomTypeName" | "monthlyRent" | "securityDeposit" | "billingDay" | "dueDay" | "lateFee" | "effectiveFrom" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["rentConfiguration"]>

  export type $RentConfigurationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RentConfiguration"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      propertyId: string
      roomTypeId: string
      roomTypeName: string | null
      monthlyRent: Prisma.Decimal
      securityDeposit: Prisma.Decimal
      billingDay: number
      dueDay: number
      lateFee: Prisma.Decimal
      effectiveFrom: Date
      status: $Enums.MasterStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["rentConfiguration"]>
    composites: {}
  }

  type RentConfigurationGetPayload<S extends boolean | null | undefined | RentConfigurationDefaultArgs> = $Result.GetResult<Prisma.$RentConfigurationPayload, S>

  type RentConfigurationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RentConfigurationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RentConfigurationCountAggregateInputType | true
    }

  export interface RentConfigurationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RentConfiguration'], meta: { name: 'RentConfiguration' } }
    /**
     * Find zero or one RentConfiguration that matches the filter.
     * @param {RentConfigurationFindUniqueArgs} args - Arguments to find a RentConfiguration
     * @example
     * // Get one RentConfiguration
     * const rentConfiguration = await prisma.rentConfiguration.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RentConfigurationFindUniqueArgs>(args: SelectSubset<T, RentConfigurationFindUniqueArgs<ExtArgs>>): Prisma__RentConfigurationClient<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RentConfiguration that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RentConfigurationFindUniqueOrThrowArgs} args - Arguments to find a RentConfiguration
     * @example
     * // Get one RentConfiguration
     * const rentConfiguration = await prisma.rentConfiguration.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RentConfigurationFindUniqueOrThrowArgs>(args: SelectSubset<T, RentConfigurationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RentConfigurationClient<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RentConfiguration that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentConfigurationFindFirstArgs} args - Arguments to find a RentConfiguration
     * @example
     * // Get one RentConfiguration
     * const rentConfiguration = await prisma.rentConfiguration.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RentConfigurationFindFirstArgs>(args?: SelectSubset<T, RentConfigurationFindFirstArgs<ExtArgs>>): Prisma__RentConfigurationClient<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RentConfiguration that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentConfigurationFindFirstOrThrowArgs} args - Arguments to find a RentConfiguration
     * @example
     * // Get one RentConfiguration
     * const rentConfiguration = await prisma.rentConfiguration.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RentConfigurationFindFirstOrThrowArgs>(args?: SelectSubset<T, RentConfigurationFindFirstOrThrowArgs<ExtArgs>>): Prisma__RentConfigurationClient<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RentConfigurations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentConfigurationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RentConfigurations
     * const rentConfigurations = await prisma.rentConfiguration.findMany()
     * 
     * // Get first 10 RentConfigurations
     * const rentConfigurations = await prisma.rentConfiguration.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rentConfigurationWithIdOnly = await prisma.rentConfiguration.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RentConfigurationFindManyArgs>(args?: SelectSubset<T, RentConfigurationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RentConfiguration.
     * @param {RentConfigurationCreateArgs} args - Arguments to create a RentConfiguration.
     * @example
     * // Create one RentConfiguration
     * const RentConfiguration = await prisma.rentConfiguration.create({
     *   data: {
     *     // ... data to create a RentConfiguration
     *   }
     * })
     * 
     */
    create<T extends RentConfigurationCreateArgs>(args: SelectSubset<T, RentConfigurationCreateArgs<ExtArgs>>): Prisma__RentConfigurationClient<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RentConfigurations.
     * @param {RentConfigurationCreateManyArgs} args - Arguments to create many RentConfigurations.
     * @example
     * // Create many RentConfigurations
     * const rentConfiguration = await prisma.rentConfiguration.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RentConfigurationCreateManyArgs>(args?: SelectSubset<T, RentConfigurationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RentConfigurations and returns the data saved in the database.
     * @param {RentConfigurationCreateManyAndReturnArgs} args - Arguments to create many RentConfigurations.
     * @example
     * // Create many RentConfigurations
     * const rentConfiguration = await prisma.rentConfiguration.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RentConfigurations and only return the `id`
     * const rentConfigurationWithIdOnly = await prisma.rentConfiguration.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RentConfigurationCreateManyAndReturnArgs>(args?: SelectSubset<T, RentConfigurationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RentConfiguration.
     * @param {RentConfigurationDeleteArgs} args - Arguments to delete one RentConfiguration.
     * @example
     * // Delete one RentConfiguration
     * const RentConfiguration = await prisma.rentConfiguration.delete({
     *   where: {
     *     // ... filter to delete one RentConfiguration
     *   }
     * })
     * 
     */
    delete<T extends RentConfigurationDeleteArgs>(args: SelectSubset<T, RentConfigurationDeleteArgs<ExtArgs>>): Prisma__RentConfigurationClient<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RentConfiguration.
     * @param {RentConfigurationUpdateArgs} args - Arguments to update one RentConfiguration.
     * @example
     * // Update one RentConfiguration
     * const rentConfiguration = await prisma.rentConfiguration.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RentConfigurationUpdateArgs>(args: SelectSubset<T, RentConfigurationUpdateArgs<ExtArgs>>): Prisma__RentConfigurationClient<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RentConfigurations.
     * @param {RentConfigurationDeleteManyArgs} args - Arguments to filter RentConfigurations to delete.
     * @example
     * // Delete a few RentConfigurations
     * const { count } = await prisma.rentConfiguration.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RentConfigurationDeleteManyArgs>(args?: SelectSubset<T, RentConfigurationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RentConfigurations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentConfigurationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RentConfigurations
     * const rentConfiguration = await prisma.rentConfiguration.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RentConfigurationUpdateManyArgs>(args: SelectSubset<T, RentConfigurationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RentConfigurations and returns the data updated in the database.
     * @param {RentConfigurationUpdateManyAndReturnArgs} args - Arguments to update many RentConfigurations.
     * @example
     * // Update many RentConfigurations
     * const rentConfiguration = await prisma.rentConfiguration.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RentConfigurations and only return the `id`
     * const rentConfigurationWithIdOnly = await prisma.rentConfiguration.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RentConfigurationUpdateManyAndReturnArgs>(args: SelectSubset<T, RentConfigurationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RentConfiguration.
     * @param {RentConfigurationUpsertArgs} args - Arguments to update or create a RentConfiguration.
     * @example
     * // Update or create a RentConfiguration
     * const rentConfiguration = await prisma.rentConfiguration.upsert({
     *   create: {
     *     // ... data to create a RentConfiguration
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RentConfiguration we want to update
     *   }
     * })
     */
    upsert<T extends RentConfigurationUpsertArgs>(args: SelectSubset<T, RentConfigurationUpsertArgs<ExtArgs>>): Prisma__RentConfigurationClient<$Result.GetResult<Prisma.$RentConfigurationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RentConfigurations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentConfigurationCountArgs} args - Arguments to filter RentConfigurations to count.
     * @example
     * // Count the number of RentConfigurations
     * const count = await prisma.rentConfiguration.count({
     *   where: {
     *     // ... the filter for the RentConfigurations we want to count
     *   }
     * })
    **/
    count<T extends RentConfigurationCountArgs>(
      args?: Subset<T, RentConfigurationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RentConfigurationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RentConfiguration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentConfigurationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RentConfigurationAggregateArgs>(args: Subset<T, RentConfigurationAggregateArgs>): Prisma.PrismaPromise<GetRentConfigurationAggregateType<T>>

    /**
     * Group by RentConfiguration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RentConfigurationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RentConfigurationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RentConfigurationGroupByArgs['orderBy'] }
        : { orderBy?: RentConfigurationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RentConfigurationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRentConfigurationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RentConfiguration model
   */
  readonly fields: RentConfigurationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RentConfiguration.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RentConfigurationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RentConfiguration model
   */
  interface RentConfigurationFieldRefs {
    readonly id: FieldRef<"RentConfiguration", 'String'>
    readonly tenantId: FieldRef<"RentConfiguration", 'String'>
    readonly propertyId: FieldRef<"RentConfiguration", 'String'>
    readonly roomTypeId: FieldRef<"RentConfiguration", 'String'>
    readonly roomTypeName: FieldRef<"RentConfiguration", 'String'>
    readonly monthlyRent: FieldRef<"RentConfiguration", 'Decimal'>
    readonly securityDeposit: FieldRef<"RentConfiguration", 'Decimal'>
    readonly billingDay: FieldRef<"RentConfiguration", 'Int'>
    readonly dueDay: FieldRef<"RentConfiguration", 'Int'>
    readonly lateFee: FieldRef<"RentConfiguration", 'Decimal'>
    readonly effectiveFrom: FieldRef<"RentConfiguration", 'DateTime'>
    readonly status: FieldRef<"RentConfiguration", 'MasterStatus'>
    readonly createdAt: FieldRef<"RentConfiguration", 'DateTime'>
    readonly updatedAt: FieldRef<"RentConfiguration", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RentConfiguration findUnique
   */
  export type RentConfigurationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which RentConfiguration to fetch.
     */
    where: RentConfigurationWhereUniqueInput
  }

  /**
   * RentConfiguration findUniqueOrThrow
   */
  export type RentConfigurationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which RentConfiguration to fetch.
     */
    where: RentConfigurationWhereUniqueInput
  }

  /**
   * RentConfiguration findFirst
   */
  export type RentConfigurationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which RentConfiguration to fetch.
     */
    where?: RentConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RentConfigurations to fetch.
     */
    orderBy?: RentConfigurationOrderByWithRelationInput | RentConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RentConfigurations.
     */
    cursor?: RentConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RentConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RentConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RentConfigurations.
     */
    distinct?: RentConfigurationScalarFieldEnum | RentConfigurationScalarFieldEnum[]
  }

  /**
   * RentConfiguration findFirstOrThrow
   */
  export type RentConfigurationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which RentConfiguration to fetch.
     */
    where?: RentConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RentConfigurations to fetch.
     */
    orderBy?: RentConfigurationOrderByWithRelationInput | RentConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RentConfigurations.
     */
    cursor?: RentConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RentConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RentConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RentConfigurations.
     */
    distinct?: RentConfigurationScalarFieldEnum | RentConfigurationScalarFieldEnum[]
  }

  /**
   * RentConfiguration findMany
   */
  export type RentConfigurationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which RentConfigurations to fetch.
     */
    where?: RentConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RentConfigurations to fetch.
     */
    orderBy?: RentConfigurationOrderByWithRelationInput | RentConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RentConfigurations.
     */
    cursor?: RentConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RentConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RentConfigurations.
     */
    skip?: number
    distinct?: RentConfigurationScalarFieldEnum | RentConfigurationScalarFieldEnum[]
  }

  /**
   * RentConfiguration create
   */
  export type RentConfigurationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * The data needed to create a RentConfiguration.
     */
    data: XOR<RentConfigurationCreateInput, RentConfigurationUncheckedCreateInput>
  }

  /**
   * RentConfiguration createMany
   */
  export type RentConfigurationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RentConfigurations.
     */
    data: RentConfigurationCreateManyInput | RentConfigurationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RentConfiguration createManyAndReturn
   */
  export type RentConfigurationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * The data used to create many RentConfigurations.
     */
    data: RentConfigurationCreateManyInput | RentConfigurationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RentConfiguration update
   */
  export type RentConfigurationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * The data needed to update a RentConfiguration.
     */
    data: XOR<RentConfigurationUpdateInput, RentConfigurationUncheckedUpdateInput>
    /**
     * Choose, which RentConfiguration to update.
     */
    where: RentConfigurationWhereUniqueInput
  }

  /**
   * RentConfiguration updateMany
   */
  export type RentConfigurationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RentConfigurations.
     */
    data: XOR<RentConfigurationUpdateManyMutationInput, RentConfigurationUncheckedUpdateManyInput>
    /**
     * Filter which RentConfigurations to update
     */
    where?: RentConfigurationWhereInput
    /**
     * Limit how many RentConfigurations to update.
     */
    limit?: number
  }

  /**
   * RentConfiguration updateManyAndReturn
   */
  export type RentConfigurationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * The data used to update RentConfigurations.
     */
    data: XOR<RentConfigurationUpdateManyMutationInput, RentConfigurationUncheckedUpdateManyInput>
    /**
     * Filter which RentConfigurations to update
     */
    where?: RentConfigurationWhereInput
    /**
     * Limit how many RentConfigurations to update.
     */
    limit?: number
  }

  /**
   * RentConfiguration upsert
   */
  export type RentConfigurationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * The filter to search for the RentConfiguration to update in case it exists.
     */
    where: RentConfigurationWhereUniqueInput
    /**
     * In case the RentConfiguration found by the `where` argument doesn't exist, create a new RentConfiguration with this data.
     */
    create: XOR<RentConfigurationCreateInput, RentConfigurationUncheckedCreateInput>
    /**
     * In case the RentConfiguration was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RentConfigurationUpdateInput, RentConfigurationUncheckedUpdateInput>
  }

  /**
   * RentConfiguration delete
   */
  export type RentConfigurationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
    /**
     * Filter which RentConfiguration to delete.
     */
    where: RentConfigurationWhereUniqueInput
  }

  /**
   * RentConfiguration deleteMany
   */
  export type RentConfigurationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RentConfigurations to delete
     */
    where?: RentConfigurationWhereInput
    /**
     * Limit how many RentConfigurations to delete.
     */
    limit?: number
  }

  /**
   * RentConfiguration without action
   */
  export type RentConfigurationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RentConfiguration
     */
    select?: RentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RentConfiguration
     */
    omit?: RentConfigurationOmit<ExtArgs> | null
  }


  /**
   * Model ResidentRentAssignment
   */

  export type AggregateResidentRentAssignment = {
    _count: ResidentRentAssignmentCountAggregateOutputType | null
    _avg: ResidentRentAssignmentAvgAggregateOutputType | null
    _sum: ResidentRentAssignmentSumAggregateOutputType | null
    _min: ResidentRentAssignmentMinAggregateOutputType | null
    _max: ResidentRentAssignmentMaxAggregateOutputType | null
  }

  export type ResidentRentAssignmentAvgAggregateOutputType = {
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    dueDay: number | null
    discount: Decimal | null
  }

  export type ResidentRentAssignmentSumAggregateOutputType = {
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    dueDay: number | null
    discount: Decimal | null
  }

  export type ResidentRentAssignmentMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    residentName: string | null
    propertyId: string | null
    roomId: string | null
    roomNumber: string | null
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    rentStartDate: Date | null
    billingCycle: string | null
    dueDay: number | null
    discount: Decimal | null
    status: $Enums.MasterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ResidentRentAssignmentMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    residentName: string | null
    propertyId: string | null
    roomId: string | null
    roomNumber: string | null
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    rentStartDate: Date | null
    billingCycle: string | null
    dueDay: number | null
    discount: Decimal | null
    status: $Enums.MasterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ResidentRentAssignmentCountAggregateOutputType = {
    id: number
    tenantId: number
    residentId: number
    residentName: number
    propertyId: number
    roomId: number
    roomNumber: number
    monthlyRent: number
    securityDeposit: number
    rentStartDate: number
    billingCycle: number
    dueDay: number
    discount: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ResidentRentAssignmentAvgAggregateInputType = {
    monthlyRent?: true
    securityDeposit?: true
    dueDay?: true
    discount?: true
  }

  export type ResidentRentAssignmentSumAggregateInputType = {
    monthlyRent?: true
    securityDeposit?: true
    dueDay?: true
    discount?: true
  }

  export type ResidentRentAssignmentMinAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    residentName?: true
    propertyId?: true
    roomId?: true
    roomNumber?: true
    monthlyRent?: true
    securityDeposit?: true
    rentStartDate?: true
    billingCycle?: true
    dueDay?: true
    discount?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ResidentRentAssignmentMaxAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    residentName?: true
    propertyId?: true
    roomId?: true
    roomNumber?: true
    monthlyRent?: true
    securityDeposit?: true
    rentStartDate?: true
    billingCycle?: true
    dueDay?: true
    discount?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ResidentRentAssignmentCountAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    residentName?: true
    propertyId?: true
    roomId?: true
    roomNumber?: true
    monthlyRent?: true
    securityDeposit?: true
    rentStartDate?: true
    billingCycle?: true
    dueDay?: true
    discount?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ResidentRentAssignmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResidentRentAssignment to aggregate.
     */
    where?: ResidentRentAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentRentAssignments to fetch.
     */
    orderBy?: ResidentRentAssignmentOrderByWithRelationInput | ResidentRentAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResidentRentAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentRentAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentRentAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResidentRentAssignments
    **/
    _count?: true | ResidentRentAssignmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResidentRentAssignmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResidentRentAssignmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResidentRentAssignmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResidentRentAssignmentMaxAggregateInputType
  }

  export type GetResidentRentAssignmentAggregateType<T extends ResidentRentAssignmentAggregateArgs> = {
        [P in keyof T & keyof AggregateResidentRentAssignment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResidentRentAssignment[P]>
      : GetScalarType<T[P], AggregateResidentRentAssignment[P]>
  }




  export type ResidentRentAssignmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResidentRentAssignmentWhereInput
    orderBy?: ResidentRentAssignmentOrderByWithAggregationInput | ResidentRentAssignmentOrderByWithAggregationInput[]
    by: ResidentRentAssignmentScalarFieldEnum[] | ResidentRentAssignmentScalarFieldEnum
    having?: ResidentRentAssignmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResidentRentAssignmentCountAggregateInputType | true
    _avg?: ResidentRentAssignmentAvgAggregateInputType
    _sum?: ResidentRentAssignmentSumAggregateInputType
    _min?: ResidentRentAssignmentMinAggregateInputType
    _max?: ResidentRentAssignmentMaxAggregateInputType
  }

  export type ResidentRentAssignmentGroupByOutputType = {
    id: string
    tenantId: string
    residentId: string
    residentName: string | null
    propertyId: string
    roomId: string | null
    roomNumber: string | null
    monthlyRent: Decimal
    securityDeposit: Decimal
    rentStartDate: Date
    billingCycle: string
    dueDay: number
    discount: Decimal
    status: $Enums.MasterStatus
    createdAt: Date
    updatedAt: Date
    _count: ResidentRentAssignmentCountAggregateOutputType | null
    _avg: ResidentRentAssignmentAvgAggregateOutputType | null
    _sum: ResidentRentAssignmentSumAggregateOutputType | null
    _min: ResidentRentAssignmentMinAggregateOutputType | null
    _max: ResidentRentAssignmentMaxAggregateOutputType | null
  }

  type GetResidentRentAssignmentGroupByPayload<T extends ResidentRentAssignmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResidentRentAssignmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResidentRentAssignmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResidentRentAssignmentGroupByOutputType[P]>
            : GetScalarType<T[P], ResidentRentAssignmentGroupByOutputType[P]>
        }
      >
    >


  export type ResidentRentAssignmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    residentName?: boolean
    propertyId?: boolean
    roomId?: boolean
    roomNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    rentStartDate?: boolean
    billingCycle?: boolean
    dueDay?: boolean
    discount?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    history?: boolean | ResidentRentAssignment$historyArgs<ExtArgs>
    _count?: boolean | ResidentRentAssignmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentRentAssignment"]>

  export type ResidentRentAssignmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    residentName?: boolean
    propertyId?: boolean
    roomId?: boolean
    roomNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    rentStartDate?: boolean
    billingCycle?: boolean
    dueDay?: boolean
    discount?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["residentRentAssignment"]>

  export type ResidentRentAssignmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    residentName?: boolean
    propertyId?: boolean
    roomId?: boolean
    roomNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    rentStartDate?: boolean
    billingCycle?: boolean
    dueDay?: boolean
    discount?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["residentRentAssignment"]>

  export type ResidentRentAssignmentSelectScalar = {
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    residentName?: boolean
    propertyId?: boolean
    roomId?: boolean
    roomNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    rentStartDate?: boolean
    billingCycle?: boolean
    dueDay?: boolean
    discount?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ResidentRentAssignmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "residentId" | "residentName" | "propertyId" | "roomId" | "roomNumber" | "monthlyRent" | "securityDeposit" | "rentStartDate" | "billingCycle" | "dueDay" | "discount" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["residentRentAssignment"]>
  export type ResidentRentAssignmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    history?: boolean | ResidentRentAssignment$historyArgs<ExtArgs>
    _count?: boolean | ResidentRentAssignmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ResidentRentAssignmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ResidentRentAssignmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ResidentRentAssignmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResidentRentAssignment"
    objects: {
      history: Prisma.$ResidentRentHistoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      residentId: string
      residentName: string | null
      propertyId: string
      roomId: string | null
      roomNumber: string | null
      monthlyRent: Prisma.Decimal
      securityDeposit: Prisma.Decimal
      rentStartDate: Date
      billingCycle: string
      dueDay: number
      discount: Prisma.Decimal
      status: $Enums.MasterStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["residentRentAssignment"]>
    composites: {}
  }

  type ResidentRentAssignmentGetPayload<S extends boolean | null | undefined | ResidentRentAssignmentDefaultArgs> = $Result.GetResult<Prisma.$ResidentRentAssignmentPayload, S>

  type ResidentRentAssignmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResidentRentAssignmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResidentRentAssignmentCountAggregateInputType | true
    }

  export interface ResidentRentAssignmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResidentRentAssignment'], meta: { name: 'ResidentRentAssignment' } }
    /**
     * Find zero or one ResidentRentAssignment that matches the filter.
     * @param {ResidentRentAssignmentFindUniqueArgs} args - Arguments to find a ResidentRentAssignment
     * @example
     * // Get one ResidentRentAssignment
     * const residentRentAssignment = await prisma.residentRentAssignment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResidentRentAssignmentFindUniqueArgs>(args: SelectSubset<T, ResidentRentAssignmentFindUniqueArgs<ExtArgs>>): Prisma__ResidentRentAssignmentClient<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResidentRentAssignment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResidentRentAssignmentFindUniqueOrThrowArgs} args - Arguments to find a ResidentRentAssignment
     * @example
     * // Get one ResidentRentAssignment
     * const residentRentAssignment = await prisma.residentRentAssignment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResidentRentAssignmentFindUniqueOrThrowArgs>(args: SelectSubset<T, ResidentRentAssignmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResidentRentAssignmentClient<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResidentRentAssignment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentAssignmentFindFirstArgs} args - Arguments to find a ResidentRentAssignment
     * @example
     * // Get one ResidentRentAssignment
     * const residentRentAssignment = await prisma.residentRentAssignment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResidentRentAssignmentFindFirstArgs>(args?: SelectSubset<T, ResidentRentAssignmentFindFirstArgs<ExtArgs>>): Prisma__ResidentRentAssignmentClient<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResidentRentAssignment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentAssignmentFindFirstOrThrowArgs} args - Arguments to find a ResidentRentAssignment
     * @example
     * // Get one ResidentRentAssignment
     * const residentRentAssignment = await prisma.residentRentAssignment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResidentRentAssignmentFindFirstOrThrowArgs>(args?: SelectSubset<T, ResidentRentAssignmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResidentRentAssignmentClient<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResidentRentAssignments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentAssignmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResidentRentAssignments
     * const residentRentAssignments = await prisma.residentRentAssignment.findMany()
     * 
     * // Get first 10 ResidentRentAssignments
     * const residentRentAssignments = await prisma.residentRentAssignment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const residentRentAssignmentWithIdOnly = await prisma.residentRentAssignment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResidentRentAssignmentFindManyArgs>(args?: SelectSubset<T, ResidentRentAssignmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResidentRentAssignment.
     * @param {ResidentRentAssignmentCreateArgs} args - Arguments to create a ResidentRentAssignment.
     * @example
     * // Create one ResidentRentAssignment
     * const ResidentRentAssignment = await prisma.residentRentAssignment.create({
     *   data: {
     *     // ... data to create a ResidentRentAssignment
     *   }
     * })
     * 
     */
    create<T extends ResidentRentAssignmentCreateArgs>(args: SelectSubset<T, ResidentRentAssignmentCreateArgs<ExtArgs>>): Prisma__ResidentRentAssignmentClient<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResidentRentAssignments.
     * @param {ResidentRentAssignmentCreateManyArgs} args - Arguments to create many ResidentRentAssignments.
     * @example
     * // Create many ResidentRentAssignments
     * const residentRentAssignment = await prisma.residentRentAssignment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResidentRentAssignmentCreateManyArgs>(args?: SelectSubset<T, ResidentRentAssignmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResidentRentAssignments and returns the data saved in the database.
     * @param {ResidentRentAssignmentCreateManyAndReturnArgs} args - Arguments to create many ResidentRentAssignments.
     * @example
     * // Create many ResidentRentAssignments
     * const residentRentAssignment = await prisma.residentRentAssignment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResidentRentAssignments and only return the `id`
     * const residentRentAssignmentWithIdOnly = await prisma.residentRentAssignment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResidentRentAssignmentCreateManyAndReturnArgs>(args?: SelectSubset<T, ResidentRentAssignmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResidentRentAssignment.
     * @param {ResidentRentAssignmentDeleteArgs} args - Arguments to delete one ResidentRentAssignment.
     * @example
     * // Delete one ResidentRentAssignment
     * const ResidentRentAssignment = await prisma.residentRentAssignment.delete({
     *   where: {
     *     // ... filter to delete one ResidentRentAssignment
     *   }
     * })
     * 
     */
    delete<T extends ResidentRentAssignmentDeleteArgs>(args: SelectSubset<T, ResidentRentAssignmentDeleteArgs<ExtArgs>>): Prisma__ResidentRentAssignmentClient<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResidentRentAssignment.
     * @param {ResidentRentAssignmentUpdateArgs} args - Arguments to update one ResidentRentAssignment.
     * @example
     * // Update one ResidentRentAssignment
     * const residentRentAssignment = await prisma.residentRentAssignment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResidentRentAssignmentUpdateArgs>(args: SelectSubset<T, ResidentRentAssignmentUpdateArgs<ExtArgs>>): Prisma__ResidentRentAssignmentClient<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResidentRentAssignments.
     * @param {ResidentRentAssignmentDeleteManyArgs} args - Arguments to filter ResidentRentAssignments to delete.
     * @example
     * // Delete a few ResidentRentAssignments
     * const { count } = await prisma.residentRentAssignment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResidentRentAssignmentDeleteManyArgs>(args?: SelectSubset<T, ResidentRentAssignmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResidentRentAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentAssignmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResidentRentAssignments
     * const residentRentAssignment = await prisma.residentRentAssignment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResidentRentAssignmentUpdateManyArgs>(args: SelectSubset<T, ResidentRentAssignmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResidentRentAssignments and returns the data updated in the database.
     * @param {ResidentRentAssignmentUpdateManyAndReturnArgs} args - Arguments to update many ResidentRentAssignments.
     * @example
     * // Update many ResidentRentAssignments
     * const residentRentAssignment = await prisma.residentRentAssignment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResidentRentAssignments and only return the `id`
     * const residentRentAssignmentWithIdOnly = await prisma.residentRentAssignment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ResidentRentAssignmentUpdateManyAndReturnArgs>(args: SelectSubset<T, ResidentRentAssignmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResidentRentAssignment.
     * @param {ResidentRentAssignmentUpsertArgs} args - Arguments to update or create a ResidentRentAssignment.
     * @example
     * // Update or create a ResidentRentAssignment
     * const residentRentAssignment = await prisma.residentRentAssignment.upsert({
     *   create: {
     *     // ... data to create a ResidentRentAssignment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResidentRentAssignment we want to update
     *   }
     * })
     */
    upsert<T extends ResidentRentAssignmentUpsertArgs>(args: SelectSubset<T, ResidentRentAssignmentUpsertArgs<ExtArgs>>): Prisma__ResidentRentAssignmentClient<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResidentRentAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentAssignmentCountArgs} args - Arguments to filter ResidentRentAssignments to count.
     * @example
     * // Count the number of ResidentRentAssignments
     * const count = await prisma.residentRentAssignment.count({
     *   where: {
     *     // ... the filter for the ResidentRentAssignments we want to count
     *   }
     * })
    **/
    count<T extends ResidentRentAssignmentCountArgs>(
      args?: Subset<T, ResidentRentAssignmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResidentRentAssignmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResidentRentAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentAssignmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResidentRentAssignmentAggregateArgs>(args: Subset<T, ResidentRentAssignmentAggregateArgs>): Prisma.PrismaPromise<GetResidentRentAssignmentAggregateType<T>>

    /**
     * Group by ResidentRentAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentAssignmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResidentRentAssignmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResidentRentAssignmentGroupByArgs['orderBy'] }
        : { orderBy?: ResidentRentAssignmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResidentRentAssignmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResidentRentAssignmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResidentRentAssignment model
   */
  readonly fields: ResidentRentAssignmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResidentRentAssignment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResidentRentAssignmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    history<T extends ResidentRentAssignment$historyArgs<ExtArgs> = {}>(args?: Subset<T, ResidentRentAssignment$historyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ResidentRentAssignment model
   */
  interface ResidentRentAssignmentFieldRefs {
    readonly id: FieldRef<"ResidentRentAssignment", 'String'>
    readonly tenantId: FieldRef<"ResidentRentAssignment", 'String'>
    readonly residentId: FieldRef<"ResidentRentAssignment", 'String'>
    readonly residentName: FieldRef<"ResidentRentAssignment", 'String'>
    readonly propertyId: FieldRef<"ResidentRentAssignment", 'String'>
    readonly roomId: FieldRef<"ResidentRentAssignment", 'String'>
    readonly roomNumber: FieldRef<"ResidentRentAssignment", 'String'>
    readonly monthlyRent: FieldRef<"ResidentRentAssignment", 'Decimal'>
    readonly securityDeposit: FieldRef<"ResidentRentAssignment", 'Decimal'>
    readonly rentStartDate: FieldRef<"ResidentRentAssignment", 'DateTime'>
    readonly billingCycle: FieldRef<"ResidentRentAssignment", 'String'>
    readonly dueDay: FieldRef<"ResidentRentAssignment", 'Int'>
    readonly discount: FieldRef<"ResidentRentAssignment", 'Decimal'>
    readonly status: FieldRef<"ResidentRentAssignment", 'MasterStatus'>
    readonly createdAt: FieldRef<"ResidentRentAssignment", 'DateTime'>
    readonly updatedAt: FieldRef<"ResidentRentAssignment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResidentRentAssignment findUnique
   */
  export type ResidentRentAssignmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentAssignment to fetch.
     */
    where: ResidentRentAssignmentWhereUniqueInput
  }

  /**
   * ResidentRentAssignment findUniqueOrThrow
   */
  export type ResidentRentAssignmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentAssignment to fetch.
     */
    where: ResidentRentAssignmentWhereUniqueInput
  }

  /**
   * ResidentRentAssignment findFirst
   */
  export type ResidentRentAssignmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentAssignment to fetch.
     */
    where?: ResidentRentAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentRentAssignments to fetch.
     */
    orderBy?: ResidentRentAssignmentOrderByWithRelationInput | ResidentRentAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResidentRentAssignments.
     */
    cursor?: ResidentRentAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentRentAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentRentAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResidentRentAssignments.
     */
    distinct?: ResidentRentAssignmentScalarFieldEnum | ResidentRentAssignmentScalarFieldEnum[]
  }

  /**
   * ResidentRentAssignment findFirstOrThrow
   */
  export type ResidentRentAssignmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentAssignment to fetch.
     */
    where?: ResidentRentAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentRentAssignments to fetch.
     */
    orderBy?: ResidentRentAssignmentOrderByWithRelationInput | ResidentRentAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResidentRentAssignments.
     */
    cursor?: ResidentRentAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentRentAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentRentAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResidentRentAssignments.
     */
    distinct?: ResidentRentAssignmentScalarFieldEnum | ResidentRentAssignmentScalarFieldEnum[]
  }

  /**
   * ResidentRentAssignment findMany
   */
  export type ResidentRentAssignmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentAssignments to fetch.
     */
    where?: ResidentRentAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentRentAssignments to fetch.
     */
    orderBy?: ResidentRentAssignmentOrderByWithRelationInput | ResidentRentAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResidentRentAssignments.
     */
    cursor?: ResidentRentAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentRentAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentRentAssignments.
     */
    skip?: number
    distinct?: ResidentRentAssignmentScalarFieldEnum | ResidentRentAssignmentScalarFieldEnum[]
  }

  /**
   * ResidentRentAssignment create
   */
  export type ResidentRentAssignmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
    /**
     * The data needed to create a ResidentRentAssignment.
     */
    data: XOR<ResidentRentAssignmentCreateInput, ResidentRentAssignmentUncheckedCreateInput>
  }

  /**
   * ResidentRentAssignment createMany
   */
  export type ResidentRentAssignmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResidentRentAssignments.
     */
    data: ResidentRentAssignmentCreateManyInput | ResidentRentAssignmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResidentRentAssignment createManyAndReturn
   */
  export type ResidentRentAssignmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * The data used to create many ResidentRentAssignments.
     */
    data: ResidentRentAssignmentCreateManyInput | ResidentRentAssignmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResidentRentAssignment update
   */
  export type ResidentRentAssignmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
    /**
     * The data needed to update a ResidentRentAssignment.
     */
    data: XOR<ResidentRentAssignmentUpdateInput, ResidentRentAssignmentUncheckedUpdateInput>
    /**
     * Choose, which ResidentRentAssignment to update.
     */
    where: ResidentRentAssignmentWhereUniqueInput
  }

  /**
   * ResidentRentAssignment updateMany
   */
  export type ResidentRentAssignmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResidentRentAssignments.
     */
    data: XOR<ResidentRentAssignmentUpdateManyMutationInput, ResidentRentAssignmentUncheckedUpdateManyInput>
    /**
     * Filter which ResidentRentAssignments to update
     */
    where?: ResidentRentAssignmentWhereInput
    /**
     * Limit how many ResidentRentAssignments to update.
     */
    limit?: number
  }

  /**
   * ResidentRentAssignment updateManyAndReturn
   */
  export type ResidentRentAssignmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * The data used to update ResidentRentAssignments.
     */
    data: XOR<ResidentRentAssignmentUpdateManyMutationInput, ResidentRentAssignmentUncheckedUpdateManyInput>
    /**
     * Filter which ResidentRentAssignments to update
     */
    where?: ResidentRentAssignmentWhereInput
    /**
     * Limit how many ResidentRentAssignments to update.
     */
    limit?: number
  }

  /**
   * ResidentRentAssignment upsert
   */
  export type ResidentRentAssignmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
    /**
     * The filter to search for the ResidentRentAssignment to update in case it exists.
     */
    where: ResidentRentAssignmentWhereUniqueInput
    /**
     * In case the ResidentRentAssignment found by the `where` argument doesn't exist, create a new ResidentRentAssignment with this data.
     */
    create: XOR<ResidentRentAssignmentCreateInput, ResidentRentAssignmentUncheckedCreateInput>
    /**
     * In case the ResidentRentAssignment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResidentRentAssignmentUpdateInput, ResidentRentAssignmentUncheckedUpdateInput>
  }

  /**
   * ResidentRentAssignment delete
   */
  export type ResidentRentAssignmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
    /**
     * Filter which ResidentRentAssignment to delete.
     */
    where: ResidentRentAssignmentWhereUniqueInput
  }

  /**
   * ResidentRentAssignment deleteMany
   */
  export type ResidentRentAssignmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResidentRentAssignments to delete
     */
    where?: ResidentRentAssignmentWhereInput
    /**
     * Limit how many ResidentRentAssignments to delete.
     */
    limit?: number
  }

  /**
   * ResidentRentAssignment.history
   */
  export type ResidentRentAssignment$historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    where?: ResidentRentHistoryWhereInput
    orderBy?: ResidentRentHistoryOrderByWithRelationInput | ResidentRentHistoryOrderByWithRelationInput[]
    cursor?: ResidentRentHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResidentRentHistoryScalarFieldEnum | ResidentRentHistoryScalarFieldEnum[]
  }

  /**
   * ResidentRentAssignment without action
   */
  export type ResidentRentAssignmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentAssignment
     */
    select?: ResidentRentAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentAssignment
     */
    omit?: ResidentRentAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentAssignmentInclude<ExtArgs> | null
  }


  /**
   * Model ResidentRentHistory
   */

  export type AggregateResidentRentHistory = {
    _count: ResidentRentHistoryCountAggregateOutputType | null
    _avg: ResidentRentHistoryAvgAggregateOutputType | null
    _sum: ResidentRentHistorySumAggregateOutputType | null
    _min: ResidentRentHistoryMinAggregateOutputType | null
    _max: ResidentRentHistoryMaxAggregateOutputType | null
  }

  export type ResidentRentHistoryAvgAggregateOutputType = {
    previousRent: Decimal | null
    newRent: Decimal | null
  }

  export type ResidentRentHistorySumAggregateOutputType = {
    previousRent: Decimal | null
    newRent: Decimal | null
  }

  export type ResidentRentHistoryMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    assignmentId: string | null
    previousRent: Decimal | null
    newRent: Decimal | null
    reason: string | null
    effectiveDate: Date | null
    changedBy: string | null
    createdAt: Date | null
  }

  export type ResidentRentHistoryMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    assignmentId: string | null
    previousRent: Decimal | null
    newRent: Decimal | null
    reason: string | null
    effectiveDate: Date | null
    changedBy: string | null
    createdAt: Date | null
  }

  export type ResidentRentHistoryCountAggregateOutputType = {
    id: number
    tenantId: number
    residentId: number
    assignmentId: number
    previousRent: number
    newRent: number
    reason: number
    effectiveDate: number
    changedBy: number
    createdAt: number
    _all: number
  }


  export type ResidentRentHistoryAvgAggregateInputType = {
    previousRent?: true
    newRent?: true
  }

  export type ResidentRentHistorySumAggregateInputType = {
    previousRent?: true
    newRent?: true
  }

  export type ResidentRentHistoryMinAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    assignmentId?: true
    previousRent?: true
    newRent?: true
    reason?: true
    effectiveDate?: true
    changedBy?: true
    createdAt?: true
  }

  export type ResidentRentHistoryMaxAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    assignmentId?: true
    previousRent?: true
    newRent?: true
    reason?: true
    effectiveDate?: true
    changedBy?: true
    createdAt?: true
  }

  export type ResidentRentHistoryCountAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    assignmentId?: true
    previousRent?: true
    newRent?: true
    reason?: true
    effectiveDate?: true
    changedBy?: true
    createdAt?: true
    _all?: true
  }

  export type ResidentRentHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResidentRentHistory to aggregate.
     */
    where?: ResidentRentHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentRentHistories to fetch.
     */
    orderBy?: ResidentRentHistoryOrderByWithRelationInput | ResidentRentHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResidentRentHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentRentHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentRentHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResidentRentHistories
    **/
    _count?: true | ResidentRentHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResidentRentHistoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResidentRentHistorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResidentRentHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResidentRentHistoryMaxAggregateInputType
  }

  export type GetResidentRentHistoryAggregateType<T extends ResidentRentHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateResidentRentHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResidentRentHistory[P]>
      : GetScalarType<T[P], AggregateResidentRentHistory[P]>
  }




  export type ResidentRentHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResidentRentHistoryWhereInput
    orderBy?: ResidentRentHistoryOrderByWithAggregationInput | ResidentRentHistoryOrderByWithAggregationInput[]
    by: ResidentRentHistoryScalarFieldEnum[] | ResidentRentHistoryScalarFieldEnum
    having?: ResidentRentHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResidentRentHistoryCountAggregateInputType | true
    _avg?: ResidentRentHistoryAvgAggregateInputType
    _sum?: ResidentRentHistorySumAggregateInputType
    _min?: ResidentRentHistoryMinAggregateInputType
    _max?: ResidentRentHistoryMaxAggregateInputType
  }

  export type ResidentRentHistoryGroupByOutputType = {
    id: string
    tenantId: string
    residentId: string
    assignmentId: string
    previousRent: Decimal
    newRent: Decimal
    reason: string | null
    effectiveDate: Date
    changedBy: string | null
    createdAt: Date
    _count: ResidentRentHistoryCountAggregateOutputType | null
    _avg: ResidentRentHistoryAvgAggregateOutputType | null
    _sum: ResidentRentHistorySumAggregateOutputType | null
    _min: ResidentRentHistoryMinAggregateOutputType | null
    _max: ResidentRentHistoryMaxAggregateOutputType | null
  }

  type GetResidentRentHistoryGroupByPayload<T extends ResidentRentHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResidentRentHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResidentRentHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResidentRentHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], ResidentRentHistoryGroupByOutputType[P]>
        }
      >
    >


  export type ResidentRentHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    assignmentId?: boolean
    previousRent?: boolean
    newRent?: boolean
    reason?: boolean
    effectiveDate?: boolean
    changedBy?: boolean
    createdAt?: boolean
    assignment?: boolean | ResidentRentAssignmentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentRentHistory"]>

  export type ResidentRentHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    assignmentId?: boolean
    previousRent?: boolean
    newRent?: boolean
    reason?: boolean
    effectiveDate?: boolean
    changedBy?: boolean
    createdAt?: boolean
    assignment?: boolean | ResidentRentAssignmentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentRentHistory"]>

  export type ResidentRentHistorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    assignmentId?: boolean
    previousRent?: boolean
    newRent?: boolean
    reason?: boolean
    effectiveDate?: boolean
    changedBy?: boolean
    createdAt?: boolean
    assignment?: boolean | ResidentRentAssignmentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentRentHistory"]>

  export type ResidentRentHistorySelectScalar = {
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    assignmentId?: boolean
    previousRent?: boolean
    newRent?: boolean
    reason?: boolean
    effectiveDate?: boolean
    changedBy?: boolean
    createdAt?: boolean
  }

  export type ResidentRentHistoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "residentId" | "assignmentId" | "previousRent" | "newRent" | "reason" | "effectiveDate" | "changedBy" | "createdAt", ExtArgs["result"]["residentRentHistory"]>
  export type ResidentRentHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignment?: boolean | ResidentRentAssignmentDefaultArgs<ExtArgs>
  }
  export type ResidentRentHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignment?: boolean | ResidentRentAssignmentDefaultArgs<ExtArgs>
  }
  export type ResidentRentHistoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignment?: boolean | ResidentRentAssignmentDefaultArgs<ExtArgs>
  }

  export type $ResidentRentHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResidentRentHistory"
    objects: {
      assignment: Prisma.$ResidentRentAssignmentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      residentId: string
      assignmentId: string
      previousRent: Prisma.Decimal
      newRent: Prisma.Decimal
      reason: string | null
      effectiveDate: Date
      changedBy: string | null
      createdAt: Date
    }, ExtArgs["result"]["residentRentHistory"]>
    composites: {}
  }

  type ResidentRentHistoryGetPayload<S extends boolean | null | undefined | ResidentRentHistoryDefaultArgs> = $Result.GetResult<Prisma.$ResidentRentHistoryPayload, S>

  type ResidentRentHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResidentRentHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResidentRentHistoryCountAggregateInputType | true
    }

  export interface ResidentRentHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResidentRentHistory'], meta: { name: 'ResidentRentHistory' } }
    /**
     * Find zero or one ResidentRentHistory that matches the filter.
     * @param {ResidentRentHistoryFindUniqueArgs} args - Arguments to find a ResidentRentHistory
     * @example
     * // Get one ResidentRentHistory
     * const residentRentHistory = await prisma.residentRentHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResidentRentHistoryFindUniqueArgs>(args: SelectSubset<T, ResidentRentHistoryFindUniqueArgs<ExtArgs>>): Prisma__ResidentRentHistoryClient<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResidentRentHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResidentRentHistoryFindUniqueOrThrowArgs} args - Arguments to find a ResidentRentHistory
     * @example
     * // Get one ResidentRentHistory
     * const residentRentHistory = await prisma.residentRentHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResidentRentHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, ResidentRentHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResidentRentHistoryClient<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResidentRentHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentHistoryFindFirstArgs} args - Arguments to find a ResidentRentHistory
     * @example
     * // Get one ResidentRentHistory
     * const residentRentHistory = await prisma.residentRentHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResidentRentHistoryFindFirstArgs>(args?: SelectSubset<T, ResidentRentHistoryFindFirstArgs<ExtArgs>>): Prisma__ResidentRentHistoryClient<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResidentRentHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentHistoryFindFirstOrThrowArgs} args - Arguments to find a ResidentRentHistory
     * @example
     * // Get one ResidentRentHistory
     * const residentRentHistory = await prisma.residentRentHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResidentRentHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, ResidentRentHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResidentRentHistoryClient<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResidentRentHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResidentRentHistories
     * const residentRentHistories = await prisma.residentRentHistory.findMany()
     * 
     * // Get first 10 ResidentRentHistories
     * const residentRentHistories = await prisma.residentRentHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const residentRentHistoryWithIdOnly = await prisma.residentRentHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResidentRentHistoryFindManyArgs>(args?: SelectSubset<T, ResidentRentHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResidentRentHistory.
     * @param {ResidentRentHistoryCreateArgs} args - Arguments to create a ResidentRentHistory.
     * @example
     * // Create one ResidentRentHistory
     * const ResidentRentHistory = await prisma.residentRentHistory.create({
     *   data: {
     *     // ... data to create a ResidentRentHistory
     *   }
     * })
     * 
     */
    create<T extends ResidentRentHistoryCreateArgs>(args: SelectSubset<T, ResidentRentHistoryCreateArgs<ExtArgs>>): Prisma__ResidentRentHistoryClient<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResidentRentHistories.
     * @param {ResidentRentHistoryCreateManyArgs} args - Arguments to create many ResidentRentHistories.
     * @example
     * // Create many ResidentRentHistories
     * const residentRentHistory = await prisma.residentRentHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResidentRentHistoryCreateManyArgs>(args?: SelectSubset<T, ResidentRentHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResidentRentHistories and returns the data saved in the database.
     * @param {ResidentRentHistoryCreateManyAndReturnArgs} args - Arguments to create many ResidentRentHistories.
     * @example
     * // Create many ResidentRentHistories
     * const residentRentHistory = await prisma.residentRentHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResidentRentHistories and only return the `id`
     * const residentRentHistoryWithIdOnly = await prisma.residentRentHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResidentRentHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, ResidentRentHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResidentRentHistory.
     * @param {ResidentRentHistoryDeleteArgs} args - Arguments to delete one ResidentRentHistory.
     * @example
     * // Delete one ResidentRentHistory
     * const ResidentRentHistory = await prisma.residentRentHistory.delete({
     *   where: {
     *     // ... filter to delete one ResidentRentHistory
     *   }
     * })
     * 
     */
    delete<T extends ResidentRentHistoryDeleteArgs>(args: SelectSubset<T, ResidentRentHistoryDeleteArgs<ExtArgs>>): Prisma__ResidentRentHistoryClient<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResidentRentHistory.
     * @param {ResidentRentHistoryUpdateArgs} args - Arguments to update one ResidentRentHistory.
     * @example
     * // Update one ResidentRentHistory
     * const residentRentHistory = await prisma.residentRentHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResidentRentHistoryUpdateArgs>(args: SelectSubset<T, ResidentRentHistoryUpdateArgs<ExtArgs>>): Prisma__ResidentRentHistoryClient<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResidentRentHistories.
     * @param {ResidentRentHistoryDeleteManyArgs} args - Arguments to filter ResidentRentHistories to delete.
     * @example
     * // Delete a few ResidentRentHistories
     * const { count } = await prisma.residentRentHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResidentRentHistoryDeleteManyArgs>(args?: SelectSubset<T, ResidentRentHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResidentRentHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResidentRentHistories
     * const residentRentHistory = await prisma.residentRentHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResidentRentHistoryUpdateManyArgs>(args: SelectSubset<T, ResidentRentHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResidentRentHistories and returns the data updated in the database.
     * @param {ResidentRentHistoryUpdateManyAndReturnArgs} args - Arguments to update many ResidentRentHistories.
     * @example
     * // Update many ResidentRentHistories
     * const residentRentHistory = await prisma.residentRentHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResidentRentHistories and only return the `id`
     * const residentRentHistoryWithIdOnly = await prisma.residentRentHistory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ResidentRentHistoryUpdateManyAndReturnArgs>(args: SelectSubset<T, ResidentRentHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResidentRentHistory.
     * @param {ResidentRentHistoryUpsertArgs} args - Arguments to update or create a ResidentRentHistory.
     * @example
     * // Update or create a ResidentRentHistory
     * const residentRentHistory = await prisma.residentRentHistory.upsert({
     *   create: {
     *     // ... data to create a ResidentRentHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResidentRentHistory we want to update
     *   }
     * })
     */
    upsert<T extends ResidentRentHistoryUpsertArgs>(args: SelectSubset<T, ResidentRentHistoryUpsertArgs<ExtArgs>>): Prisma__ResidentRentHistoryClient<$Result.GetResult<Prisma.$ResidentRentHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResidentRentHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentHistoryCountArgs} args - Arguments to filter ResidentRentHistories to count.
     * @example
     * // Count the number of ResidentRentHistories
     * const count = await prisma.residentRentHistory.count({
     *   where: {
     *     // ... the filter for the ResidentRentHistories we want to count
     *   }
     * })
    **/
    count<T extends ResidentRentHistoryCountArgs>(
      args?: Subset<T, ResidentRentHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResidentRentHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResidentRentHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResidentRentHistoryAggregateArgs>(args: Subset<T, ResidentRentHistoryAggregateArgs>): Prisma.PrismaPromise<GetResidentRentHistoryAggregateType<T>>

    /**
     * Group by ResidentRentHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentRentHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResidentRentHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResidentRentHistoryGroupByArgs['orderBy'] }
        : { orderBy?: ResidentRentHistoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResidentRentHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResidentRentHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResidentRentHistory model
   */
  readonly fields: ResidentRentHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResidentRentHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResidentRentHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    assignment<T extends ResidentRentAssignmentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ResidentRentAssignmentDefaultArgs<ExtArgs>>): Prisma__ResidentRentAssignmentClient<$Result.GetResult<Prisma.$ResidentRentAssignmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ResidentRentHistory model
   */
  interface ResidentRentHistoryFieldRefs {
    readonly id: FieldRef<"ResidentRentHistory", 'String'>
    readonly tenantId: FieldRef<"ResidentRentHistory", 'String'>
    readonly residentId: FieldRef<"ResidentRentHistory", 'String'>
    readonly assignmentId: FieldRef<"ResidentRentHistory", 'String'>
    readonly previousRent: FieldRef<"ResidentRentHistory", 'Decimal'>
    readonly newRent: FieldRef<"ResidentRentHistory", 'Decimal'>
    readonly reason: FieldRef<"ResidentRentHistory", 'String'>
    readonly effectiveDate: FieldRef<"ResidentRentHistory", 'DateTime'>
    readonly changedBy: FieldRef<"ResidentRentHistory", 'String'>
    readonly createdAt: FieldRef<"ResidentRentHistory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResidentRentHistory findUnique
   */
  export type ResidentRentHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentHistory to fetch.
     */
    where: ResidentRentHistoryWhereUniqueInput
  }

  /**
   * ResidentRentHistory findUniqueOrThrow
   */
  export type ResidentRentHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentHistory to fetch.
     */
    where: ResidentRentHistoryWhereUniqueInput
  }

  /**
   * ResidentRentHistory findFirst
   */
  export type ResidentRentHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentHistory to fetch.
     */
    where?: ResidentRentHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentRentHistories to fetch.
     */
    orderBy?: ResidentRentHistoryOrderByWithRelationInput | ResidentRentHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResidentRentHistories.
     */
    cursor?: ResidentRentHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentRentHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentRentHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResidentRentHistories.
     */
    distinct?: ResidentRentHistoryScalarFieldEnum | ResidentRentHistoryScalarFieldEnum[]
  }

  /**
   * ResidentRentHistory findFirstOrThrow
   */
  export type ResidentRentHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentHistory to fetch.
     */
    where?: ResidentRentHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentRentHistories to fetch.
     */
    orderBy?: ResidentRentHistoryOrderByWithRelationInput | ResidentRentHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResidentRentHistories.
     */
    cursor?: ResidentRentHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentRentHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentRentHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResidentRentHistories.
     */
    distinct?: ResidentRentHistoryScalarFieldEnum | ResidentRentHistoryScalarFieldEnum[]
  }

  /**
   * ResidentRentHistory findMany
   */
  export type ResidentRentHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ResidentRentHistories to fetch.
     */
    where?: ResidentRentHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentRentHistories to fetch.
     */
    orderBy?: ResidentRentHistoryOrderByWithRelationInput | ResidentRentHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResidentRentHistories.
     */
    cursor?: ResidentRentHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentRentHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentRentHistories.
     */
    skip?: number
    distinct?: ResidentRentHistoryScalarFieldEnum | ResidentRentHistoryScalarFieldEnum[]
  }

  /**
   * ResidentRentHistory create
   */
  export type ResidentRentHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a ResidentRentHistory.
     */
    data: XOR<ResidentRentHistoryCreateInput, ResidentRentHistoryUncheckedCreateInput>
  }

  /**
   * ResidentRentHistory createMany
   */
  export type ResidentRentHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResidentRentHistories.
     */
    data: ResidentRentHistoryCreateManyInput | ResidentRentHistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResidentRentHistory createManyAndReturn
   */
  export type ResidentRentHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * The data used to create many ResidentRentHistories.
     */
    data: ResidentRentHistoryCreateManyInput | ResidentRentHistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResidentRentHistory update
   */
  export type ResidentRentHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a ResidentRentHistory.
     */
    data: XOR<ResidentRentHistoryUpdateInput, ResidentRentHistoryUncheckedUpdateInput>
    /**
     * Choose, which ResidentRentHistory to update.
     */
    where: ResidentRentHistoryWhereUniqueInput
  }

  /**
   * ResidentRentHistory updateMany
   */
  export type ResidentRentHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResidentRentHistories.
     */
    data: XOR<ResidentRentHistoryUpdateManyMutationInput, ResidentRentHistoryUncheckedUpdateManyInput>
    /**
     * Filter which ResidentRentHistories to update
     */
    where?: ResidentRentHistoryWhereInput
    /**
     * Limit how many ResidentRentHistories to update.
     */
    limit?: number
  }

  /**
   * ResidentRentHistory updateManyAndReturn
   */
  export type ResidentRentHistoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * The data used to update ResidentRentHistories.
     */
    data: XOR<ResidentRentHistoryUpdateManyMutationInput, ResidentRentHistoryUncheckedUpdateManyInput>
    /**
     * Filter which ResidentRentHistories to update
     */
    where?: ResidentRentHistoryWhereInput
    /**
     * Limit how many ResidentRentHistories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResidentRentHistory upsert
   */
  export type ResidentRentHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the ResidentRentHistory to update in case it exists.
     */
    where: ResidentRentHistoryWhereUniqueInput
    /**
     * In case the ResidentRentHistory found by the `where` argument doesn't exist, create a new ResidentRentHistory with this data.
     */
    create: XOR<ResidentRentHistoryCreateInput, ResidentRentHistoryUncheckedCreateInput>
    /**
     * In case the ResidentRentHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResidentRentHistoryUpdateInput, ResidentRentHistoryUncheckedUpdateInput>
  }

  /**
   * ResidentRentHistory delete
   */
  export type ResidentRentHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
    /**
     * Filter which ResidentRentHistory to delete.
     */
    where: ResidentRentHistoryWhereUniqueInput
  }

  /**
   * ResidentRentHistory deleteMany
   */
  export type ResidentRentHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResidentRentHistories to delete
     */
    where?: ResidentRentHistoryWhereInput
    /**
     * Limit how many ResidentRentHistories to delete.
     */
    limit?: number
  }

  /**
   * ResidentRentHistory without action
   */
  export type ResidentRentHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentRentHistory
     */
    select?: ResidentRentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentRentHistory
     */
    omit?: ResidentRentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentRentHistoryInclude<ExtArgs> | null
  }


  /**
   * Model Invoice
   */

  export type AggregateInvoice = {
    _count: InvoiceCountAggregateOutputType | null
    _avg: InvoiceAvgAggregateOutputType | null
    _sum: InvoiceSumAggregateOutputType | null
    _min: InvoiceMinAggregateOutputType | null
    _max: InvoiceMaxAggregateOutputType | null
  }

  export type InvoiceAvgAggregateOutputType = {
    billingMonth: number | null
    billingYear: number | null
    baseRent: Decimal | null
    additionalCharges: Decimal | null
    discount: Decimal | null
    lateFee: Decimal | null
    totalAmount: Decimal | null
    paidAmount: Decimal | null
    outstandingAmount: Decimal | null
  }

  export type InvoiceSumAggregateOutputType = {
    billingMonth: number | null
    billingYear: number | null
    baseRent: Decimal | null
    additionalCharges: Decimal | null
    discount: Decimal | null
    lateFee: Decimal | null
    totalAmount: Decimal | null
    paidAmount: Decimal | null
    outstandingAmount: Decimal | null
  }

  export type InvoiceMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    invoiceNumber: string | null
    propertyId: string | null
    residentId: string | null
    residentName: string | null
    roomNumber: string | null
    billingMonth: number | null
    billingYear: number | null
    baseRent: Decimal | null
    additionalCharges: Decimal | null
    discount: Decimal | null
    lateFee: Decimal | null
    totalAmount: Decimal | null
    paidAmount: Decimal | null
    outstandingAmount: Decimal | null
    invoiceDate: Date | null
    dueDate: Date | null
    notes: string | null
    status: $Enums.InvoiceStatus | null
    createdAt: Date | null
    updatedAt: Date | null
    createdBy: string | null
  }

  export type InvoiceMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    invoiceNumber: string | null
    propertyId: string | null
    residentId: string | null
    residentName: string | null
    roomNumber: string | null
    billingMonth: number | null
    billingYear: number | null
    baseRent: Decimal | null
    additionalCharges: Decimal | null
    discount: Decimal | null
    lateFee: Decimal | null
    totalAmount: Decimal | null
    paidAmount: Decimal | null
    outstandingAmount: Decimal | null
    invoiceDate: Date | null
    dueDate: Date | null
    notes: string | null
    status: $Enums.InvoiceStatus | null
    createdAt: Date | null
    updatedAt: Date | null
    createdBy: string | null
  }

  export type InvoiceCountAggregateOutputType = {
    id: number
    tenantId: number
    invoiceNumber: number
    propertyId: number
    residentId: number
    residentName: number
    roomNumber: number
    billingMonth: number
    billingYear: number
    baseRent: number
    additionalCharges: number
    discount: number
    lateFee: number
    totalAmount: number
    paidAmount: number
    outstandingAmount: number
    invoiceDate: number
    dueDate: number
    notes: number
    status: number
    createdAt: number
    updatedAt: number
    createdBy: number
    _all: number
  }


  export type InvoiceAvgAggregateInputType = {
    billingMonth?: true
    billingYear?: true
    baseRent?: true
    additionalCharges?: true
    discount?: true
    lateFee?: true
    totalAmount?: true
    paidAmount?: true
    outstandingAmount?: true
  }

  export type InvoiceSumAggregateInputType = {
    billingMonth?: true
    billingYear?: true
    baseRent?: true
    additionalCharges?: true
    discount?: true
    lateFee?: true
    totalAmount?: true
    paidAmount?: true
    outstandingAmount?: true
  }

  export type InvoiceMinAggregateInputType = {
    id?: true
    tenantId?: true
    invoiceNumber?: true
    propertyId?: true
    residentId?: true
    residentName?: true
    roomNumber?: true
    billingMonth?: true
    billingYear?: true
    baseRent?: true
    additionalCharges?: true
    discount?: true
    lateFee?: true
    totalAmount?: true
    paidAmount?: true
    outstandingAmount?: true
    invoiceDate?: true
    dueDate?: true
    notes?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    createdBy?: true
  }

  export type InvoiceMaxAggregateInputType = {
    id?: true
    tenantId?: true
    invoiceNumber?: true
    propertyId?: true
    residentId?: true
    residentName?: true
    roomNumber?: true
    billingMonth?: true
    billingYear?: true
    baseRent?: true
    additionalCharges?: true
    discount?: true
    lateFee?: true
    totalAmount?: true
    paidAmount?: true
    outstandingAmount?: true
    invoiceDate?: true
    dueDate?: true
    notes?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    createdBy?: true
  }

  export type InvoiceCountAggregateInputType = {
    id?: true
    tenantId?: true
    invoiceNumber?: true
    propertyId?: true
    residentId?: true
    residentName?: true
    roomNumber?: true
    billingMonth?: true
    billingYear?: true
    baseRent?: true
    additionalCharges?: true
    discount?: true
    lateFee?: true
    totalAmount?: true
    paidAmount?: true
    outstandingAmount?: true
    invoiceDate?: true
    dueDate?: true
    notes?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    createdBy?: true
    _all?: true
  }

  export type InvoiceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Invoice to aggregate.
     */
    where?: InvoiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Invoices to fetch.
     */
    orderBy?: InvoiceOrderByWithRelationInput | InvoiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InvoiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Invoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Invoices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Invoices
    **/
    _count?: true | InvoiceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InvoiceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InvoiceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InvoiceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InvoiceMaxAggregateInputType
  }

  export type GetInvoiceAggregateType<T extends InvoiceAggregateArgs> = {
        [P in keyof T & keyof AggregateInvoice]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInvoice[P]>
      : GetScalarType<T[P], AggregateInvoice[P]>
  }




  export type InvoiceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InvoiceWhereInput
    orderBy?: InvoiceOrderByWithAggregationInput | InvoiceOrderByWithAggregationInput[]
    by: InvoiceScalarFieldEnum[] | InvoiceScalarFieldEnum
    having?: InvoiceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InvoiceCountAggregateInputType | true
    _avg?: InvoiceAvgAggregateInputType
    _sum?: InvoiceSumAggregateInputType
    _min?: InvoiceMinAggregateInputType
    _max?: InvoiceMaxAggregateInputType
  }

  export type InvoiceGroupByOutputType = {
    id: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName: string | null
    roomNumber: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal
    additionalCharges: Decimal
    discount: Decimal
    lateFee: Decimal
    totalAmount: Decimal
    paidAmount: Decimal
    outstandingAmount: Decimal
    invoiceDate: Date
    dueDate: Date
    notes: string | null
    status: $Enums.InvoiceStatus
    createdAt: Date
    updatedAt: Date
    createdBy: string | null
    _count: InvoiceCountAggregateOutputType | null
    _avg: InvoiceAvgAggregateOutputType | null
    _sum: InvoiceSumAggregateOutputType | null
    _min: InvoiceMinAggregateOutputType | null
    _max: InvoiceMaxAggregateOutputType | null
  }

  type GetInvoiceGroupByPayload<T extends InvoiceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InvoiceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InvoiceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InvoiceGroupByOutputType[P]>
            : GetScalarType<T[P], InvoiceGroupByOutputType[P]>
        }
      >
    >


  export type InvoiceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    invoiceNumber?: boolean
    propertyId?: boolean
    residentId?: boolean
    residentName?: boolean
    roomNumber?: boolean
    billingMonth?: boolean
    billingYear?: boolean
    baseRent?: boolean
    additionalCharges?: boolean
    discount?: boolean
    lateFee?: boolean
    totalAmount?: boolean
    paidAmount?: boolean
    outstandingAmount?: boolean
    invoiceDate?: boolean
    dueDate?: boolean
    notes?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
    items?: boolean | Invoice$itemsArgs<ExtArgs>
    payments?: boolean | Invoice$paymentsArgs<ExtArgs>
    paymentAllocations?: boolean | Invoice$paymentAllocationsArgs<ExtArgs>
    _count?: boolean | InvoiceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["invoice"]>

  export type InvoiceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    invoiceNumber?: boolean
    propertyId?: boolean
    residentId?: boolean
    residentName?: boolean
    roomNumber?: boolean
    billingMonth?: boolean
    billingYear?: boolean
    baseRent?: boolean
    additionalCharges?: boolean
    discount?: boolean
    lateFee?: boolean
    totalAmount?: boolean
    paidAmount?: boolean
    outstandingAmount?: boolean
    invoiceDate?: boolean
    dueDate?: boolean
    notes?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
  }, ExtArgs["result"]["invoice"]>

  export type InvoiceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    invoiceNumber?: boolean
    propertyId?: boolean
    residentId?: boolean
    residentName?: boolean
    roomNumber?: boolean
    billingMonth?: boolean
    billingYear?: boolean
    baseRent?: boolean
    additionalCharges?: boolean
    discount?: boolean
    lateFee?: boolean
    totalAmount?: boolean
    paidAmount?: boolean
    outstandingAmount?: boolean
    invoiceDate?: boolean
    dueDate?: boolean
    notes?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
  }, ExtArgs["result"]["invoice"]>

  export type InvoiceSelectScalar = {
    id?: boolean
    tenantId?: boolean
    invoiceNumber?: boolean
    propertyId?: boolean
    residentId?: boolean
    residentName?: boolean
    roomNumber?: boolean
    billingMonth?: boolean
    billingYear?: boolean
    baseRent?: boolean
    additionalCharges?: boolean
    discount?: boolean
    lateFee?: boolean
    totalAmount?: boolean
    paidAmount?: boolean
    outstandingAmount?: boolean
    invoiceDate?: boolean
    dueDate?: boolean
    notes?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
  }

  export type InvoiceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "invoiceNumber" | "propertyId" | "residentId" | "residentName" | "roomNumber" | "billingMonth" | "billingYear" | "baseRent" | "additionalCharges" | "discount" | "lateFee" | "totalAmount" | "paidAmount" | "outstandingAmount" | "invoiceDate" | "dueDate" | "notes" | "status" | "createdAt" | "updatedAt" | "createdBy", ExtArgs["result"]["invoice"]>
  export type InvoiceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | Invoice$itemsArgs<ExtArgs>
    payments?: boolean | Invoice$paymentsArgs<ExtArgs>
    paymentAllocations?: boolean | Invoice$paymentAllocationsArgs<ExtArgs>
    _count?: boolean | InvoiceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InvoiceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type InvoiceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $InvoicePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Invoice"
    objects: {
      items: Prisma.$InvoiceItemPayload<ExtArgs>[]
      payments: Prisma.$PaymentPayload<ExtArgs>[]
      paymentAllocations: Prisma.$PaymentAllocationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      invoiceNumber: string
      propertyId: string
      residentId: string
      residentName: string | null
      roomNumber: string | null
      billingMonth: number
      billingYear: number
      baseRent: Prisma.Decimal
      additionalCharges: Prisma.Decimal
      discount: Prisma.Decimal
      lateFee: Prisma.Decimal
      totalAmount: Prisma.Decimal
      paidAmount: Prisma.Decimal
      outstandingAmount: Prisma.Decimal
      invoiceDate: Date
      dueDate: Date
      notes: string | null
      status: $Enums.InvoiceStatus
      createdAt: Date
      updatedAt: Date
      createdBy: string | null
    }, ExtArgs["result"]["invoice"]>
    composites: {}
  }

  type InvoiceGetPayload<S extends boolean | null | undefined | InvoiceDefaultArgs> = $Result.GetResult<Prisma.$InvoicePayload, S>

  type InvoiceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InvoiceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InvoiceCountAggregateInputType | true
    }

  export interface InvoiceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Invoice'], meta: { name: 'Invoice' } }
    /**
     * Find zero or one Invoice that matches the filter.
     * @param {InvoiceFindUniqueArgs} args - Arguments to find a Invoice
     * @example
     * // Get one Invoice
     * const invoice = await prisma.invoice.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InvoiceFindUniqueArgs>(args: SelectSubset<T, InvoiceFindUniqueArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Invoice that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InvoiceFindUniqueOrThrowArgs} args - Arguments to find a Invoice
     * @example
     * // Get one Invoice
     * const invoice = await prisma.invoice.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InvoiceFindUniqueOrThrowArgs>(args: SelectSubset<T, InvoiceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Invoice that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceFindFirstArgs} args - Arguments to find a Invoice
     * @example
     * // Get one Invoice
     * const invoice = await prisma.invoice.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InvoiceFindFirstArgs>(args?: SelectSubset<T, InvoiceFindFirstArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Invoice that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceFindFirstOrThrowArgs} args - Arguments to find a Invoice
     * @example
     * // Get one Invoice
     * const invoice = await prisma.invoice.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InvoiceFindFirstOrThrowArgs>(args?: SelectSubset<T, InvoiceFindFirstOrThrowArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Invoices that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Invoices
     * const invoices = await prisma.invoice.findMany()
     * 
     * // Get first 10 Invoices
     * const invoices = await prisma.invoice.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const invoiceWithIdOnly = await prisma.invoice.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InvoiceFindManyArgs>(args?: SelectSubset<T, InvoiceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Invoice.
     * @param {InvoiceCreateArgs} args - Arguments to create a Invoice.
     * @example
     * // Create one Invoice
     * const Invoice = await prisma.invoice.create({
     *   data: {
     *     // ... data to create a Invoice
     *   }
     * })
     * 
     */
    create<T extends InvoiceCreateArgs>(args: SelectSubset<T, InvoiceCreateArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Invoices.
     * @param {InvoiceCreateManyArgs} args - Arguments to create many Invoices.
     * @example
     * // Create many Invoices
     * const invoice = await prisma.invoice.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InvoiceCreateManyArgs>(args?: SelectSubset<T, InvoiceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Invoices and returns the data saved in the database.
     * @param {InvoiceCreateManyAndReturnArgs} args - Arguments to create many Invoices.
     * @example
     * // Create many Invoices
     * const invoice = await prisma.invoice.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Invoices and only return the `id`
     * const invoiceWithIdOnly = await prisma.invoice.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InvoiceCreateManyAndReturnArgs>(args?: SelectSubset<T, InvoiceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Invoice.
     * @param {InvoiceDeleteArgs} args - Arguments to delete one Invoice.
     * @example
     * // Delete one Invoice
     * const Invoice = await prisma.invoice.delete({
     *   where: {
     *     // ... filter to delete one Invoice
     *   }
     * })
     * 
     */
    delete<T extends InvoiceDeleteArgs>(args: SelectSubset<T, InvoiceDeleteArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Invoice.
     * @param {InvoiceUpdateArgs} args - Arguments to update one Invoice.
     * @example
     * // Update one Invoice
     * const invoice = await prisma.invoice.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InvoiceUpdateArgs>(args: SelectSubset<T, InvoiceUpdateArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Invoices.
     * @param {InvoiceDeleteManyArgs} args - Arguments to filter Invoices to delete.
     * @example
     * // Delete a few Invoices
     * const { count } = await prisma.invoice.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InvoiceDeleteManyArgs>(args?: SelectSubset<T, InvoiceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Invoices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Invoices
     * const invoice = await prisma.invoice.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InvoiceUpdateManyArgs>(args: SelectSubset<T, InvoiceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Invoices and returns the data updated in the database.
     * @param {InvoiceUpdateManyAndReturnArgs} args - Arguments to update many Invoices.
     * @example
     * // Update many Invoices
     * const invoice = await prisma.invoice.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Invoices and only return the `id`
     * const invoiceWithIdOnly = await prisma.invoice.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InvoiceUpdateManyAndReturnArgs>(args: SelectSubset<T, InvoiceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Invoice.
     * @param {InvoiceUpsertArgs} args - Arguments to update or create a Invoice.
     * @example
     * // Update or create a Invoice
     * const invoice = await prisma.invoice.upsert({
     *   create: {
     *     // ... data to create a Invoice
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Invoice we want to update
     *   }
     * })
     */
    upsert<T extends InvoiceUpsertArgs>(args: SelectSubset<T, InvoiceUpsertArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Invoices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceCountArgs} args - Arguments to filter Invoices to count.
     * @example
     * // Count the number of Invoices
     * const count = await prisma.invoice.count({
     *   where: {
     *     // ... the filter for the Invoices we want to count
     *   }
     * })
    **/
    count<T extends InvoiceCountArgs>(
      args?: Subset<T, InvoiceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InvoiceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Invoice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InvoiceAggregateArgs>(args: Subset<T, InvoiceAggregateArgs>): Prisma.PrismaPromise<GetInvoiceAggregateType<T>>

    /**
     * Group by Invoice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InvoiceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InvoiceGroupByArgs['orderBy'] }
        : { orderBy?: InvoiceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InvoiceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInvoiceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Invoice model
   */
  readonly fields: InvoiceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Invoice.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InvoiceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    items<T extends Invoice$itemsArgs<ExtArgs> = {}>(args?: Subset<T, Invoice$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    payments<T extends Invoice$paymentsArgs<ExtArgs> = {}>(args?: Subset<T, Invoice$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    paymentAllocations<T extends Invoice$paymentAllocationsArgs<ExtArgs> = {}>(args?: Subset<T, Invoice$paymentAllocationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Invoice model
   */
  interface InvoiceFieldRefs {
    readonly id: FieldRef<"Invoice", 'String'>
    readonly tenantId: FieldRef<"Invoice", 'String'>
    readonly invoiceNumber: FieldRef<"Invoice", 'String'>
    readonly propertyId: FieldRef<"Invoice", 'String'>
    readonly residentId: FieldRef<"Invoice", 'String'>
    readonly residentName: FieldRef<"Invoice", 'String'>
    readonly roomNumber: FieldRef<"Invoice", 'String'>
    readonly billingMonth: FieldRef<"Invoice", 'Int'>
    readonly billingYear: FieldRef<"Invoice", 'Int'>
    readonly baseRent: FieldRef<"Invoice", 'Decimal'>
    readonly additionalCharges: FieldRef<"Invoice", 'Decimal'>
    readonly discount: FieldRef<"Invoice", 'Decimal'>
    readonly lateFee: FieldRef<"Invoice", 'Decimal'>
    readonly totalAmount: FieldRef<"Invoice", 'Decimal'>
    readonly paidAmount: FieldRef<"Invoice", 'Decimal'>
    readonly outstandingAmount: FieldRef<"Invoice", 'Decimal'>
    readonly invoiceDate: FieldRef<"Invoice", 'DateTime'>
    readonly dueDate: FieldRef<"Invoice", 'DateTime'>
    readonly notes: FieldRef<"Invoice", 'String'>
    readonly status: FieldRef<"Invoice", 'InvoiceStatus'>
    readonly createdAt: FieldRef<"Invoice", 'DateTime'>
    readonly updatedAt: FieldRef<"Invoice", 'DateTime'>
    readonly createdBy: FieldRef<"Invoice", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Invoice findUnique
   */
  export type InvoiceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
    /**
     * Filter, which Invoice to fetch.
     */
    where: InvoiceWhereUniqueInput
  }

  /**
   * Invoice findUniqueOrThrow
   */
  export type InvoiceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
    /**
     * Filter, which Invoice to fetch.
     */
    where: InvoiceWhereUniqueInput
  }

  /**
   * Invoice findFirst
   */
  export type InvoiceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
    /**
     * Filter, which Invoice to fetch.
     */
    where?: InvoiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Invoices to fetch.
     */
    orderBy?: InvoiceOrderByWithRelationInput | InvoiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Invoices.
     */
    cursor?: InvoiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Invoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Invoices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Invoices.
     */
    distinct?: InvoiceScalarFieldEnum | InvoiceScalarFieldEnum[]
  }

  /**
   * Invoice findFirstOrThrow
   */
  export type InvoiceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
    /**
     * Filter, which Invoice to fetch.
     */
    where?: InvoiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Invoices to fetch.
     */
    orderBy?: InvoiceOrderByWithRelationInput | InvoiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Invoices.
     */
    cursor?: InvoiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Invoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Invoices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Invoices.
     */
    distinct?: InvoiceScalarFieldEnum | InvoiceScalarFieldEnum[]
  }

  /**
   * Invoice findMany
   */
  export type InvoiceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
    /**
     * Filter, which Invoices to fetch.
     */
    where?: InvoiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Invoices to fetch.
     */
    orderBy?: InvoiceOrderByWithRelationInput | InvoiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Invoices.
     */
    cursor?: InvoiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Invoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Invoices.
     */
    skip?: number
    distinct?: InvoiceScalarFieldEnum | InvoiceScalarFieldEnum[]
  }

  /**
   * Invoice create
   */
  export type InvoiceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
    /**
     * The data needed to create a Invoice.
     */
    data: XOR<InvoiceCreateInput, InvoiceUncheckedCreateInput>
  }

  /**
   * Invoice createMany
   */
  export type InvoiceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Invoices.
     */
    data: InvoiceCreateManyInput | InvoiceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Invoice createManyAndReturn
   */
  export type InvoiceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * The data used to create many Invoices.
     */
    data: InvoiceCreateManyInput | InvoiceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Invoice update
   */
  export type InvoiceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
    /**
     * The data needed to update a Invoice.
     */
    data: XOR<InvoiceUpdateInput, InvoiceUncheckedUpdateInput>
    /**
     * Choose, which Invoice to update.
     */
    where: InvoiceWhereUniqueInput
  }

  /**
   * Invoice updateMany
   */
  export type InvoiceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Invoices.
     */
    data: XOR<InvoiceUpdateManyMutationInput, InvoiceUncheckedUpdateManyInput>
    /**
     * Filter which Invoices to update
     */
    where?: InvoiceWhereInput
    /**
     * Limit how many Invoices to update.
     */
    limit?: number
  }

  /**
   * Invoice updateManyAndReturn
   */
  export type InvoiceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * The data used to update Invoices.
     */
    data: XOR<InvoiceUpdateManyMutationInput, InvoiceUncheckedUpdateManyInput>
    /**
     * Filter which Invoices to update
     */
    where?: InvoiceWhereInput
    /**
     * Limit how many Invoices to update.
     */
    limit?: number
  }

  /**
   * Invoice upsert
   */
  export type InvoiceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
    /**
     * The filter to search for the Invoice to update in case it exists.
     */
    where: InvoiceWhereUniqueInput
    /**
     * In case the Invoice found by the `where` argument doesn't exist, create a new Invoice with this data.
     */
    create: XOR<InvoiceCreateInput, InvoiceUncheckedCreateInput>
    /**
     * In case the Invoice was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InvoiceUpdateInput, InvoiceUncheckedUpdateInput>
  }

  /**
   * Invoice delete
   */
  export type InvoiceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
    /**
     * Filter which Invoice to delete.
     */
    where: InvoiceWhereUniqueInput
  }

  /**
   * Invoice deleteMany
   */
  export type InvoiceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Invoices to delete
     */
    where?: InvoiceWhereInput
    /**
     * Limit how many Invoices to delete.
     */
    limit?: number
  }

  /**
   * Invoice.items
   */
  export type Invoice$itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    where?: InvoiceItemWhereInput
    orderBy?: InvoiceItemOrderByWithRelationInput | InvoiceItemOrderByWithRelationInput[]
    cursor?: InvoiceItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InvoiceItemScalarFieldEnum | InvoiceItemScalarFieldEnum[]
  }

  /**
   * Invoice.payments
   */
  export type Invoice$paymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    where?: PaymentWhereInput
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    cursor?: PaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Invoice.paymentAllocations
   */
  export type Invoice$paymentAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    where?: PaymentAllocationWhereInput
    orderBy?: PaymentAllocationOrderByWithRelationInput | PaymentAllocationOrderByWithRelationInput[]
    cursor?: PaymentAllocationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PaymentAllocationScalarFieldEnum | PaymentAllocationScalarFieldEnum[]
  }

  /**
   * Invoice without action
   */
  export type InvoiceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: InvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Invoice
     */
    omit?: InvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceInclude<ExtArgs> | null
  }


  /**
   * Model InvoiceItem
   */

  export type AggregateInvoiceItem = {
    _count: InvoiceItemCountAggregateOutputType | null
    _avg: InvoiceItemAvgAggregateOutputType | null
    _sum: InvoiceItemSumAggregateOutputType | null
    _min: InvoiceItemMinAggregateOutputType | null
    _max: InvoiceItemMaxAggregateOutputType | null
  }

  export type InvoiceItemAvgAggregateOutputType = {
    amount: Decimal | null
  }

  export type InvoiceItemSumAggregateOutputType = {
    amount: Decimal | null
  }

  export type InvoiceItemMinAggregateOutputType = {
    id: string | null
    invoiceId: string | null
    description: string | null
    amount: Decimal | null
  }

  export type InvoiceItemMaxAggregateOutputType = {
    id: string | null
    invoiceId: string | null
    description: string | null
    amount: Decimal | null
  }

  export type InvoiceItemCountAggregateOutputType = {
    id: number
    invoiceId: number
    description: number
    amount: number
    _all: number
  }


  export type InvoiceItemAvgAggregateInputType = {
    amount?: true
  }

  export type InvoiceItemSumAggregateInputType = {
    amount?: true
  }

  export type InvoiceItemMinAggregateInputType = {
    id?: true
    invoiceId?: true
    description?: true
    amount?: true
  }

  export type InvoiceItemMaxAggregateInputType = {
    id?: true
    invoiceId?: true
    description?: true
    amount?: true
  }

  export type InvoiceItemCountAggregateInputType = {
    id?: true
    invoiceId?: true
    description?: true
    amount?: true
    _all?: true
  }

  export type InvoiceItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InvoiceItem to aggregate.
     */
    where?: InvoiceItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InvoiceItems to fetch.
     */
    orderBy?: InvoiceItemOrderByWithRelationInput | InvoiceItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InvoiceItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InvoiceItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InvoiceItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InvoiceItems
    **/
    _count?: true | InvoiceItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InvoiceItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InvoiceItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InvoiceItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InvoiceItemMaxAggregateInputType
  }

  export type GetInvoiceItemAggregateType<T extends InvoiceItemAggregateArgs> = {
        [P in keyof T & keyof AggregateInvoiceItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInvoiceItem[P]>
      : GetScalarType<T[P], AggregateInvoiceItem[P]>
  }




  export type InvoiceItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InvoiceItemWhereInput
    orderBy?: InvoiceItemOrderByWithAggregationInput | InvoiceItemOrderByWithAggregationInput[]
    by: InvoiceItemScalarFieldEnum[] | InvoiceItemScalarFieldEnum
    having?: InvoiceItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InvoiceItemCountAggregateInputType | true
    _avg?: InvoiceItemAvgAggregateInputType
    _sum?: InvoiceItemSumAggregateInputType
    _min?: InvoiceItemMinAggregateInputType
    _max?: InvoiceItemMaxAggregateInputType
  }

  export type InvoiceItemGroupByOutputType = {
    id: string
    invoiceId: string
    description: string
    amount: Decimal
    _count: InvoiceItemCountAggregateOutputType | null
    _avg: InvoiceItemAvgAggregateOutputType | null
    _sum: InvoiceItemSumAggregateOutputType | null
    _min: InvoiceItemMinAggregateOutputType | null
    _max: InvoiceItemMaxAggregateOutputType | null
  }

  type GetInvoiceItemGroupByPayload<T extends InvoiceItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InvoiceItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InvoiceItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InvoiceItemGroupByOutputType[P]>
            : GetScalarType<T[P], InvoiceItemGroupByOutputType[P]>
        }
      >
    >


  export type InvoiceItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoiceId?: boolean
    description?: boolean
    amount?: boolean
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["invoiceItem"]>

  export type InvoiceItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoiceId?: boolean
    description?: boolean
    amount?: boolean
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["invoiceItem"]>

  export type InvoiceItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoiceId?: boolean
    description?: boolean
    amount?: boolean
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["invoiceItem"]>

  export type InvoiceItemSelectScalar = {
    id?: boolean
    invoiceId?: boolean
    description?: boolean
    amount?: boolean
  }

  export type InvoiceItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "invoiceId" | "description" | "amount", ExtArgs["result"]["invoiceItem"]>
  export type InvoiceItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }
  export type InvoiceItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }
  export type InvoiceItemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }

  export type $InvoiceItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InvoiceItem"
    objects: {
      invoice: Prisma.$InvoicePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      invoiceId: string
      description: string
      amount: Prisma.Decimal
    }, ExtArgs["result"]["invoiceItem"]>
    composites: {}
  }

  type InvoiceItemGetPayload<S extends boolean | null | undefined | InvoiceItemDefaultArgs> = $Result.GetResult<Prisma.$InvoiceItemPayload, S>

  type InvoiceItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InvoiceItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InvoiceItemCountAggregateInputType | true
    }

  export interface InvoiceItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InvoiceItem'], meta: { name: 'InvoiceItem' } }
    /**
     * Find zero or one InvoiceItem that matches the filter.
     * @param {InvoiceItemFindUniqueArgs} args - Arguments to find a InvoiceItem
     * @example
     * // Get one InvoiceItem
     * const invoiceItem = await prisma.invoiceItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InvoiceItemFindUniqueArgs>(args: SelectSubset<T, InvoiceItemFindUniqueArgs<ExtArgs>>): Prisma__InvoiceItemClient<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InvoiceItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InvoiceItemFindUniqueOrThrowArgs} args - Arguments to find a InvoiceItem
     * @example
     * // Get one InvoiceItem
     * const invoiceItem = await prisma.invoiceItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InvoiceItemFindUniqueOrThrowArgs>(args: SelectSubset<T, InvoiceItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InvoiceItemClient<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InvoiceItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceItemFindFirstArgs} args - Arguments to find a InvoiceItem
     * @example
     * // Get one InvoiceItem
     * const invoiceItem = await prisma.invoiceItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InvoiceItemFindFirstArgs>(args?: SelectSubset<T, InvoiceItemFindFirstArgs<ExtArgs>>): Prisma__InvoiceItemClient<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InvoiceItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceItemFindFirstOrThrowArgs} args - Arguments to find a InvoiceItem
     * @example
     * // Get one InvoiceItem
     * const invoiceItem = await prisma.invoiceItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InvoiceItemFindFirstOrThrowArgs>(args?: SelectSubset<T, InvoiceItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__InvoiceItemClient<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InvoiceItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InvoiceItems
     * const invoiceItems = await prisma.invoiceItem.findMany()
     * 
     * // Get first 10 InvoiceItems
     * const invoiceItems = await prisma.invoiceItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const invoiceItemWithIdOnly = await prisma.invoiceItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InvoiceItemFindManyArgs>(args?: SelectSubset<T, InvoiceItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InvoiceItem.
     * @param {InvoiceItemCreateArgs} args - Arguments to create a InvoiceItem.
     * @example
     * // Create one InvoiceItem
     * const InvoiceItem = await prisma.invoiceItem.create({
     *   data: {
     *     // ... data to create a InvoiceItem
     *   }
     * })
     * 
     */
    create<T extends InvoiceItemCreateArgs>(args: SelectSubset<T, InvoiceItemCreateArgs<ExtArgs>>): Prisma__InvoiceItemClient<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InvoiceItems.
     * @param {InvoiceItemCreateManyArgs} args - Arguments to create many InvoiceItems.
     * @example
     * // Create many InvoiceItems
     * const invoiceItem = await prisma.invoiceItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InvoiceItemCreateManyArgs>(args?: SelectSubset<T, InvoiceItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InvoiceItems and returns the data saved in the database.
     * @param {InvoiceItemCreateManyAndReturnArgs} args - Arguments to create many InvoiceItems.
     * @example
     * // Create many InvoiceItems
     * const invoiceItem = await prisma.invoiceItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InvoiceItems and only return the `id`
     * const invoiceItemWithIdOnly = await prisma.invoiceItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InvoiceItemCreateManyAndReturnArgs>(args?: SelectSubset<T, InvoiceItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InvoiceItem.
     * @param {InvoiceItemDeleteArgs} args - Arguments to delete one InvoiceItem.
     * @example
     * // Delete one InvoiceItem
     * const InvoiceItem = await prisma.invoiceItem.delete({
     *   where: {
     *     // ... filter to delete one InvoiceItem
     *   }
     * })
     * 
     */
    delete<T extends InvoiceItemDeleteArgs>(args: SelectSubset<T, InvoiceItemDeleteArgs<ExtArgs>>): Prisma__InvoiceItemClient<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InvoiceItem.
     * @param {InvoiceItemUpdateArgs} args - Arguments to update one InvoiceItem.
     * @example
     * // Update one InvoiceItem
     * const invoiceItem = await prisma.invoiceItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InvoiceItemUpdateArgs>(args: SelectSubset<T, InvoiceItemUpdateArgs<ExtArgs>>): Prisma__InvoiceItemClient<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InvoiceItems.
     * @param {InvoiceItemDeleteManyArgs} args - Arguments to filter InvoiceItems to delete.
     * @example
     * // Delete a few InvoiceItems
     * const { count } = await prisma.invoiceItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InvoiceItemDeleteManyArgs>(args?: SelectSubset<T, InvoiceItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InvoiceItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InvoiceItems
     * const invoiceItem = await prisma.invoiceItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InvoiceItemUpdateManyArgs>(args: SelectSubset<T, InvoiceItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InvoiceItems and returns the data updated in the database.
     * @param {InvoiceItemUpdateManyAndReturnArgs} args - Arguments to update many InvoiceItems.
     * @example
     * // Update many InvoiceItems
     * const invoiceItem = await prisma.invoiceItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InvoiceItems and only return the `id`
     * const invoiceItemWithIdOnly = await prisma.invoiceItem.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InvoiceItemUpdateManyAndReturnArgs>(args: SelectSubset<T, InvoiceItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InvoiceItem.
     * @param {InvoiceItemUpsertArgs} args - Arguments to update or create a InvoiceItem.
     * @example
     * // Update or create a InvoiceItem
     * const invoiceItem = await prisma.invoiceItem.upsert({
     *   create: {
     *     // ... data to create a InvoiceItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InvoiceItem we want to update
     *   }
     * })
     */
    upsert<T extends InvoiceItemUpsertArgs>(args: SelectSubset<T, InvoiceItemUpsertArgs<ExtArgs>>): Prisma__InvoiceItemClient<$Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InvoiceItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceItemCountArgs} args - Arguments to filter InvoiceItems to count.
     * @example
     * // Count the number of InvoiceItems
     * const count = await prisma.invoiceItem.count({
     *   where: {
     *     // ... the filter for the InvoiceItems we want to count
     *   }
     * })
    **/
    count<T extends InvoiceItemCountArgs>(
      args?: Subset<T, InvoiceItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InvoiceItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InvoiceItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InvoiceItemAggregateArgs>(args: Subset<T, InvoiceItemAggregateArgs>): Prisma.PrismaPromise<GetInvoiceItemAggregateType<T>>

    /**
     * Group by InvoiceItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoiceItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InvoiceItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InvoiceItemGroupByArgs['orderBy'] }
        : { orderBy?: InvoiceItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InvoiceItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInvoiceItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InvoiceItem model
   */
  readonly fields: InvoiceItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InvoiceItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InvoiceItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    invoice<T extends InvoiceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InvoiceDefaultArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InvoiceItem model
   */
  interface InvoiceItemFieldRefs {
    readonly id: FieldRef<"InvoiceItem", 'String'>
    readonly invoiceId: FieldRef<"InvoiceItem", 'String'>
    readonly description: FieldRef<"InvoiceItem", 'String'>
    readonly amount: FieldRef<"InvoiceItem", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * InvoiceItem findUnique
   */
  export type InvoiceItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    /**
     * Filter, which InvoiceItem to fetch.
     */
    where: InvoiceItemWhereUniqueInput
  }

  /**
   * InvoiceItem findUniqueOrThrow
   */
  export type InvoiceItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    /**
     * Filter, which InvoiceItem to fetch.
     */
    where: InvoiceItemWhereUniqueInput
  }

  /**
   * InvoiceItem findFirst
   */
  export type InvoiceItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    /**
     * Filter, which InvoiceItem to fetch.
     */
    where?: InvoiceItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InvoiceItems to fetch.
     */
    orderBy?: InvoiceItemOrderByWithRelationInput | InvoiceItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InvoiceItems.
     */
    cursor?: InvoiceItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InvoiceItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InvoiceItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InvoiceItems.
     */
    distinct?: InvoiceItemScalarFieldEnum | InvoiceItemScalarFieldEnum[]
  }

  /**
   * InvoiceItem findFirstOrThrow
   */
  export type InvoiceItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    /**
     * Filter, which InvoiceItem to fetch.
     */
    where?: InvoiceItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InvoiceItems to fetch.
     */
    orderBy?: InvoiceItemOrderByWithRelationInput | InvoiceItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InvoiceItems.
     */
    cursor?: InvoiceItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InvoiceItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InvoiceItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InvoiceItems.
     */
    distinct?: InvoiceItemScalarFieldEnum | InvoiceItemScalarFieldEnum[]
  }

  /**
   * InvoiceItem findMany
   */
  export type InvoiceItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    /**
     * Filter, which InvoiceItems to fetch.
     */
    where?: InvoiceItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InvoiceItems to fetch.
     */
    orderBy?: InvoiceItemOrderByWithRelationInput | InvoiceItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InvoiceItems.
     */
    cursor?: InvoiceItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InvoiceItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InvoiceItems.
     */
    skip?: number
    distinct?: InvoiceItemScalarFieldEnum | InvoiceItemScalarFieldEnum[]
  }

  /**
   * InvoiceItem create
   */
  export type InvoiceItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    /**
     * The data needed to create a InvoiceItem.
     */
    data: XOR<InvoiceItemCreateInput, InvoiceItemUncheckedCreateInput>
  }

  /**
   * InvoiceItem createMany
   */
  export type InvoiceItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InvoiceItems.
     */
    data: InvoiceItemCreateManyInput | InvoiceItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InvoiceItem createManyAndReturn
   */
  export type InvoiceItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * The data used to create many InvoiceItems.
     */
    data: InvoiceItemCreateManyInput | InvoiceItemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InvoiceItem update
   */
  export type InvoiceItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    /**
     * The data needed to update a InvoiceItem.
     */
    data: XOR<InvoiceItemUpdateInput, InvoiceItemUncheckedUpdateInput>
    /**
     * Choose, which InvoiceItem to update.
     */
    where: InvoiceItemWhereUniqueInput
  }

  /**
   * InvoiceItem updateMany
   */
  export type InvoiceItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InvoiceItems.
     */
    data: XOR<InvoiceItemUpdateManyMutationInput, InvoiceItemUncheckedUpdateManyInput>
    /**
     * Filter which InvoiceItems to update
     */
    where?: InvoiceItemWhereInput
    /**
     * Limit how many InvoiceItems to update.
     */
    limit?: number
  }

  /**
   * InvoiceItem updateManyAndReturn
   */
  export type InvoiceItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * The data used to update InvoiceItems.
     */
    data: XOR<InvoiceItemUpdateManyMutationInput, InvoiceItemUncheckedUpdateManyInput>
    /**
     * Filter which InvoiceItems to update
     */
    where?: InvoiceItemWhereInput
    /**
     * Limit how many InvoiceItems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InvoiceItem upsert
   */
  export type InvoiceItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    /**
     * The filter to search for the InvoiceItem to update in case it exists.
     */
    where: InvoiceItemWhereUniqueInput
    /**
     * In case the InvoiceItem found by the `where` argument doesn't exist, create a new InvoiceItem with this data.
     */
    create: XOR<InvoiceItemCreateInput, InvoiceItemUncheckedCreateInput>
    /**
     * In case the InvoiceItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InvoiceItemUpdateInput, InvoiceItemUncheckedUpdateInput>
  }

  /**
   * InvoiceItem delete
   */
  export type InvoiceItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
    /**
     * Filter which InvoiceItem to delete.
     */
    where: InvoiceItemWhereUniqueInput
  }

  /**
   * InvoiceItem deleteMany
   */
  export type InvoiceItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InvoiceItems to delete
     */
    where?: InvoiceItemWhereInput
    /**
     * Limit how many InvoiceItems to delete.
     */
    limit?: number
  }

  /**
   * InvoiceItem without action
   */
  export type InvoiceItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: InvoiceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: InvoiceItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InvoiceItemInclude<ExtArgs> | null
  }


  /**
   * Model Payment
   */

  export type AggregatePayment = {
    _count: PaymentCountAggregateOutputType | null
    _avg: PaymentAvgAggregateOutputType | null
    _sum: PaymentSumAggregateOutputType | null
    _min: PaymentMinAggregateOutputType | null
    _max: PaymentMaxAggregateOutputType | null
  }

  export type PaymentAvgAggregateOutputType = {
    amount: Decimal | null
  }

  export type PaymentSumAggregateOutputType = {
    amount: Decimal | null
  }

  export type PaymentMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    paymentRef: string | null
    idempotencyKey: string | null
    residentId: string | null
    residentName: string | null
    invoiceId: string | null
    paymentDate: Date | null
    amount: Decimal | null
    paymentMode: string | null
    transactionRef: string | null
    remarks: string | null
    receivedBy: string | null
    createdAt: Date | null
  }

  export type PaymentMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    paymentRef: string | null
    idempotencyKey: string | null
    residentId: string | null
    residentName: string | null
    invoiceId: string | null
    paymentDate: Date | null
    amount: Decimal | null
    paymentMode: string | null
    transactionRef: string | null
    remarks: string | null
    receivedBy: string | null
    createdAt: Date | null
  }

  export type PaymentCountAggregateOutputType = {
    id: number
    tenantId: number
    paymentRef: number
    idempotencyKey: number
    residentId: number
    residentName: number
    invoiceId: number
    paymentDate: number
    amount: number
    paymentMode: number
    transactionRef: number
    remarks: number
    receivedBy: number
    createdAt: number
    _all: number
  }


  export type PaymentAvgAggregateInputType = {
    amount?: true
  }

  export type PaymentSumAggregateInputType = {
    amount?: true
  }

  export type PaymentMinAggregateInputType = {
    id?: true
    tenantId?: true
    paymentRef?: true
    idempotencyKey?: true
    residentId?: true
    residentName?: true
    invoiceId?: true
    paymentDate?: true
    amount?: true
    paymentMode?: true
    transactionRef?: true
    remarks?: true
    receivedBy?: true
    createdAt?: true
  }

  export type PaymentMaxAggregateInputType = {
    id?: true
    tenantId?: true
    paymentRef?: true
    idempotencyKey?: true
    residentId?: true
    residentName?: true
    invoiceId?: true
    paymentDate?: true
    amount?: true
    paymentMode?: true
    transactionRef?: true
    remarks?: true
    receivedBy?: true
    createdAt?: true
  }

  export type PaymentCountAggregateInputType = {
    id?: true
    tenantId?: true
    paymentRef?: true
    idempotencyKey?: true
    residentId?: true
    residentName?: true
    invoiceId?: true
    paymentDate?: true
    amount?: true
    paymentMode?: true
    transactionRef?: true
    remarks?: true
    receivedBy?: true
    createdAt?: true
    _all?: true
  }

  export type PaymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Payment to aggregate.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Payments
    **/
    _count?: true | PaymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PaymentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PaymentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentMaxAggregateInputType
  }

  export type GetPaymentAggregateType<T extends PaymentAggregateArgs> = {
        [P in keyof T & keyof AggregatePayment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePayment[P]>
      : GetScalarType<T[P], AggregatePayment[P]>
  }




  export type PaymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentWhereInput
    orderBy?: PaymentOrderByWithAggregationInput | PaymentOrderByWithAggregationInput[]
    by: PaymentScalarFieldEnum[] | PaymentScalarFieldEnum
    having?: PaymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentCountAggregateInputType | true
    _avg?: PaymentAvgAggregateInputType
    _sum?: PaymentSumAggregateInputType
    _min?: PaymentMinAggregateInputType
    _max?: PaymentMaxAggregateInputType
  }

  export type PaymentGroupByOutputType = {
    id: string
    tenantId: string
    paymentRef: string
    idempotencyKey: string | null
    residentId: string
    residentName: string | null
    invoiceId: string
    paymentDate: Date
    amount: Decimal
    paymentMode: string
    transactionRef: string | null
    remarks: string | null
    receivedBy: string | null
    createdAt: Date
    _count: PaymentCountAggregateOutputType | null
    _avg: PaymentAvgAggregateOutputType | null
    _sum: PaymentSumAggregateOutputType | null
    _min: PaymentMinAggregateOutputType | null
    _max: PaymentMaxAggregateOutputType | null
  }

  type GetPaymentGroupByPayload<T extends PaymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentGroupByOutputType[P]>
        }
      >
    >


  export type PaymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    paymentRef?: boolean
    idempotencyKey?: boolean
    residentId?: boolean
    residentName?: boolean
    invoiceId?: boolean
    paymentDate?: boolean
    amount?: boolean
    paymentMode?: boolean
    transactionRef?: boolean
    remarks?: boolean
    receivedBy?: boolean
    createdAt?: boolean
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
    allocations?: boolean | Payment$allocationsArgs<ExtArgs>
    _count?: boolean | PaymentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    paymentRef?: boolean
    idempotencyKey?: boolean
    residentId?: boolean
    residentName?: boolean
    invoiceId?: boolean
    paymentDate?: boolean
    amount?: boolean
    paymentMode?: boolean
    transactionRef?: boolean
    remarks?: boolean
    receivedBy?: boolean
    createdAt?: boolean
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    paymentRef?: boolean
    idempotencyKey?: boolean
    residentId?: boolean
    residentName?: boolean
    invoiceId?: boolean
    paymentDate?: boolean
    amount?: boolean
    paymentMode?: boolean
    transactionRef?: boolean
    remarks?: boolean
    receivedBy?: boolean
    createdAt?: boolean
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectScalar = {
    id?: boolean
    tenantId?: boolean
    paymentRef?: boolean
    idempotencyKey?: boolean
    residentId?: boolean
    residentName?: boolean
    invoiceId?: boolean
    paymentDate?: boolean
    amount?: boolean
    paymentMode?: boolean
    transactionRef?: boolean
    remarks?: boolean
    receivedBy?: boolean
    createdAt?: boolean
  }

  export type PaymentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "paymentRef" | "idempotencyKey" | "residentId" | "residentName" | "invoiceId" | "paymentDate" | "amount" | "paymentMode" | "transactionRef" | "remarks" | "receivedBy" | "createdAt", ExtArgs["result"]["payment"]>
  export type PaymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
    allocations?: boolean | Payment$allocationsArgs<ExtArgs>
    _count?: boolean | PaymentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PaymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }
  export type PaymentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }

  export type $PaymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Payment"
    objects: {
      invoice: Prisma.$InvoicePayload<ExtArgs>
      allocations: Prisma.$PaymentAllocationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      paymentRef: string
      idempotencyKey: string | null
      residentId: string
      residentName: string | null
      invoiceId: string
      paymentDate: Date
      amount: Prisma.Decimal
      paymentMode: string
      transactionRef: string | null
      remarks: string | null
      receivedBy: string | null
      createdAt: Date
    }, ExtArgs["result"]["payment"]>
    composites: {}
  }

  type PaymentGetPayload<S extends boolean | null | undefined | PaymentDefaultArgs> = $Result.GetResult<Prisma.$PaymentPayload, S>

  type PaymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PaymentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PaymentCountAggregateInputType | true
    }

  export interface PaymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Payment'], meta: { name: 'Payment' } }
    /**
     * Find zero or one Payment that matches the filter.
     * @param {PaymentFindUniqueArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentFindUniqueArgs>(args: SelectSubset<T, PaymentFindUniqueArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Payment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaymentFindUniqueOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentFindFirstArgs>(args?: SelectSubset<T, PaymentFindFirstArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Payments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Payments
     * const payments = await prisma.payment.findMany()
     * 
     * // Get first 10 Payments
     * const payments = await prisma.payment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentWithIdOnly = await prisma.payment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentFindManyArgs>(args?: SelectSubset<T, PaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Payment.
     * @param {PaymentCreateArgs} args - Arguments to create a Payment.
     * @example
     * // Create one Payment
     * const Payment = await prisma.payment.create({
     *   data: {
     *     // ... data to create a Payment
     *   }
     * })
     * 
     */
    create<T extends PaymentCreateArgs>(args: SelectSubset<T, PaymentCreateArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Payments.
     * @param {PaymentCreateManyArgs} args - Arguments to create many Payments.
     * @example
     * // Create many Payments
     * const payment = await prisma.payment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentCreateManyArgs>(args?: SelectSubset<T, PaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Payments and returns the data saved in the database.
     * @param {PaymentCreateManyAndReturnArgs} args - Arguments to create many Payments.
     * @example
     * // Create many Payments
     * const payment = await prisma.payment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Payments and only return the `id`
     * const paymentWithIdOnly = await prisma.payment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Payment.
     * @param {PaymentDeleteArgs} args - Arguments to delete one Payment.
     * @example
     * // Delete one Payment
     * const Payment = await prisma.payment.delete({
     *   where: {
     *     // ... filter to delete one Payment
     *   }
     * })
     * 
     */
    delete<T extends PaymentDeleteArgs>(args: SelectSubset<T, PaymentDeleteArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Payment.
     * @param {PaymentUpdateArgs} args - Arguments to update one Payment.
     * @example
     * // Update one Payment
     * const payment = await prisma.payment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentUpdateArgs>(args: SelectSubset<T, PaymentUpdateArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Payments.
     * @param {PaymentDeleteManyArgs} args - Arguments to filter Payments to delete.
     * @example
     * // Delete a few Payments
     * const { count } = await prisma.payment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentDeleteManyArgs>(args?: SelectSubset<T, PaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Payments
     * const payment = await prisma.payment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentUpdateManyArgs>(args: SelectSubset<T, PaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payments and returns the data updated in the database.
     * @param {PaymentUpdateManyAndReturnArgs} args - Arguments to update many Payments.
     * @example
     * // Update many Payments
     * const payment = await prisma.payment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Payments and only return the `id`
     * const paymentWithIdOnly = await prisma.payment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PaymentUpdateManyAndReturnArgs>(args: SelectSubset<T, PaymentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Payment.
     * @param {PaymentUpsertArgs} args - Arguments to update or create a Payment.
     * @example
     * // Update or create a Payment
     * const payment = await prisma.payment.upsert({
     *   create: {
     *     // ... data to create a Payment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Payment we want to update
     *   }
     * })
     */
    upsert<T extends PaymentUpsertArgs>(args: SelectSubset<T, PaymentUpsertArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentCountArgs} args - Arguments to filter Payments to count.
     * @example
     * // Count the number of Payments
     * const count = await prisma.payment.count({
     *   where: {
     *     // ... the filter for the Payments we want to count
     *   }
     * })
    **/
    count<T extends PaymentCountArgs>(
      args?: Subset<T, PaymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PaymentAggregateArgs>(args: Subset<T, PaymentAggregateArgs>): Prisma.PrismaPromise<GetPaymentAggregateType<T>>

    /**
     * Group by Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PaymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentGroupByArgs['orderBy'] }
        : { orderBy?: PaymentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Payment model
   */
  readonly fields: PaymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Payment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    invoice<T extends InvoiceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InvoiceDefaultArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    allocations<T extends Payment$allocationsArgs<ExtArgs> = {}>(args?: Subset<T, Payment$allocationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Payment model
   */
  interface PaymentFieldRefs {
    readonly id: FieldRef<"Payment", 'String'>
    readonly tenantId: FieldRef<"Payment", 'String'>
    readonly paymentRef: FieldRef<"Payment", 'String'>
    readonly idempotencyKey: FieldRef<"Payment", 'String'>
    readonly residentId: FieldRef<"Payment", 'String'>
    readonly residentName: FieldRef<"Payment", 'String'>
    readonly invoiceId: FieldRef<"Payment", 'String'>
    readonly paymentDate: FieldRef<"Payment", 'DateTime'>
    readonly amount: FieldRef<"Payment", 'Decimal'>
    readonly paymentMode: FieldRef<"Payment", 'String'>
    readonly transactionRef: FieldRef<"Payment", 'String'>
    readonly remarks: FieldRef<"Payment", 'String'>
    readonly receivedBy: FieldRef<"Payment", 'String'>
    readonly createdAt: FieldRef<"Payment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Payment findUnique
   */
  export type PaymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment findUniqueOrThrow
   */
  export type PaymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment findFirst
   */
  export type PaymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Payments.
     */
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment findFirstOrThrow
   */
  export type PaymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Payments.
     */
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment findMany
   */
  export type PaymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payments to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment create
   */
  export type PaymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The data needed to create a Payment.
     */
    data: XOR<PaymentCreateInput, PaymentUncheckedCreateInput>
  }

  /**
   * Payment createMany
   */
  export type PaymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Payments.
     */
    data: PaymentCreateManyInput | PaymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Payment createManyAndReturn
   */
  export type PaymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * The data used to create many Payments.
     */
    data: PaymentCreateManyInput | PaymentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Payment update
   */
  export type PaymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The data needed to update a Payment.
     */
    data: XOR<PaymentUpdateInput, PaymentUncheckedUpdateInput>
    /**
     * Choose, which Payment to update.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment updateMany
   */
  export type PaymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Payments.
     */
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyInput>
    /**
     * Filter which Payments to update
     */
    where?: PaymentWhereInput
    /**
     * Limit how many Payments to update.
     */
    limit?: number
  }

  /**
   * Payment updateManyAndReturn
   */
  export type PaymentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * The data used to update Payments.
     */
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyInput>
    /**
     * Filter which Payments to update
     */
    where?: PaymentWhereInput
    /**
     * Limit how many Payments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Payment upsert
   */
  export type PaymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The filter to search for the Payment to update in case it exists.
     */
    where: PaymentWhereUniqueInput
    /**
     * In case the Payment found by the `where` argument doesn't exist, create a new Payment with this data.
     */
    create: XOR<PaymentCreateInput, PaymentUncheckedCreateInput>
    /**
     * In case the Payment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentUpdateInput, PaymentUncheckedUpdateInput>
  }

  /**
   * Payment delete
   */
  export type PaymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter which Payment to delete.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment deleteMany
   */
  export type PaymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Payments to delete
     */
    where?: PaymentWhereInput
    /**
     * Limit how many Payments to delete.
     */
    limit?: number
  }

  /**
   * Payment.allocations
   */
  export type Payment$allocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    where?: PaymentAllocationWhereInput
    orderBy?: PaymentAllocationOrderByWithRelationInput | PaymentAllocationOrderByWithRelationInput[]
    cursor?: PaymentAllocationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PaymentAllocationScalarFieldEnum | PaymentAllocationScalarFieldEnum[]
  }

  /**
   * Payment without action
   */
  export type PaymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
  }


  /**
   * Model PaymentAllocation
   */

  export type AggregatePaymentAllocation = {
    _count: PaymentAllocationCountAggregateOutputType | null
    _avg: PaymentAllocationAvgAggregateOutputType | null
    _sum: PaymentAllocationSumAggregateOutputType | null
    _min: PaymentAllocationMinAggregateOutputType | null
    _max: PaymentAllocationMaxAggregateOutputType | null
  }

  export type PaymentAllocationAvgAggregateOutputType = {
    amount: Decimal | null
  }

  export type PaymentAllocationSumAggregateOutputType = {
    amount: Decimal | null
  }

  export type PaymentAllocationMinAggregateOutputType = {
    id: string | null
    paymentId: string | null
    invoiceId: string | null
    amount: Decimal | null
    createdAt: Date | null
  }

  export type PaymentAllocationMaxAggregateOutputType = {
    id: string | null
    paymentId: string | null
    invoiceId: string | null
    amount: Decimal | null
    createdAt: Date | null
  }

  export type PaymentAllocationCountAggregateOutputType = {
    id: number
    paymentId: number
    invoiceId: number
    amount: number
    createdAt: number
    _all: number
  }


  export type PaymentAllocationAvgAggregateInputType = {
    amount?: true
  }

  export type PaymentAllocationSumAggregateInputType = {
    amount?: true
  }

  export type PaymentAllocationMinAggregateInputType = {
    id?: true
    paymentId?: true
    invoiceId?: true
    amount?: true
    createdAt?: true
  }

  export type PaymentAllocationMaxAggregateInputType = {
    id?: true
    paymentId?: true
    invoiceId?: true
    amount?: true
    createdAt?: true
  }

  export type PaymentAllocationCountAggregateInputType = {
    id?: true
    paymentId?: true
    invoiceId?: true
    amount?: true
    createdAt?: true
    _all?: true
  }

  export type PaymentAllocationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentAllocation to aggregate.
     */
    where?: PaymentAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAllocations to fetch.
     */
    orderBy?: PaymentAllocationOrderByWithRelationInput | PaymentAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PaymentAllocations
    **/
    _count?: true | PaymentAllocationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PaymentAllocationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PaymentAllocationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentAllocationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentAllocationMaxAggregateInputType
  }

  export type GetPaymentAllocationAggregateType<T extends PaymentAllocationAggregateArgs> = {
        [P in keyof T & keyof AggregatePaymentAllocation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePaymentAllocation[P]>
      : GetScalarType<T[P], AggregatePaymentAllocation[P]>
  }




  export type PaymentAllocationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentAllocationWhereInput
    orderBy?: PaymentAllocationOrderByWithAggregationInput | PaymentAllocationOrderByWithAggregationInput[]
    by: PaymentAllocationScalarFieldEnum[] | PaymentAllocationScalarFieldEnum
    having?: PaymentAllocationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentAllocationCountAggregateInputType | true
    _avg?: PaymentAllocationAvgAggregateInputType
    _sum?: PaymentAllocationSumAggregateInputType
    _min?: PaymentAllocationMinAggregateInputType
    _max?: PaymentAllocationMaxAggregateInputType
  }

  export type PaymentAllocationGroupByOutputType = {
    id: string
    paymentId: string
    invoiceId: string
    amount: Decimal
    createdAt: Date
    _count: PaymentAllocationCountAggregateOutputType | null
    _avg: PaymentAllocationAvgAggregateOutputType | null
    _sum: PaymentAllocationSumAggregateOutputType | null
    _min: PaymentAllocationMinAggregateOutputType | null
    _max: PaymentAllocationMaxAggregateOutputType | null
  }

  type GetPaymentAllocationGroupByPayload<T extends PaymentAllocationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentAllocationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentAllocationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentAllocationGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentAllocationGroupByOutputType[P]>
        }
      >
    >


  export type PaymentAllocationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    invoiceId?: boolean
    amount?: boolean
    createdAt?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentAllocation"]>

  export type PaymentAllocationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    invoiceId?: boolean
    amount?: boolean
    createdAt?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentAllocation"]>

  export type PaymentAllocationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    invoiceId?: boolean
    amount?: boolean
    createdAt?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentAllocation"]>

  export type PaymentAllocationSelectScalar = {
    id?: boolean
    paymentId?: boolean
    invoiceId?: boolean
    amount?: boolean
    createdAt?: boolean
  }

  export type PaymentAllocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "paymentId" | "invoiceId" | "amount" | "createdAt", ExtArgs["result"]["paymentAllocation"]>
  export type PaymentAllocationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }
  export type PaymentAllocationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }
  export type PaymentAllocationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
    invoice?: boolean | InvoiceDefaultArgs<ExtArgs>
  }

  export type $PaymentAllocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PaymentAllocation"
    objects: {
      payment: Prisma.$PaymentPayload<ExtArgs>
      invoice: Prisma.$InvoicePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      paymentId: string
      invoiceId: string
      amount: Prisma.Decimal
      createdAt: Date
    }, ExtArgs["result"]["paymentAllocation"]>
    composites: {}
  }

  type PaymentAllocationGetPayload<S extends boolean | null | undefined | PaymentAllocationDefaultArgs> = $Result.GetResult<Prisma.$PaymentAllocationPayload, S>

  type PaymentAllocationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PaymentAllocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PaymentAllocationCountAggregateInputType | true
    }

  export interface PaymentAllocationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PaymentAllocation'], meta: { name: 'PaymentAllocation' } }
    /**
     * Find zero or one PaymentAllocation that matches the filter.
     * @param {PaymentAllocationFindUniqueArgs} args - Arguments to find a PaymentAllocation
     * @example
     * // Get one PaymentAllocation
     * const paymentAllocation = await prisma.paymentAllocation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentAllocationFindUniqueArgs>(args: SelectSubset<T, PaymentAllocationFindUniqueArgs<ExtArgs>>): Prisma__PaymentAllocationClient<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PaymentAllocation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaymentAllocationFindUniqueOrThrowArgs} args - Arguments to find a PaymentAllocation
     * @example
     * // Get one PaymentAllocation
     * const paymentAllocation = await prisma.paymentAllocation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentAllocationFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentAllocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentAllocationClient<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentAllocation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAllocationFindFirstArgs} args - Arguments to find a PaymentAllocation
     * @example
     * // Get one PaymentAllocation
     * const paymentAllocation = await prisma.paymentAllocation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentAllocationFindFirstArgs>(args?: SelectSubset<T, PaymentAllocationFindFirstArgs<ExtArgs>>): Prisma__PaymentAllocationClient<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentAllocation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAllocationFindFirstOrThrowArgs} args - Arguments to find a PaymentAllocation
     * @example
     * // Get one PaymentAllocation
     * const paymentAllocation = await prisma.paymentAllocation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentAllocationFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentAllocationFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentAllocationClient<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PaymentAllocations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAllocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PaymentAllocations
     * const paymentAllocations = await prisma.paymentAllocation.findMany()
     * 
     * // Get first 10 PaymentAllocations
     * const paymentAllocations = await prisma.paymentAllocation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentAllocationWithIdOnly = await prisma.paymentAllocation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentAllocationFindManyArgs>(args?: SelectSubset<T, PaymentAllocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PaymentAllocation.
     * @param {PaymentAllocationCreateArgs} args - Arguments to create a PaymentAllocation.
     * @example
     * // Create one PaymentAllocation
     * const PaymentAllocation = await prisma.paymentAllocation.create({
     *   data: {
     *     // ... data to create a PaymentAllocation
     *   }
     * })
     * 
     */
    create<T extends PaymentAllocationCreateArgs>(args: SelectSubset<T, PaymentAllocationCreateArgs<ExtArgs>>): Prisma__PaymentAllocationClient<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PaymentAllocations.
     * @param {PaymentAllocationCreateManyArgs} args - Arguments to create many PaymentAllocations.
     * @example
     * // Create many PaymentAllocations
     * const paymentAllocation = await prisma.paymentAllocation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentAllocationCreateManyArgs>(args?: SelectSubset<T, PaymentAllocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PaymentAllocations and returns the data saved in the database.
     * @param {PaymentAllocationCreateManyAndReturnArgs} args - Arguments to create many PaymentAllocations.
     * @example
     * // Create many PaymentAllocations
     * const paymentAllocation = await prisma.paymentAllocation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PaymentAllocations and only return the `id`
     * const paymentAllocationWithIdOnly = await prisma.paymentAllocation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentAllocationCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentAllocationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PaymentAllocation.
     * @param {PaymentAllocationDeleteArgs} args - Arguments to delete one PaymentAllocation.
     * @example
     * // Delete one PaymentAllocation
     * const PaymentAllocation = await prisma.paymentAllocation.delete({
     *   where: {
     *     // ... filter to delete one PaymentAllocation
     *   }
     * })
     * 
     */
    delete<T extends PaymentAllocationDeleteArgs>(args: SelectSubset<T, PaymentAllocationDeleteArgs<ExtArgs>>): Prisma__PaymentAllocationClient<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PaymentAllocation.
     * @param {PaymentAllocationUpdateArgs} args - Arguments to update one PaymentAllocation.
     * @example
     * // Update one PaymentAllocation
     * const paymentAllocation = await prisma.paymentAllocation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentAllocationUpdateArgs>(args: SelectSubset<T, PaymentAllocationUpdateArgs<ExtArgs>>): Prisma__PaymentAllocationClient<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PaymentAllocations.
     * @param {PaymentAllocationDeleteManyArgs} args - Arguments to filter PaymentAllocations to delete.
     * @example
     * // Delete a few PaymentAllocations
     * const { count } = await prisma.paymentAllocation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentAllocationDeleteManyArgs>(args?: SelectSubset<T, PaymentAllocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentAllocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAllocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PaymentAllocations
     * const paymentAllocation = await prisma.paymentAllocation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentAllocationUpdateManyArgs>(args: SelectSubset<T, PaymentAllocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentAllocations and returns the data updated in the database.
     * @param {PaymentAllocationUpdateManyAndReturnArgs} args - Arguments to update many PaymentAllocations.
     * @example
     * // Update many PaymentAllocations
     * const paymentAllocation = await prisma.paymentAllocation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PaymentAllocations and only return the `id`
     * const paymentAllocationWithIdOnly = await prisma.paymentAllocation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PaymentAllocationUpdateManyAndReturnArgs>(args: SelectSubset<T, PaymentAllocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PaymentAllocation.
     * @param {PaymentAllocationUpsertArgs} args - Arguments to update or create a PaymentAllocation.
     * @example
     * // Update or create a PaymentAllocation
     * const paymentAllocation = await prisma.paymentAllocation.upsert({
     *   create: {
     *     // ... data to create a PaymentAllocation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PaymentAllocation we want to update
     *   }
     * })
     */
    upsert<T extends PaymentAllocationUpsertArgs>(args: SelectSubset<T, PaymentAllocationUpsertArgs<ExtArgs>>): Prisma__PaymentAllocationClient<$Result.GetResult<Prisma.$PaymentAllocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PaymentAllocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAllocationCountArgs} args - Arguments to filter PaymentAllocations to count.
     * @example
     * // Count the number of PaymentAllocations
     * const count = await prisma.paymentAllocation.count({
     *   where: {
     *     // ... the filter for the PaymentAllocations we want to count
     *   }
     * })
    **/
    count<T extends PaymentAllocationCountArgs>(
      args?: Subset<T, PaymentAllocationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentAllocationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PaymentAllocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAllocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PaymentAllocationAggregateArgs>(args: Subset<T, PaymentAllocationAggregateArgs>): Prisma.PrismaPromise<GetPaymentAllocationAggregateType<T>>

    /**
     * Group by PaymentAllocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAllocationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PaymentAllocationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentAllocationGroupByArgs['orderBy'] }
        : { orderBy?: PaymentAllocationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PaymentAllocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentAllocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PaymentAllocation model
   */
  readonly fields: PaymentAllocationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PaymentAllocation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentAllocationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    payment<T extends PaymentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PaymentDefaultArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    invoice<T extends InvoiceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InvoiceDefaultArgs<ExtArgs>>): Prisma__InvoiceClient<$Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PaymentAllocation model
   */
  interface PaymentAllocationFieldRefs {
    readonly id: FieldRef<"PaymentAllocation", 'String'>
    readonly paymentId: FieldRef<"PaymentAllocation", 'String'>
    readonly invoiceId: FieldRef<"PaymentAllocation", 'String'>
    readonly amount: FieldRef<"PaymentAllocation", 'Decimal'>
    readonly createdAt: FieldRef<"PaymentAllocation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PaymentAllocation findUnique
   */
  export type PaymentAllocationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAllocation to fetch.
     */
    where: PaymentAllocationWhereUniqueInput
  }

  /**
   * PaymentAllocation findUniqueOrThrow
   */
  export type PaymentAllocationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAllocation to fetch.
     */
    where: PaymentAllocationWhereUniqueInput
  }

  /**
   * PaymentAllocation findFirst
   */
  export type PaymentAllocationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAllocation to fetch.
     */
    where?: PaymentAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAllocations to fetch.
     */
    orderBy?: PaymentAllocationOrderByWithRelationInput | PaymentAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentAllocations.
     */
    cursor?: PaymentAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentAllocations.
     */
    distinct?: PaymentAllocationScalarFieldEnum | PaymentAllocationScalarFieldEnum[]
  }

  /**
   * PaymentAllocation findFirstOrThrow
   */
  export type PaymentAllocationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAllocation to fetch.
     */
    where?: PaymentAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAllocations to fetch.
     */
    orderBy?: PaymentAllocationOrderByWithRelationInput | PaymentAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentAllocations.
     */
    cursor?: PaymentAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentAllocations.
     */
    distinct?: PaymentAllocationScalarFieldEnum | PaymentAllocationScalarFieldEnum[]
  }

  /**
   * PaymentAllocation findMany
   */
  export type PaymentAllocationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAllocations to fetch.
     */
    where?: PaymentAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAllocations to fetch.
     */
    orderBy?: PaymentAllocationOrderByWithRelationInput | PaymentAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PaymentAllocations.
     */
    cursor?: PaymentAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAllocations.
     */
    skip?: number
    distinct?: PaymentAllocationScalarFieldEnum | PaymentAllocationScalarFieldEnum[]
  }

  /**
   * PaymentAllocation create
   */
  export type PaymentAllocationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    /**
     * The data needed to create a PaymentAllocation.
     */
    data: XOR<PaymentAllocationCreateInput, PaymentAllocationUncheckedCreateInput>
  }

  /**
   * PaymentAllocation createMany
   */
  export type PaymentAllocationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PaymentAllocations.
     */
    data: PaymentAllocationCreateManyInput | PaymentAllocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentAllocation createManyAndReturn
   */
  export type PaymentAllocationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * The data used to create many PaymentAllocations.
     */
    data: PaymentAllocationCreateManyInput | PaymentAllocationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PaymentAllocation update
   */
  export type PaymentAllocationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    /**
     * The data needed to update a PaymentAllocation.
     */
    data: XOR<PaymentAllocationUpdateInput, PaymentAllocationUncheckedUpdateInput>
    /**
     * Choose, which PaymentAllocation to update.
     */
    where: PaymentAllocationWhereUniqueInput
  }

  /**
   * PaymentAllocation updateMany
   */
  export type PaymentAllocationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PaymentAllocations.
     */
    data: XOR<PaymentAllocationUpdateManyMutationInput, PaymentAllocationUncheckedUpdateManyInput>
    /**
     * Filter which PaymentAllocations to update
     */
    where?: PaymentAllocationWhereInput
    /**
     * Limit how many PaymentAllocations to update.
     */
    limit?: number
  }

  /**
   * PaymentAllocation updateManyAndReturn
   */
  export type PaymentAllocationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * The data used to update PaymentAllocations.
     */
    data: XOR<PaymentAllocationUpdateManyMutationInput, PaymentAllocationUncheckedUpdateManyInput>
    /**
     * Filter which PaymentAllocations to update
     */
    where?: PaymentAllocationWhereInput
    /**
     * Limit how many PaymentAllocations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PaymentAllocation upsert
   */
  export type PaymentAllocationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    /**
     * The filter to search for the PaymentAllocation to update in case it exists.
     */
    where: PaymentAllocationWhereUniqueInput
    /**
     * In case the PaymentAllocation found by the `where` argument doesn't exist, create a new PaymentAllocation with this data.
     */
    create: XOR<PaymentAllocationCreateInput, PaymentAllocationUncheckedCreateInput>
    /**
     * In case the PaymentAllocation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentAllocationUpdateInput, PaymentAllocationUncheckedUpdateInput>
  }

  /**
   * PaymentAllocation delete
   */
  export type PaymentAllocationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
    /**
     * Filter which PaymentAllocation to delete.
     */
    where: PaymentAllocationWhereUniqueInput
  }

  /**
   * PaymentAllocation deleteMany
   */
  export type PaymentAllocationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentAllocations to delete
     */
    where?: PaymentAllocationWhereInput
    /**
     * Limit how many PaymentAllocations to delete.
     */
    limit?: number
  }

  /**
   * PaymentAllocation without action
   */
  export type PaymentAllocationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAllocation
     */
    select?: PaymentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAllocation
     */
    omit?: PaymentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAllocationInclude<ExtArgs> | null
  }


  /**
   * Model SecurityDeposit
   */

  export type AggregateSecurityDeposit = {
    _count: SecurityDepositCountAggregateOutputType | null
    _avg: SecurityDepositAvgAggregateOutputType | null
    _sum: SecurityDepositSumAggregateOutputType | null
    _min: SecurityDepositMinAggregateOutputType | null
    _max: SecurityDepositMaxAggregateOutputType | null
  }

  export type SecurityDepositAvgAggregateOutputType = {
    requiredAmount: Decimal | null
    collectedAmount: Decimal | null
    deductedAmount: Decimal | null
    refundedAmount: Decimal | null
  }

  export type SecurityDepositSumAggregateOutputType = {
    requiredAmount: Decimal | null
    collectedAmount: Decimal | null
    deductedAmount: Decimal | null
    refundedAmount: Decimal | null
  }

  export type SecurityDepositMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    residentName: string | null
    propertyId: string | null
    requiredAmount: Decimal | null
    collectedAmount: Decimal | null
    deductedAmount: Decimal | null
    refundedAmount: Decimal | null
    collectionDate: Date | null
    refundDate: Date | null
    status: $Enums.DepositStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SecurityDepositMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    residentName: string | null
    propertyId: string | null
    requiredAmount: Decimal | null
    collectedAmount: Decimal | null
    deductedAmount: Decimal | null
    refundedAmount: Decimal | null
    collectionDate: Date | null
    refundDate: Date | null
    status: $Enums.DepositStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SecurityDepositCountAggregateOutputType = {
    id: number
    tenantId: number
    residentId: number
    residentName: number
    propertyId: number
    requiredAmount: number
    collectedAmount: number
    deductedAmount: number
    refundedAmount: number
    collectionDate: number
    refundDate: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SecurityDepositAvgAggregateInputType = {
    requiredAmount?: true
    collectedAmount?: true
    deductedAmount?: true
    refundedAmount?: true
  }

  export type SecurityDepositSumAggregateInputType = {
    requiredAmount?: true
    collectedAmount?: true
    deductedAmount?: true
    refundedAmount?: true
  }

  export type SecurityDepositMinAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    residentName?: true
    propertyId?: true
    requiredAmount?: true
    collectedAmount?: true
    deductedAmount?: true
    refundedAmount?: true
    collectionDate?: true
    refundDate?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SecurityDepositMaxAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    residentName?: true
    propertyId?: true
    requiredAmount?: true
    collectedAmount?: true
    deductedAmount?: true
    refundedAmount?: true
    collectionDate?: true
    refundDate?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SecurityDepositCountAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    residentName?: true
    propertyId?: true
    requiredAmount?: true
    collectedAmount?: true
    deductedAmount?: true
    refundedAmount?: true
    collectionDate?: true
    refundDate?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SecurityDepositAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SecurityDeposit to aggregate.
     */
    where?: SecurityDepositWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SecurityDeposits to fetch.
     */
    orderBy?: SecurityDepositOrderByWithRelationInput | SecurityDepositOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SecurityDepositWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SecurityDeposits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SecurityDeposits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SecurityDeposits
    **/
    _count?: true | SecurityDepositCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SecurityDepositAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SecurityDepositSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SecurityDepositMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SecurityDepositMaxAggregateInputType
  }

  export type GetSecurityDepositAggregateType<T extends SecurityDepositAggregateArgs> = {
        [P in keyof T & keyof AggregateSecurityDeposit]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSecurityDeposit[P]>
      : GetScalarType<T[P], AggregateSecurityDeposit[P]>
  }




  export type SecurityDepositGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SecurityDepositWhereInput
    orderBy?: SecurityDepositOrderByWithAggregationInput | SecurityDepositOrderByWithAggregationInput[]
    by: SecurityDepositScalarFieldEnum[] | SecurityDepositScalarFieldEnum
    having?: SecurityDepositScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SecurityDepositCountAggregateInputType | true
    _avg?: SecurityDepositAvgAggregateInputType
    _sum?: SecurityDepositSumAggregateInputType
    _min?: SecurityDepositMinAggregateInputType
    _max?: SecurityDepositMaxAggregateInputType
  }

  export type SecurityDepositGroupByOutputType = {
    id: string
    tenantId: string
    residentId: string
    residentName: string | null
    propertyId: string
    requiredAmount: Decimal
    collectedAmount: Decimal
    deductedAmount: Decimal
    refundedAmount: Decimal
    collectionDate: Date | null
    refundDate: Date | null
    status: $Enums.DepositStatus
    createdAt: Date
    updatedAt: Date
    _count: SecurityDepositCountAggregateOutputType | null
    _avg: SecurityDepositAvgAggregateOutputType | null
    _sum: SecurityDepositSumAggregateOutputType | null
    _min: SecurityDepositMinAggregateOutputType | null
    _max: SecurityDepositMaxAggregateOutputType | null
  }

  type GetSecurityDepositGroupByPayload<T extends SecurityDepositGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SecurityDepositGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SecurityDepositGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SecurityDepositGroupByOutputType[P]>
            : GetScalarType<T[P], SecurityDepositGroupByOutputType[P]>
        }
      >
    >


  export type SecurityDepositSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    residentName?: boolean
    propertyId?: boolean
    requiredAmount?: boolean
    collectedAmount?: boolean
    deductedAmount?: boolean
    refundedAmount?: boolean
    collectionDate?: boolean
    refundDate?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    transactions?: boolean | SecurityDeposit$transactionsArgs<ExtArgs>
    _count?: boolean | SecurityDepositCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["securityDeposit"]>

  export type SecurityDepositSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    residentName?: boolean
    propertyId?: boolean
    requiredAmount?: boolean
    collectedAmount?: boolean
    deductedAmount?: boolean
    refundedAmount?: boolean
    collectionDate?: boolean
    refundDate?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["securityDeposit"]>

  export type SecurityDepositSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    residentName?: boolean
    propertyId?: boolean
    requiredAmount?: boolean
    collectedAmount?: boolean
    deductedAmount?: boolean
    refundedAmount?: boolean
    collectionDate?: boolean
    refundDate?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["securityDeposit"]>

  export type SecurityDepositSelectScalar = {
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    residentName?: boolean
    propertyId?: boolean
    requiredAmount?: boolean
    collectedAmount?: boolean
    deductedAmount?: boolean
    refundedAmount?: boolean
    collectionDate?: boolean
    refundDate?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SecurityDepositOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "residentId" | "residentName" | "propertyId" | "requiredAmount" | "collectedAmount" | "deductedAmount" | "refundedAmount" | "collectionDate" | "refundDate" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["securityDeposit"]>
  export type SecurityDepositInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactions?: boolean | SecurityDeposit$transactionsArgs<ExtArgs>
    _count?: boolean | SecurityDepositCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SecurityDepositIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SecurityDepositIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SecurityDepositPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SecurityDeposit"
    objects: {
      transactions: Prisma.$DepositTransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      residentId: string
      residentName: string | null
      propertyId: string
      requiredAmount: Prisma.Decimal
      collectedAmount: Prisma.Decimal
      deductedAmount: Prisma.Decimal
      refundedAmount: Prisma.Decimal
      collectionDate: Date | null
      refundDate: Date | null
      status: $Enums.DepositStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["securityDeposit"]>
    composites: {}
  }

  type SecurityDepositGetPayload<S extends boolean | null | undefined | SecurityDepositDefaultArgs> = $Result.GetResult<Prisma.$SecurityDepositPayload, S>

  type SecurityDepositCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SecurityDepositFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SecurityDepositCountAggregateInputType | true
    }

  export interface SecurityDepositDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SecurityDeposit'], meta: { name: 'SecurityDeposit' } }
    /**
     * Find zero or one SecurityDeposit that matches the filter.
     * @param {SecurityDepositFindUniqueArgs} args - Arguments to find a SecurityDeposit
     * @example
     * // Get one SecurityDeposit
     * const securityDeposit = await prisma.securityDeposit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SecurityDepositFindUniqueArgs>(args: SelectSubset<T, SecurityDepositFindUniqueArgs<ExtArgs>>): Prisma__SecurityDepositClient<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SecurityDeposit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SecurityDepositFindUniqueOrThrowArgs} args - Arguments to find a SecurityDeposit
     * @example
     * // Get one SecurityDeposit
     * const securityDeposit = await prisma.securityDeposit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SecurityDepositFindUniqueOrThrowArgs>(args: SelectSubset<T, SecurityDepositFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SecurityDepositClient<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SecurityDeposit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SecurityDepositFindFirstArgs} args - Arguments to find a SecurityDeposit
     * @example
     * // Get one SecurityDeposit
     * const securityDeposit = await prisma.securityDeposit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SecurityDepositFindFirstArgs>(args?: SelectSubset<T, SecurityDepositFindFirstArgs<ExtArgs>>): Prisma__SecurityDepositClient<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SecurityDeposit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SecurityDepositFindFirstOrThrowArgs} args - Arguments to find a SecurityDeposit
     * @example
     * // Get one SecurityDeposit
     * const securityDeposit = await prisma.securityDeposit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SecurityDepositFindFirstOrThrowArgs>(args?: SelectSubset<T, SecurityDepositFindFirstOrThrowArgs<ExtArgs>>): Prisma__SecurityDepositClient<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SecurityDeposits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SecurityDepositFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SecurityDeposits
     * const securityDeposits = await prisma.securityDeposit.findMany()
     * 
     * // Get first 10 SecurityDeposits
     * const securityDeposits = await prisma.securityDeposit.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const securityDepositWithIdOnly = await prisma.securityDeposit.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SecurityDepositFindManyArgs>(args?: SelectSubset<T, SecurityDepositFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SecurityDeposit.
     * @param {SecurityDepositCreateArgs} args - Arguments to create a SecurityDeposit.
     * @example
     * // Create one SecurityDeposit
     * const SecurityDeposit = await prisma.securityDeposit.create({
     *   data: {
     *     // ... data to create a SecurityDeposit
     *   }
     * })
     * 
     */
    create<T extends SecurityDepositCreateArgs>(args: SelectSubset<T, SecurityDepositCreateArgs<ExtArgs>>): Prisma__SecurityDepositClient<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SecurityDeposits.
     * @param {SecurityDepositCreateManyArgs} args - Arguments to create many SecurityDeposits.
     * @example
     * // Create many SecurityDeposits
     * const securityDeposit = await prisma.securityDeposit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SecurityDepositCreateManyArgs>(args?: SelectSubset<T, SecurityDepositCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SecurityDeposits and returns the data saved in the database.
     * @param {SecurityDepositCreateManyAndReturnArgs} args - Arguments to create many SecurityDeposits.
     * @example
     * // Create many SecurityDeposits
     * const securityDeposit = await prisma.securityDeposit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SecurityDeposits and only return the `id`
     * const securityDepositWithIdOnly = await prisma.securityDeposit.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SecurityDepositCreateManyAndReturnArgs>(args?: SelectSubset<T, SecurityDepositCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SecurityDeposit.
     * @param {SecurityDepositDeleteArgs} args - Arguments to delete one SecurityDeposit.
     * @example
     * // Delete one SecurityDeposit
     * const SecurityDeposit = await prisma.securityDeposit.delete({
     *   where: {
     *     // ... filter to delete one SecurityDeposit
     *   }
     * })
     * 
     */
    delete<T extends SecurityDepositDeleteArgs>(args: SelectSubset<T, SecurityDepositDeleteArgs<ExtArgs>>): Prisma__SecurityDepositClient<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SecurityDeposit.
     * @param {SecurityDepositUpdateArgs} args - Arguments to update one SecurityDeposit.
     * @example
     * // Update one SecurityDeposit
     * const securityDeposit = await prisma.securityDeposit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SecurityDepositUpdateArgs>(args: SelectSubset<T, SecurityDepositUpdateArgs<ExtArgs>>): Prisma__SecurityDepositClient<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SecurityDeposits.
     * @param {SecurityDepositDeleteManyArgs} args - Arguments to filter SecurityDeposits to delete.
     * @example
     * // Delete a few SecurityDeposits
     * const { count } = await prisma.securityDeposit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SecurityDepositDeleteManyArgs>(args?: SelectSubset<T, SecurityDepositDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SecurityDeposits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SecurityDepositUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SecurityDeposits
     * const securityDeposit = await prisma.securityDeposit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SecurityDepositUpdateManyArgs>(args: SelectSubset<T, SecurityDepositUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SecurityDeposits and returns the data updated in the database.
     * @param {SecurityDepositUpdateManyAndReturnArgs} args - Arguments to update many SecurityDeposits.
     * @example
     * // Update many SecurityDeposits
     * const securityDeposit = await prisma.securityDeposit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SecurityDeposits and only return the `id`
     * const securityDepositWithIdOnly = await prisma.securityDeposit.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SecurityDepositUpdateManyAndReturnArgs>(args: SelectSubset<T, SecurityDepositUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SecurityDeposit.
     * @param {SecurityDepositUpsertArgs} args - Arguments to update or create a SecurityDeposit.
     * @example
     * // Update or create a SecurityDeposit
     * const securityDeposit = await prisma.securityDeposit.upsert({
     *   create: {
     *     // ... data to create a SecurityDeposit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SecurityDeposit we want to update
     *   }
     * })
     */
    upsert<T extends SecurityDepositUpsertArgs>(args: SelectSubset<T, SecurityDepositUpsertArgs<ExtArgs>>): Prisma__SecurityDepositClient<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SecurityDeposits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SecurityDepositCountArgs} args - Arguments to filter SecurityDeposits to count.
     * @example
     * // Count the number of SecurityDeposits
     * const count = await prisma.securityDeposit.count({
     *   where: {
     *     // ... the filter for the SecurityDeposits we want to count
     *   }
     * })
    **/
    count<T extends SecurityDepositCountArgs>(
      args?: Subset<T, SecurityDepositCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SecurityDepositCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SecurityDeposit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SecurityDepositAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SecurityDepositAggregateArgs>(args: Subset<T, SecurityDepositAggregateArgs>): Prisma.PrismaPromise<GetSecurityDepositAggregateType<T>>

    /**
     * Group by SecurityDeposit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SecurityDepositGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SecurityDepositGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SecurityDepositGroupByArgs['orderBy'] }
        : { orderBy?: SecurityDepositGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SecurityDepositGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSecurityDepositGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SecurityDeposit model
   */
  readonly fields: SecurityDepositFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SecurityDeposit.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SecurityDepositClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transactions<T extends SecurityDeposit$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, SecurityDeposit$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SecurityDeposit model
   */
  interface SecurityDepositFieldRefs {
    readonly id: FieldRef<"SecurityDeposit", 'String'>
    readonly tenantId: FieldRef<"SecurityDeposit", 'String'>
    readonly residentId: FieldRef<"SecurityDeposit", 'String'>
    readonly residentName: FieldRef<"SecurityDeposit", 'String'>
    readonly propertyId: FieldRef<"SecurityDeposit", 'String'>
    readonly requiredAmount: FieldRef<"SecurityDeposit", 'Decimal'>
    readonly collectedAmount: FieldRef<"SecurityDeposit", 'Decimal'>
    readonly deductedAmount: FieldRef<"SecurityDeposit", 'Decimal'>
    readonly refundedAmount: FieldRef<"SecurityDeposit", 'Decimal'>
    readonly collectionDate: FieldRef<"SecurityDeposit", 'DateTime'>
    readonly refundDate: FieldRef<"SecurityDeposit", 'DateTime'>
    readonly status: FieldRef<"SecurityDeposit", 'DepositStatus'>
    readonly createdAt: FieldRef<"SecurityDeposit", 'DateTime'>
    readonly updatedAt: FieldRef<"SecurityDeposit", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SecurityDeposit findUnique
   */
  export type SecurityDepositFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
    /**
     * Filter, which SecurityDeposit to fetch.
     */
    where: SecurityDepositWhereUniqueInput
  }

  /**
   * SecurityDeposit findUniqueOrThrow
   */
  export type SecurityDepositFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
    /**
     * Filter, which SecurityDeposit to fetch.
     */
    where: SecurityDepositWhereUniqueInput
  }

  /**
   * SecurityDeposit findFirst
   */
  export type SecurityDepositFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
    /**
     * Filter, which SecurityDeposit to fetch.
     */
    where?: SecurityDepositWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SecurityDeposits to fetch.
     */
    orderBy?: SecurityDepositOrderByWithRelationInput | SecurityDepositOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SecurityDeposits.
     */
    cursor?: SecurityDepositWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SecurityDeposits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SecurityDeposits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SecurityDeposits.
     */
    distinct?: SecurityDepositScalarFieldEnum | SecurityDepositScalarFieldEnum[]
  }

  /**
   * SecurityDeposit findFirstOrThrow
   */
  export type SecurityDepositFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
    /**
     * Filter, which SecurityDeposit to fetch.
     */
    where?: SecurityDepositWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SecurityDeposits to fetch.
     */
    orderBy?: SecurityDepositOrderByWithRelationInput | SecurityDepositOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SecurityDeposits.
     */
    cursor?: SecurityDepositWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SecurityDeposits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SecurityDeposits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SecurityDeposits.
     */
    distinct?: SecurityDepositScalarFieldEnum | SecurityDepositScalarFieldEnum[]
  }

  /**
   * SecurityDeposit findMany
   */
  export type SecurityDepositFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
    /**
     * Filter, which SecurityDeposits to fetch.
     */
    where?: SecurityDepositWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SecurityDeposits to fetch.
     */
    orderBy?: SecurityDepositOrderByWithRelationInput | SecurityDepositOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SecurityDeposits.
     */
    cursor?: SecurityDepositWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SecurityDeposits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SecurityDeposits.
     */
    skip?: number
    distinct?: SecurityDepositScalarFieldEnum | SecurityDepositScalarFieldEnum[]
  }

  /**
   * SecurityDeposit create
   */
  export type SecurityDepositCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
    /**
     * The data needed to create a SecurityDeposit.
     */
    data: XOR<SecurityDepositCreateInput, SecurityDepositUncheckedCreateInput>
  }

  /**
   * SecurityDeposit createMany
   */
  export type SecurityDepositCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SecurityDeposits.
     */
    data: SecurityDepositCreateManyInput | SecurityDepositCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SecurityDeposit createManyAndReturn
   */
  export type SecurityDepositCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * The data used to create many SecurityDeposits.
     */
    data: SecurityDepositCreateManyInput | SecurityDepositCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SecurityDeposit update
   */
  export type SecurityDepositUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
    /**
     * The data needed to update a SecurityDeposit.
     */
    data: XOR<SecurityDepositUpdateInput, SecurityDepositUncheckedUpdateInput>
    /**
     * Choose, which SecurityDeposit to update.
     */
    where: SecurityDepositWhereUniqueInput
  }

  /**
   * SecurityDeposit updateMany
   */
  export type SecurityDepositUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SecurityDeposits.
     */
    data: XOR<SecurityDepositUpdateManyMutationInput, SecurityDepositUncheckedUpdateManyInput>
    /**
     * Filter which SecurityDeposits to update
     */
    where?: SecurityDepositWhereInput
    /**
     * Limit how many SecurityDeposits to update.
     */
    limit?: number
  }

  /**
   * SecurityDeposit updateManyAndReturn
   */
  export type SecurityDepositUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * The data used to update SecurityDeposits.
     */
    data: XOR<SecurityDepositUpdateManyMutationInput, SecurityDepositUncheckedUpdateManyInput>
    /**
     * Filter which SecurityDeposits to update
     */
    where?: SecurityDepositWhereInput
    /**
     * Limit how many SecurityDeposits to update.
     */
    limit?: number
  }

  /**
   * SecurityDeposit upsert
   */
  export type SecurityDepositUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
    /**
     * The filter to search for the SecurityDeposit to update in case it exists.
     */
    where: SecurityDepositWhereUniqueInput
    /**
     * In case the SecurityDeposit found by the `where` argument doesn't exist, create a new SecurityDeposit with this data.
     */
    create: XOR<SecurityDepositCreateInput, SecurityDepositUncheckedCreateInput>
    /**
     * In case the SecurityDeposit was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SecurityDepositUpdateInput, SecurityDepositUncheckedUpdateInput>
  }

  /**
   * SecurityDeposit delete
   */
  export type SecurityDepositDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
    /**
     * Filter which SecurityDeposit to delete.
     */
    where: SecurityDepositWhereUniqueInput
  }

  /**
   * SecurityDeposit deleteMany
   */
  export type SecurityDepositDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SecurityDeposits to delete
     */
    where?: SecurityDepositWhereInput
    /**
     * Limit how many SecurityDeposits to delete.
     */
    limit?: number
  }

  /**
   * SecurityDeposit.transactions
   */
  export type SecurityDeposit$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    where?: DepositTransactionWhereInput
    orderBy?: DepositTransactionOrderByWithRelationInput | DepositTransactionOrderByWithRelationInput[]
    cursor?: DepositTransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DepositTransactionScalarFieldEnum | DepositTransactionScalarFieldEnum[]
  }

  /**
   * SecurityDeposit without action
   */
  export type SecurityDepositDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SecurityDeposit
     */
    select?: SecurityDepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SecurityDeposit
     */
    omit?: SecurityDepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SecurityDepositInclude<ExtArgs> | null
  }


  /**
   * Model DepositTransaction
   */

  export type AggregateDepositTransaction = {
    _count: DepositTransactionCountAggregateOutputType | null
    _avg: DepositTransactionAvgAggregateOutputType | null
    _sum: DepositTransactionSumAggregateOutputType | null
    _min: DepositTransactionMinAggregateOutputType | null
    _max: DepositTransactionMaxAggregateOutputType | null
  }

  export type DepositTransactionAvgAggregateOutputType = {
    amount: Decimal | null
  }

  export type DepositTransactionSumAggregateOutputType = {
    amount: Decimal | null
  }

  export type DepositTransactionMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    depositId: string | null
    type: $Enums.DepositTxType | null
    amount: Decimal | null
    remarks: string | null
    processedBy: string | null
    createdAt: Date | null
  }

  export type DepositTransactionMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    depositId: string | null
    type: $Enums.DepositTxType | null
    amount: Decimal | null
    remarks: string | null
    processedBy: string | null
    createdAt: Date | null
  }

  export type DepositTransactionCountAggregateOutputType = {
    id: number
    tenantId: number
    depositId: number
    type: number
    amount: number
    remarks: number
    processedBy: number
    createdAt: number
    _all: number
  }


  export type DepositTransactionAvgAggregateInputType = {
    amount?: true
  }

  export type DepositTransactionSumAggregateInputType = {
    amount?: true
  }

  export type DepositTransactionMinAggregateInputType = {
    id?: true
    tenantId?: true
    depositId?: true
    type?: true
    amount?: true
    remarks?: true
    processedBy?: true
    createdAt?: true
  }

  export type DepositTransactionMaxAggregateInputType = {
    id?: true
    tenantId?: true
    depositId?: true
    type?: true
    amount?: true
    remarks?: true
    processedBy?: true
    createdAt?: true
  }

  export type DepositTransactionCountAggregateInputType = {
    id?: true
    tenantId?: true
    depositId?: true
    type?: true
    amount?: true
    remarks?: true
    processedBy?: true
    createdAt?: true
    _all?: true
  }

  export type DepositTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepositTransaction to aggregate.
     */
    where?: DepositTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepositTransactions to fetch.
     */
    orderBy?: DepositTransactionOrderByWithRelationInput | DepositTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DepositTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepositTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepositTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DepositTransactions
    **/
    _count?: true | DepositTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DepositTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DepositTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DepositTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DepositTransactionMaxAggregateInputType
  }

  export type GetDepositTransactionAggregateType<T extends DepositTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateDepositTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDepositTransaction[P]>
      : GetScalarType<T[P], AggregateDepositTransaction[P]>
  }




  export type DepositTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepositTransactionWhereInput
    orderBy?: DepositTransactionOrderByWithAggregationInput | DepositTransactionOrderByWithAggregationInput[]
    by: DepositTransactionScalarFieldEnum[] | DepositTransactionScalarFieldEnum
    having?: DepositTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DepositTransactionCountAggregateInputType | true
    _avg?: DepositTransactionAvgAggregateInputType
    _sum?: DepositTransactionSumAggregateInputType
    _min?: DepositTransactionMinAggregateInputType
    _max?: DepositTransactionMaxAggregateInputType
  }

  export type DepositTransactionGroupByOutputType = {
    id: string
    tenantId: string
    depositId: string
    type: $Enums.DepositTxType
    amount: Decimal
    remarks: string | null
    processedBy: string | null
    createdAt: Date
    _count: DepositTransactionCountAggregateOutputType | null
    _avg: DepositTransactionAvgAggregateOutputType | null
    _sum: DepositTransactionSumAggregateOutputType | null
    _min: DepositTransactionMinAggregateOutputType | null
    _max: DepositTransactionMaxAggregateOutputType | null
  }

  type GetDepositTransactionGroupByPayload<T extends DepositTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DepositTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DepositTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DepositTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], DepositTransactionGroupByOutputType[P]>
        }
      >
    >


  export type DepositTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    depositId?: boolean
    type?: boolean
    amount?: boolean
    remarks?: boolean
    processedBy?: boolean
    createdAt?: boolean
    deposit?: boolean | SecurityDepositDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["depositTransaction"]>

  export type DepositTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    depositId?: boolean
    type?: boolean
    amount?: boolean
    remarks?: boolean
    processedBy?: boolean
    createdAt?: boolean
    deposit?: boolean | SecurityDepositDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["depositTransaction"]>

  export type DepositTransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    depositId?: boolean
    type?: boolean
    amount?: boolean
    remarks?: boolean
    processedBy?: boolean
    createdAt?: boolean
    deposit?: boolean | SecurityDepositDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["depositTransaction"]>

  export type DepositTransactionSelectScalar = {
    id?: boolean
    tenantId?: boolean
    depositId?: boolean
    type?: boolean
    amount?: boolean
    remarks?: boolean
    processedBy?: boolean
    createdAt?: boolean
  }

  export type DepositTransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "depositId" | "type" | "amount" | "remarks" | "processedBy" | "createdAt", ExtArgs["result"]["depositTransaction"]>
  export type DepositTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    deposit?: boolean | SecurityDepositDefaultArgs<ExtArgs>
  }
  export type DepositTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    deposit?: boolean | SecurityDepositDefaultArgs<ExtArgs>
  }
  export type DepositTransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    deposit?: boolean | SecurityDepositDefaultArgs<ExtArgs>
  }

  export type $DepositTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DepositTransaction"
    objects: {
      deposit: Prisma.$SecurityDepositPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      depositId: string
      type: $Enums.DepositTxType
      amount: Prisma.Decimal
      remarks: string | null
      processedBy: string | null
      createdAt: Date
    }, ExtArgs["result"]["depositTransaction"]>
    composites: {}
  }

  type DepositTransactionGetPayload<S extends boolean | null | undefined | DepositTransactionDefaultArgs> = $Result.GetResult<Prisma.$DepositTransactionPayload, S>

  type DepositTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DepositTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DepositTransactionCountAggregateInputType | true
    }

  export interface DepositTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DepositTransaction'], meta: { name: 'DepositTransaction' } }
    /**
     * Find zero or one DepositTransaction that matches the filter.
     * @param {DepositTransactionFindUniqueArgs} args - Arguments to find a DepositTransaction
     * @example
     * // Get one DepositTransaction
     * const depositTransaction = await prisma.depositTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DepositTransactionFindUniqueArgs>(args: SelectSubset<T, DepositTransactionFindUniqueArgs<ExtArgs>>): Prisma__DepositTransactionClient<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DepositTransaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DepositTransactionFindUniqueOrThrowArgs} args - Arguments to find a DepositTransaction
     * @example
     * // Get one DepositTransaction
     * const depositTransaction = await prisma.depositTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DepositTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, DepositTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DepositTransactionClient<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepositTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositTransactionFindFirstArgs} args - Arguments to find a DepositTransaction
     * @example
     * // Get one DepositTransaction
     * const depositTransaction = await prisma.depositTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DepositTransactionFindFirstArgs>(args?: SelectSubset<T, DepositTransactionFindFirstArgs<ExtArgs>>): Prisma__DepositTransactionClient<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepositTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositTransactionFindFirstOrThrowArgs} args - Arguments to find a DepositTransaction
     * @example
     * // Get one DepositTransaction
     * const depositTransaction = await prisma.depositTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DepositTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, DepositTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__DepositTransactionClient<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DepositTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DepositTransactions
     * const depositTransactions = await prisma.depositTransaction.findMany()
     * 
     * // Get first 10 DepositTransactions
     * const depositTransactions = await prisma.depositTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const depositTransactionWithIdOnly = await prisma.depositTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DepositTransactionFindManyArgs>(args?: SelectSubset<T, DepositTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DepositTransaction.
     * @param {DepositTransactionCreateArgs} args - Arguments to create a DepositTransaction.
     * @example
     * // Create one DepositTransaction
     * const DepositTransaction = await prisma.depositTransaction.create({
     *   data: {
     *     // ... data to create a DepositTransaction
     *   }
     * })
     * 
     */
    create<T extends DepositTransactionCreateArgs>(args: SelectSubset<T, DepositTransactionCreateArgs<ExtArgs>>): Prisma__DepositTransactionClient<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DepositTransactions.
     * @param {DepositTransactionCreateManyArgs} args - Arguments to create many DepositTransactions.
     * @example
     * // Create many DepositTransactions
     * const depositTransaction = await prisma.depositTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DepositTransactionCreateManyArgs>(args?: SelectSubset<T, DepositTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DepositTransactions and returns the data saved in the database.
     * @param {DepositTransactionCreateManyAndReturnArgs} args - Arguments to create many DepositTransactions.
     * @example
     * // Create many DepositTransactions
     * const depositTransaction = await prisma.depositTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DepositTransactions and only return the `id`
     * const depositTransactionWithIdOnly = await prisma.depositTransaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DepositTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, DepositTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DepositTransaction.
     * @param {DepositTransactionDeleteArgs} args - Arguments to delete one DepositTransaction.
     * @example
     * // Delete one DepositTransaction
     * const DepositTransaction = await prisma.depositTransaction.delete({
     *   where: {
     *     // ... filter to delete one DepositTransaction
     *   }
     * })
     * 
     */
    delete<T extends DepositTransactionDeleteArgs>(args: SelectSubset<T, DepositTransactionDeleteArgs<ExtArgs>>): Prisma__DepositTransactionClient<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DepositTransaction.
     * @param {DepositTransactionUpdateArgs} args - Arguments to update one DepositTransaction.
     * @example
     * // Update one DepositTransaction
     * const depositTransaction = await prisma.depositTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DepositTransactionUpdateArgs>(args: SelectSubset<T, DepositTransactionUpdateArgs<ExtArgs>>): Prisma__DepositTransactionClient<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DepositTransactions.
     * @param {DepositTransactionDeleteManyArgs} args - Arguments to filter DepositTransactions to delete.
     * @example
     * // Delete a few DepositTransactions
     * const { count } = await prisma.depositTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DepositTransactionDeleteManyArgs>(args?: SelectSubset<T, DepositTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepositTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DepositTransactions
     * const depositTransaction = await prisma.depositTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DepositTransactionUpdateManyArgs>(args: SelectSubset<T, DepositTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepositTransactions and returns the data updated in the database.
     * @param {DepositTransactionUpdateManyAndReturnArgs} args - Arguments to update many DepositTransactions.
     * @example
     * // Update many DepositTransactions
     * const depositTransaction = await prisma.depositTransaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DepositTransactions and only return the `id`
     * const depositTransactionWithIdOnly = await prisma.depositTransaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DepositTransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, DepositTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DepositTransaction.
     * @param {DepositTransactionUpsertArgs} args - Arguments to update or create a DepositTransaction.
     * @example
     * // Update or create a DepositTransaction
     * const depositTransaction = await prisma.depositTransaction.upsert({
     *   create: {
     *     // ... data to create a DepositTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DepositTransaction we want to update
     *   }
     * })
     */
    upsert<T extends DepositTransactionUpsertArgs>(args: SelectSubset<T, DepositTransactionUpsertArgs<ExtArgs>>): Prisma__DepositTransactionClient<$Result.GetResult<Prisma.$DepositTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DepositTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositTransactionCountArgs} args - Arguments to filter DepositTransactions to count.
     * @example
     * // Count the number of DepositTransactions
     * const count = await prisma.depositTransaction.count({
     *   where: {
     *     // ... the filter for the DepositTransactions we want to count
     *   }
     * })
    **/
    count<T extends DepositTransactionCountArgs>(
      args?: Subset<T, DepositTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DepositTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DepositTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DepositTransactionAggregateArgs>(args: Subset<T, DepositTransactionAggregateArgs>): Prisma.PrismaPromise<GetDepositTransactionAggregateType<T>>

    /**
     * Group by DepositTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DepositTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DepositTransactionGroupByArgs['orderBy'] }
        : { orderBy?: DepositTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DepositTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDepositTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DepositTransaction model
   */
  readonly fields: DepositTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DepositTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DepositTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    deposit<T extends SecurityDepositDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SecurityDepositDefaultArgs<ExtArgs>>): Prisma__SecurityDepositClient<$Result.GetResult<Prisma.$SecurityDepositPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DepositTransaction model
   */
  interface DepositTransactionFieldRefs {
    readonly id: FieldRef<"DepositTransaction", 'String'>
    readonly tenantId: FieldRef<"DepositTransaction", 'String'>
    readonly depositId: FieldRef<"DepositTransaction", 'String'>
    readonly type: FieldRef<"DepositTransaction", 'DepositTxType'>
    readonly amount: FieldRef<"DepositTransaction", 'Decimal'>
    readonly remarks: FieldRef<"DepositTransaction", 'String'>
    readonly processedBy: FieldRef<"DepositTransaction", 'String'>
    readonly createdAt: FieldRef<"DepositTransaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DepositTransaction findUnique
   */
  export type DepositTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    /**
     * Filter, which DepositTransaction to fetch.
     */
    where: DepositTransactionWhereUniqueInput
  }

  /**
   * DepositTransaction findUniqueOrThrow
   */
  export type DepositTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    /**
     * Filter, which DepositTransaction to fetch.
     */
    where: DepositTransactionWhereUniqueInput
  }

  /**
   * DepositTransaction findFirst
   */
  export type DepositTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    /**
     * Filter, which DepositTransaction to fetch.
     */
    where?: DepositTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepositTransactions to fetch.
     */
    orderBy?: DepositTransactionOrderByWithRelationInput | DepositTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepositTransactions.
     */
    cursor?: DepositTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepositTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepositTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepositTransactions.
     */
    distinct?: DepositTransactionScalarFieldEnum | DepositTransactionScalarFieldEnum[]
  }

  /**
   * DepositTransaction findFirstOrThrow
   */
  export type DepositTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    /**
     * Filter, which DepositTransaction to fetch.
     */
    where?: DepositTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepositTransactions to fetch.
     */
    orderBy?: DepositTransactionOrderByWithRelationInput | DepositTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepositTransactions.
     */
    cursor?: DepositTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepositTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepositTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepositTransactions.
     */
    distinct?: DepositTransactionScalarFieldEnum | DepositTransactionScalarFieldEnum[]
  }

  /**
   * DepositTransaction findMany
   */
  export type DepositTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    /**
     * Filter, which DepositTransactions to fetch.
     */
    where?: DepositTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepositTransactions to fetch.
     */
    orderBy?: DepositTransactionOrderByWithRelationInput | DepositTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DepositTransactions.
     */
    cursor?: DepositTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepositTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepositTransactions.
     */
    skip?: number
    distinct?: DepositTransactionScalarFieldEnum | DepositTransactionScalarFieldEnum[]
  }

  /**
   * DepositTransaction create
   */
  export type DepositTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a DepositTransaction.
     */
    data: XOR<DepositTransactionCreateInput, DepositTransactionUncheckedCreateInput>
  }

  /**
   * DepositTransaction createMany
   */
  export type DepositTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DepositTransactions.
     */
    data: DepositTransactionCreateManyInput | DepositTransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepositTransaction createManyAndReturn
   */
  export type DepositTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * The data used to create many DepositTransactions.
     */
    data: DepositTransactionCreateManyInput | DepositTransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DepositTransaction update
   */
  export type DepositTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a DepositTransaction.
     */
    data: XOR<DepositTransactionUpdateInput, DepositTransactionUncheckedUpdateInput>
    /**
     * Choose, which DepositTransaction to update.
     */
    where: DepositTransactionWhereUniqueInput
  }

  /**
   * DepositTransaction updateMany
   */
  export type DepositTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DepositTransactions.
     */
    data: XOR<DepositTransactionUpdateManyMutationInput, DepositTransactionUncheckedUpdateManyInput>
    /**
     * Filter which DepositTransactions to update
     */
    where?: DepositTransactionWhereInput
    /**
     * Limit how many DepositTransactions to update.
     */
    limit?: number
  }

  /**
   * DepositTransaction updateManyAndReturn
   */
  export type DepositTransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * The data used to update DepositTransactions.
     */
    data: XOR<DepositTransactionUpdateManyMutationInput, DepositTransactionUncheckedUpdateManyInput>
    /**
     * Filter which DepositTransactions to update
     */
    where?: DepositTransactionWhereInput
    /**
     * Limit how many DepositTransactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DepositTransaction upsert
   */
  export type DepositTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the DepositTransaction to update in case it exists.
     */
    where: DepositTransactionWhereUniqueInput
    /**
     * In case the DepositTransaction found by the `where` argument doesn't exist, create a new DepositTransaction with this data.
     */
    create: XOR<DepositTransactionCreateInput, DepositTransactionUncheckedCreateInput>
    /**
     * In case the DepositTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DepositTransactionUpdateInput, DepositTransactionUncheckedUpdateInput>
  }

  /**
   * DepositTransaction delete
   */
  export type DepositTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
    /**
     * Filter which DepositTransaction to delete.
     */
    where: DepositTransactionWhereUniqueInput
  }

  /**
   * DepositTransaction deleteMany
   */
  export type DepositTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepositTransactions to delete
     */
    where?: DepositTransactionWhereInput
    /**
     * Limit how many DepositTransactions to delete.
     */
    limit?: number
  }

  /**
   * DepositTransaction without action
   */
  export type DepositTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepositTransaction
     */
    select?: DepositTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepositTransaction
     */
    omit?: DepositTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositTransactionInclude<ExtArgs> | null
  }


  /**
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    actorId: string | null
    action: string | null
    entity: string | null
    entityId: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    actorId: string | null
    action: string | null
    entity: string | null
    entityId: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    id: number
    tenantId: number
    actorId: number
    action: number
    entity: number
    entityId: number
    metadata: number
    createdAt: number
    _all: number
  }


  export type AuditLogMinAggregateInputType = {
    id?: true
    tenantId?: true
    actorId?: true
    action?: true
    entity?: true
    entityId?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    id?: true
    tenantId?: true
    actorId?: true
    action?: true
    entity?: true
    entityId?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    id?: true
    tenantId?: true
    actorId?: true
    action?: true
    entity?: true
    entityId?: true
    metadata?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    id: string
    tenantId: string
    actorId: string | null
    action: string
    entity: string
    entityId: string | null
    metadata: JsonValue | null
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    actorId?: boolean
    action?: boolean
    entity?: boolean
    entityId?: boolean
    metadata?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    actorId?: boolean
    action?: boolean
    entity?: boolean
    entityId?: boolean
    metadata?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    actorId?: boolean
    action?: boolean
    entity?: boolean
    entityId?: boolean
    metadata?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectScalar = {
    id?: boolean
    tenantId?: boolean
    actorId?: boolean
    action?: boolean
    entity?: boolean
    entityId?: boolean
    metadata?: boolean
    createdAt?: boolean
  }

  export type AuditLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "actorId" | "action" | "entity" | "entityId" | "metadata" | "createdAt", ExtArgs["result"]["auditLog"]>

  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      actorId: string | null
      action: string
      entity: string
      entityId: string | null
      metadata: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditLogs and returns the data saved in the database.
     * @param {AuditLogCreateManyAndReturnArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs and returns the data updated in the database.
     * @param {AuditLogUpdateManyAndReturnArgs} args - Arguments to update many AuditLogs.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AuditLogUpdateManyAndReturnArgs>(args: SelectSubset<T, AuditLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AuditLog model
   */
  interface AuditLogFieldRefs {
    readonly id: FieldRef<"AuditLog", 'String'>
    readonly tenantId: FieldRef<"AuditLog", 'String'>
    readonly actorId: FieldRef<"AuditLog", 'String'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly entity: FieldRef<"AuditLog", 'String'>
    readonly entityId: FieldRef<"AuditLog", 'String'>
    readonly metadata: FieldRef<"AuditLog", 'Json'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditLog createManyAndReturn
   */
  export type AuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog updateManyAndReturn
   */
  export type AuditLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to delete.
     */
    limit?: number
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const RentTypeScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    name: 'name',
    billingFrequency: 'billingFrequency',
    description: 'description',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RentTypeScalarFieldEnum = (typeof RentTypeScalarFieldEnum)[keyof typeof RentTypeScalarFieldEnum]


  export const PaymentModeScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    propertyId: 'propertyId',
    propertyName: 'propertyName',
    provider: 'provider',
    name: 'name',
    upiId: 'upiId',
    merchantName: 'merchantName',
    razorpayKeyId: 'razorpayKeyId',
    razorpayKeySecret: 'razorpayKeySecret',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PaymentModeScalarFieldEnum = (typeof PaymentModeScalarFieldEnum)[keyof typeof PaymentModeScalarFieldEnum]


  export const RentConfigurationScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    propertyId: 'propertyId',
    roomTypeId: 'roomTypeId',
    roomTypeName: 'roomTypeName',
    monthlyRent: 'monthlyRent',
    securityDeposit: 'securityDeposit',
    billingDay: 'billingDay',
    dueDay: 'dueDay',
    lateFee: 'lateFee',
    effectiveFrom: 'effectiveFrom',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RentConfigurationScalarFieldEnum = (typeof RentConfigurationScalarFieldEnum)[keyof typeof RentConfigurationScalarFieldEnum]


  export const ResidentRentAssignmentScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    residentId: 'residentId',
    residentName: 'residentName',
    propertyId: 'propertyId',
    roomId: 'roomId',
    roomNumber: 'roomNumber',
    monthlyRent: 'monthlyRent',
    securityDeposit: 'securityDeposit',
    rentStartDate: 'rentStartDate',
    billingCycle: 'billingCycle',
    dueDay: 'dueDay',
    discount: 'discount',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ResidentRentAssignmentScalarFieldEnum = (typeof ResidentRentAssignmentScalarFieldEnum)[keyof typeof ResidentRentAssignmentScalarFieldEnum]


  export const ResidentRentHistoryScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    residentId: 'residentId',
    assignmentId: 'assignmentId',
    previousRent: 'previousRent',
    newRent: 'newRent',
    reason: 'reason',
    effectiveDate: 'effectiveDate',
    changedBy: 'changedBy',
    createdAt: 'createdAt'
  };

  export type ResidentRentHistoryScalarFieldEnum = (typeof ResidentRentHistoryScalarFieldEnum)[keyof typeof ResidentRentHistoryScalarFieldEnum]


  export const InvoiceScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    invoiceNumber: 'invoiceNumber',
    propertyId: 'propertyId',
    residentId: 'residentId',
    residentName: 'residentName',
    roomNumber: 'roomNumber',
    billingMonth: 'billingMonth',
    billingYear: 'billingYear',
    baseRent: 'baseRent',
    additionalCharges: 'additionalCharges',
    discount: 'discount',
    lateFee: 'lateFee',
    totalAmount: 'totalAmount',
    paidAmount: 'paidAmount',
    outstandingAmount: 'outstandingAmount',
    invoiceDate: 'invoiceDate',
    dueDate: 'dueDate',
    notes: 'notes',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    createdBy: 'createdBy'
  };

  export type InvoiceScalarFieldEnum = (typeof InvoiceScalarFieldEnum)[keyof typeof InvoiceScalarFieldEnum]


  export const InvoiceItemScalarFieldEnum: {
    id: 'id',
    invoiceId: 'invoiceId',
    description: 'description',
    amount: 'amount'
  };

  export type InvoiceItemScalarFieldEnum = (typeof InvoiceItemScalarFieldEnum)[keyof typeof InvoiceItemScalarFieldEnum]


  export const PaymentScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    paymentRef: 'paymentRef',
    idempotencyKey: 'idempotencyKey',
    residentId: 'residentId',
    residentName: 'residentName',
    invoiceId: 'invoiceId',
    paymentDate: 'paymentDate',
    amount: 'amount',
    paymentMode: 'paymentMode',
    transactionRef: 'transactionRef',
    remarks: 'remarks',
    receivedBy: 'receivedBy',
    createdAt: 'createdAt'
  };

  export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum]


  export const PaymentAllocationScalarFieldEnum: {
    id: 'id',
    paymentId: 'paymentId',
    invoiceId: 'invoiceId',
    amount: 'amount',
    createdAt: 'createdAt'
  };

  export type PaymentAllocationScalarFieldEnum = (typeof PaymentAllocationScalarFieldEnum)[keyof typeof PaymentAllocationScalarFieldEnum]


  export const SecurityDepositScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    residentId: 'residentId',
    residentName: 'residentName',
    propertyId: 'propertyId',
    requiredAmount: 'requiredAmount',
    collectedAmount: 'collectedAmount',
    deductedAmount: 'deductedAmount',
    refundedAmount: 'refundedAmount',
    collectionDate: 'collectionDate',
    refundDate: 'refundDate',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SecurityDepositScalarFieldEnum = (typeof SecurityDepositScalarFieldEnum)[keyof typeof SecurityDepositScalarFieldEnum]


  export const DepositTransactionScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    depositId: 'depositId',
    type: 'type',
    amount: 'amount',
    remarks: 'remarks',
    processedBy: 'processedBy',
    createdAt: 'createdAt'
  };

  export type DepositTransactionScalarFieldEnum = (typeof DepositTransactionScalarFieldEnum)[keyof typeof DepositTransactionScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    actorId: 'actorId',
    action: 'action',
    entity: 'entity',
    entityId: 'entityId',
    metadata: 'metadata',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'MasterStatus'
   */
  export type EnumMasterStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MasterStatus'>
    


  /**
   * Reference to a field of type 'MasterStatus[]'
   */
  export type ListEnumMasterStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MasterStatus[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'InvoiceStatus'
   */
  export type EnumInvoiceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoiceStatus'>
    


  /**
   * Reference to a field of type 'InvoiceStatus[]'
   */
  export type ListEnumInvoiceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoiceStatus[]'>
    


  /**
   * Reference to a field of type 'DepositStatus'
   */
  export type EnumDepositStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DepositStatus'>
    


  /**
   * Reference to a field of type 'DepositStatus[]'
   */
  export type ListEnumDepositStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DepositStatus[]'>
    


  /**
   * Reference to a field of type 'DepositTxType'
   */
  export type EnumDepositTxTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DepositTxType'>
    


  /**
   * Reference to a field of type 'DepositTxType[]'
   */
  export type ListEnumDepositTxTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DepositTxType[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type RentTypeWhereInput = {
    AND?: RentTypeWhereInput | RentTypeWhereInput[]
    OR?: RentTypeWhereInput[]
    NOT?: RentTypeWhereInput | RentTypeWhereInput[]
    id?: StringFilter<"RentType"> | string
    tenantId?: StringFilter<"RentType"> | string
    name?: StringFilter<"RentType"> | string
    billingFrequency?: StringFilter<"RentType"> | string
    description?: StringNullableFilter<"RentType"> | string | null
    status?: EnumMasterStatusFilter<"RentType"> | $Enums.MasterStatus
    createdAt?: DateTimeFilter<"RentType"> | Date | string
    updatedAt?: DateTimeFilter<"RentType"> | Date | string
  }

  export type RentTypeOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    name?: SortOrder
    billingFrequency?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RentTypeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tenantId_name?: RentTypeTenantIdNameCompoundUniqueInput
    AND?: RentTypeWhereInput | RentTypeWhereInput[]
    OR?: RentTypeWhereInput[]
    NOT?: RentTypeWhereInput | RentTypeWhereInput[]
    tenantId?: StringFilter<"RentType"> | string
    name?: StringFilter<"RentType"> | string
    billingFrequency?: StringFilter<"RentType"> | string
    description?: StringNullableFilter<"RentType"> | string | null
    status?: EnumMasterStatusFilter<"RentType"> | $Enums.MasterStatus
    createdAt?: DateTimeFilter<"RentType"> | Date | string
    updatedAt?: DateTimeFilter<"RentType"> | Date | string
  }, "id" | "tenantId_name">

  export type RentTypeOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    name?: SortOrder
    billingFrequency?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RentTypeCountOrderByAggregateInput
    _max?: RentTypeMaxOrderByAggregateInput
    _min?: RentTypeMinOrderByAggregateInput
  }

  export type RentTypeScalarWhereWithAggregatesInput = {
    AND?: RentTypeScalarWhereWithAggregatesInput | RentTypeScalarWhereWithAggregatesInput[]
    OR?: RentTypeScalarWhereWithAggregatesInput[]
    NOT?: RentTypeScalarWhereWithAggregatesInput | RentTypeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RentType"> | string
    tenantId?: StringWithAggregatesFilter<"RentType"> | string
    name?: StringWithAggregatesFilter<"RentType"> | string
    billingFrequency?: StringWithAggregatesFilter<"RentType"> | string
    description?: StringNullableWithAggregatesFilter<"RentType"> | string | null
    status?: EnumMasterStatusWithAggregatesFilter<"RentType"> | $Enums.MasterStatus
    createdAt?: DateTimeWithAggregatesFilter<"RentType"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"RentType"> | Date | string
  }

  export type PaymentModeWhereInput = {
    AND?: PaymentModeWhereInput | PaymentModeWhereInput[]
    OR?: PaymentModeWhereInput[]
    NOT?: PaymentModeWhereInput | PaymentModeWhereInput[]
    id?: StringFilter<"PaymentMode"> | string
    tenantId?: StringFilter<"PaymentMode"> | string
    propertyId?: StringNullableFilter<"PaymentMode"> | string | null
    propertyName?: StringNullableFilter<"PaymentMode"> | string | null
    provider?: StringFilter<"PaymentMode"> | string
    name?: StringFilter<"PaymentMode"> | string
    upiId?: StringNullableFilter<"PaymentMode"> | string | null
    merchantName?: StringNullableFilter<"PaymentMode"> | string | null
    razorpayKeyId?: StringNullableFilter<"PaymentMode"> | string | null
    razorpayKeySecret?: StringNullableFilter<"PaymentMode"> | string | null
    status?: EnumMasterStatusFilter<"PaymentMode"> | $Enums.MasterStatus
    createdAt?: DateTimeFilter<"PaymentMode"> | Date | string
    updatedAt?: DateTimeFilter<"PaymentMode"> | Date | string
  }

  export type PaymentModeOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrderInput | SortOrder
    propertyName?: SortOrderInput | SortOrder
    provider?: SortOrder
    name?: SortOrder
    upiId?: SortOrderInput | SortOrder
    merchantName?: SortOrderInput | SortOrder
    razorpayKeyId?: SortOrderInput | SortOrder
    razorpayKeySecret?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PaymentModeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tenantId_propertyId_provider?: PaymentModeTenantIdPropertyIdProviderCompoundUniqueInput
    AND?: PaymentModeWhereInput | PaymentModeWhereInput[]
    OR?: PaymentModeWhereInput[]
    NOT?: PaymentModeWhereInput | PaymentModeWhereInput[]
    tenantId?: StringFilter<"PaymentMode"> | string
    propertyId?: StringNullableFilter<"PaymentMode"> | string | null
    propertyName?: StringNullableFilter<"PaymentMode"> | string | null
    provider?: StringFilter<"PaymentMode"> | string
    name?: StringFilter<"PaymentMode"> | string
    upiId?: StringNullableFilter<"PaymentMode"> | string | null
    merchantName?: StringNullableFilter<"PaymentMode"> | string | null
    razorpayKeyId?: StringNullableFilter<"PaymentMode"> | string | null
    razorpayKeySecret?: StringNullableFilter<"PaymentMode"> | string | null
    status?: EnumMasterStatusFilter<"PaymentMode"> | $Enums.MasterStatus
    createdAt?: DateTimeFilter<"PaymentMode"> | Date | string
    updatedAt?: DateTimeFilter<"PaymentMode"> | Date | string
  }, "id" | "tenantId_propertyId_provider">

  export type PaymentModeOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrderInput | SortOrder
    propertyName?: SortOrderInput | SortOrder
    provider?: SortOrder
    name?: SortOrder
    upiId?: SortOrderInput | SortOrder
    merchantName?: SortOrderInput | SortOrder
    razorpayKeyId?: SortOrderInput | SortOrder
    razorpayKeySecret?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PaymentModeCountOrderByAggregateInput
    _max?: PaymentModeMaxOrderByAggregateInput
    _min?: PaymentModeMinOrderByAggregateInput
  }

  export type PaymentModeScalarWhereWithAggregatesInput = {
    AND?: PaymentModeScalarWhereWithAggregatesInput | PaymentModeScalarWhereWithAggregatesInput[]
    OR?: PaymentModeScalarWhereWithAggregatesInput[]
    NOT?: PaymentModeScalarWhereWithAggregatesInput | PaymentModeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PaymentMode"> | string
    tenantId?: StringWithAggregatesFilter<"PaymentMode"> | string
    propertyId?: StringNullableWithAggregatesFilter<"PaymentMode"> | string | null
    propertyName?: StringNullableWithAggregatesFilter<"PaymentMode"> | string | null
    provider?: StringWithAggregatesFilter<"PaymentMode"> | string
    name?: StringWithAggregatesFilter<"PaymentMode"> | string
    upiId?: StringNullableWithAggregatesFilter<"PaymentMode"> | string | null
    merchantName?: StringNullableWithAggregatesFilter<"PaymentMode"> | string | null
    razorpayKeyId?: StringNullableWithAggregatesFilter<"PaymentMode"> | string | null
    razorpayKeySecret?: StringNullableWithAggregatesFilter<"PaymentMode"> | string | null
    status?: EnumMasterStatusWithAggregatesFilter<"PaymentMode"> | $Enums.MasterStatus
    createdAt?: DateTimeWithAggregatesFilter<"PaymentMode"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PaymentMode"> | Date | string
  }

  export type RentConfigurationWhereInput = {
    AND?: RentConfigurationWhereInput | RentConfigurationWhereInput[]
    OR?: RentConfigurationWhereInput[]
    NOT?: RentConfigurationWhereInput | RentConfigurationWhereInput[]
    id?: StringFilter<"RentConfiguration"> | string
    tenantId?: StringFilter<"RentConfiguration"> | string
    propertyId?: StringFilter<"RentConfiguration"> | string
    roomTypeId?: StringFilter<"RentConfiguration"> | string
    roomTypeName?: StringNullableFilter<"RentConfiguration"> | string | null
    monthlyRent?: DecimalFilter<"RentConfiguration"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFilter<"RentConfiguration"> | Decimal | DecimalJsLike | number | string
    billingDay?: IntFilter<"RentConfiguration"> | number
    dueDay?: IntFilter<"RentConfiguration"> | number
    lateFee?: DecimalFilter<"RentConfiguration"> | Decimal | DecimalJsLike | number | string
    effectiveFrom?: DateTimeFilter<"RentConfiguration"> | Date | string
    status?: EnumMasterStatusFilter<"RentConfiguration"> | $Enums.MasterStatus
    createdAt?: DateTimeFilter<"RentConfiguration"> | Date | string
    updatedAt?: DateTimeFilter<"RentConfiguration"> | Date | string
  }

  export type RentConfigurationOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrder
    roomTypeId?: SortOrder
    roomTypeName?: SortOrderInput | SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    billingDay?: SortOrder
    dueDay?: SortOrder
    lateFee?: SortOrder
    effectiveFrom?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RentConfigurationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RentConfigurationWhereInput | RentConfigurationWhereInput[]
    OR?: RentConfigurationWhereInput[]
    NOT?: RentConfigurationWhereInput | RentConfigurationWhereInput[]
    tenantId?: StringFilter<"RentConfiguration"> | string
    propertyId?: StringFilter<"RentConfiguration"> | string
    roomTypeId?: StringFilter<"RentConfiguration"> | string
    roomTypeName?: StringNullableFilter<"RentConfiguration"> | string | null
    monthlyRent?: DecimalFilter<"RentConfiguration"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFilter<"RentConfiguration"> | Decimal | DecimalJsLike | number | string
    billingDay?: IntFilter<"RentConfiguration"> | number
    dueDay?: IntFilter<"RentConfiguration"> | number
    lateFee?: DecimalFilter<"RentConfiguration"> | Decimal | DecimalJsLike | number | string
    effectiveFrom?: DateTimeFilter<"RentConfiguration"> | Date | string
    status?: EnumMasterStatusFilter<"RentConfiguration"> | $Enums.MasterStatus
    createdAt?: DateTimeFilter<"RentConfiguration"> | Date | string
    updatedAt?: DateTimeFilter<"RentConfiguration"> | Date | string
  }, "id">

  export type RentConfigurationOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrder
    roomTypeId?: SortOrder
    roomTypeName?: SortOrderInput | SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    billingDay?: SortOrder
    dueDay?: SortOrder
    lateFee?: SortOrder
    effectiveFrom?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RentConfigurationCountOrderByAggregateInput
    _avg?: RentConfigurationAvgOrderByAggregateInput
    _max?: RentConfigurationMaxOrderByAggregateInput
    _min?: RentConfigurationMinOrderByAggregateInput
    _sum?: RentConfigurationSumOrderByAggregateInput
  }

  export type RentConfigurationScalarWhereWithAggregatesInput = {
    AND?: RentConfigurationScalarWhereWithAggregatesInput | RentConfigurationScalarWhereWithAggregatesInput[]
    OR?: RentConfigurationScalarWhereWithAggregatesInput[]
    NOT?: RentConfigurationScalarWhereWithAggregatesInput | RentConfigurationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RentConfiguration"> | string
    tenantId?: StringWithAggregatesFilter<"RentConfiguration"> | string
    propertyId?: StringWithAggregatesFilter<"RentConfiguration"> | string
    roomTypeId?: StringWithAggregatesFilter<"RentConfiguration"> | string
    roomTypeName?: StringNullableWithAggregatesFilter<"RentConfiguration"> | string | null
    monthlyRent?: DecimalWithAggregatesFilter<"RentConfiguration"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalWithAggregatesFilter<"RentConfiguration"> | Decimal | DecimalJsLike | number | string
    billingDay?: IntWithAggregatesFilter<"RentConfiguration"> | number
    dueDay?: IntWithAggregatesFilter<"RentConfiguration"> | number
    lateFee?: DecimalWithAggregatesFilter<"RentConfiguration"> | Decimal | DecimalJsLike | number | string
    effectiveFrom?: DateTimeWithAggregatesFilter<"RentConfiguration"> | Date | string
    status?: EnumMasterStatusWithAggregatesFilter<"RentConfiguration"> | $Enums.MasterStatus
    createdAt?: DateTimeWithAggregatesFilter<"RentConfiguration"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"RentConfiguration"> | Date | string
  }

  export type ResidentRentAssignmentWhereInput = {
    AND?: ResidentRentAssignmentWhereInput | ResidentRentAssignmentWhereInput[]
    OR?: ResidentRentAssignmentWhereInput[]
    NOT?: ResidentRentAssignmentWhereInput | ResidentRentAssignmentWhereInput[]
    id?: StringFilter<"ResidentRentAssignment"> | string
    tenantId?: StringFilter<"ResidentRentAssignment"> | string
    residentId?: StringFilter<"ResidentRentAssignment"> | string
    residentName?: StringNullableFilter<"ResidentRentAssignment"> | string | null
    propertyId?: StringFilter<"ResidentRentAssignment"> | string
    roomId?: StringNullableFilter<"ResidentRentAssignment"> | string | null
    roomNumber?: StringNullableFilter<"ResidentRentAssignment"> | string | null
    monthlyRent?: DecimalFilter<"ResidentRentAssignment"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFilter<"ResidentRentAssignment"> | Decimal | DecimalJsLike | number | string
    rentStartDate?: DateTimeFilter<"ResidentRentAssignment"> | Date | string
    billingCycle?: StringFilter<"ResidentRentAssignment"> | string
    dueDay?: IntFilter<"ResidentRentAssignment"> | number
    discount?: DecimalFilter<"ResidentRentAssignment"> | Decimal | DecimalJsLike | number | string
    status?: EnumMasterStatusFilter<"ResidentRentAssignment"> | $Enums.MasterStatus
    createdAt?: DateTimeFilter<"ResidentRentAssignment"> | Date | string
    updatedAt?: DateTimeFilter<"ResidentRentAssignment"> | Date | string
    history?: ResidentRentHistoryListRelationFilter
  }

  export type ResidentRentAssignmentOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrderInput | SortOrder
    propertyId?: SortOrder
    roomId?: SortOrderInput | SortOrder
    roomNumber?: SortOrderInput | SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    rentStartDate?: SortOrder
    billingCycle?: SortOrder
    dueDay?: SortOrder
    discount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    history?: ResidentRentHistoryOrderByRelationAggregateInput
  }

  export type ResidentRentAssignmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tenantId_residentId?: ResidentRentAssignmentTenantIdResidentIdCompoundUniqueInput
    AND?: ResidentRentAssignmentWhereInput | ResidentRentAssignmentWhereInput[]
    OR?: ResidentRentAssignmentWhereInput[]
    NOT?: ResidentRentAssignmentWhereInput | ResidentRentAssignmentWhereInput[]
    tenantId?: StringFilter<"ResidentRentAssignment"> | string
    residentId?: StringFilter<"ResidentRentAssignment"> | string
    residentName?: StringNullableFilter<"ResidentRentAssignment"> | string | null
    propertyId?: StringFilter<"ResidentRentAssignment"> | string
    roomId?: StringNullableFilter<"ResidentRentAssignment"> | string | null
    roomNumber?: StringNullableFilter<"ResidentRentAssignment"> | string | null
    monthlyRent?: DecimalFilter<"ResidentRentAssignment"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFilter<"ResidentRentAssignment"> | Decimal | DecimalJsLike | number | string
    rentStartDate?: DateTimeFilter<"ResidentRentAssignment"> | Date | string
    billingCycle?: StringFilter<"ResidentRentAssignment"> | string
    dueDay?: IntFilter<"ResidentRentAssignment"> | number
    discount?: DecimalFilter<"ResidentRentAssignment"> | Decimal | DecimalJsLike | number | string
    status?: EnumMasterStatusFilter<"ResidentRentAssignment"> | $Enums.MasterStatus
    createdAt?: DateTimeFilter<"ResidentRentAssignment"> | Date | string
    updatedAt?: DateTimeFilter<"ResidentRentAssignment"> | Date | string
    history?: ResidentRentHistoryListRelationFilter
  }, "id" | "tenantId_residentId">

  export type ResidentRentAssignmentOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrderInput | SortOrder
    propertyId?: SortOrder
    roomId?: SortOrderInput | SortOrder
    roomNumber?: SortOrderInput | SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    rentStartDate?: SortOrder
    billingCycle?: SortOrder
    dueDay?: SortOrder
    discount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ResidentRentAssignmentCountOrderByAggregateInput
    _avg?: ResidentRentAssignmentAvgOrderByAggregateInput
    _max?: ResidentRentAssignmentMaxOrderByAggregateInput
    _min?: ResidentRentAssignmentMinOrderByAggregateInput
    _sum?: ResidentRentAssignmentSumOrderByAggregateInput
  }

  export type ResidentRentAssignmentScalarWhereWithAggregatesInput = {
    AND?: ResidentRentAssignmentScalarWhereWithAggregatesInput | ResidentRentAssignmentScalarWhereWithAggregatesInput[]
    OR?: ResidentRentAssignmentScalarWhereWithAggregatesInput[]
    NOT?: ResidentRentAssignmentScalarWhereWithAggregatesInput | ResidentRentAssignmentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ResidentRentAssignment"> | string
    tenantId?: StringWithAggregatesFilter<"ResidentRentAssignment"> | string
    residentId?: StringWithAggregatesFilter<"ResidentRentAssignment"> | string
    residentName?: StringNullableWithAggregatesFilter<"ResidentRentAssignment"> | string | null
    propertyId?: StringWithAggregatesFilter<"ResidentRentAssignment"> | string
    roomId?: StringNullableWithAggregatesFilter<"ResidentRentAssignment"> | string | null
    roomNumber?: StringNullableWithAggregatesFilter<"ResidentRentAssignment"> | string | null
    monthlyRent?: DecimalWithAggregatesFilter<"ResidentRentAssignment"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalWithAggregatesFilter<"ResidentRentAssignment"> | Decimal | DecimalJsLike | number | string
    rentStartDate?: DateTimeWithAggregatesFilter<"ResidentRentAssignment"> | Date | string
    billingCycle?: StringWithAggregatesFilter<"ResidentRentAssignment"> | string
    dueDay?: IntWithAggregatesFilter<"ResidentRentAssignment"> | number
    discount?: DecimalWithAggregatesFilter<"ResidentRentAssignment"> | Decimal | DecimalJsLike | number | string
    status?: EnumMasterStatusWithAggregatesFilter<"ResidentRentAssignment"> | $Enums.MasterStatus
    createdAt?: DateTimeWithAggregatesFilter<"ResidentRentAssignment"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ResidentRentAssignment"> | Date | string
  }

  export type ResidentRentHistoryWhereInput = {
    AND?: ResidentRentHistoryWhereInput | ResidentRentHistoryWhereInput[]
    OR?: ResidentRentHistoryWhereInput[]
    NOT?: ResidentRentHistoryWhereInput | ResidentRentHistoryWhereInput[]
    id?: StringFilter<"ResidentRentHistory"> | string
    tenantId?: StringFilter<"ResidentRentHistory"> | string
    residentId?: StringFilter<"ResidentRentHistory"> | string
    assignmentId?: StringFilter<"ResidentRentHistory"> | string
    previousRent?: DecimalFilter<"ResidentRentHistory"> | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFilter<"ResidentRentHistory"> | Decimal | DecimalJsLike | number | string
    reason?: StringNullableFilter<"ResidentRentHistory"> | string | null
    effectiveDate?: DateTimeFilter<"ResidentRentHistory"> | Date | string
    changedBy?: StringNullableFilter<"ResidentRentHistory"> | string | null
    createdAt?: DateTimeFilter<"ResidentRentHistory"> | Date | string
    assignment?: XOR<ResidentRentAssignmentScalarRelationFilter, ResidentRentAssignmentWhereInput>
  }

  export type ResidentRentHistoryOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    assignmentId?: SortOrder
    previousRent?: SortOrder
    newRent?: SortOrder
    reason?: SortOrderInput | SortOrder
    effectiveDate?: SortOrder
    changedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    assignment?: ResidentRentAssignmentOrderByWithRelationInput
  }

  export type ResidentRentHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ResidentRentHistoryWhereInput | ResidentRentHistoryWhereInput[]
    OR?: ResidentRentHistoryWhereInput[]
    NOT?: ResidentRentHistoryWhereInput | ResidentRentHistoryWhereInput[]
    tenantId?: StringFilter<"ResidentRentHistory"> | string
    residentId?: StringFilter<"ResidentRentHistory"> | string
    assignmentId?: StringFilter<"ResidentRentHistory"> | string
    previousRent?: DecimalFilter<"ResidentRentHistory"> | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFilter<"ResidentRentHistory"> | Decimal | DecimalJsLike | number | string
    reason?: StringNullableFilter<"ResidentRentHistory"> | string | null
    effectiveDate?: DateTimeFilter<"ResidentRentHistory"> | Date | string
    changedBy?: StringNullableFilter<"ResidentRentHistory"> | string | null
    createdAt?: DateTimeFilter<"ResidentRentHistory"> | Date | string
    assignment?: XOR<ResidentRentAssignmentScalarRelationFilter, ResidentRentAssignmentWhereInput>
  }, "id">

  export type ResidentRentHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    assignmentId?: SortOrder
    previousRent?: SortOrder
    newRent?: SortOrder
    reason?: SortOrderInput | SortOrder
    effectiveDate?: SortOrder
    changedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ResidentRentHistoryCountOrderByAggregateInput
    _avg?: ResidentRentHistoryAvgOrderByAggregateInput
    _max?: ResidentRentHistoryMaxOrderByAggregateInput
    _min?: ResidentRentHistoryMinOrderByAggregateInput
    _sum?: ResidentRentHistorySumOrderByAggregateInput
  }

  export type ResidentRentHistoryScalarWhereWithAggregatesInput = {
    AND?: ResidentRentHistoryScalarWhereWithAggregatesInput | ResidentRentHistoryScalarWhereWithAggregatesInput[]
    OR?: ResidentRentHistoryScalarWhereWithAggregatesInput[]
    NOT?: ResidentRentHistoryScalarWhereWithAggregatesInput | ResidentRentHistoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ResidentRentHistory"> | string
    tenantId?: StringWithAggregatesFilter<"ResidentRentHistory"> | string
    residentId?: StringWithAggregatesFilter<"ResidentRentHistory"> | string
    assignmentId?: StringWithAggregatesFilter<"ResidentRentHistory"> | string
    previousRent?: DecimalWithAggregatesFilter<"ResidentRentHistory"> | Decimal | DecimalJsLike | number | string
    newRent?: DecimalWithAggregatesFilter<"ResidentRentHistory"> | Decimal | DecimalJsLike | number | string
    reason?: StringNullableWithAggregatesFilter<"ResidentRentHistory"> | string | null
    effectiveDate?: DateTimeWithAggregatesFilter<"ResidentRentHistory"> | Date | string
    changedBy?: StringNullableWithAggregatesFilter<"ResidentRentHistory"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ResidentRentHistory"> | Date | string
  }

  export type InvoiceWhereInput = {
    AND?: InvoiceWhereInput | InvoiceWhereInput[]
    OR?: InvoiceWhereInput[]
    NOT?: InvoiceWhereInput | InvoiceWhereInput[]
    id?: StringFilter<"Invoice"> | string
    tenantId?: StringFilter<"Invoice"> | string
    invoiceNumber?: StringFilter<"Invoice"> | string
    propertyId?: StringFilter<"Invoice"> | string
    residentId?: StringFilter<"Invoice"> | string
    residentName?: StringNullableFilter<"Invoice"> | string | null
    roomNumber?: StringNullableFilter<"Invoice"> | string | null
    billingMonth?: IntFilter<"Invoice"> | number
    billingYear?: IntFilter<"Invoice"> | number
    baseRent?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    discount?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFilter<"Invoice"> | Date | string
    dueDate?: DateTimeFilter<"Invoice"> | Date | string
    notes?: StringNullableFilter<"Invoice"> | string | null
    status?: EnumInvoiceStatusFilter<"Invoice"> | $Enums.InvoiceStatus
    createdAt?: DateTimeFilter<"Invoice"> | Date | string
    updatedAt?: DateTimeFilter<"Invoice"> | Date | string
    createdBy?: StringNullableFilter<"Invoice"> | string | null
    items?: InvoiceItemListRelationFilter
    payments?: PaymentListRelationFilter
    paymentAllocations?: PaymentAllocationListRelationFilter
  }

  export type InvoiceOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    invoiceNumber?: SortOrder
    propertyId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrderInput | SortOrder
    roomNumber?: SortOrderInput | SortOrder
    billingMonth?: SortOrder
    billingYear?: SortOrder
    baseRent?: SortOrder
    additionalCharges?: SortOrder
    discount?: SortOrder
    lateFee?: SortOrder
    totalAmount?: SortOrder
    paidAmount?: SortOrder
    outstandingAmount?: SortOrder
    invoiceDate?: SortOrder
    dueDate?: SortOrder
    notes?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    items?: InvoiceItemOrderByRelationAggregateInput
    payments?: PaymentOrderByRelationAggregateInput
    paymentAllocations?: PaymentAllocationOrderByRelationAggregateInput
  }

  export type InvoiceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tenantId_invoiceNumber?: InvoiceTenantIdInvoiceNumberCompoundUniqueInput
    tenantId_residentId_billingMonth_billingYear?: InvoiceTenantIdResidentIdBillingMonthBillingYearCompoundUniqueInput
    AND?: InvoiceWhereInput | InvoiceWhereInput[]
    OR?: InvoiceWhereInput[]
    NOT?: InvoiceWhereInput | InvoiceWhereInput[]
    tenantId?: StringFilter<"Invoice"> | string
    invoiceNumber?: StringFilter<"Invoice"> | string
    propertyId?: StringFilter<"Invoice"> | string
    residentId?: StringFilter<"Invoice"> | string
    residentName?: StringNullableFilter<"Invoice"> | string | null
    roomNumber?: StringNullableFilter<"Invoice"> | string | null
    billingMonth?: IntFilter<"Invoice"> | number
    billingYear?: IntFilter<"Invoice"> | number
    baseRent?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    discount?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFilter<"Invoice"> | Date | string
    dueDate?: DateTimeFilter<"Invoice"> | Date | string
    notes?: StringNullableFilter<"Invoice"> | string | null
    status?: EnumInvoiceStatusFilter<"Invoice"> | $Enums.InvoiceStatus
    createdAt?: DateTimeFilter<"Invoice"> | Date | string
    updatedAt?: DateTimeFilter<"Invoice"> | Date | string
    createdBy?: StringNullableFilter<"Invoice"> | string | null
    items?: InvoiceItemListRelationFilter
    payments?: PaymentListRelationFilter
    paymentAllocations?: PaymentAllocationListRelationFilter
  }, "id" | "tenantId_invoiceNumber" | "tenantId_residentId_billingMonth_billingYear">

  export type InvoiceOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    invoiceNumber?: SortOrder
    propertyId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrderInput | SortOrder
    roomNumber?: SortOrderInput | SortOrder
    billingMonth?: SortOrder
    billingYear?: SortOrder
    baseRent?: SortOrder
    additionalCharges?: SortOrder
    discount?: SortOrder
    lateFee?: SortOrder
    totalAmount?: SortOrder
    paidAmount?: SortOrder
    outstandingAmount?: SortOrder
    invoiceDate?: SortOrder
    dueDate?: SortOrder
    notes?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    _count?: InvoiceCountOrderByAggregateInput
    _avg?: InvoiceAvgOrderByAggregateInput
    _max?: InvoiceMaxOrderByAggregateInput
    _min?: InvoiceMinOrderByAggregateInput
    _sum?: InvoiceSumOrderByAggregateInput
  }

  export type InvoiceScalarWhereWithAggregatesInput = {
    AND?: InvoiceScalarWhereWithAggregatesInput | InvoiceScalarWhereWithAggregatesInput[]
    OR?: InvoiceScalarWhereWithAggregatesInput[]
    NOT?: InvoiceScalarWhereWithAggregatesInput | InvoiceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Invoice"> | string
    tenantId?: StringWithAggregatesFilter<"Invoice"> | string
    invoiceNumber?: StringWithAggregatesFilter<"Invoice"> | string
    propertyId?: StringWithAggregatesFilter<"Invoice"> | string
    residentId?: StringWithAggregatesFilter<"Invoice"> | string
    residentName?: StringNullableWithAggregatesFilter<"Invoice"> | string | null
    roomNumber?: StringNullableWithAggregatesFilter<"Invoice"> | string | null
    billingMonth?: IntWithAggregatesFilter<"Invoice"> | number
    billingYear?: IntWithAggregatesFilter<"Invoice"> | number
    baseRent?: DecimalWithAggregatesFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalWithAggregatesFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    discount?: DecimalWithAggregatesFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalWithAggregatesFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalWithAggregatesFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalWithAggregatesFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalWithAggregatesFilter<"Invoice"> | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeWithAggregatesFilter<"Invoice"> | Date | string
    dueDate?: DateTimeWithAggregatesFilter<"Invoice"> | Date | string
    notes?: StringNullableWithAggregatesFilter<"Invoice"> | string | null
    status?: EnumInvoiceStatusWithAggregatesFilter<"Invoice"> | $Enums.InvoiceStatus
    createdAt?: DateTimeWithAggregatesFilter<"Invoice"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Invoice"> | Date | string
    createdBy?: StringNullableWithAggregatesFilter<"Invoice"> | string | null
  }

  export type InvoiceItemWhereInput = {
    AND?: InvoiceItemWhereInput | InvoiceItemWhereInput[]
    OR?: InvoiceItemWhereInput[]
    NOT?: InvoiceItemWhereInput | InvoiceItemWhereInput[]
    id?: StringFilter<"InvoiceItem"> | string
    invoiceId?: StringFilter<"InvoiceItem"> | string
    description?: StringFilter<"InvoiceItem"> | string
    amount?: DecimalFilter<"InvoiceItem"> | Decimal | DecimalJsLike | number | string
    invoice?: XOR<InvoiceScalarRelationFilter, InvoiceWhereInput>
  }

  export type InvoiceItemOrderByWithRelationInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    invoice?: InvoiceOrderByWithRelationInput
  }

  export type InvoiceItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InvoiceItemWhereInput | InvoiceItemWhereInput[]
    OR?: InvoiceItemWhereInput[]
    NOT?: InvoiceItemWhereInput | InvoiceItemWhereInput[]
    invoiceId?: StringFilter<"InvoiceItem"> | string
    description?: StringFilter<"InvoiceItem"> | string
    amount?: DecimalFilter<"InvoiceItem"> | Decimal | DecimalJsLike | number | string
    invoice?: XOR<InvoiceScalarRelationFilter, InvoiceWhereInput>
  }, "id">

  export type InvoiceItemOrderByWithAggregationInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    _count?: InvoiceItemCountOrderByAggregateInput
    _avg?: InvoiceItemAvgOrderByAggregateInput
    _max?: InvoiceItemMaxOrderByAggregateInput
    _min?: InvoiceItemMinOrderByAggregateInput
    _sum?: InvoiceItemSumOrderByAggregateInput
  }

  export type InvoiceItemScalarWhereWithAggregatesInput = {
    AND?: InvoiceItemScalarWhereWithAggregatesInput | InvoiceItemScalarWhereWithAggregatesInput[]
    OR?: InvoiceItemScalarWhereWithAggregatesInput[]
    NOT?: InvoiceItemScalarWhereWithAggregatesInput | InvoiceItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"InvoiceItem"> | string
    invoiceId?: StringWithAggregatesFilter<"InvoiceItem"> | string
    description?: StringWithAggregatesFilter<"InvoiceItem"> | string
    amount?: DecimalWithAggregatesFilter<"InvoiceItem"> | Decimal | DecimalJsLike | number | string
  }

  export type PaymentWhereInput = {
    AND?: PaymentWhereInput | PaymentWhereInput[]
    OR?: PaymentWhereInput[]
    NOT?: PaymentWhereInput | PaymentWhereInput[]
    id?: StringFilter<"Payment"> | string
    tenantId?: StringFilter<"Payment"> | string
    paymentRef?: StringFilter<"Payment"> | string
    idempotencyKey?: StringNullableFilter<"Payment"> | string | null
    residentId?: StringFilter<"Payment"> | string
    residentName?: StringNullableFilter<"Payment"> | string | null
    invoiceId?: StringFilter<"Payment"> | string
    paymentDate?: DateTimeFilter<"Payment"> | Date | string
    amount?: DecimalFilter<"Payment"> | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFilter<"Payment"> | string
    transactionRef?: StringNullableFilter<"Payment"> | string | null
    remarks?: StringNullableFilter<"Payment"> | string | null
    receivedBy?: StringNullableFilter<"Payment"> | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
    invoice?: XOR<InvoiceScalarRelationFilter, InvoiceWhereInput>
    allocations?: PaymentAllocationListRelationFilter
  }

  export type PaymentOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    paymentRef?: SortOrder
    idempotencyKey?: SortOrderInput | SortOrder
    residentId?: SortOrder
    residentName?: SortOrderInput | SortOrder
    invoiceId?: SortOrder
    paymentDate?: SortOrder
    amount?: SortOrder
    paymentMode?: SortOrder
    transactionRef?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    receivedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    invoice?: InvoiceOrderByWithRelationInput
    allocations?: PaymentAllocationOrderByRelationAggregateInput
  }

  export type PaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tenantId_paymentRef?: PaymentTenantIdPaymentRefCompoundUniqueInput
    tenantId_idempotencyKey?: PaymentTenantIdIdempotencyKeyCompoundUniqueInput
    AND?: PaymentWhereInput | PaymentWhereInput[]
    OR?: PaymentWhereInput[]
    NOT?: PaymentWhereInput | PaymentWhereInput[]
    tenantId?: StringFilter<"Payment"> | string
    paymentRef?: StringFilter<"Payment"> | string
    idempotencyKey?: StringNullableFilter<"Payment"> | string | null
    residentId?: StringFilter<"Payment"> | string
    residentName?: StringNullableFilter<"Payment"> | string | null
    invoiceId?: StringFilter<"Payment"> | string
    paymentDate?: DateTimeFilter<"Payment"> | Date | string
    amount?: DecimalFilter<"Payment"> | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFilter<"Payment"> | string
    transactionRef?: StringNullableFilter<"Payment"> | string | null
    remarks?: StringNullableFilter<"Payment"> | string | null
    receivedBy?: StringNullableFilter<"Payment"> | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
    invoice?: XOR<InvoiceScalarRelationFilter, InvoiceWhereInput>
    allocations?: PaymentAllocationListRelationFilter
  }, "id" | "tenantId_paymentRef" | "tenantId_idempotencyKey">

  export type PaymentOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    paymentRef?: SortOrder
    idempotencyKey?: SortOrderInput | SortOrder
    residentId?: SortOrder
    residentName?: SortOrderInput | SortOrder
    invoiceId?: SortOrder
    paymentDate?: SortOrder
    amount?: SortOrder
    paymentMode?: SortOrder
    transactionRef?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    receivedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PaymentCountOrderByAggregateInput
    _avg?: PaymentAvgOrderByAggregateInput
    _max?: PaymentMaxOrderByAggregateInput
    _min?: PaymentMinOrderByAggregateInput
    _sum?: PaymentSumOrderByAggregateInput
  }

  export type PaymentScalarWhereWithAggregatesInput = {
    AND?: PaymentScalarWhereWithAggregatesInput | PaymentScalarWhereWithAggregatesInput[]
    OR?: PaymentScalarWhereWithAggregatesInput[]
    NOT?: PaymentScalarWhereWithAggregatesInput | PaymentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Payment"> | string
    tenantId?: StringWithAggregatesFilter<"Payment"> | string
    paymentRef?: StringWithAggregatesFilter<"Payment"> | string
    idempotencyKey?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    residentId?: StringWithAggregatesFilter<"Payment"> | string
    residentName?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    invoiceId?: StringWithAggregatesFilter<"Payment"> | string
    paymentDate?: DateTimeWithAggregatesFilter<"Payment"> | Date | string
    amount?: DecimalWithAggregatesFilter<"Payment"> | Decimal | DecimalJsLike | number | string
    paymentMode?: StringWithAggregatesFilter<"Payment"> | string
    transactionRef?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    remarks?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    receivedBy?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Payment"> | Date | string
  }

  export type PaymentAllocationWhereInput = {
    AND?: PaymentAllocationWhereInput | PaymentAllocationWhereInput[]
    OR?: PaymentAllocationWhereInput[]
    NOT?: PaymentAllocationWhereInput | PaymentAllocationWhereInput[]
    id?: StringFilter<"PaymentAllocation"> | string
    paymentId?: StringFilter<"PaymentAllocation"> | string
    invoiceId?: StringFilter<"PaymentAllocation"> | string
    amount?: DecimalFilter<"PaymentAllocation"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"PaymentAllocation"> | Date | string
    payment?: XOR<PaymentScalarRelationFilter, PaymentWhereInput>
    invoice?: XOR<InvoiceScalarRelationFilter, InvoiceWhereInput>
  }

  export type PaymentAllocationOrderByWithRelationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    invoiceId?: SortOrder
    amount?: SortOrder
    createdAt?: SortOrder
    payment?: PaymentOrderByWithRelationInput
    invoice?: InvoiceOrderByWithRelationInput
  }

  export type PaymentAllocationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PaymentAllocationWhereInput | PaymentAllocationWhereInput[]
    OR?: PaymentAllocationWhereInput[]
    NOT?: PaymentAllocationWhereInput | PaymentAllocationWhereInput[]
    paymentId?: StringFilter<"PaymentAllocation"> | string
    invoiceId?: StringFilter<"PaymentAllocation"> | string
    amount?: DecimalFilter<"PaymentAllocation"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"PaymentAllocation"> | Date | string
    payment?: XOR<PaymentScalarRelationFilter, PaymentWhereInput>
    invoice?: XOR<InvoiceScalarRelationFilter, InvoiceWhereInput>
  }, "id">

  export type PaymentAllocationOrderByWithAggregationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    invoiceId?: SortOrder
    amount?: SortOrder
    createdAt?: SortOrder
    _count?: PaymentAllocationCountOrderByAggregateInput
    _avg?: PaymentAllocationAvgOrderByAggregateInput
    _max?: PaymentAllocationMaxOrderByAggregateInput
    _min?: PaymentAllocationMinOrderByAggregateInput
    _sum?: PaymentAllocationSumOrderByAggregateInput
  }

  export type PaymentAllocationScalarWhereWithAggregatesInput = {
    AND?: PaymentAllocationScalarWhereWithAggregatesInput | PaymentAllocationScalarWhereWithAggregatesInput[]
    OR?: PaymentAllocationScalarWhereWithAggregatesInput[]
    NOT?: PaymentAllocationScalarWhereWithAggregatesInput | PaymentAllocationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PaymentAllocation"> | string
    paymentId?: StringWithAggregatesFilter<"PaymentAllocation"> | string
    invoiceId?: StringWithAggregatesFilter<"PaymentAllocation"> | string
    amount?: DecimalWithAggregatesFilter<"PaymentAllocation"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeWithAggregatesFilter<"PaymentAllocation"> | Date | string
  }

  export type SecurityDepositWhereInput = {
    AND?: SecurityDepositWhereInput | SecurityDepositWhereInput[]
    OR?: SecurityDepositWhereInput[]
    NOT?: SecurityDepositWhereInput | SecurityDepositWhereInput[]
    id?: StringFilter<"SecurityDeposit"> | string
    tenantId?: StringFilter<"SecurityDeposit"> | string
    residentId?: StringFilter<"SecurityDeposit"> | string
    residentName?: StringNullableFilter<"SecurityDeposit"> | string | null
    propertyId?: StringFilter<"SecurityDeposit"> | string
    requiredAmount?: DecimalFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    collectedAmount?: DecimalFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    deductedAmount?: DecimalFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    refundedAmount?: DecimalFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    collectionDate?: DateTimeNullableFilter<"SecurityDeposit"> | Date | string | null
    refundDate?: DateTimeNullableFilter<"SecurityDeposit"> | Date | string | null
    status?: EnumDepositStatusFilter<"SecurityDeposit"> | $Enums.DepositStatus
    createdAt?: DateTimeFilter<"SecurityDeposit"> | Date | string
    updatedAt?: DateTimeFilter<"SecurityDeposit"> | Date | string
    transactions?: DepositTransactionListRelationFilter
  }

  export type SecurityDepositOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrderInput | SortOrder
    propertyId?: SortOrder
    requiredAmount?: SortOrder
    collectedAmount?: SortOrder
    deductedAmount?: SortOrder
    refundedAmount?: SortOrder
    collectionDate?: SortOrderInput | SortOrder
    refundDate?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    transactions?: DepositTransactionOrderByRelationAggregateInput
  }

  export type SecurityDepositWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tenantId_residentId?: SecurityDepositTenantIdResidentIdCompoundUniqueInput
    AND?: SecurityDepositWhereInput | SecurityDepositWhereInput[]
    OR?: SecurityDepositWhereInput[]
    NOT?: SecurityDepositWhereInput | SecurityDepositWhereInput[]
    tenantId?: StringFilter<"SecurityDeposit"> | string
    residentId?: StringFilter<"SecurityDeposit"> | string
    residentName?: StringNullableFilter<"SecurityDeposit"> | string | null
    propertyId?: StringFilter<"SecurityDeposit"> | string
    requiredAmount?: DecimalFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    collectedAmount?: DecimalFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    deductedAmount?: DecimalFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    refundedAmount?: DecimalFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    collectionDate?: DateTimeNullableFilter<"SecurityDeposit"> | Date | string | null
    refundDate?: DateTimeNullableFilter<"SecurityDeposit"> | Date | string | null
    status?: EnumDepositStatusFilter<"SecurityDeposit"> | $Enums.DepositStatus
    createdAt?: DateTimeFilter<"SecurityDeposit"> | Date | string
    updatedAt?: DateTimeFilter<"SecurityDeposit"> | Date | string
    transactions?: DepositTransactionListRelationFilter
  }, "id" | "tenantId_residentId">

  export type SecurityDepositOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrderInput | SortOrder
    propertyId?: SortOrder
    requiredAmount?: SortOrder
    collectedAmount?: SortOrder
    deductedAmount?: SortOrder
    refundedAmount?: SortOrder
    collectionDate?: SortOrderInput | SortOrder
    refundDate?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SecurityDepositCountOrderByAggregateInput
    _avg?: SecurityDepositAvgOrderByAggregateInput
    _max?: SecurityDepositMaxOrderByAggregateInput
    _min?: SecurityDepositMinOrderByAggregateInput
    _sum?: SecurityDepositSumOrderByAggregateInput
  }

  export type SecurityDepositScalarWhereWithAggregatesInput = {
    AND?: SecurityDepositScalarWhereWithAggregatesInput | SecurityDepositScalarWhereWithAggregatesInput[]
    OR?: SecurityDepositScalarWhereWithAggregatesInput[]
    NOT?: SecurityDepositScalarWhereWithAggregatesInput | SecurityDepositScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SecurityDeposit"> | string
    tenantId?: StringWithAggregatesFilter<"SecurityDeposit"> | string
    residentId?: StringWithAggregatesFilter<"SecurityDeposit"> | string
    residentName?: StringNullableWithAggregatesFilter<"SecurityDeposit"> | string | null
    propertyId?: StringWithAggregatesFilter<"SecurityDeposit"> | string
    requiredAmount?: DecimalWithAggregatesFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    collectedAmount?: DecimalWithAggregatesFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    deductedAmount?: DecimalWithAggregatesFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    refundedAmount?: DecimalWithAggregatesFilter<"SecurityDeposit"> | Decimal | DecimalJsLike | number | string
    collectionDate?: DateTimeNullableWithAggregatesFilter<"SecurityDeposit"> | Date | string | null
    refundDate?: DateTimeNullableWithAggregatesFilter<"SecurityDeposit"> | Date | string | null
    status?: EnumDepositStatusWithAggregatesFilter<"SecurityDeposit"> | $Enums.DepositStatus
    createdAt?: DateTimeWithAggregatesFilter<"SecurityDeposit"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SecurityDeposit"> | Date | string
  }

  export type DepositTransactionWhereInput = {
    AND?: DepositTransactionWhereInput | DepositTransactionWhereInput[]
    OR?: DepositTransactionWhereInput[]
    NOT?: DepositTransactionWhereInput | DepositTransactionWhereInput[]
    id?: StringFilter<"DepositTransaction"> | string
    tenantId?: StringFilter<"DepositTransaction"> | string
    depositId?: StringFilter<"DepositTransaction"> | string
    type?: EnumDepositTxTypeFilter<"DepositTransaction"> | $Enums.DepositTxType
    amount?: DecimalFilter<"DepositTransaction"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableFilter<"DepositTransaction"> | string | null
    processedBy?: StringNullableFilter<"DepositTransaction"> | string | null
    createdAt?: DateTimeFilter<"DepositTransaction"> | Date | string
    deposit?: XOR<SecurityDepositScalarRelationFilter, SecurityDepositWhereInput>
  }

  export type DepositTransactionOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    depositId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    remarks?: SortOrderInput | SortOrder
    processedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    deposit?: SecurityDepositOrderByWithRelationInput
  }

  export type DepositTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DepositTransactionWhereInput | DepositTransactionWhereInput[]
    OR?: DepositTransactionWhereInput[]
    NOT?: DepositTransactionWhereInput | DepositTransactionWhereInput[]
    tenantId?: StringFilter<"DepositTransaction"> | string
    depositId?: StringFilter<"DepositTransaction"> | string
    type?: EnumDepositTxTypeFilter<"DepositTransaction"> | $Enums.DepositTxType
    amount?: DecimalFilter<"DepositTransaction"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableFilter<"DepositTransaction"> | string | null
    processedBy?: StringNullableFilter<"DepositTransaction"> | string | null
    createdAt?: DateTimeFilter<"DepositTransaction"> | Date | string
    deposit?: XOR<SecurityDepositScalarRelationFilter, SecurityDepositWhereInput>
  }, "id">

  export type DepositTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    depositId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    remarks?: SortOrderInput | SortOrder
    processedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: DepositTransactionCountOrderByAggregateInput
    _avg?: DepositTransactionAvgOrderByAggregateInput
    _max?: DepositTransactionMaxOrderByAggregateInput
    _min?: DepositTransactionMinOrderByAggregateInput
    _sum?: DepositTransactionSumOrderByAggregateInput
  }

  export type DepositTransactionScalarWhereWithAggregatesInput = {
    AND?: DepositTransactionScalarWhereWithAggregatesInput | DepositTransactionScalarWhereWithAggregatesInput[]
    OR?: DepositTransactionScalarWhereWithAggregatesInput[]
    NOT?: DepositTransactionScalarWhereWithAggregatesInput | DepositTransactionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DepositTransaction"> | string
    tenantId?: StringWithAggregatesFilter<"DepositTransaction"> | string
    depositId?: StringWithAggregatesFilter<"DepositTransaction"> | string
    type?: EnumDepositTxTypeWithAggregatesFilter<"DepositTransaction"> | $Enums.DepositTxType
    amount?: DecimalWithAggregatesFilter<"DepositTransaction"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableWithAggregatesFilter<"DepositTransaction"> | string | null
    processedBy?: StringNullableWithAggregatesFilter<"DepositTransaction"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"DepositTransaction"> | Date | string
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    tenantId?: StringFilter<"AuditLog"> | string
    actorId?: StringNullableFilter<"AuditLog"> | string | null
    action?: StringFilter<"AuditLog"> | string
    entity?: StringFilter<"AuditLog"> | string
    entityId?: StringNullableFilter<"AuditLog"> | string | null
    metadata?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type AuditLogOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    actorId?: SortOrderInput | SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    tenantId?: StringFilter<"AuditLog"> | string
    actorId?: StringNullableFilter<"AuditLog"> | string | null
    action?: StringFilter<"AuditLog"> | string
    entity?: StringFilter<"AuditLog"> | string
    entityId?: StringNullableFilter<"AuditLog"> | string | null
    metadata?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }, "id">

  export type AuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    actorId?: SortOrderInput | SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AuditLog"> | string
    tenantId?: StringWithAggregatesFilter<"AuditLog"> | string
    actorId?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    entity?: StringWithAggregatesFilter<"AuditLog"> | string
    entityId?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"AuditLog">
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type RentTypeCreateInput = {
    id?: string
    tenantId: string
    name: string
    billingFrequency?: string
    description?: string | null
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RentTypeUncheckedCreateInput = {
    id?: string
    tenantId: string
    name: string
    billingFrequency?: string
    description?: string | null
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RentTypeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    billingFrequency?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RentTypeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    billingFrequency?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RentTypeCreateManyInput = {
    id?: string
    tenantId: string
    name: string
    billingFrequency?: string
    description?: string | null
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RentTypeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    billingFrequency?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RentTypeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    billingFrequency?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentModeCreateInput = {
    id?: string
    tenantId: string
    propertyId?: string | null
    propertyName?: string | null
    provider?: string
    name: string
    upiId?: string | null
    merchantName?: string | null
    razorpayKeyId?: string | null
    razorpayKeySecret?: string | null
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentModeUncheckedCreateInput = {
    id?: string
    tenantId: string
    propertyId?: string | null
    propertyName?: string | null
    provider?: string
    name: string
    upiId?: string | null
    merchantName?: string | null
    razorpayKeyId?: string | null
    razorpayKeySecret?: string | null
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentModeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    upiId?: NullableStringFieldUpdateOperationsInput | string | null
    merchantName?: NullableStringFieldUpdateOperationsInput | string | null
    razorpayKeyId?: NullableStringFieldUpdateOperationsInput | string | null
    razorpayKeySecret?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentModeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    upiId?: NullableStringFieldUpdateOperationsInput | string | null
    merchantName?: NullableStringFieldUpdateOperationsInput | string | null
    razorpayKeyId?: NullableStringFieldUpdateOperationsInput | string | null
    razorpayKeySecret?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentModeCreateManyInput = {
    id?: string
    tenantId: string
    propertyId?: string | null
    propertyName?: string | null
    provider?: string
    name: string
    upiId?: string | null
    merchantName?: string | null
    razorpayKeyId?: string | null
    razorpayKeySecret?: string | null
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentModeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    upiId?: NullableStringFieldUpdateOperationsInput | string | null
    merchantName?: NullableStringFieldUpdateOperationsInput | string | null
    razorpayKeyId?: NullableStringFieldUpdateOperationsInput | string | null
    razorpayKeySecret?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentModeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    upiId?: NullableStringFieldUpdateOperationsInput | string | null
    merchantName?: NullableStringFieldUpdateOperationsInput | string | null
    razorpayKeyId?: NullableStringFieldUpdateOperationsInput | string | null
    razorpayKeySecret?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RentConfigurationCreateInput = {
    id?: string
    tenantId: string
    propertyId: string
    roomTypeId: string
    roomTypeName?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    billingDay?: number
    dueDay?: number
    lateFee?: Decimal | DecimalJsLike | number | string
    effectiveFrom?: Date | string
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RentConfigurationUncheckedCreateInput = {
    id?: string
    tenantId: string
    propertyId: string
    roomTypeId: string
    roomTypeName?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    billingDay?: number
    dueDay?: number
    lateFee?: Decimal | DecimalJsLike | number | string
    effectiveFrom?: Date | string
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RentConfigurationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    roomTypeId?: StringFieldUpdateOperationsInput | string
    roomTypeName?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    billingDay?: IntFieldUpdateOperationsInput | number
    dueDay?: IntFieldUpdateOperationsInput | number
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RentConfigurationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    roomTypeId?: StringFieldUpdateOperationsInput | string
    roomTypeName?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    billingDay?: IntFieldUpdateOperationsInput | number
    dueDay?: IntFieldUpdateOperationsInput | number
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RentConfigurationCreateManyInput = {
    id?: string
    tenantId: string
    propertyId: string
    roomTypeId: string
    roomTypeName?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    billingDay?: number
    dueDay?: number
    lateFee?: Decimal | DecimalJsLike | number | string
    effectiveFrom?: Date | string
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RentConfigurationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    roomTypeId?: StringFieldUpdateOperationsInput | string
    roomTypeName?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    billingDay?: IntFieldUpdateOperationsInput | number
    dueDay?: IntFieldUpdateOperationsInput | number
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RentConfigurationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    roomTypeId?: StringFieldUpdateOperationsInput | string
    roomTypeName?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    billingDay?: IntFieldUpdateOperationsInput | number
    dueDay?: IntFieldUpdateOperationsInput | number
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentRentAssignmentCreateInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    roomId?: string | null
    roomNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    rentStartDate?: Date | string
    billingCycle?: string
    dueDay?: number
    discount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    history?: ResidentRentHistoryCreateNestedManyWithoutAssignmentInput
  }

  export type ResidentRentAssignmentUncheckedCreateInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    roomId?: string | null
    roomNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    rentStartDate?: Date | string
    billingCycle?: string
    dueDay?: number
    discount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    history?: ResidentRentHistoryUncheckedCreateNestedManyWithoutAssignmentInput
  }

  export type ResidentRentAssignmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rentStartDate?: DateTimeFieldUpdateOperationsInput | Date | string
    billingCycle?: StringFieldUpdateOperationsInput | string
    dueDay?: IntFieldUpdateOperationsInput | number
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    history?: ResidentRentHistoryUpdateManyWithoutAssignmentNestedInput
  }

  export type ResidentRentAssignmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rentStartDate?: DateTimeFieldUpdateOperationsInput | Date | string
    billingCycle?: StringFieldUpdateOperationsInput | string
    dueDay?: IntFieldUpdateOperationsInput | number
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    history?: ResidentRentHistoryUncheckedUpdateManyWithoutAssignmentNestedInput
  }

  export type ResidentRentAssignmentCreateManyInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    roomId?: string | null
    roomNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    rentStartDate?: Date | string
    billingCycle?: string
    dueDay?: number
    discount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResidentRentAssignmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rentStartDate?: DateTimeFieldUpdateOperationsInput | Date | string
    billingCycle?: StringFieldUpdateOperationsInput | string
    dueDay?: IntFieldUpdateOperationsInput | number
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentRentAssignmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rentStartDate?: DateTimeFieldUpdateOperationsInput | Date | string
    billingCycle?: StringFieldUpdateOperationsInput | string
    dueDay?: IntFieldUpdateOperationsInput | number
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentRentHistoryCreateInput = {
    id?: string
    tenantId: string
    residentId: string
    previousRent: Decimal | DecimalJsLike | number | string
    newRent: Decimal | DecimalJsLike | number | string
    reason?: string | null
    effectiveDate?: Date | string
    changedBy?: string | null
    createdAt?: Date | string
    assignment: ResidentRentAssignmentCreateNestedOneWithoutHistoryInput
  }

  export type ResidentRentHistoryUncheckedCreateInput = {
    id?: string
    tenantId: string
    residentId: string
    assignmentId: string
    previousRent: Decimal | DecimalJsLike | number | string
    newRent: Decimal | DecimalJsLike | number | string
    reason?: string | null
    effectiveDate?: Date | string
    changedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentRentHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    previousRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveDate?: DateTimeFieldUpdateOperationsInput | Date | string
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignment?: ResidentRentAssignmentUpdateOneRequiredWithoutHistoryNestedInput
  }

  export type ResidentRentHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    assignmentId?: StringFieldUpdateOperationsInput | string
    previousRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveDate?: DateTimeFieldUpdateOperationsInput | Date | string
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentRentHistoryCreateManyInput = {
    id?: string
    tenantId: string
    residentId: string
    assignmentId: string
    previousRent: Decimal | DecimalJsLike | number | string
    newRent: Decimal | DecimalJsLike | number | string
    reason?: string | null
    effectiveDate?: Date | string
    changedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentRentHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    previousRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveDate?: DateTimeFieldUpdateOperationsInput | Date | string
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentRentHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    assignmentId?: StringFieldUpdateOperationsInput | string
    previousRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveDate?: DateTimeFieldUpdateOperationsInput | Date | string
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InvoiceCreateInput = {
    id?: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName?: string | null
    roomNumber?: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal | DecimalJsLike | number | string
    additionalCharges?: Decimal | DecimalJsLike | number | string
    discount?: Decimal | DecimalJsLike | number | string
    lateFee?: Decimal | DecimalJsLike | number | string
    totalAmount: Decimal | DecimalJsLike | number | string
    paidAmount?: Decimal | DecimalJsLike | number | string
    outstandingAmount: Decimal | DecimalJsLike | number | string
    invoiceDate?: Date | string
    dueDate: Date | string
    notes?: string | null
    status?: $Enums.InvoiceStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    items?: InvoiceItemCreateNestedManyWithoutInvoiceInput
    payments?: PaymentCreateNestedManyWithoutInvoiceInput
    paymentAllocations?: PaymentAllocationCreateNestedManyWithoutInvoiceInput
  }

  export type InvoiceUncheckedCreateInput = {
    id?: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName?: string | null
    roomNumber?: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal | DecimalJsLike | number | string
    additionalCharges?: Decimal | DecimalJsLike | number | string
    discount?: Decimal | DecimalJsLike | number | string
    lateFee?: Decimal | DecimalJsLike | number | string
    totalAmount: Decimal | DecimalJsLike | number | string
    paidAmount?: Decimal | DecimalJsLike | number | string
    outstandingAmount: Decimal | DecimalJsLike | number | string
    invoiceDate?: Date | string
    dueDate: Date | string
    notes?: string | null
    status?: $Enums.InvoiceStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    items?: InvoiceItemUncheckedCreateNestedManyWithoutInvoiceInput
    payments?: PaymentUncheckedCreateNestedManyWithoutInvoiceInput
    paymentAllocations?: PaymentAllocationUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type InvoiceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    items?: InvoiceItemUpdateManyWithoutInvoiceNestedInput
    payments?: PaymentUpdateManyWithoutInvoiceNestedInput
    paymentAllocations?: PaymentAllocationUpdateManyWithoutInvoiceNestedInput
  }

  export type InvoiceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    items?: InvoiceItemUncheckedUpdateManyWithoutInvoiceNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutInvoiceNestedInput
    paymentAllocations?: PaymentAllocationUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type InvoiceCreateManyInput = {
    id?: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName?: string | null
    roomNumber?: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal | DecimalJsLike | number | string
    additionalCharges?: Decimal | DecimalJsLike | number | string
    discount?: Decimal | DecimalJsLike | number | string
    lateFee?: Decimal | DecimalJsLike | number | string
    totalAmount: Decimal | DecimalJsLike | number | string
    paidAmount?: Decimal | DecimalJsLike | number | string
    outstandingAmount: Decimal | DecimalJsLike | number | string
    invoiceDate?: Date | string
    dueDate: Date | string
    notes?: string | null
    status?: $Enums.InvoiceStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
  }

  export type InvoiceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InvoiceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InvoiceItemCreateInput = {
    id?: string
    description: string
    amount: Decimal | DecimalJsLike | number | string
    invoice: InvoiceCreateNestedOneWithoutItemsInput
  }

  export type InvoiceItemUncheckedCreateInput = {
    id?: string
    invoiceId: string
    description: string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type InvoiceItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoice?: InvoiceUpdateOneRequiredWithoutItemsNestedInput
  }

  export type InvoiceItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type InvoiceItemCreateManyInput = {
    id?: string
    invoiceId: string
    description: string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type InvoiceItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type InvoiceItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type PaymentCreateInput = {
    id?: string
    tenantId: string
    paymentRef: string
    idempotencyKey?: string | null
    residentId: string
    residentName?: string | null
    paymentDate?: Date | string
    amount: Decimal | DecimalJsLike | number | string
    paymentMode: string
    transactionRef?: string | null
    remarks?: string | null
    receivedBy?: string | null
    createdAt?: Date | string
    invoice: InvoiceCreateNestedOneWithoutPaymentsInput
    allocations?: PaymentAllocationCreateNestedManyWithoutPaymentInput
  }

  export type PaymentUncheckedCreateInput = {
    id?: string
    tenantId: string
    paymentRef: string
    idempotencyKey?: string | null
    residentId: string
    residentName?: string | null
    invoiceId: string
    paymentDate?: Date | string
    amount: Decimal | DecimalJsLike | number | string
    paymentMode: string
    transactionRef?: string | null
    remarks?: string | null
    receivedBy?: string | null
    createdAt?: Date | string
    allocations?: PaymentAllocationUncheckedCreateNestedManyWithoutPaymentInput
  }

  export type PaymentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    paymentRef?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFieldUpdateOperationsInput | string
    transactionRef?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice?: InvoiceUpdateOneRequiredWithoutPaymentsNestedInput
    allocations?: PaymentAllocationUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    paymentRef?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceId?: StringFieldUpdateOperationsInput | string
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFieldUpdateOperationsInput | string
    transactionRef?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    allocations?: PaymentAllocationUncheckedUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentCreateManyInput = {
    id?: string
    tenantId: string
    paymentRef: string
    idempotencyKey?: string | null
    residentId: string
    residentName?: string | null
    invoiceId: string
    paymentDate?: Date | string
    amount: Decimal | DecimalJsLike | number | string
    paymentMode: string
    transactionRef?: string | null
    remarks?: string | null
    receivedBy?: string | null
    createdAt?: Date | string
  }

  export type PaymentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    paymentRef?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFieldUpdateOperationsInput | string
    transactionRef?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    paymentRef?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceId?: StringFieldUpdateOperationsInput | string
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFieldUpdateOperationsInput | string
    transactionRef?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAllocationCreateInput = {
    id?: string
    amount: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    payment: PaymentCreateNestedOneWithoutAllocationsInput
    invoice: InvoiceCreateNestedOneWithoutPaymentAllocationsInput
  }

  export type PaymentAllocationUncheckedCreateInput = {
    id?: string
    paymentId: string
    invoiceId: string
    amount: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type PaymentAllocationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payment?: PaymentUpdateOneRequiredWithoutAllocationsNestedInput
    invoice?: InvoiceUpdateOneRequiredWithoutPaymentAllocationsNestedInput
  }

  export type PaymentAllocationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAllocationCreateManyInput = {
    id?: string
    paymentId: string
    invoiceId: string
    amount: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type PaymentAllocationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAllocationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SecurityDepositCreateInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    requiredAmount: Decimal | DecimalJsLike | number | string
    collectedAmount?: Decimal | DecimalJsLike | number | string
    deductedAmount?: Decimal | DecimalJsLike | number | string
    refundedAmount?: Decimal | DecimalJsLike | number | string
    collectionDate?: Date | string | null
    refundDate?: Date | string | null
    status?: $Enums.DepositStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: DepositTransactionCreateNestedManyWithoutDepositInput
  }

  export type SecurityDepositUncheckedCreateInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    requiredAmount: Decimal | DecimalJsLike | number | string
    collectedAmount?: Decimal | DecimalJsLike | number | string
    deductedAmount?: Decimal | DecimalJsLike | number | string
    refundedAmount?: Decimal | DecimalJsLike | number | string
    collectionDate?: Date | string | null
    refundDate?: Date | string | null
    status?: $Enums.DepositStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: DepositTransactionUncheckedCreateNestedManyWithoutDepositInput
  }

  export type SecurityDepositUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    requiredAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refundDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumDepositStatusFieldUpdateOperationsInput | $Enums.DepositStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: DepositTransactionUpdateManyWithoutDepositNestedInput
  }

  export type SecurityDepositUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    requiredAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refundDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumDepositStatusFieldUpdateOperationsInput | $Enums.DepositStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: DepositTransactionUncheckedUpdateManyWithoutDepositNestedInput
  }

  export type SecurityDepositCreateManyInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    requiredAmount: Decimal | DecimalJsLike | number | string
    collectedAmount?: Decimal | DecimalJsLike | number | string
    deductedAmount?: Decimal | DecimalJsLike | number | string
    refundedAmount?: Decimal | DecimalJsLike | number | string
    collectionDate?: Date | string | null
    refundDate?: Date | string | null
    status?: $Enums.DepositStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SecurityDepositUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    requiredAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refundDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumDepositStatusFieldUpdateOperationsInput | $Enums.DepositStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SecurityDepositUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    requiredAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refundDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumDepositStatusFieldUpdateOperationsInput | $Enums.DepositStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepositTransactionCreateInput = {
    id?: string
    tenantId: string
    type: $Enums.DepositTxType
    amount: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
    deposit: SecurityDepositCreateNestedOneWithoutTransactionsInput
  }

  export type DepositTransactionUncheckedCreateInput = {
    id?: string
    tenantId: string
    depositId: string
    type: $Enums.DepositTxType
    amount: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type DepositTransactionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    type?: EnumDepositTxTypeFieldUpdateOperationsInput | $Enums.DepositTxType
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deposit?: SecurityDepositUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type DepositTransactionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    depositId?: StringFieldUpdateOperationsInput | string
    type?: EnumDepositTxTypeFieldUpdateOperationsInput | $Enums.DepositTxType
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepositTransactionCreateManyInput = {
    id?: string
    tenantId: string
    depositId: string
    type: $Enums.DepositTxType
    amount: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type DepositTransactionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    type?: EnumDepositTxTypeFieldUpdateOperationsInput | $Enums.DepositTxType
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepositTransactionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    depositId?: StringFieldUpdateOperationsInput | string
    type?: EnumDepositTxTypeFieldUpdateOperationsInput | $Enums.DepositTxType
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateInput = {
    id?: string
    tenantId: string
    actorId?: string | null
    action: string
    entity: string
    entityId?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUncheckedCreateInput = {
    id?: string
    tenantId: string
    actorId?: string | null
    action: string
    entity: string
    entityId?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    id?: string
    tenantId: string
    actorId?: string | null
    action: string
    entity: string
    entityId?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumMasterStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MasterStatus | EnumMasterStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MasterStatus[] | ListEnumMasterStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MasterStatus[] | ListEnumMasterStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMasterStatusFilter<$PrismaModel> | $Enums.MasterStatus
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type RentTypeTenantIdNameCompoundUniqueInput = {
    tenantId: string
    name: string
  }

  export type RentTypeCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    name?: SortOrder
    billingFrequency?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RentTypeMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    name?: SortOrder
    billingFrequency?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RentTypeMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    name?: SortOrder
    billingFrequency?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumMasterStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MasterStatus | EnumMasterStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MasterStatus[] | ListEnumMasterStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MasterStatus[] | ListEnumMasterStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMasterStatusWithAggregatesFilter<$PrismaModel> | $Enums.MasterStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMasterStatusFilter<$PrismaModel>
    _max?: NestedEnumMasterStatusFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type PaymentModeTenantIdPropertyIdProviderCompoundUniqueInput = {
    tenantId: string
    propertyId: string
    provider: string
  }

  export type PaymentModeCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrder
    provider?: SortOrder
    name?: SortOrder
    upiId?: SortOrder
    merchantName?: SortOrder
    razorpayKeyId?: SortOrder
    razorpayKeySecret?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PaymentModeMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrder
    provider?: SortOrder
    name?: SortOrder
    upiId?: SortOrder
    merchantName?: SortOrder
    razorpayKeyId?: SortOrder
    razorpayKeySecret?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PaymentModeMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrder
    provider?: SortOrder
    name?: SortOrder
    upiId?: SortOrder
    merchantName?: SortOrder
    razorpayKeyId?: SortOrder
    razorpayKeySecret?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type RentConfigurationCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrder
    roomTypeId?: SortOrder
    roomTypeName?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    billingDay?: SortOrder
    dueDay?: SortOrder
    lateFee?: SortOrder
    effectiveFrom?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RentConfigurationAvgOrderByAggregateInput = {
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    billingDay?: SortOrder
    dueDay?: SortOrder
    lateFee?: SortOrder
  }

  export type RentConfigurationMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrder
    roomTypeId?: SortOrder
    roomTypeName?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    billingDay?: SortOrder
    dueDay?: SortOrder
    lateFee?: SortOrder
    effectiveFrom?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RentConfigurationMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    propertyId?: SortOrder
    roomTypeId?: SortOrder
    roomTypeName?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    billingDay?: SortOrder
    dueDay?: SortOrder
    lateFee?: SortOrder
    effectiveFrom?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RentConfigurationSumOrderByAggregateInput = {
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    billingDay?: SortOrder
    dueDay?: SortOrder
    lateFee?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type ResidentRentHistoryListRelationFilter = {
    every?: ResidentRentHistoryWhereInput
    some?: ResidentRentHistoryWhereInput
    none?: ResidentRentHistoryWhereInput
  }

  export type ResidentRentHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ResidentRentAssignmentTenantIdResidentIdCompoundUniqueInput = {
    tenantId: string
    residentId: string
  }

  export type ResidentRentAssignmentCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    propertyId?: SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    rentStartDate?: SortOrder
    billingCycle?: SortOrder
    dueDay?: SortOrder
    discount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResidentRentAssignmentAvgOrderByAggregateInput = {
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    dueDay?: SortOrder
    discount?: SortOrder
  }

  export type ResidentRentAssignmentMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    propertyId?: SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    rentStartDate?: SortOrder
    billingCycle?: SortOrder
    dueDay?: SortOrder
    discount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResidentRentAssignmentMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    propertyId?: SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    rentStartDate?: SortOrder
    billingCycle?: SortOrder
    dueDay?: SortOrder
    discount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResidentRentAssignmentSumOrderByAggregateInput = {
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    dueDay?: SortOrder
    discount?: SortOrder
  }

  export type ResidentRentAssignmentScalarRelationFilter = {
    is?: ResidentRentAssignmentWhereInput
    isNot?: ResidentRentAssignmentWhereInput
  }

  export type ResidentRentHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    assignmentId?: SortOrder
    previousRent?: SortOrder
    newRent?: SortOrder
    reason?: SortOrder
    effectiveDate?: SortOrder
    changedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ResidentRentHistoryAvgOrderByAggregateInput = {
    previousRent?: SortOrder
    newRent?: SortOrder
  }

  export type ResidentRentHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    assignmentId?: SortOrder
    previousRent?: SortOrder
    newRent?: SortOrder
    reason?: SortOrder
    effectiveDate?: SortOrder
    changedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ResidentRentHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    assignmentId?: SortOrder
    previousRent?: SortOrder
    newRent?: SortOrder
    reason?: SortOrder
    effectiveDate?: SortOrder
    changedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ResidentRentHistorySumOrderByAggregateInput = {
    previousRent?: SortOrder
    newRent?: SortOrder
  }

  export type EnumInvoiceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | EnumInvoiceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInvoiceStatusFilter<$PrismaModel> | $Enums.InvoiceStatus
  }

  export type InvoiceItemListRelationFilter = {
    every?: InvoiceItemWhereInput
    some?: InvoiceItemWhereInput
    none?: InvoiceItemWhereInput
  }

  export type PaymentListRelationFilter = {
    every?: PaymentWhereInput
    some?: PaymentWhereInput
    none?: PaymentWhereInput
  }

  export type PaymentAllocationListRelationFilter = {
    every?: PaymentAllocationWhereInput
    some?: PaymentAllocationWhereInput
    none?: PaymentAllocationWhereInput
  }

  export type InvoiceItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PaymentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PaymentAllocationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InvoiceTenantIdInvoiceNumberCompoundUniqueInput = {
    tenantId: string
    invoiceNumber: string
  }

  export type InvoiceTenantIdResidentIdBillingMonthBillingYearCompoundUniqueInput = {
    tenantId: string
    residentId: string
    billingMonth: number
    billingYear: number
  }

  export type InvoiceCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    invoiceNumber?: SortOrder
    propertyId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    roomNumber?: SortOrder
    billingMonth?: SortOrder
    billingYear?: SortOrder
    baseRent?: SortOrder
    additionalCharges?: SortOrder
    discount?: SortOrder
    lateFee?: SortOrder
    totalAmount?: SortOrder
    paidAmount?: SortOrder
    outstandingAmount?: SortOrder
    invoiceDate?: SortOrder
    dueDate?: SortOrder
    notes?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrder
  }

  export type InvoiceAvgOrderByAggregateInput = {
    billingMonth?: SortOrder
    billingYear?: SortOrder
    baseRent?: SortOrder
    additionalCharges?: SortOrder
    discount?: SortOrder
    lateFee?: SortOrder
    totalAmount?: SortOrder
    paidAmount?: SortOrder
    outstandingAmount?: SortOrder
  }

  export type InvoiceMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    invoiceNumber?: SortOrder
    propertyId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    roomNumber?: SortOrder
    billingMonth?: SortOrder
    billingYear?: SortOrder
    baseRent?: SortOrder
    additionalCharges?: SortOrder
    discount?: SortOrder
    lateFee?: SortOrder
    totalAmount?: SortOrder
    paidAmount?: SortOrder
    outstandingAmount?: SortOrder
    invoiceDate?: SortOrder
    dueDate?: SortOrder
    notes?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrder
  }

  export type InvoiceMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    invoiceNumber?: SortOrder
    propertyId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    roomNumber?: SortOrder
    billingMonth?: SortOrder
    billingYear?: SortOrder
    baseRent?: SortOrder
    additionalCharges?: SortOrder
    discount?: SortOrder
    lateFee?: SortOrder
    totalAmount?: SortOrder
    paidAmount?: SortOrder
    outstandingAmount?: SortOrder
    invoiceDate?: SortOrder
    dueDate?: SortOrder
    notes?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrder
  }

  export type InvoiceSumOrderByAggregateInput = {
    billingMonth?: SortOrder
    billingYear?: SortOrder
    baseRent?: SortOrder
    additionalCharges?: SortOrder
    discount?: SortOrder
    lateFee?: SortOrder
    totalAmount?: SortOrder
    paidAmount?: SortOrder
    outstandingAmount?: SortOrder
  }

  export type EnumInvoiceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | EnumInvoiceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoiceStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInvoiceStatusFilter<$PrismaModel>
    _max?: NestedEnumInvoiceStatusFilter<$PrismaModel>
  }

  export type InvoiceScalarRelationFilter = {
    is?: InvoiceWhereInput
    isNot?: InvoiceWhereInput
  }

  export type InvoiceItemCountOrderByAggregateInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    description?: SortOrder
    amount?: SortOrder
  }

  export type InvoiceItemAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type InvoiceItemMaxOrderByAggregateInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    description?: SortOrder
    amount?: SortOrder
  }

  export type InvoiceItemMinOrderByAggregateInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    description?: SortOrder
    amount?: SortOrder
  }

  export type InvoiceItemSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type PaymentTenantIdPaymentRefCompoundUniqueInput = {
    tenantId: string
    paymentRef: string
  }

  export type PaymentTenantIdIdempotencyKeyCompoundUniqueInput = {
    tenantId: string
    idempotencyKey: string
  }

  export type PaymentCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    paymentRef?: SortOrder
    idempotencyKey?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    invoiceId?: SortOrder
    paymentDate?: SortOrder
    amount?: SortOrder
    paymentMode?: SortOrder
    transactionRef?: SortOrder
    remarks?: SortOrder
    receivedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type PaymentMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    paymentRef?: SortOrder
    idempotencyKey?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    invoiceId?: SortOrder
    paymentDate?: SortOrder
    amount?: SortOrder
    paymentMode?: SortOrder
    transactionRef?: SortOrder
    remarks?: SortOrder
    receivedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    paymentRef?: SortOrder
    idempotencyKey?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    invoiceId?: SortOrder
    paymentDate?: SortOrder
    amount?: SortOrder
    paymentMode?: SortOrder
    transactionRef?: SortOrder
    remarks?: SortOrder
    receivedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type PaymentScalarRelationFilter = {
    is?: PaymentWhereInput
    isNot?: PaymentWhereInput
  }

  export type PaymentAllocationCountOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    invoiceId?: SortOrder
    amount?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentAllocationAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type PaymentAllocationMaxOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    invoiceId?: SortOrder
    amount?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentAllocationMinOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    invoiceId?: SortOrder
    amount?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentAllocationSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumDepositStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DepositStatus | EnumDepositStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DepositStatus[] | ListEnumDepositStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DepositStatus[] | ListEnumDepositStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDepositStatusFilter<$PrismaModel> | $Enums.DepositStatus
  }

  export type DepositTransactionListRelationFilter = {
    every?: DepositTransactionWhereInput
    some?: DepositTransactionWhereInput
    none?: DepositTransactionWhereInput
  }

  export type DepositTransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SecurityDepositTenantIdResidentIdCompoundUniqueInput = {
    tenantId: string
    residentId: string
  }

  export type SecurityDepositCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    propertyId?: SortOrder
    requiredAmount?: SortOrder
    collectedAmount?: SortOrder
    deductedAmount?: SortOrder
    refundedAmount?: SortOrder
    collectionDate?: SortOrder
    refundDate?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SecurityDepositAvgOrderByAggregateInput = {
    requiredAmount?: SortOrder
    collectedAmount?: SortOrder
    deductedAmount?: SortOrder
    refundedAmount?: SortOrder
  }

  export type SecurityDepositMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    propertyId?: SortOrder
    requiredAmount?: SortOrder
    collectedAmount?: SortOrder
    deductedAmount?: SortOrder
    refundedAmount?: SortOrder
    collectionDate?: SortOrder
    refundDate?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SecurityDepositMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    residentName?: SortOrder
    propertyId?: SortOrder
    requiredAmount?: SortOrder
    collectedAmount?: SortOrder
    deductedAmount?: SortOrder
    refundedAmount?: SortOrder
    collectionDate?: SortOrder
    refundDate?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SecurityDepositSumOrderByAggregateInput = {
    requiredAmount?: SortOrder
    collectedAmount?: SortOrder
    deductedAmount?: SortOrder
    refundedAmount?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumDepositStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DepositStatus | EnumDepositStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DepositStatus[] | ListEnumDepositStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DepositStatus[] | ListEnumDepositStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDepositStatusWithAggregatesFilter<$PrismaModel> | $Enums.DepositStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDepositStatusFilter<$PrismaModel>
    _max?: NestedEnumDepositStatusFilter<$PrismaModel>
  }

  export type EnumDepositTxTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DepositTxType | EnumDepositTxTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DepositTxType[] | ListEnumDepositTxTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DepositTxType[] | ListEnumDepositTxTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDepositTxTypeFilter<$PrismaModel> | $Enums.DepositTxType
  }

  export type SecurityDepositScalarRelationFilter = {
    is?: SecurityDepositWhereInput
    isNot?: SecurityDepositWhereInput
  }

  export type DepositTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    depositId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    remarks?: SortOrder
    processedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type DepositTransactionAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type DepositTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    depositId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    remarks?: SortOrder
    processedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type DepositTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    depositId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    remarks?: SortOrder
    processedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type DepositTransactionSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type EnumDepositTxTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DepositTxType | EnumDepositTxTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DepositTxType[] | ListEnumDepositTxTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DepositTxType[] | ListEnumDepositTxTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDepositTxTypeWithAggregatesFilter<$PrismaModel> | $Enums.DepositTxType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDepositTxTypeFilter<$PrismaModel>
    _max?: NestedEnumDepositTxTypeFilter<$PrismaModel>
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type AuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumMasterStatusFieldUpdateOperationsInput = {
    set?: $Enums.MasterStatus
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ResidentRentHistoryCreateNestedManyWithoutAssignmentInput = {
    create?: XOR<ResidentRentHistoryCreateWithoutAssignmentInput, ResidentRentHistoryUncheckedCreateWithoutAssignmentInput> | ResidentRentHistoryCreateWithoutAssignmentInput[] | ResidentRentHistoryUncheckedCreateWithoutAssignmentInput[]
    connectOrCreate?: ResidentRentHistoryCreateOrConnectWithoutAssignmentInput | ResidentRentHistoryCreateOrConnectWithoutAssignmentInput[]
    createMany?: ResidentRentHistoryCreateManyAssignmentInputEnvelope
    connect?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
  }

  export type ResidentRentHistoryUncheckedCreateNestedManyWithoutAssignmentInput = {
    create?: XOR<ResidentRentHistoryCreateWithoutAssignmentInput, ResidentRentHistoryUncheckedCreateWithoutAssignmentInput> | ResidentRentHistoryCreateWithoutAssignmentInput[] | ResidentRentHistoryUncheckedCreateWithoutAssignmentInput[]
    connectOrCreate?: ResidentRentHistoryCreateOrConnectWithoutAssignmentInput | ResidentRentHistoryCreateOrConnectWithoutAssignmentInput[]
    createMany?: ResidentRentHistoryCreateManyAssignmentInputEnvelope
    connect?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
  }

  export type ResidentRentHistoryUpdateManyWithoutAssignmentNestedInput = {
    create?: XOR<ResidentRentHistoryCreateWithoutAssignmentInput, ResidentRentHistoryUncheckedCreateWithoutAssignmentInput> | ResidentRentHistoryCreateWithoutAssignmentInput[] | ResidentRentHistoryUncheckedCreateWithoutAssignmentInput[]
    connectOrCreate?: ResidentRentHistoryCreateOrConnectWithoutAssignmentInput | ResidentRentHistoryCreateOrConnectWithoutAssignmentInput[]
    upsert?: ResidentRentHistoryUpsertWithWhereUniqueWithoutAssignmentInput | ResidentRentHistoryUpsertWithWhereUniqueWithoutAssignmentInput[]
    createMany?: ResidentRentHistoryCreateManyAssignmentInputEnvelope
    set?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
    disconnect?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
    delete?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
    connect?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
    update?: ResidentRentHistoryUpdateWithWhereUniqueWithoutAssignmentInput | ResidentRentHistoryUpdateWithWhereUniqueWithoutAssignmentInput[]
    updateMany?: ResidentRentHistoryUpdateManyWithWhereWithoutAssignmentInput | ResidentRentHistoryUpdateManyWithWhereWithoutAssignmentInput[]
    deleteMany?: ResidentRentHistoryScalarWhereInput | ResidentRentHistoryScalarWhereInput[]
  }

  export type ResidentRentHistoryUncheckedUpdateManyWithoutAssignmentNestedInput = {
    create?: XOR<ResidentRentHistoryCreateWithoutAssignmentInput, ResidentRentHistoryUncheckedCreateWithoutAssignmentInput> | ResidentRentHistoryCreateWithoutAssignmentInput[] | ResidentRentHistoryUncheckedCreateWithoutAssignmentInput[]
    connectOrCreate?: ResidentRentHistoryCreateOrConnectWithoutAssignmentInput | ResidentRentHistoryCreateOrConnectWithoutAssignmentInput[]
    upsert?: ResidentRentHistoryUpsertWithWhereUniqueWithoutAssignmentInput | ResidentRentHistoryUpsertWithWhereUniqueWithoutAssignmentInput[]
    createMany?: ResidentRentHistoryCreateManyAssignmentInputEnvelope
    set?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
    disconnect?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
    delete?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
    connect?: ResidentRentHistoryWhereUniqueInput | ResidentRentHistoryWhereUniqueInput[]
    update?: ResidentRentHistoryUpdateWithWhereUniqueWithoutAssignmentInput | ResidentRentHistoryUpdateWithWhereUniqueWithoutAssignmentInput[]
    updateMany?: ResidentRentHistoryUpdateManyWithWhereWithoutAssignmentInput | ResidentRentHistoryUpdateManyWithWhereWithoutAssignmentInput[]
    deleteMany?: ResidentRentHistoryScalarWhereInput | ResidentRentHistoryScalarWhereInput[]
  }

  export type ResidentRentAssignmentCreateNestedOneWithoutHistoryInput = {
    create?: XOR<ResidentRentAssignmentCreateWithoutHistoryInput, ResidentRentAssignmentUncheckedCreateWithoutHistoryInput>
    connectOrCreate?: ResidentRentAssignmentCreateOrConnectWithoutHistoryInput
    connect?: ResidentRentAssignmentWhereUniqueInput
  }

  export type ResidentRentAssignmentUpdateOneRequiredWithoutHistoryNestedInput = {
    create?: XOR<ResidentRentAssignmentCreateWithoutHistoryInput, ResidentRentAssignmentUncheckedCreateWithoutHistoryInput>
    connectOrCreate?: ResidentRentAssignmentCreateOrConnectWithoutHistoryInput
    upsert?: ResidentRentAssignmentUpsertWithoutHistoryInput
    connect?: ResidentRentAssignmentWhereUniqueInput
    update?: XOR<XOR<ResidentRentAssignmentUpdateToOneWithWhereWithoutHistoryInput, ResidentRentAssignmentUpdateWithoutHistoryInput>, ResidentRentAssignmentUncheckedUpdateWithoutHistoryInput>
  }

  export type InvoiceItemCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<InvoiceItemCreateWithoutInvoiceInput, InvoiceItemUncheckedCreateWithoutInvoiceInput> | InvoiceItemCreateWithoutInvoiceInput[] | InvoiceItemUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: InvoiceItemCreateOrConnectWithoutInvoiceInput | InvoiceItemCreateOrConnectWithoutInvoiceInput[]
    createMany?: InvoiceItemCreateManyInvoiceInputEnvelope
    connect?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
  }

  export type PaymentCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<PaymentCreateWithoutInvoiceInput, PaymentUncheckedCreateWithoutInvoiceInput> | PaymentCreateWithoutInvoiceInput[] | PaymentUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutInvoiceInput | PaymentCreateOrConnectWithoutInvoiceInput[]
    createMany?: PaymentCreateManyInvoiceInputEnvelope
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
  }

  export type PaymentAllocationCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<PaymentAllocationCreateWithoutInvoiceInput, PaymentAllocationUncheckedCreateWithoutInvoiceInput> | PaymentAllocationCreateWithoutInvoiceInput[] | PaymentAllocationUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: PaymentAllocationCreateOrConnectWithoutInvoiceInput | PaymentAllocationCreateOrConnectWithoutInvoiceInput[]
    createMany?: PaymentAllocationCreateManyInvoiceInputEnvelope
    connect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
  }

  export type InvoiceItemUncheckedCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<InvoiceItemCreateWithoutInvoiceInput, InvoiceItemUncheckedCreateWithoutInvoiceInput> | InvoiceItemCreateWithoutInvoiceInput[] | InvoiceItemUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: InvoiceItemCreateOrConnectWithoutInvoiceInput | InvoiceItemCreateOrConnectWithoutInvoiceInput[]
    createMany?: InvoiceItemCreateManyInvoiceInputEnvelope
    connect?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
  }

  export type PaymentUncheckedCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<PaymentCreateWithoutInvoiceInput, PaymentUncheckedCreateWithoutInvoiceInput> | PaymentCreateWithoutInvoiceInput[] | PaymentUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutInvoiceInput | PaymentCreateOrConnectWithoutInvoiceInput[]
    createMany?: PaymentCreateManyInvoiceInputEnvelope
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
  }

  export type PaymentAllocationUncheckedCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<PaymentAllocationCreateWithoutInvoiceInput, PaymentAllocationUncheckedCreateWithoutInvoiceInput> | PaymentAllocationCreateWithoutInvoiceInput[] | PaymentAllocationUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: PaymentAllocationCreateOrConnectWithoutInvoiceInput | PaymentAllocationCreateOrConnectWithoutInvoiceInput[]
    createMany?: PaymentAllocationCreateManyInvoiceInputEnvelope
    connect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
  }

  export type EnumInvoiceStatusFieldUpdateOperationsInput = {
    set?: $Enums.InvoiceStatus
  }

  export type InvoiceItemUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<InvoiceItemCreateWithoutInvoiceInput, InvoiceItemUncheckedCreateWithoutInvoiceInput> | InvoiceItemCreateWithoutInvoiceInput[] | InvoiceItemUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: InvoiceItemCreateOrConnectWithoutInvoiceInput | InvoiceItemCreateOrConnectWithoutInvoiceInput[]
    upsert?: InvoiceItemUpsertWithWhereUniqueWithoutInvoiceInput | InvoiceItemUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: InvoiceItemCreateManyInvoiceInputEnvelope
    set?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
    disconnect?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
    delete?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
    connect?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
    update?: InvoiceItemUpdateWithWhereUniqueWithoutInvoiceInput | InvoiceItemUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: InvoiceItemUpdateManyWithWhereWithoutInvoiceInput | InvoiceItemUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: InvoiceItemScalarWhereInput | InvoiceItemScalarWhereInput[]
  }

  export type PaymentUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<PaymentCreateWithoutInvoiceInput, PaymentUncheckedCreateWithoutInvoiceInput> | PaymentCreateWithoutInvoiceInput[] | PaymentUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutInvoiceInput | PaymentCreateOrConnectWithoutInvoiceInput[]
    upsert?: PaymentUpsertWithWhereUniqueWithoutInvoiceInput | PaymentUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: PaymentCreateManyInvoiceInputEnvelope
    set?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    disconnect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    delete?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    update?: PaymentUpdateWithWhereUniqueWithoutInvoiceInput | PaymentUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: PaymentUpdateManyWithWhereWithoutInvoiceInput | PaymentUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
  }

  export type PaymentAllocationUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<PaymentAllocationCreateWithoutInvoiceInput, PaymentAllocationUncheckedCreateWithoutInvoiceInput> | PaymentAllocationCreateWithoutInvoiceInput[] | PaymentAllocationUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: PaymentAllocationCreateOrConnectWithoutInvoiceInput | PaymentAllocationCreateOrConnectWithoutInvoiceInput[]
    upsert?: PaymentAllocationUpsertWithWhereUniqueWithoutInvoiceInput | PaymentAllocationUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: PaymentAllocationCreateManyInvoiceInputEnvelope
    set?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    disconnect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    delete?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    connect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    update?: PaymentAllocationUpdateWithWhereUniqueWithoutInvoiceInput | PaymentAllocationUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: PaymentAllocationUpdateManyWithWhereWithoutInvoiceInput | PaymentAllocationUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: PaymentAllocationScalarWhereInput | PaymentAllocationScalarWhereInput[]
  }

  export type InvoiceItemUncheckedUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<InvoiceItemCreateWithoutInvoiceInput, InvoiceItemUncheckedCreateWithoutInvoiceInput> | InvoiceItemCreateWithoutInvoiceInput[] | InvoiceItemUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: InvoiceItemCreateOrConnectWithoutInvoiceInput | InvoiceItemCreateOrConnectWithoutInvoiceInput[]
    upsert?: InvoiceItemUpsertWithWhereUniqueWithoutInvoiceInput | InvoiceItemUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: InvoiceItemCreateManyInvoiceInputEnvelope
    set?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
    disconnect?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
    delete?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
    connect?: InvoiceItemWhereUniqueInput | InvoiceItemWhereUniqueInput[]
    update?: InvoiceItemUpdateWithWhereUniqueWithoutInvoiceInput | InvoiceItemUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: InvoiceItemUpdateManyWithWhereWithoutInvoiceInput | InvoiceItemUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: InvoiceItemScalarWhereInput | InvoiceItemScalarWhereInput[]
  }

  export type PaymentUncheckedUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<PaymentCreateWithoutInvoiceInput, PaymentUncheckedCreateWithoutInvoiceInput> | PaymentCreateWithoutInvoiceInput[] | PaymentUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutInvoiceInput | PaymentCreateOrConnectWithoutInvoiceInput[]
    upsert?: PaymentUpsertWithWhereUniqueWithoutInvoiceInput | PaymentUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: PaymentCreateManyInvoiceInputEnvelope
    set?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    disconnect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    delete?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    update?: PaymentUpdateWithWhereUniqueWithoutInvoiceInput | PaymentUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: PaymentUpdateManyWithWhereWithoutInvoiceInput | PaymentUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
  }

  export type PaymentAllocationUncheckedUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<PaymentAllocationCreateWithoutInvoiceInput, PaymentAllocationUncheckedCreateWithoutInvoiceInput> | PaymentAllocationCreateWithoutInvoiceInput[] | PaymentAllocationUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: PaymentAllocationCreateOrConnectWithoutInvoiceInput | PaymentAllocationCreateOrConnectWithoutInvoiceInput[]
    upsert?: PaymentAllocationUpsertWithWhereUniqueWithoutInvoiceInput | PaymentAllocationUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: PaymentAllocationCreateManyInvoiceInputEnvelope
    set?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    disconnect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    delete?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    connect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    update?: PaymentAllocationUpdateWithWhereUniqueWithoutInvoiceInput | PaymentAllocationUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: PaymentAllocationUpdateManyWithWhereWithoutInvoiceInput | PaymentAllocationUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: PaymentAllocationScalarWhereInput | PaymentAllocationScalarWhereInput[]
  }

  export type InvoiceCreateNestedOneWithoutItemsInput = {
    create?: XOR<InvoiceCreateWithoutItemsInput, InvoiceUncheckedCreateWithoutItemsInput>
    connectOrCreate?: InvoiceCreateOrConnectWithoutItemsInput
    connect?: InvoiceWhereUniqueInput
  }

  export type InvoiceUpdateOneRequiredWithoutItemsNestedInput = {
    create?: XOR<InvoiceCreateWithoutItemsInput, InvoiceUncheckedCreateWithoutItemsInput>
    connectOrCreate?: InvoiceCreateOrConnectWithoutItemsInput
    upsert?: InvoiceUpsertWithoutItemsInput
    connect?: InvoiceWhereUniqueInput
    update?: XOR<XOR<InvoiceUpdateToOneWithWhereWithoutItemsInput, InvoiceUpdateWithoutItemsInput>, InvoiceUncheckedUpdateWithoutItemsInput>
  }

  export type InvoiceCreateNestedOneWithoutPaymentsInput = {
    create?: XOR<InvoiceCreateWithoutPaymentsInput, InvoiceUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: InvoiceCreateOrConnectWithoutPaymentsInput
    connect?: InvoiceWhereUniqueInput
  }

  export type PaymentAllocationCreateNestedManyWithoutPaymentInput = {
    create?: XOR<PaymentAllocationCreateWithoutPaymentInput, PaymentAllocationUncheckedCreateWithoutPaymentInput> | PaymentAllocationCreateWithoutPaymentInput[] | PaymentAllocationUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentAllocationCreateOrConnectWithoutPaymentInput | PaymentAllocationCreateOrConnectWithoutPaymentInput[]
    createMany?: PaymentAllocationCreateManyPaymentInputEnvelope
    connect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
  }

  export type PaymentAllocationUncheckedCreateNestedManyWithoutPaymentInput = {
    create?: XOR<PaymentAllocationCreateWithoutPaymentInput, PaymentAllocationUncheckedCreateWithoutPaymentInput> | PaymentAllocationCreateWithoutPaymentInput[] | PaymentAllocationUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentAllocationCreateOrConnectWithoutPaymentInput | PaymentAllocationCreateOrConnectWithoutPaymentInput[]
    createMany?: PaymentAllocationCreateManyPaymentInputEnvelope
    connect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
  }

  export type InvoiceUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: XOR<InvoiceCreateWithoutPaymentsInput, InvoiceUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: InvoiceCreateOrConnectWithoutPaymentsInput
    upsert?: InvoiceUpsertWithoutPaymentsInput
    connect?: InvoiceWhereUniqueInput
    update?: XOR<XOR<InvoiceUpdateToOneWithWhereWithoutPaymentsInput, InvoiceUpdateWithoutPaymentsInput>, InvoiceUncheckedUpdateWithoutPaymentsInput>
  }

  export type PaymentAllocationUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<PaymentAllocationCreateWithoutPaymentInput, PaymentAllocationUncheckedCreateWithoutPaymentInput> | PaymentAllocationCreateWithoutPaymentInput[] | PaymentAllocationUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentAllocationCreateOrConnectWithoutPaymentInput | PaymentAllocationCreateOrConnectWithoutPaymentInput[]
    upsert?: PaymentAllocationUpsertWithWhereUniqueWithoutPaymentInput | PaymentAllocationUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: PaymentAllocationCreateManyPaymentInputEnvelope
    set?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    disconnect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    delete?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    connect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    update?: PaymentAllocationUpdateWithWhereUniqueWithoutPaymentInput | PaymentAllocationUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: PaymentAllocationUpdateManyWithWhereWithoutPaymentInput | PaymentAllocationUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: PaymentAllocationScalarWhereInput | PaymentAllocationScalarWhereInput[]
  }

  export type PaymentAllocationUncheckedUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<PaymentAllocationCreateWithoutPaymentInput, PaymentAllocationUncheckedCreateWithoutPaymentInput> | PaymentAllocationCreateWithoutPaymentInput[] | PaymentAllocationUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentAllocationCreateOrConnectWithoutPaymentInput | PaymentAllocationCreateOrConnectWithoutPaymentInput[]
    upsert?: PaymentAllocationUpsertWithWhereUniqueWithoutPaymentInput | PaymentAllocationUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: PaymentAllocationCreateManyPaymentInputEnvelope
    set?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    disconnect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    delete?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    connect?: PaymentAllocationWhereUniqueInput | PaymentAllocationWhereUniqueInput[]
    update?: PaymentAllocationUpdateWithWhereUniqueWithoutPaymentInput | PaymentAllocationUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: PaymentAllocationUpdateManyWithWhereWithoutPaymentInput | PaymentAllocationUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: PaymentAllocationScalarWhereInput | PaymentAllocationScalarWhereInput[]
  }

  export type PaymentCreateNestedOneWithoutAllocationsInput = {
    create?: XOR<PaymentCreateWithoutAllocationsInput, PaymentUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutAllocationsInput
    connect?: PaymentWhereUniqueInput
  }

  export type InvoiceCreateNestedOneWithoutPaymentAllocationsInput = {
    create?: XOR<InvoiceCreateWithoutPaymentAllocationsInput, InvoiceUncheckedCreateWithoutPaymentAllocationsInput>
    connectOrCreate?: InvoiceCreateOrConnectWithoutPaymentAllocationsInput
    connect?: InvoiceWhereUniqueInput
  }

  export type PaymentUpdateOneRequiredWithoutAllocationsNestedInput = {
    create?: XOR<PaymentCreateWithoutAllocationsInput, PaymentUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutAllocationsInput
    upsert?: PaymentUpsertWithoutAllocationsInput
    connect?: PaymentWhereUniqueInput
    update?: XOR<XOR<PaymentUpdateToOneWithWhereWithoutAllocationsInput, PaymentUpdateWithoutAllocationsInput>, PaymentUncheckedUpdateWithoutAllocationsInput>
  }

  export type InvoiceUpdateOneRequiredWithoutPaymentAllocationsNestedInput = {
    create?: XOR<InvoiceCreateWithoutPaymentAllocationsInput, InvoiceUncheckedCreateWithoutPaymentAllocationsInput>
    connectOrCreate?: InvoiceCreateOrConnectWithoutPaymentAllocationsInput
    upsert?: InvoiceUpsertWithoutPaymentAllocationsInput
    connect?: InvoiceWhereUniqueInput
    update?: XOR<XOR<InvoiceUpdateToOneWithWhereWithoutPaymentAllocationsInput, InvoiceUpdateWithoutPaymentAllocationsInput>, InvoiceUncheckedUpdateWithoutPaymentAllocationsInput>
  }

  export type DepositTransactionCreateNestedManyWithoutDepositInput = {
    create?: XOR<DepositTransactionCreateWithoutDepositInput, DepositTransactionUncheckedCreateWithoutDepositInput> | DepositTransactionCreateWithoutDepositInput[] | DepositTransactionUncheckedCreateWithoutDepositInput[]
    connectOrCreate?: DepositTransactionCreateOrConnectWithoutDepositInput | DepositTransactionCreateOrConnectWithoutDepositInput[]
    createMany?: DepositTransactionCreateManyDepositInputEnvelope
    connect?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
  }

  export type DepositTransactionUncheckedCreateNestedManyWithoutDepositInput = {
    create?: XOR<DepositTransactionCreateWithoutDepositInput, DepositTransactionUncheckedCreateWithoutDepositInput> | DepositTransactionCreateWithoutDepositInput[] | DepositTransactionUncheckedCreateWithoutDepositInput[]
    connectOrCreate?: DepositTransactionCreateOrConnectWithoutDepositInput | DepositTransactionCreateOrConnectWithoutDepositInput[]
    createMany?: DepositTransactionCreateManyDepositInputEnvelope
    connect?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type EnumDepositStatusFieldUpdateOperationsInput = {
    set?: $Enums.DepositStatus
  }

  export type DepositTransactionUpdateManyWithoutDepositNestedInput = {
    create?: XOR<DepositTransactionCreateWithoutDepositInput, DepositTransactionUncheckedCreateWithoutDepositInput> | DepositTransactionCreateWithoutDepositInput[] | DepositTransactionUncheckedCreateWithoutDepositInput[]
    connectOrCreate?: DepositTransactionCreateOrConnectWithoutDepositInput | DepositTransactionCreateOrConnectWithoutDepositInput[]
    upsert?: DepositTransactionUpsertWithWhereUniqueWithoutDepositInput | DepositTransactionUpsertWithWhereUniqueWithoutDepositInput[]
    createMany?: DepositTransactionCreateManyDepositInputEnvelope
    set?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
    disconnect?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
    delete?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
    connect?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
    update?: DepositTransactionUpdateWithWhereUniqueWithoutDepositInput | DepositTransactionUpdateWithWhereUniqueWithoutDepositInput[]
    updateMany?: DepositTransactionUpdateManyWithWhereWithoutDepositInput | DepositTransactionUpdateManyWithWhereWithoutDepositInput[]
    deleteMany?: DepositTransactionScalarWhereInput | DepositTransactionScalarWhereInput[]
  }

  export type DepositTransactionUncheckedUpdateManyWithoutDepositNestedInput = {
    create?: XOR<DepositTransactionCreateWithoutDepositInput, DepositTransactionUncheckedCreateWithoutDepositInput> | DepositTransactionCreateWithoutDepositInput[] | DepositTransactionUncheckedCreateWithoutDepositInput[]
    connectOrCreate?: DepositTransactionCreateOrConnectWithoutDepositInput | DepositTransactionCreateOrConnectWithoutDepositInput[]
    upsert?: DepositTransactionUpsertWithWhereUniqueWithoutDepositInput | DepositTransactionUpsertWithWhereUniqueWithoutDepositInput[]
    createMany?: DepositTransactionCreateManyDepositInputEnvelope
    set?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
    disconnect?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
    delete?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
    connect?: DepositTransactionWhereUniqueInput | DepositTransactionWhereUniqueInput[]
    update?: DepositTransactionUpdateWithWhereUniqueWithoutDepositInput | DepositTransactionUpdateWithWhereUniqueWithoutDepositInput[]
    updateMany?: DepositTransactionUpdateManyWithWhereWithoutDepositInput | DepositTransactionUpdateManyWithWhereWithoutDepositInput[]
    deleteMany?: DepositTransactionScalarWhereInput | DepositTransactionScalarWhereInput[]
  }

  export type SecurityDepositCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<SecurityDepositCreateWithoutTransactionsInput, SecurityDepositUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: SecurityDepositCreateOrConnectWithoutTransactionsInput
    connect?: SecurityDepositWhereUniqueInput
  }

  export type EnumDepositTxTypeFieldUpdateOperationsInput = {
    set?: $Enums.DepositTxType
  }

  export type SecurityDepositUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<SecurityDepositCreateWithoutTransactionsInput, SecurityDepositUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: SecurityDepositCreateOrConnectWithoutTransactionsInput
    upsert?: SecurityDepositUpsertWithoutTransactionsInput
    connect?: SecurityDepositWhereUniqueInput
    update?: XOR<XOR<SecurityDepositUpdateToOneWithWhereWithoutTransactionsInput, SecurityDepositUpdateWithoutTransactionsInput>, SecurityDepositUncheckedUpdateWithoutTransactionsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumMasterStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MasterStatus | EnumMasterStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MasterStatus[] | ListEnumMasterStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MasterStatus[] | ListEnumMasterStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMasterStatusFilter<$PrismaModel> | $Enums.MasterStatus
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumMasterStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MasterStatus | EnumMasterStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MasterStatus[] | ListEnumMasterStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MasterStatus[] | ListEnumMasterStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMasterStatusWithAggregatesFilter<$PrismaModel> | $Enums.MasterStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMasterStatusFilter<$PrismaModel>
    _max?: NestedEnumMasterStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumInvoiceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | EnumInvoiceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInvoiceStatusFilter<$PrismaModel> | $Enums.InvoiceStatus
  }

  export type NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | EnumInvoiceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoiceStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInvoiceStatusFilter<$PrismaModel>
    _max?: NestedEnumInvoiceStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumDepositStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DepositStatus | EnumDepositStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DepositStatus[] | ListEnumDepositStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DepositStatus[] | ListEnumDepositStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDepositStatusFilter<$PrismaModel> | $Enums.DepositStatus
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumDepositStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DepositStatus | EnumDepositStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DepositStatus[] | ListEnumDepositStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DepositStatus[] | ListEnumDepositStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDepositStatusWithAggregatesFilter<$PrismaModel> | $Enums.DepositStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDepositStatusFilter<$PrismaModel>
    _max?: NestedEnumDepositStatusFilter<$PrismaModel>
  }

  export type NestedEnumDepositTxTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DepositTxType | EnumDepositTxTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DepositTxType[] | ListEnumDepositTxTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DepositTxType[] | ListEnumDepositTxTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDepositTxTypeFilter<$PrismaModel> | $Enums.DepositTxType
  }

  export type NestedEnumDepositTxTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DepositTxType | EnumDepositTxTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DepositTxType[] | ListEnumDepositTxTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DepositTxType[] | ListEnumDepositTxTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDepositTxTypeWithAggregatesFilter<$PrismaModel> | $Enums.DepositTxType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDepositTxTypeFilter<$PrismaModel>
    _max?: NestedEnumDepositTxTypeFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ResidentRentHistoryCreateWithoutAssignmentInput = {
    id?: string
    tenantId: string
    residentId: string
    previousRent: Decimal | DecimalJsLike | number | string
    newRent: Decimal | DecimalJsLike | number | string
    reason?: string | null
    effectiveDate?: Date | string
    changedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentRentHistoryUncheckedCreateWithoutAssignmentInput = {
    id?: string
    tenantId: string
    residentId: string
    previousRent: Decimal | DecimalJsLike | number | string
    newRent: Decimal | DecimalJsLike | number | string
    reason?: string | null
    effectiveDate?: Date | string
    changedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentRentHistoryCreateOrConnectWithoutAssignmentInput = {
    where: ResidentRentHistoryWhereUniqueInput
    create: XOR<ResidentRentHistoryCreateWithoutAssignmentInput, ResidentRentHistoryUncheckedCreateWithoutAssignmentInput>
  }

  export type ResidentRentHistoryCreateManyAssignmentInputEnvelope = {
    data: ResidentRentHistoryCreateManyAssignmentInput | ResidentRentHistoryCreateManyAssignmentInput[]
    skipDuplicates?: boolean
  }

  export type ResidentRentHistoryUpsertWithWhereUniqueWithoutAssignmentInput = {
    where: ResidentRentHistoryWhereUniqueInput
    update: XOR<ResidentRentHistoryUpdateWithoutAssignmentInput, ResidentRentHistoryUncheckedUpdateWithoutAssignmentInput>
    create: XOR<ResidentRentHistoryCreateWithoutAssignmentInput, ResidentRentHistoryUncheckedCreateWithoutAssignmentInput>
  }

  export type ResidentRentHistoryUpdateWithWhereUniqueWithoutAssignmentInput = {
    where: ResidentRentHistoryWhereUniqueInput
    data: XOR<ResidentRentHistoryUpdateWithoutAssignmentInput, ResidentRentHistoryUncheckedUpdateWithoutAssignmentInput>
  }

  export type ResidentRentHistoryUpdateManyWithWhereWithoutAssignmentInput = {
    where: ResidentRentHistoryScalarWhereInput
    data: XOR<ResidentRentHistoryUpdateManyMutationInput, ResidentRentHistoryUncheckedUpdateManyWithoutAssignmentInput>
  }

  export type ResidentRentHistoryScalarWhereInput = {
    AND?: ResidentRentHistoryScalarWhereInput | ResidentRentHistoryScalarWhereInput[]
    OR?: ResidentRentHistoryScalarWhereInput[]
    NOT?: ResidentRentHistoryScalarWhereInput | ResidentRentHistoryScalarWhereInput[]
    id?: StringFilter<"ResidentRentHistory"> | string
    tenantId?: StringFilter<"ResidentRentHistory"> | string
    residentId?: StringFilter<"ResidentRentHistory"> | string
    assignmentId?: StringFilter<"ResidentRentHistory"> | string
    previousRent?: DecimalFilter<"ResidentRentHistory"> | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFilter<"ResidentRentHistory"> | Decimal | DecimalJsLike | number | string
    reason?: StringNullableFilter<"ResidentRentHistory"> | string | null
    effectiveDate?: DateTimeFilter<"ResidentRentHistory"> | Date | string
    changedBy?: StringNullableFilter<"ResidentRentHistory"> | string | null
    createdAt?: DateTimeFilter<"ResidentRentHistory"> | Date | string
  }

  export type ResidentRentAssignmentCreateWithoutHistoryInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    roomId?: string | null
    roomNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    rentStartDate?: Date | string
    billingCycle?: string
    dueDay?: number
    discount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResidentRentAssignmentUncheckedCreateWithoutHistoryInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    roomId?: string | null
    roomNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    rentStartDate?: Date | string
    billingCycle?: string
    dueDay?: number
    discount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.MasterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResidentRentAssignmentCreateOrConnectWithoutHistoryInput = {
    where: ResidentRentAssignmentWhereUniqueInput
    create: XOR<ResidentRentAssignmentCreateWithoutHistoryInput, ResidentRentAssignmentUncheckedCreateWithoutHistoryInput>
  }

  export type ResidentRentAssignmentUpsertWithoutHistoryInput = {
    update: XOR<ResidentRentAssignmentUpdateWithoutHistoryInput, ResidentRentAssignmentUncheckedUpdateWithoutHistoryInput>
    create: XOR<ResidentRentAssignmentCreateWithoutHistoryInput, ResidentRentAssignmentUncheckedCreateWithoutHistoryInput>
    where?: ResidentRentAssignmentWhereInput
  }

  export type ResidentRentAssignmentUpdateToOneWithWhereWithoutHistoryInput = {
    where?: ResidentRentAssignmentWhereInput
    data: XOR<ResidentRentAssignmentUpdateWithoutHistoryInput, ResidentRentAssignmentUncheckedUpdateWithoutHistoryInput>
  }

  export type ResidentRentAssignmentUpdateWithoutHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rentStartDate?: DateTimeFieldUpdateOperationsInput | Date | string
    billingCycle?: StringFieldUpdateOperationsInput | string
    dueDay?: IntFieldUpdateOperationsInput | number
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentRentAssignmentUncheckedUpdateWithoutHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rentStartDate?: DateTimeFieldUpdateOperationsInput | Date | string
    billingCycle?: StringFieldUpdateOperationsInput | string
    dueDay?: IntFieldUpdateOperationsInput | number
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumMasterStatusFieldUpdateOperationsInput | $Enums.MasterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InvoiceItemCreateWithoutInvoiceInput = {
    id?: string
    description: string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type InvoiceItemUncheckedCreateWithoutInvoiceInput = {
    id?: string
    description: string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type InvoiceItemCreateOrConnectWithoutInvoiceInput = {
    where: InvoiceItemWhereUniqueInput
    create: XOR<InvoiceItemCreateWithoutInvoiceInput, InvoiceItemUncheckedCreateWithoutInvoiceInput>
  }

  export type InvoiceItemCreateManyInvoiceInputEnvelope = {
    data: InvoiceItemCreateManyInvoiceInput | InvoiceItemCreateManyInvoiceInput[]
    skipDuplicates?: boolean
  }

  export type PaymentCreateWithoutInvoiceInput = {
    id?: string
    tenantId: string
    paymentRef: string
    idempotencyKey?: string | null
    residentId: string
    residentName?: string | null
    paymentDate?: Date | string
    amount: Decimal | DecimalJsLike | number | string
    paymentMode: string
    transactionRef?: string | null
    remarks?: string | null
    receivedBy?: string | null
    createdAt?: Date | string
    allocations?: PaymentAllocationCreateNestedManyWithoutPaymentInput
  }

  export type PaymentUncheckedCreateWithoutInvoiceInput = {
    id?: string
    tenantId: string
    paymentRef: string
    idempotencyKey?: string | null
    residentId: string
    residentName?: string | null
    paymentDate?: Date | string
    amount: Decimal | DecimalJsLike | number | string
    paymentMode: string
    transactionRef?: string | null
    remarks?: string | null
    receivedBy?: string | null
    createdAt?: Date | string
    allocations?: PaymentAllocationUncheckedCreateNestedManyWithoutPaymentInput
  }

  export type PaymentCreateOrConnectWithoutInvoiceInput = {
    where: PaymentWhereUniqueInput
    create: XOR<PaymentCreateWithoutInvoiceInput, PaymentUncheckedCreateWithoutInvoiceInput>
  }

  export type PaymentCreateManyInvoiceInputEnvelope = {
    data: PaymentCreateManyInvoiceInput | PaymentCreateManyInvoiceInput[]
    skipDuplicates?: boolean
  }

  export type PaymentAllocationCreateWithoutInvoiceInput = {
    id?: string
    amount: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    payment: PaymentCreateNestedOneWithoutAllocationsInput
  }

  export type PaymentAllocationUncheckedCreateWithoutInvoiceInput = {
    id?: string
    paymentId: string
    amount: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type PaymentAllocationCreateOrConnectWithoutInvoiceInput = {
    where: PaymentAllocationWhereUniqueInput
    create: XOR<PaymentAllocationCreateWithoutInvoiceInput, PaymentAllocationUncheckedCreateWithoutInvoiceInput>
  }

  export type PaymentAllocationCreateManyInvoiceInputEnvelope = {
    data: PaymentAllocationCreateManyInvoiceInput | PaymentAllocationCreateManyInvoiceInput[]
    skipDuplicates?: boolean
  }

  export type InvoiceItemUpsertWithWhereUniqueWithoutInvoiceInput = {
    where: InvoiceItemWhereUniqueInput
    update: XOR<InvoiceItemUpdateWithoutInvoiceInput, InvoiceItemUncheckedUpdateWithoutInvoiceInput>
    create: XOR<InvoiceItemCreateWithoutInvoiceInput, InvoiceItemUncheckedCreateWithoutInvoiceInput>
  }

  export type InvoiceItemUpdateWithWhereUniqueWithoutInvoiceInput = {
    where: InvoiceItemWhereUniqueInput
    data: XOR<InvoiceItemUpdateWithoutInvoiceInput, InvoiceItemUncheckedUpdateWithoutInvoiceInput>
  }

  export type InvoiceItemUpdateManyWithWhereWithoutInvoiceInput = {
    where: InvoiceItemScalarWhereInput
    data: XOR<InvoiceItemUpdateManyMutationInput, InvoiceItemUncheckedUpdateManyWithoutInvoiceInput>
  }

  export type InvoiceItemScalarWhereInput = {
    AND?: InvoiceItemScalarWhereInput | InvoiceItemScalarWhereInput[]
    OR?: InvoiceItemScalarWhereInput[]
    NOT?: InvoiceItemScalarWhereInput | InvoiceItemScalarWhereInput[]
    id?: StringFilter<"InvoiceItem"> | string
    invoiceId?: StringFilter<"InvoiceItem"> | string
    description?: StringFilter<"InvoiceItem"> | string
    amount?: DecimalFilter<"InvoiceItem"> | Decimal | DecimalJsLike | number | string
  }

  export type PaymentUpsertWithWhereUniqueWithoutInvoiceInput = {
    where: PaymentWhereUniqueInput
    update: XOR<PaymentUpdateWithoutInvoiceInput, PaymentUncheckedUpdateWithoutInvoiceInput>
    create: XOR<PaymentCreateWithoutInvoiceInput, PaymentUncheckedCreateWithoutInvoiceInput>
  }

  export type PaymentUpdateWithWhereUniqueWithoutInvoiceInput = {
    where: PaymentWhereUniqueInput
    data: XOR<PaymentUpdateWithoutInvoiceInput, PaymentUncheckedUpdateWithoutInvoiceInput>
  }

  export type PaymentUpdateManyWithWhereWithoutInvoiceInput = {
    where: PaymentScalarWhereInput
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyWithoutInvoiceInput>
  }

  export type PaymentScalarWhereInput = {
    AND?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
    OR?: PaymentScalarWhereInput[]
    NOT?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
    id?: StringFilter<"Payment"> | string
    tenantId?: StringFilter<"Payment"> | string
    paymentRef?: StringFilter<"Payment"> | string
    idempotencyKey?: StringNullableFilter<"Payment"> | string | null
    residentId?: StringFilter<"Payment"> | string
    residentName?: StringNullableFilter<"Payment"> | string | null
    invoiceId?: StringFilter<"Payment"> | string
    paymentDate?: DateTimeFilter<"Payment"> | Date | string
    amount?: DecimalFilter<"Payment"> | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFilter<"Payment"> | string
    transactionRef?: StringNullableFilter<"Payment"> | string | null
    remarks?: StringNullableFilter<"Payment"> | string | null
    receivedBy?: StringNullableFilter<"Payment"> | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
  }

  export type PaymentAllocationUpsertWithWhereUniqueWithoutInvoiceInput = {
    where: PaymentAllocationWhereUniqueInput
    update: XOR<PaymentAllocationUpdateWithoutInvoiceInput, PaymentAllocationUncheckedUpdateWithoutInvoiceInput>
    create: XOR<PaymentAllocationCreateWithoutInvoiceInput, PaymentAllocationUncheckedCreateWithoutInvoiceInput>
  }

  export type PaymentAllocationUpdateWithWhereUniqueWithoutInvoiceInput = {
    where: PaymentAllocationWhereUniqueInput
    data: XOR<PaymentAllocationUpdateWithoutInvoiceInput, PaymentAllocationUncheckedUpdateWithoutInvoiceInput>
  }

  export type PaymentAllocationUpdateManyWithWhereWithoutInvoiceInput = {
    where: PaymentAllocationScalarWhereInput
    data: XOR<PaymentAllocationUpdateManyMutationInput, PaymentAllocationUncheckedUpdateManyWithoutInvoiceInput>
  }

  export type PaymentAllocationScalarWhereInput = {
    AND?: PaymentAllocationScalarWhereInput | PaymentAllocationScalarWhereInput[]
    OR?: PaymentAllocationScalarWhereInput[]
    NOT?: PaymentAllocationScalarWhereInput | PaymentAllocationScalarWhereInput[]
    id?: StringFilter<"PaymentAllocation"> | string
    paymentId?: StringFilter<"PaymentAllocation"> | string
    invoiceId?: StringFilter<"PaymentAllocation"> | string
    amount?: DecimalFilter<"PaymentAllocation"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"PaymentAllocation"> | Date | string
  }

  export type InvoiceCreateWithoutItemsInput = {
    id?: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName?: string | null
    roomNumber?: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal | DecimalJsLike | number | string
    additionalCharges?: Decimal | DecimalJsLike | number | string
    discount?: Decimal | DecimalJsLike | number | string
    lateFee?: Decimal | DecimalJsLike | number | string
    totalAmount: Decimal | DecimalJsLike | number | string
    paidAmount?: Decimal | DecimalJsLike | number | string
    outstandingAmount: Decimal | DecimalJsLike | number | string
    invoiceDate?: Date | string
    dueDate: Date | string
    notes?: string | null
    status?: $Enums.InvoiceStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    payments?: PaymentCreateNestedManyWithoutInvoiceInput
    paymentAllocations?: PaymentAllocationCreateNestedManyWithoutInvoiceInput
  }

  export type InvoiceUncheckedCreateWithoutItemsInput = {
    id?: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName?: string | null
    roomNumber?: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal | DecimalJsLike | number | string
    additionalCharges?: Decimal | DecimalJsLike | number | string
    discount?: Decimal | DecimalJsLike | number | string
    lateFee?: Decimal | DecimalJsLike | number | string
    totalAmount: Decimal | DecimalJsLike | number | string
    paidAmount?: Decimal | DecimalJsLike | number | string
    outstandingAmount: Decimal | DecimalJsLike | number | string
    invoiceDate?: Date | string
    dueDate: Date | string
    notes?: string | null
    status?: $Enums.InvoiceStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    payments?: PaymentUncheckedCreateNestedManyWithoutInvoiceInput
    paymentAllocations?: PaymentAllocationUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type InvoiceCreateOrConnectWithoutItemsInput = {
    where: InvoiceWhereUniqueInput
    create: XOR<InvoiceCreateWithoutItemsInput, InvoiceUncheckedCreateWithoutItemsInput>
  }

  export type InvoiceUpsertWithoutItemsInput = {
    update: XOR<InvoiceUpdateWithoutItemsInput, InvoiceUncheckedUpdateWithoutItemsInput>
    create: XOR<InvoiceCreateWithoutItemsInput, InvoiceUncheckedCreateWithoutItemsInput>
    where?: InvoiceWhereInput
  }

  export type InvoiceUpdateToOneWithWhereWithoutItemsInput = {
    where?: InvoiceWhereInput
    data: XOR<InvoiceUpdateWithoutItemsInput, InvoiceUncheckedUpdateWithoutItemsInput>
  }

  export type InvoiceUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    payments?: PaymentUpdateManyWithoutInvoiceNestedInput
    paymentAllocations?: PaymentAllocationUpdateManyWithoutInvoiceNestedInput
  }

  export type InvoiceUncheckedUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    payments?: PaymentUncheckedUpdateManyWithoutInvoiceNestedInput
    paymentAllocations?: PaymentAllocationUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type InvoiceCreateWithoutPaymentsInput = {
    id?: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName?: string | null
    roomNumber?: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal | DecimalJsLike | number | string
    additionalCharges?: Decimal | DecimalJsLike | number | string
    discount?: Decimal | DecimalJsLike | number | string
    lateFee?: Decimal | DecimalJsLike | number | string
    totalAmount: Decimal | DecimalJsLike | number | string
    paidAmount?: Decimal | DecimalJsLike | number | string
    outstandingAmount: Decimal | DecimalJsLike | number | string
    invoiceDate?: Date | string
    dueDate: Date | string
    notes?: string | null
    status?: $Enums.InvoiceStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    items?: InvoiceItemCreateNestedManyWithoutInvoiceInput
    paymentAllocations?: PaymentAllocationCreateNestedManyWithoutInvoiceInput
  }

  export type InvoiceUncheckedCreateWithoutPaymentsInput = {
    id?: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName?: string | null
    roomNumber?: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal | DecimalJsLike | number | string
    additionalCharges?: Decimal | DecimalJsLike | number | string
    discount?: Decimal | DecimalJsLike | number | string
    lateFee?: Decimal | DecimalJsLike | number | string
    totalAmount: Decimal | DecimalJsLike | number | string
    paidAmount?: Decimal | DecimalJsLike | number | string
    outstandingAmount: Decimal | DecimalJsLike | number | string
    invoiceDate?: Date | string
    dueDate: Date | string
    notes?: string | null
    status?: $Enums.InvoiceStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    items?: InvoiceItemUncheckedCreateNestedManyWithoutInvoiceInput
    paymentAllocations?: PaymentAllocationUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type InvoiceCreateOrConnectWithoutPaymentsInput = {
    where: InvoiceWhereUniqueInput
    create: XOR<InvoiceCreateWithoutPaymentsInput, InvoiceUncheckedCreateWithoutPaymentsInput>
  }

  export type PaymentAllocationCreateWithoutPaymentInput = {
    id?: string
    amount: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    invoice: InvoiceCreateNestedOneWithoutPaymentAllocationsInput
  }

  export type PaymentAllocationUncheckedCreateWithoutPaymentInput = {
    id?: string
    invoiceId: string
    amount: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type PaymentAllocationCreateOrConnectWithoutPaymentInput = {
    where: PaymentAllocationWhereUniqueInput
    create: XOR<PaymentAllocationCreateWithoutPaymentInput, PaymentAllocationUncheckedCreateWithoutPaymentInput>
  }

  export type PaymentAllocationCreateManyPaymentInputEnvelope = {
    data: PaymentAllocationCreateManyPaymentInput | PaymentAllocationCreateManyPaymentInput[]
    skipDuplicates?: boolean
  }

  export type InvoiceUpsertWithoutPaymentsInput = {
    update: XOR<InvoiceUpdateWithoutPaymentsInput, InvoiceUncheckedUpdateWithoutPaymentsInput>
    create: XOR<InvoiceCreateWithoutPaymentsInput, InvoiceUncheckedCreateWithoutPaymentsInput>
    where?: InvoiceWhereInput
  }

  export type InvoiceUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: InvoiceWhereInput
    data: XOR<InvoiceUpdateWithoutPaymentsInput, InvoiceUncheckedUpdateWithoutPaymentsInput>
  }

  export type InvoiceUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    items?: InvoiceItemUpdateManyWithoutInvoiceNestedInput
    paymentAllocations?: PaymentAllocationUpdateManyWithoutInvoiceNestedInput
  }

  export type InvoiceUncheckedUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    items?: InvoiceItemUncheckedUpdateManyWithoutInvoiceNestedInput
    paymentAllocations?: PaymentAllocationUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type PaymentAllocationUpsertWithWhereUniqueWithoutPaymentInput = {
    where: PaymentAllocationWhereUniqueInput
    update: XOR<PaymentAllocationUpdateWithoutPaymentInput, PaymentAllocationUncheckedUpdateWithoutPaymentInput>
    create: XOR<PaymentAllocationCreateWithoutPaymentInput, PaymentAllocationUncheckedCreateWithoutPaymentInput>
  }

  export type PaymentAllocationUpdateWithWhereUniqueWithoutPaymentInput = {
    where: PaymentAllocationWhereUniqueInput
    data: XOR<PaymentAllocationUpdateWithoutPaymentInput, PaymentAllocationUncheckedUpdateWithoutPaymentInput>
  }

  export type PaymentAllocationUpdateManyWithWhereWithoutPaymentInput = {
    where: PaymentAllocationScalarWhereInput
    data: XOR<PaymentAllocationUpdateManyMutationInput, PaymentAllocationUncheckedUpdateManyWithoutPaymentInput>
  }

  export type PaymentCreateWithoutAllocationsInput = {
    id?: string
    tenantId: string
    paymentRef: string
    idempotencyKey?: string | null
    residentId: string
    residentName?: string | null
    paymentDate?: Date | string
    amount: Decimal | DecimalJsLike | number | string
    paymentMode: string
    transactionRef?: string | null
    remarks?: string | null
    receivedBy?: string | null
    createdAt?: Date | string
    invoice: InvoiceCreateNestedOneWithoutPaymentsInput
  }

  export type PaymentUncheckedCreateWithoutAllocationsInput = {
    id?: string
    tenantId: string
    paymentRef: string
    idempotencyKey?: string | null
    residentId: string
    residentName?: string | null
    invoiceId: string
    paymentDate?: Date | string
    amount: Decimal | DecimalJsLike | number | string
    paymentMode: string
    transactionRef?: string | null
    remarks?: string | null
    receivedBy?: string | null
    createdAt?: Date | string
  }

  export type PaymentCreateOrConnectWithoutAllocationsInput = {
    where: PaymentWhereUniqueInput
    create: XOR<PaymentCreateWithoutAllocationsInput, PaymentUncheckedCreateWithoutAllocationsInput>
  }

  export type InvoiceCreateWithoutPaymentAllocationsInput = {
    id?: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName?: string | null
    roomNumber?: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal | DecimalJsLike | number | string
    additionalCharges?: Decimal | DecimalJsLike | number | string
    discount?: Decimal | DecimalJsLike | number | string
    lateFee?: Decimal | DecimalJsLike | number | string
    totalAmount: Decimal | DecimalJsLike | number | string
    paidAmount?: Decimal | DecimalJsLike | number | string
    outstandingAmount: Decimal | DecimalJsLike | number | string
    invoiceDate?: Date | string
    dueDate: Date | string
    notes?: string | null
    status?: $Enums.InvoiceStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    items?: InvoiceItemCreateNestedManyWithoutInvoiceInput
    payments?: PaymentCreateNestedManyWithoutInvoiceInput
  }

  export type InvoiceUncheckedCreateWithoutPaymentAllocationsInput = {
    id?: string
    tenantId: string
    invoiceNumber: string
    propertyId: string
    residentId: string
    residentName?: string | null
    roomNumber?: string | null
    billingMonth: number
    billingYear: number
    baseRent: Decimal | DecimalJsLike | number | string
    additionalCharges?: Decimal | DecimalJsLike | number | string
    discount?: Decimal | DecimalJsLike | number | string
    lateFee?: Decimal | DecimalJsLike | number | string
    totalAmount: Decimal | DecimalJsLike | number | string
    paidAmount?: Decimal | DecimalJsLike | number | string
    outstandingAmount: Decimal | DecimalJsLike | number | string
    invoiceDate?: Date | string
    dueDate: Date | string
    notes?: string | null
    status?: $Enums.InvoiceStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    items?: InvoiceItemUncheckedCreateNestedManyWithoutInvoiceInput
    payments?: PaymentUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type InvoiceCreateOrConnectWithoutPaymentAllocationsInput = {
    where: InvoiceWhereUniqueInput
    create: XOR<InvoiceCreateWithoutPaymentAllocationsInput, InvoiceUncheckedCreateWithoutPaymentAllocationsInput>
  }

  export type PaymentUpsertWithoutAllocationsInput = {
    update: XOR<PaymentUpdateWithoutAllocationsInput, PaymentUncheckedUpdateWithoutAllocationsInput>
    create: XOR<PaymentCreateWithoutAllocationsInput, PaymentUncheckedCreateWithoutAllocationsInput>
    where?: PaymentWhereInput
  }

  export type PaymentUpdateToOneWithWhereWithoutAllocationsInput = {
    where?: PaymentWhereInput
    data: XOR<PaymentUpdateWithoutAllocationsInput, PaymentUncheckedUpdateWithoutAllocationsInput>
  }

  export type PaymentUpdateWithoutAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    paymentRef?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFieldUpdateOperationsInput | string
    transactionRef?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice?: InvoiceUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type PaymentUncheckedUpdateWithoutAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    paymentRef?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceId?: StringFieldUpdateOperationsInput | string
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFieldUpdateOperationsInput | string
    transactionRef?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InvoiceUpsertWithoutPaymentAllocationsInput = {
    update: XOR<InvoiceUpdateWithoutPaymentAllocationsInput, InvoiceUncheckedUpdateWithoutPaymentAllocationsInput>
    create: XOR<InvoiceCreateWithoutPaymentAllocationsInput, InvoiceUncheckedCreateWithoutPaymentAllocationsInput>
    where?: InvoiceWhereInput
  }

  export type InvoiceUpdateToOneWithWhereWithoutPaymentAllocationsInput = {
    where?: InvoiceWhereInput
    data: XOR<InvoiceUpdateWithoutPaymentAllocationsInput, InvoiceUncheckedUpdateWithoutPaymentAllocationsInput>
  }

  export type InvoiceUpdateWithoutPaymentAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    items?: InvoiceItemUpdateManyWithoutInvoiceNestedInput
    payments?: PaymentUpdateManyWithoutInvoiceNestedInput
  }

  export type InvoiceUncheckedUpdateWithoutPaymentAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    invoiceNumber?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    billingMonth?: IntFieldUpdateOperationsInput | number
    billingYear?: IntFieldUpdateOperationsInput | number
    baseRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    additionalCharges?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lateFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paidAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    outstandingAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    invoiceDate?: DateTimeFieldUpdateOperationsInput | Date | string
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    items?: InvoiceItemUncheckedUpdateManyWithoutInvoiceNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type DepositTransactionCreateWithoutDepositInput = {
    id?: string
    tenantId: string
    type: $Enums.DepositTxType
    amount: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type DepositTransactionUncheckedCreateWithoutDepositInput = {
    id?: string
    tenantId: string
    type: $Enums.DepositTxType
    amount: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type DepositTransactionCreateOrConnectWithoutDepositInput = {
    where: DepositTransactionWhereUniqueInput
    create: XOR<DepositTransactionCreateWithoutDepositInput, DepositTransactionUncheckedCreateWithoutDepositInput>
  }

  export type DepositTransactionCreateManyDepositInputEnvelope = {
    data: DepositTransactionCreateManyDepositInput | DepositTransactionCreateManyDepositInput[]
    skipDuplicates?: boolean
  }

  export type DepositTransactionUpsertWithWhereUniqueWithoutDepositInput = {
    where: DepositTransactionWhereUniqueInput
    update: XOR<DepositTransactionUpdateWithoutDepositInput, DepositTransactionUncheckedUpdateWithoutDepositInput>
    create: XOR<DepositTransactionCreateWithoutDepositInput, DepositTransactionUncheckedCreateWithoutDepositInput>
  }

  export type DepositTransactionUpdateWithWhereUniqueWithoutDepositInput = {
    where: DepositTransactionWhereUniqueInput
    data: XOR<DepositTransactionUpdateWithoutDepositInput, DepositTransactionUncheckedUpdateWithoutDepositInput>
  }

  export type DepositTransactionUpdateManyWithWhereWithoutDepositInput = {
    where: DepositTransactionScalarWhereInput
    data: XOR<DepositTransactionUpdateManyMutationInput, DepositTransactionUncheckedUpdateManyWithoutDepositInput>
  }

  export type DepositTransactionScalarWhereInput = {
    AND?: DepositTransactionScalarWhereInput | DepositTransactionScalarWhereInput[]
    OR?: DepositTransactionScalarWhereInput[]
    NOT?: DepositTransactionScalarWhereInput | DepositTransactionScalarWhereInput[]
    id?: StringFilter<"DepositTransaction"> | string
    tenantId?: StringFilter<"DepositTransaction"> | string
    depositId?: StringFilter<"DepositTransaction"> | string
    type?: EnumDepositTxTypeFilter<"DepositTransaction"> | $Enums.DepositTxType
    amount?: DecimalFilter<"DepositTransaction"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableFilter<"DepositTransaction"> | string | null
    processedBy?: StringNullableFilter<"DepositTransaction"> | string | null
    createdAt?: DateTimeFilter<"DepositTransaction"> | Date | string
  }

  export type SecurityDepositCreateWithoutTransactionsInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    requiredAmount: Decimal | DecimalJsLike | number | string
    collectedAmount?: Decimal | DecimalJsLike | number | string
    deductedAmount?: Decimal | DecimalJsLike | number | string
    refundedAmount?: Decimal | DecimalJsLike | number | string
    collectionDate?: Date | string | null
    refundDate?: Date | string | null
    status?: $Enums.DepositStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SecurityDepositUncheckedCreateWithoutTransactionsInput = {
    id?: string
    tenantId: string
    residentId: string
    residentName?: string | null
    propertyId: string
    requiredAmount: Decimal | DecimalJsLike | number | string
    collectedAmount?: Decimal | DecimalJsLike | number | string
    deductedAmount?: Decimal | DecimalJsLike | number | string
    refundedAmount?: Decimal | DecimalJsLike | number | string
    collectionDate?: Date | string | null
    refundDate?: Date | string | null
    status?: $Enums.DepositStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SecurityDepositCreateOrConnectWithoutTransactionsInput = {
    where: SecurityDepositWhereUniqueInput
    create: XOR<SecurityDepositCreateWithoutTransactionsInput, SecurityDepositUncheckedCreateWithoutTransactionsInput>
  }

  export type SecurityDepositUpsertWithoutTransactionsInput = {
    update: XOR<SecurityDepositUpdateWithoutTransactionsInput, SecurityDepositUncheckedUpdateWithoutTransactionsInput>
    create: XOR<SecurityDepositCreateWithoutTransactionsInput, SecurityDepositUncheckedCreateWithoutTransactionsInput>
    where?: SecurityDepositWhereInput
  }

  export type SecurityDepositUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: SecurityDepositWhereInput
    data: XOR<SecurityDepositUpdateWithoutTransactionsInput, SecurityDepositUncheckedUpdateWithoutTransactionsInput>
  }

  export type SecurityDepositUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    requiredAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refundDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumDepositStatusFieldUpdateOperationsInput | $Enums.DepositStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SecurityDepositUncheckedUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    propertyId?: StringFieldUpdateOperationsInput | string
    requiredAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundedAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    collectionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refundDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumDepositStatusFieldUpdateOperationsInput | $Enums.DepositStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentRentHistoryCreateManyAssignmentInput = {
    id?: string
    tenantId: string
    residentId: string
    previousRent: Decimal | DecimalJsLike | number | string
    newRent: Decimal | DecimalJsLike | number | string
    reason?: string | null
    effectiveDate?: Date | string
    changedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentRentHistoryUpdateWithoutAssignmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    previousRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveDate?: DateTimeFieldUpdateOperationsInput | Date | string
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentRentHistoryUncheckedUpdateWithoutAssignmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    previousRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveDate?: DateTimeFieldUpdateOperationsInput | Date | string
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentRentHistoryUncheckedUpdateManyWithoutAssignmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    previousRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    newRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveDate?: DateTimeFieldUpdateOperationsInput | Date | string
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InvoiceItemCreateManyInvoiceInput = {
    id?: string
    description: string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type PaymentCreateManyInvoiceInput = {
    id?: string
    tenantId: string
    paymentRef: string
    idempotencyKey?: string | null
    residentId: string
    residentName?: string | null
    paymentDate?: Date | string
    amount: Decimal | DecimalJsLike | number | string
    paymentMode: string
    transactionRef?: string | null
    remarks?: string | null
    receivedBy?: string | null
    createdAt?: Date | string
  }

  export type PaymentAllocationCreateManyInvoiceInput = {
    id?: string
    paymentId: string
    amount: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type InvoiceItemUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type InvoiceItemUncheckedUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type InvoiceItemUncheckedUpdateManyWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type PaymentUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    paymentRef?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFieldUpdateOperationsInput | string
    transactionRef?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    allocations?: PaymentAllocationUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentUncheckedUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    paymentRef?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFieldUpdateOperationsInput | string
    transactionRef?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    allocations?: PaymentAllocationUncheckedUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentUncheckedUpdateManyWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    paymentRef?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    residentId?: StringFieldUpdateOperationsInput | string
    residentName?: NullableStringFieldUpdateOperationsInput | string | null
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentMode?: StringFieldUpdateOperationsInput | string
    transactionRef?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAllocationUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payment?: PaymentUpdateOneRequiredWithoutAllocationsNestedInput
  }

  export type PaymentAllocationUncheckedUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAllocationUncheckedUpdateManyWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAllocationCreateManyPaymentInput = {
    id?: string
    invoiceId: string
    amount: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type PaymentAllocationUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice?: InvoiceUpdateOneRequiredWithoutPaymentAllocationsNestedInput
  }

  export type PaymentAllocationUncheckedUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAllocationUncheckedUpdateManyWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepositTransactionCreateManyDepositInput = {
    id?: string
    tenantId: string
    type: $Enums.DepositTxType
    amount: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type DepositTransactionUpdateWithoutDepositInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    type?: EnumDepositTxTypeFieldUpdateOperationsInput | $Enums.DepositTxType
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepositTransactionUncheckedUpdateWithoutDepositInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    type?: EnumDepositTxTypeFieldUpdateOperationsInput | $Enums.DepositTxType
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepositTransactionUncheckedUpdateManyWithoutDepositInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    type?: EnumDepositTxTypeFieldUpdateOperationsInput | $Enums.DepositTxType
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}