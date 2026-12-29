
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
 * Model Resident
 * 
 */
export type Resident = $Result.DefaultSelection<Prisma.$ResidentPayload>
/**
 * Model ResidentAllocation
 * 
 */
export type ResidentAllocation = $Result.DefaultSelection<Prisma.$ResidentAllocationPayload>
/**
 * Model ResidentCheckout
 * 
 */
export type ResidentCheckout = $Result.DefaultSelection<Prisma.$ResidentCheckoutPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const ResidentStatus: {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  CHECKED_OUT: 'CHECKED_OUT',
  PENDING_ADMISSION: 'PENDING_ADMISSION'
};

export type ResidentStatus = (typeof ResidentStatus)[keyof typeof ResidentStatus]

}

export type ResidentStatus = $Enums.ResidentStatus

export const ResidentStatus: typeof $Enums.ResidentStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Residents
 * const residents = await prisma.resident.findMany()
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
   * // Fetch zero or more Residents
   * const residents = await prisma.resident.findMany()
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
   * `prisma.resident`: Exposes CRUD operations for the **Resident** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Residents
    * const residents = await prisma.resident.findMany()
    * ```
    */
  get resident(): Prisma.ResidentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.residentAllocation`: Exposes CRUD operations for the **ResidentAllocation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResidentAllocations
    * const residentAllocations = await prisma.residentAllocation.findMany()
    * ```
    */
  get residentAllocation(): Prisma.ResidentAllocationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.residentCheckout`: Exposes CRUD operations for the **ResidentCheckout** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResidentCheckouts
    * const residentCheckouts = await prisma.residentCheckout.findMany()
    * ```
    */
  get residentCheckout(): Prisma.ResidentCheckoutDelegate<ExtArgs, ClientOptions>;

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
    Resident: 'Resident',
    ResidentAllocation: 'ResidentAllocation',
    ResidentCheckout: 'ResidentCheckout',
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
      modelProps: "resident" | "residentAllocation" | "residentCheckout" | "auditLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Resident: {
        payload: Prisma.$ResidentPayload<ExtArgs>
        fields: Prisma.ResidentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResidentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResidentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload>
          }
          findFirst: {
            args: Prisma.ResidentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResidentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload>
          }
          findMany: {
            args: Prisma.ResidentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload>[]
          }
          create: {
            args: Prisma.ResidentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload>
          }
          createMany: {
            args: Prisma.ResidentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResidentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload>[]
          }
          delete: {
            args: Prisma.ResidentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload>
          }
          update: {
            args: Prisma.ResidentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload>
          }
          deleteMany: {
            args: Prisma.ResidentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResidentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResidentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload>[]
          }
          upsert: {
            args: Prisma.ResidentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentPayload>
          }
          aggregate: {
            args: Prisma.ResidentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResident>
          }
          groupBy: {
            args: Prisma.ResidentGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResidentGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResidentCountArgs<ExtArgs>
            result: $Utils.Optional<ResidentCountAggregateOutputType> | number
          }
        }
      }
      ResidentAllocation: {
        payload: Prisma.$ResidentAllocationPayload<ExtArgs>
        fields: Prisma.ResidentAllocationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResidentAllocationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResidentAllocationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload>
          }
          findFirst: {
            args: Prisma.ResidentAllocationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResidentAllocationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload>
          }
          findMany: {
            args: Prisma.ResidentAllocationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload>[]
          }
          create: {
            args: Prisma.ResidentAllocationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload>
          }
          createMany: {
            args: Prisma.ResidentAllocationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResidentAllocationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload>[]
          }
          delete: {
            args: Prisma.ResidentAllocationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload>
          }
          update: {
            args: Prisma.ResidentAllocationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload>
          }
          deleteMany: {
            args: Prisma.ResidentAllocationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResidentAllocationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResidentAllocationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload>[]
          }
          upsert: {
            args: Prisma.ResidentAllocationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentAllocationPayload>
          }
          aggregate: {
            args: Prisma.ResidentAllocationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResidentAllocation>
          }
          groupBy: {
            args: Prisma.ResidentAllocationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResidentAllocationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResidentAllocationCountArgs<ExtArgs>
            result: $Utils.Optional<ResidentAllocationCountAggregateOutputType> | number
          }
        }
      }
      ResidentCheckout: {
        payload: Prisma.$ResidentCheckoutPayload<ExtArgs>
        fields: Prisma.ResidentCheckoutFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResidentCheckoutFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResidentCheckoutFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload>
          }
          findFirst: {
            args: Prisma.ResidentCheckoutFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResidentCheckoutFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload>
          }
          findMany: {
            args: Prisma.ResidentCheckoutFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload>[]
          }
          create: {
            args: Prisma.ResidentCheckoutCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload>
          }
          createMany: {
            args: Prisma.ResidentCheckoutCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResidentCheckoutCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload>[]
          }
          delete: {
            args: Prisma.ResidentCheckoutDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload>
          }
          update: {
            args: Prisma.ResidentCheckoutUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload>
          }
          deleteMany: {
            args: Prisma.ResidentCheckoutDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResidentCheckoutUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResidentCheckoutUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload>[]
          }
          upsert: {
            args: Prisma.ResidentCheckoutUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResidentCheckoutPayload>
          }
          aggregate: {
            args: Prisma.ResidentCheckoutAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResidentCheckout>
          }
          groupBy: {
            args: Prisma.ResidentCheckoutGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResidentCheckoutGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResidentCheckoutCountArgs<ExtArgs>
            result: $Utils.Optional<ResidentCheckoutCountAggregateOutputType> | number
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
    resident?: ResidentOmit
    residentAllocation?: ResidentAllocationOmit
    residentCheckout?: ResidentCheckoutOmit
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
   * Count Type ResidentCountOutputType
   */

  export type ResidentCountOutputType = {
    allocations: number
    checkouts: number
  }

  export type ResidentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    allocations?: boolean | ResidentCountOutputTypeCountAllocationsArgs
    checkouts?: boolean | ResidentCountOutputTypeCountCheckoutsArgs
  }

  // Custom InputTypes
  /**
   * ResidentCountOutputType without action
   */
  export type ResidentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCountOutputType
     */
    select?: ResidentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ResidentCountOutputType without action
   */
  export type ResidentCountOutputTypeCountAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResidentAllocationWhereInput
  }

  /**
   * ResidentCountOutputType without action
   */
  export type ResidentCountOutputTypeCountCheckoutsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResidentCheckoutWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Resident
   */

  export type AggregateResident = {
    _count: ResidentCountAggregateOutputType | null
    _avg: ResidentAvgAggregateOutputType | null
    _sum: ResidentSumAggregateOutputType | null
    _min: ResidentMinAggregateOutputType | null
    _max: ResidentMaxAggregateOutputType | null
  }

  export type ResidentAvgAggregateOutputType = {
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
  }

  export type ResidentSumAggregateOutputType = {
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
  }

  export type ResidentMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    userId: string | null
    residentCode: string | null
    fullName: string | null
    profilePhotoUrl: string | null
    dateOfBirth: Date | null
    gender: string | null
    mobileNumber: string | null
    email: string | null
    emergencyContactName: string | null
    emergencyContactNumber: string | null
    permanentAddress: string | null
    occupation: string | null
    companyOrCollege: string | null
    aadharDocName: string | null
    aadharDocData: string | null
    licenceDocName: string | null
    licenceDocData: string | null
    panDocName: string | null
    panDocData: string | null
    joiningDate: Date | null
    expectedCheckoutDate: Date | null
    propertyId: string | null
    propertyName: string | null
    floorId: string | null
    roomId: string | null
    roomNumber: string | null
    bedId: string | null
    bedNumber: string | null
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    status: $Enums.ResidentStatus | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type ResidentMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    userId: string | null
    residentCode: string | null
    fullName: string | null
    profilePhotoUrl: string | null
    dateOfBirth: Date | null
    gender: string | null
    mobileNumber: string | null
    email: string | null
    emergencyContactName: string | null
    emergencyContactNumber: string | null
    permanentAddress: string | null
    occupation: string | null
    companyOrCollege: string | null
    aadharDocName: string | null
    aadharDocData: string | null
    licenceDocName: string | null
    licenceDocData: string | null
    panDocName: string | null
    panDocData: string | null
    joiningDate: Date | null
    expectedCheckoutDate: Date | null
    propertyId: string | null
    propertyName: string | null
    floorId: string | null
    roomId: string | null
    roomNumber: string | null
    bedId: string | null
    bedNumber: string | null
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    status: $Enums.ResidentStatus | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type ResidentCountAggregateOutputType = {
    id: number
    tenantId: number
    userId: number
    residentCode: number
    fullName: number
    profilePhotoUrl: number
    dateOfBirth: number
    gender: number
    mobileNumber: number
    email: number
    emergencyContactName: number
    emergencyContactNumber: number
    permanentAddress: number
    occupation: number
    companyOrCollege: number
    aadharDocName: number
    aadharDocData: number
    licenceDocName: number
    licenceDocData: number
    panDocName: number
    panDocData: number
    joiningDate: number
    expectedCheckoutDate: number
    propertyId: number
    propertyName: number
    floorId: number
    roomId: number
    roomNumber: number
    bedId: number
    bedNumber: number
    monthlyRent: number
    securityDeposit: number
    status: number
    notes: number
    createdAt: number
    updatedAt: number
    createdBy: number
    updatedBy: number
    _all: number
  }


  export type ResidentAvgAggregateInputType = {
    monthlyRent?: true
    securityDeposit?: true
  }

  export type ResidentSumAggregateInputType = {
    monthlyRent?: true
    securityDeposit?: true
  }

  export type ResidentMinAggregateInputType = {
    id?: true
    tenantId?: true
    userId?: true
    residentCode?: true
    fullName?: true
    profilePhotoUrl?: true
    dateOfBirth?: true
    gender?: true
    mobileNumber?: true
    email?: true
    emergencyContactName?: true
    emergencyContactNumber?: true
    permanentAddress?: true
    occupation?: true
    companyOrCollege?: true
    aadharDocName?: true
    aadharDocData?: true
    licenceDocName?: true
    licenceDocData?: true
    panDocName?: true
    panDocData?: true
    joiningDate?: true
    expectedCheckoutDate?: true
    propertyId?: true
    propertyName?: true
    floorId?: true
    roomId?: true
    roomNumber?: true
    bedId?: true
    bedNumber?: true
    monthlyRent?: true
    securityDeposit?: true
    status?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    createdBy?: true
    updatedBy?: true
  }

  export type ResidentMaxAggregateInputType = {
    id?: true
    tenantId?: true
    userId?: true
    residentCode?: true
    fullName?: true
    profilePhotoUrl?: true
    dateOfBirth?: true
    gender?: true
    mobileNumber?: true
    email?: true
    emergencyContactName?: true
    emergencyContactNumber?: true
    permanentAddress?: true
    occupation?: true
    companyOrCollege?: true
    aadharDocName?: true
    aadharDocData?: true
    licenceDocName?: true
    licenceDocData?: true
    panDocName?: true
    panDocData?: true
    joiningDate?: true
    expectedCheckoutDate?: true
    propertyId?: true
    propertyName?: true
    floorId?: true
    roomId?: true
    roomNumber?: true
    bedId?: true
    bedNumber?: true
    monthlyRent?: true
    securityDeposit?: true
    status?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    createdBy?: true
    updatedBy?: true
  }

  export type ResidentCountAggregateInputType = {
    id?: true
    tenantId?: true
    userId?: true
    residentCode?: true
    fullName?: true
    profilePhotoUrl?: true
    dateOfBirth?: true
    gender?: true
    mobileNumber?: true
    email?: true
    emergencyContactName?: true
    emergencyContactNumber?: true
    permanentAddress?: true
    occupation?: true
    companyOrCollege?: true
    aadharDocName?: true
    aadharDocData?: true
    licenceDocName?: true
    licenceDocData?: true
    panDocName?: true
    panDocData?: true
    joiningDate?: true
    expectedCheckoutDate?: true
    propertyId?: true
    propertyName?: true
    floorId?: true
    roomId?: true
    roomNumber?: true
    bedId?: true
    bedNumber?: true
    monthlyRent?: true
    securityDeposit?: true
    status?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    createdBy?: true
    updatedBy?: true
    _all?: true
  }

  export type ResidentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Resident to aggregate.
     */
    where?: ResidentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Residents to fetch.
     */
    orderBy?: ResidentOrderByWithRelationInput | ResidentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResidentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Residents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Residents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Residents
    **/
    _count?: true | ResidentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResidentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResidentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResidentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResidentMaxAggregateInputType
  }

  export type GetResidentAggregateType<T extends ResidentAggregateArgs> = {
        [P in keyof T & keyof AggregateResident]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResident[P]>
      : GetScalarType<T[P], AggregateResident[P]>
  }




  export type ResidentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResidentWhereInput
    orderBy?: ResidentOrderByWithAggregationInput | ResidentOrderByWithAggregationInput[]
    by: ResidentScalarFieldEnum[] | ResidentScalarFieldEnum
    having?: ResidentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResidentCountAggregateInputType | true
    _avg?: ResidentAvgAggregateInputType
    _sum?: ResidentSumAggregateInputType
    _min?: ResidentMinAggregateInputType
    _max?: ResidentMaxAggregateInputType
  }

  export type ResidentGroupByOutputType = {
    id: string
    tenantId: string
    userId: string | null
    residentCode: string
    fullName: string
    profilePhotoUrl: string | null
    dateOfBirth: Date | null
    gender: string | null
    mobileNumber: string
    email: string | null
    emergencyContactName: string | null
    emergencyContactNumber: string | null
    permanentAddress: string | null
    occupation: string | null
    companyOrCollege: string | null
    aadharDocName: string | null
    aadharDocData: string | null
    licenceDocName: string | null
    licenceDocData: string | null
    panDocName: string | null
    panDocData: string | null
    joiningDate: Date
    expectedCheckoutDate: Date | null
    propertyId: string | null
    propertyName: string | null
    floorId: string | null
    roomId: string | null
    roomNumber: string | null
    bedId: string | null
    bedNumber: string | null
    monthlyRent: Decimal
    securityDeposit: Decimal
    status: $Enums.ResidentStatus
    notes: string | null
    createdAt: Date
    updatedAt: Date
    createdBy: string | null
    updatedBy: string | null
    _count: ResidentCountAggregateOutputType | null
    _avg: ResidentAvgAggregateOutputType | null
    _sum: ResidentSumAggregateOutputType | null
    _min: ResidentMinAggregateOutputType | null
    _max: ResidentMaxAggregateOutputType | null
  }

  type GetResidentGroupByPayload<T extends ResidentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResidentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResidentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResidentGroupByOutputType[P]>
            : GetScalarType<T[P], ResidentGroupByOutputType[P]>
        }
      >
    >


  export type ResidentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    userId?: boolean
    residentCode?: boolean
    fullName?: boolean
    profilePhotoUrl?: boolean
    dateOfBirth?: boolean
    gender?: boolean
    mobileNumber?: boolean
    email?: boolean
    emergencyContactName?: boolean
    emergencyContactNumber?: boolean
    permanentAddress?: boolean
    occupation?: boolean
    companyOrCollege?: boolean
    aadharDocName?: boolean
    aadharDocData?: boolean
    licenceDocName?: boolean
    licenceDocData?: boolean
    panDocName?: boolean
    panDocData?: boolean
    joiningDate?: boolean
    expectedCheckoutDate?: boolean
    propertyId?: boolean
    propertyName?: boolean
    floorId?: boolean
    roomId?: boolean
    roomNumber?: boolean
    bedId?: boolean
    bedNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    status?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    allocations?: boolean | Resident$allocationsArgs<ExtArgs>
    checkouts?: boolean | Resident$checkoutsArgs<ExtArgs>
    _count?: boolean | ResidentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resident"]>

  export type ResidentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    userId?: boolean
    residentCode?: boolean
    fullName?: boolean
    profilePhotoUrl?: boolean
    dateOfBirth?: boolean
    gender?: boolean
    mobileNumber?: boolean
    email?: boolean
    emergencyContactName?: boolean
    emergencyContactNumber?: boolean
    permanentAddress?: boolean
    occupation?: boolean
    companyOrCollege?: boolean
    aadharDocName?: boolean
    aadharDocData?: boolean
    licenceDocName?: boolean
    licenceDocData?: boolean
    panDocName?: boolean
    panDocData?: boolean
    joiningDate?: boolean
    expectedCheckoutDate?: boolean
    propertyId?: boolean
    propertyName?: boolean
    floorId?: boolean
    roomId?: boolean
    roomNumber?: boolean
    bedId?: boolean
    bedNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    status?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
  }, ExtArgs["result"]["resident"]>

  export type ResidentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    userId?: boolean
    residentCode?: boolean
    fullName?: boolean
    profilePhotoUrl?: boolean
    dateOfBirth?: boolean
    gender?: boolean
    mobileNumber?: boolean
    email?: boolean
    emergencyContactName?: boolean
    emergencyContactNumber?: boolean
    permanentAddress?: boolean
    occupation?: boolean
    companyOrCollege?: boolean
    aadharDocName?: boolean
    aadharDocData?: boolean
    licenceDocName?: boolean
    licenceDocData?: boolean
    panDocName?: boolean
    panDocData?: boolean
    joiningDate?: boolean
    expectedCheckoutDate?: boolean
    propertyId?: boolean
    propertyName?: boolean
    floorId?: boolean
    roomId?: boolean
    roomNumber?: boolean
    bedId?: boolean
    bedNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    status?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
  }, ExtArgs["result"]["resident"]>

  export type ResidentSelectScalar = {
    id?: boolean
    tenantId?: boolean
    userId?: boolean
    residentCode?: boolean
    fullName?: boolean
    profilePhotoUrl?: boolean
    dateOfBirth?: boolean
    gender?: boolean
    mobileNumber?: boolean
    email?: boolean
    emergencyContactName?: boolean
    emergencyContactNumber?: boolean
    permanentAddress?: boolean
    occupation?: boolean
    companyOrCollege?: boolean
    aadharDocName?: boolean
    aadharDocData?: boolean
    licenceDocName?: boolean
    licenceDocData?: boolean
    panDocName?: boolean
    panDocData?: boolean
    joiningDate?: boolean
    expectedCheckoutDate?: boolean
    propertyId?: boolean
    propertyName?: boolean
    floorId?: boolean
    roomId?: boolean
    roomNumber?: boolean
    bedId?: boolean
    bedNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    status?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
  }

  export type ResidentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "userId" | "residentCode" | "fullName" | "profilePhotoUrl" | "dateOfBirth" | "gender" | "mobileNumber" | "email" | "emergencyContactName" | "emergencyContactNumber" | "permanentAddress" | "occupation" | "companyOrCollege" | "aadharDocName" | "aadharDocData" | "licenceDocName" | "licenceDocData" | "panDocName" | "panDocData" | "joiningDate" | "expectedCheckoutDate" | "propertyId" | "propertyName" | "floorId" | "roomId" | "roomNumber" | "bedId" | "bedNumber" | "monthlyRent" | "securityDeposit" | "status" | "notes" | "createdAt" | "updatedAt" | "createdBy" | "updatedBy", ExtArgs["result"]["resident"]>
  export type ResidentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    allocations?: boolean | Resident$allocationsArgs<ExtArgs>
    checkouts?: boolean | Resident$checkoutsArgs<ExtArgs>
    _count?: boolean | ResidentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ResidentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ResidentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ResidentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Resident"
    objects: {
      allocations: Prisma.$ResidentAllocationPayload<ExtArgs>[]
      checkouts: Prisma.$ResidentCheckoutPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      userId: string | null
      residentCode: string
      fullName: string
      profilePhotoUrl: string | null
      dateOfBirth: Date | null
      gender: string | null
      mobileNumber: string
      email: string | null
      emergencyContactName: string | null
      emergencyContactNumber: string | null
      permanentAddress: string | null
      occupation: string | null
      companyOrCollege: string | null
      aadharDocName: string | null
      aadharDocData: string | null
      licenceDocName: string | null
      licenceDocData: string | null
      panDocName: string | null
      panDocData: string | null
      joiningDate: Date
      expectedCheckoutDate: Date | null
      propertyId: string | null
      propertyName: string | null
      floorId: string | null
      roomId: string | null
      roomNumber: string | null
      bedId: string | null
      bedNumber: string | null
      monthlyRent: Prisma.Decimal
      securityDeposit: Prisma.Decimal
      status: $Enums.ResidentStatus
      notes: string | null
      createdAt: Date
      updatedAt: Date
      createdBy: string | null
      updatedBy: string | null
    }, ExtArgs["result"]["resident"]>
    composites: {}
  }

  type ResidentGetPayload<S extends boolean | null | undefined | ResidentDefaultArgs> = $Result.GetResult<Prisma.$ResidentPayload, S>

  type ResidentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResidentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResidentCountAggregateInputType | true
    }

  export interface ResidentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Resident'], meta: { name: 'Resident' } }
    /**
     * Find zero or one Resident that matches the filter.
     * @param {ResidentFindUniqueArgs} args - Arguments to find a Resident
     * @example
     * // Get one Resident
     * const resident = await prisma.resident.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResidentFindUniqueArgs>(args: SelectSubset<T, ResidentFindUniqueArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Resident that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResidentFindUniqueOrThrowArgs} args - Arguments to find a Resident
     * @example
     * // Get one Resident
     * const resident = await prisma.resident.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResidentFindUniqueOrThrowArgs>(args: SelectSubset<T, ResidentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Resident that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentFindFirstArgs} args - Arguments to find a Resident
     * @example
     * // Get one Resident
     * const resident = await prisma.resident.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResidentFindFirstArgs>(args?: SelectSubset<T, ResidentFindFirstArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Resident that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentFindFirstOrThrowArgs} args - Arguments to find a Resident
     * @example
     * // Get one Resident
     * const resident = await prisma.resident.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResidentFindFirstOrThrowArgs>(args?: SelectSubset<T, ResidentFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Residents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Residents
     * const residents = await prisma.resident.findMany()
     * 
     * // Get first 10 Residents
     * const residents = await prisma.resident.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const residentWithIdOnly = await prisma.resident.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResidentFindManyArgs>(args?: SelectSubset<T, ResidentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Resident.
     * @param {ResidentCreateArgs} args - Arguments to create a Resident.
     * @example
     * // Create one Resident
     * const Resident = await prisma.resident.create({
     *   data: {
     *     // ... data to create a Resident
     *   }
     * })
     * 
     */
    create<T extends ResidentCreateArgs>(args: SelectSubset<T, ResidentCreateArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Residents.
     * @param {ResidentCreateManyArgs} args - Arguments to create many Residents.
     * @example
     * // Create many Residents
     * const resident = await prisma.resident.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResidentCreateManyArgs>(args?: SelectSubset<T, ResidentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Residents and returns the data saved in the database.
     * @param {ResidentCreateManyAndReturnArgs} args - Arguments to create many Residents.
     * @example
     * // Create many Residents
     * const resident = await prisma.resident.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Residents and only return the `id`
     * const residentWithIdOnly = await prisma.resident.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResidentCreateManyAndReturnArgs>(args?: SelectSubset<T, ResidentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Resident.
     * @param {ResidentDeleteArgs} args - Arguments to delete one Resident.
     * @example
     * // Delete one Resident
     * const Resident = await prisma.resident.delete({
     *   where: {
     *     // ... filter to delete one Resident
     *   }
     * })
     * 
     */
    delete<T extends ResidentDeleteArgs>(args: SelectSubset<T, ResidentDeleteArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Resident.
     * @param {ResidentUpdateArgs} args - Arguments to update one Resident.
     * @example
     * // Update one Resident
     * const resident = await prisma.resident.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResidentUpdateArgs>(args: SelectSubset<T, ResidentUpdateArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Residents.
     * @param {ResidentDeleteManyArgs} args - Arguments to filter Residents to delete.
     * @example
     * // Delete a few Residents
     * const { count } = await prisma.resident.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResidentDeleteManyArgs>(args?: SelectSubset<T, ResidentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Residents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Residents
     * const resident = await prisma.resident.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResidentUpdateManyArgs>(args: SelectSubset<T, ResidentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Residents and returns the data updated in the database.
     * @param {ResidentUpdateManyAndReturnArgs} args - Arguments to update many Residents.
     * @example
     * // Update many Residents
     * const resident = await prisma.resident.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Residents and only return the `id`
     * const residentWithIdOnly = await prisma.resident.updateManyAndReturn({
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
    updateManyAndReturn<T extends ResidentUpdateManyAndReturnArgs>(args: SelectSubset<T, ResidentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Resident.
     * @param {ResidentUpsertArgs} args - Arguments to update or create a Resident.
     * @example
     * // Update or create a Resident
     * const resident = await prisma.resident.upsert({
     *   create: {
     *     // ... data to create a Resident
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Resident we want to update
     *   }
     * })
     */
    upsert<T extends ResidentUpsertArgs>(args: SelectSubset<T, ResidentUpsertArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Residents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentCountArgs} args - Arguments to filter Residents to count.
     * @example
     * // Count the number of Residents
     * const count = await prisma.resident.count({
     *   where: {
     *     // ... the filter for the Residents we want to count
     *   }
     * })
    **/
    count<T extends ResidentCountArgs>(
      args?: Subset<T, ResidentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResidentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Resident.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ResidentAggregateArgs>(args: Subset<T, ResidentAggregateArgs>): Prisma.PrismaPromise<GetResidentAggregateType<T>>

    /**
     * Group by Resident.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentGroupByArgs} args - Group by arguments.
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
      T extends ResidentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResidentGroupByArgs['orderBy'] }
        : { orderBy?: ResidentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ResidentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResidentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Resident model
   */
  readonly fields: ResidentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Resident.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResidentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    allocations<T extends Resident$allocationsArgs<ExtArgs> = {}>(args?: Subset<T, Resident$allocationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    checkouts<T extends Resident$checkoutsArgs<ExtArgs> = {}>(args?: Subset<T, Resident$checkoutsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Resident model
   */
  interface ResidentFieldRefs {
    readonly id: FieldRef<"Resident", 'String'>
    readonly tenantId: FieldRef<"Resident", 'String'>
    readonly userId: FieldRef<"Resident", 'String'>
    readonly residentCode: FieldRef<"Resident", 'String'>
    readonly fullName: FieldRef<"Resident", 'String'>
    readonly profilePhotoUrl: FieldRef<"Resident", 'String'>
    readonly dateOfBirth: FieldRef<"Resident", 'DateTime'>
    readonly gender: FieldRef<"Resident", 'String'>
    readonly mobileNumber: FieldRef<"Resident", 'String'>
    readonly email: FieldRef<"Resident", 'String'>
    readonly emergencyContactName: FieldRef<"Resident", 'String'>
    readonly emergencyContactNumber: FieldRef<"Resident", 'String'>
    readonly permanentAddress: FieldRef<"Resident", 'String'>
    readonly occupation: FieldRef<"Resident", 'String'>
    readonly companyOrCollege: FieldRef<"Resident", 'String'>
    readonly aadharDocName: FieldRef<"Resident", 'String'>
    readonly aadharDocData: FieldRef<"Resident", 'String'>
    readonly licenceDocName: FieldRef<"Resident", 'String'>
    readonly licenceDocData: FieldRef<"Resident", 'String'>
    readonly panDocName: FieldRef<"Resident", 'String'>
    readonly panDocData: FieldRef<"Resident", 'String'>
    readonly joiningDate: FieldRef<"Resident", 'DateTime'>
    readonly expectedCheckoutDate: FieldRef<"Resident", 'DateTime'>
    readonly propertyId: FieldRef<"Resident", 'String'>
    readonly propertyName: FieldRef<"Resident", 'String'>
    readonly floorId: FieldRef<"Resident", 'String'>
    readonly roomId: FieldRef<"Resident", 'String'>
    readonly roomNumber: FieldRef<"Resident", 'String'>
    readonly bedId: FieldRef<"Resident", 'String'>
    readonly bedNumber: FieldRef<"Resident", 'String'>
    readonly monthlyRent: FieldRef<"Resident", 'Decimal'>
    readonly securityDeposit: FieldRef<"Resident", 'Decimal'>
    readonly status: FieldRef<"Resident", 'ResidentStatus'>
    readonly notes: FieldRef<"Resident", 'String'>
    readonly createdAt: FieldRef<"Resident", 'DateTime'>
    readonly updatedAt: FieldRef<"Resident", 'DateTime'>
    readonly createdBy: FieldRef<"Resident", 'String'>
    readonly updatedBy: FieldRef<"Resident", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Resident findUnique
   */
  export type ResidentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
    /**
     * Filter, which Resident to fetch.
     */
    where: ResidentWhereUniqueInput
  }

  /**
   * Resident findUniqueOrThrow
   */
  export type ResidentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
    /**
     * Filter, which Resident to fetch.
     */
    where: ResidentWhereUniqueInput
  }

  /**
   * Resident findFirst
   */
  export type ResidentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
    /**
     * Filter, which Resident to fetch.
     */
    where?: ResidentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Residents to fetch.
     */
    orderBy?: ResidentOrderByWithRelationInput | ResidentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Residents.
     */
    cursor?: ResidentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Residents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Residents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Residents.
     */
    distinct?: ResidentScalarFieldEnum | ResidentScalarFieldEnum[]
  }

  /**
   * Resident findFirstOrThrow
   */
  export type ResidentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
    /**
     * Filter, which Resident to fetch.
     */
    where?: ResidentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Residents to fetch.
     */
    orderBy?: ResidentOrderByWithRelationInput | ResidentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Residents.
     */
    cursor?: ResidentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Residents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Residents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Residents.
     */
    distinct?: ResidentScalarFieldEnum | ResidentScalarFieldEnum[]
  }

  /**
   * Resident findMany
   */
  export type ResidentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
    /**
     * Filter, which Residents to fetch.
     */
    where?: ResidentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Residents to fetch.
     */
    orderBy?: ResidentOrderByWithRelationInput | ResidentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Residents.
     */
    cursor?: ResidentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Residents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Residents.
     */
    skip?: number
    distinct?: ResidentScalarFieldEnum | ResidentScalarFieldEnum[]
  }

  /**
   * Resident create
   */
  export type ResidentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
    /**
     * The data needed to create a Resident.
     */
    data: XOR<ResidentCreateInput, ResidentUncheckedCreateInput>
  }

  /**
   * Resident createMany
   */
  export type ResidentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Residents.
     */
    data: ResidentCreateManyInput | ResidentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Resident createManyAndReturn
   */
  export type ResidentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * The data used to create many Residents.
     */
    data: ResidentCreateManyInput | ResidentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Resident update
   */
  export type ResidentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
    /**
     * The data needed to update a Resident.
     */
    data: XOR<ResidentUpdateInput, ResidentUncheckedUpdateInput>
    /**
     * Choose, which Resident to update.
     */
    where: ResidentWhereUniqueInput
  }

  /**
   * Resident updateMany
   */
  export type ResidentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Residents.
     */
    data: XOR<ResidentUpdateManyMutationInput, ResidentUncheckedUpdateManyInput>
    /**
     * Filter which Residents to update
     */
    where?: ResidentWhereInput
    /**
     * Limit how many Residents to update.
     */
    limit?: number
  }

  /**
   * Resident updateManyAndReturn
   */
  export type ResidentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * The data used to update Residents.
     */
    data: XOR<ResidentUpdateManyMutationInput, ResidentUncheckedUpdateManyInput>
    /**
     * Filter which Residents to update
     */
    where?: ResidentWhereInput
    /**
     * Limit how many Residents to update.
     */
    limit?: number
  }

  /**
   * Resident upsert
   */
  export type ResidentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
    /**
     * The filter to search for the Resident to update in case it exists.
     */
    where: ResidentWhereUniqueInput
    /**
     * In case the Resident found by the `where` argument doesn't exist, create a new Resident with this data.
     */
    create: XOR<ResidentCreateInput, ResidentUncheckedCreateInput>
    /**
     * In case the Resident was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResidentUpdateInput, ResidentUncheckedUpdateInput>
  }

  /**
   * Resident delete
   */
  export type ResidentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
    /**
     * Filter which Resident to delete.
     */
    where: ResidentWhereUniqueInput
  }

  /**
   * Resident deleteMany
   */
  export type ResidentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Residents to delete
     */
    where?: ResidentWhereInput
    /**
     * Limit how many Residents to delete.
     */
    limit?: number
  }

  /**
   * Resident.allocations
   */
  export type Resident$allocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    where?: ResidentAllocationWhereInput
    orderBy?: ResidentAllocationOrderByWithRelationInput | ResidentAllocationOrderByWithRelationInput[]
    cursor?: ResidentAllocationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResidentAllocationScalarFieldEnum | ResidentAllocationScalarFieldEnum[]
  }

  /**
   * Resident.checkouts
   */
  export type Resident$checkoutsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    where?: ResidentCheckoutWhereInput
    orderBy?: ResidentCheckoutOrderByWithRelationInput | ResidentCheckoutOrderByWithRelationInput[]
    cursor?: ResidentCheckoutWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResidentCheckoutScalarFieldEnum | ResidentCheckoutScalarFieldEnum[]
  }

  /**
   * Resident without action
   */
  export type ResidentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resident
     */
    select?: ResidentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resident
     */
    omit?: ResidentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentInclude<ExtArgs> | null
  }


  /**
   * Model ResidentAllocation
   */

  export type AggregateResidentAllocation = {
    _count: ResidentAllocationCountAggregateOutputType | null
    _avg: ResidentAllocationAvgAggregateOutputType | null
    _sum: ResidentAllocationSumAggregateOutputType | null
    _min: ResidentAllocationMinAggregateOutputType | null
    _max: ResidentAllocationMaxAggregateOutputType | null
  }

  export type ResidentAllocationAvgAggregateOutputType = {
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
  }

  export type ResidentAllocationSumAggregateOutputType = {
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
  }

  export type ResidentAllocationMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    propertyId: string | null
    propertyName: string | null
    roomId: string | null
    roomNumber: string | null
    bedId: string | null
    bedNumber: string | null
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    startDate: Date | null
    endDate: Date | null
    isActive: boolean | null
    notes: string | null
    createdAt: Date | null
    createdBy: string | null
  }

  export type ResidentAllocationMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    propertyId: string | null
    propertyName: string | null
    roomId: string | null
    roomNumber: string | null
    bedId: string | null
    bedNumber: string | null
    monthlyRent: Decimal | null
    securityDeposit: Decimal | null
    startDate: Date | null
    endDate: Date | null
    isActive: boolean | null
    notes: string | null
    createdAt: Date | null
    createdBy: string | null
  }

  export type ResidentAllocationCountAggregateOutputType = {
    id: number
    tenantId: number
    residentId: number
    propertyId: number
    propertyName: number
    roomId: number
    roomNumber: number
    bedId: number
    bedNumber: number
    monthlyRent: number
    securityDeposit: number
    startDate: number
    endDate: number
    isActive: number
    notes: number
    createdAt: number
    createdBy: number
    _all: number
  }


  export type ResidentAllocationAvgAggregateInputType = {
    monthlyRent?: true
    securityDeposit?: true
  }

  export type ResidentAllocationSumAggregateInputType = {
    monthlyRent?: true
    securityDeposit?: true
  }

  export type ResidentAllocationMinAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    propertyId?: true
    propertyName?: true
    roomId?: true
    roomNumber?: true
    bedId?: true
    bedNumber?: true
    monthlyRent?: true
    securityDeposit?: true
    startDate?: true
    endDate?: true
    isActive?: true
    notes?: true
    createdAt?: true
    createdBy?: true
  }

  export type ResidentAllocationMaxAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    propertyId?: true
    propertyName?: true
    roomId?: true
    roomNumber?: true
    bedId?: true
    bedNumber?: true
    monthlyRent?: true
    securityDeposit?: true
    startDate?: true
    endDate?: true
    isActive?: true
    notes?: true
    createdAt?: true
    createdBy?: true
  }

  export type ResidentAllocationCountAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    propertyId?: true
    propertyName?: true
    roomId?: true
    roomNumber?: true
    bedId?: true
    bedNumber?: true
    monthlyRent?: true
    securityDeposit?: true
    startDate?: true
    endDate?: true
    isActive?: true
    notes?: true
    createdAt?: true
    createdBy?: true
    _all?: true
  }

  export type ResidentAllocationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResidentAllocation to aggregate.
     */
    where?: ResidentAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentAllocations to fetch.
     */
    orderBy?: ResidentAllocationOrderByWithRelationInput | ResidentAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResidentAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResidentAllocations
    **/
    _count?: true | ResidentAllocationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResidentAllocationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResidentAllocationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResidentAllocationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResidentAllocationMaxAggregateInputType
  }

  export type GetResidentAllocationAggregateType<T extends ResidentAllocationAggregateArgs> = {
        [P in keyof T & keyof AggregateResidentAllocation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResidentAllocation[P]>
      : GetScalarType<T[P], AggregateResidentAllocation[P]>
  }




  export type ResidentAllocationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResidentAllocationWhereInput
    orderBy?: ResidentAllocationOrderByWithAggregationInput | ResidentAllocationOrderByWithAggregationInput[]
    by: ResidentAllocationScalarFieldEnum[] | ResidentAllocationScalarFieldEnum
    having?: ResidentAllocationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResidentAllocationCountAggregateInputType | true
    _avg?: ResidentAllocationAvgAggregateInputType
    _sum?: ResidentAllocationSumAggregateInputType
    _min?: ResidentAllocationMinAggregateInputType
    _max?: ResidentAllocationMaxAggregateInputType
  }

  export type ResidentAllocationGroupByOutputType = {
    id: string
    tenantId: string
    residentId: string
    propertyId: string
    propertyName: string | null
    roomId: string
    roomNumber: string | null
    bedId: string
    bedNumber: string | null
    monthlyRent: Decimal
    securityDeposit: Decimal
    startDate: Date
    endDate: Date | null
    isActive: boolean
    notes: string | null
    createdAt: Date
    createdBy: string | null
    _count: ResidentAllocationCountAggregateOutputType | null
    _avg: ResidentAllocationAvgAggregateOutputType | null
    _sum: ResidentAllocationSumAggregateOutputType | null
    _min: ResidentAllocationMinAggregateOutputType | null
    _max: ResidentAllocationMaxAggregateOutputType | null
  }

  type GetResidentAllocationGroupByPayload<T extends ResidentAllocationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResidentAllocationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResidentAllocationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResidentAllocationGroupByOutputType[P]>
            : GetScalarType<T[P], ResidentAllocationGroupByOutputType[P]>
        }
      >
    >


  export type ResidentAllocationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    propertyId?: boolean
    propertyName?: boolean
    roomId?: boolean
    roomNumber?: boolean
    bedId?: boolean
    bedNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    notes?: boolean
    createdAt?: boolean
    createdBy?: boolean
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentAllocation"]>

  export type ResidentAllocationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    propertyId?: boolean
    propertyName?: boolean
    roomId?: boolean
    roomNumber?: boolean
    bedId?: boolean
    bedNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    notes?: boolean
    createdAt?: boolean
    createdBy?: boolean
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentAllocation"]>

  export type ResidentAllocationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    propertyId?: boolean
    propertyName?: boolean
    roomId?: boolean
    roomNumber?: boolean
    bedId?: boolean
    bedNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    notes?: boolean
    createdAt?: boolean
    createdBy?: boolean
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentAllocation"]>

  export type ResidentAllocationSelectScalar = {
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    propertyId?: boolean
    propertyName?: boolean
    roomId?: boolean
    roomNumber?: boolean
    bedId?: boolean
    bedNumber?: boolean
    monthlyRent?: boolean
    securityDeposit?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    notes?: boolean
    createdAt?: boolean
    createdBy?: boolean
  }

  export type ResidentAllocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "residentId" | "propertyId" | "propertyName" | "roomId" | "roomNumber" | "bedId" | "bedNumber" | "monthlyRent" | "securityDeposit" | "startDate" | "endDate" | "isActive" | "notes" | "createdAt" | "createdBy", ExtArgs["result"]["residentAllocation"]>
  export type ResidentAllocationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }
  export type ResidentAllocationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }
  export type ResidentAllocationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }

  export type $ResidentAllocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResidentAllocation"
    objects: {
      resident: Prisma.$ResidentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      residentId: string
      propertyId: string
      propertyName: string | null
      roomId: string
      roomNumber: string | null
      bedId: string
      bedNumber: string | null
      monthlyRent: Prisma.Decimal
      securityDeposit: Prisma.Decimal
      startDate: Date
      endDate: Date | null
      isActive: boolean
      notes: string | null
      createdAt: Date
      createdBy: string | null
    }, ExtArgs["result"]["residentAllocation"]>
    composites: {}
  }

  type ResidentAllocationGetPayload<S extends boolean | null | undefined | ResidentAllocationDefaultArgs> = $Result.GetResult<Prisma.$ResidentAllocationPayload, S>

  type ResidentAllocationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResidentAllocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResidentAllocationCountAggregateInputType | true
    }

  export interface ResidentAllocationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResidentAllocation'], meta: { name: 'ResidentAllocation' } }
    /**
     * Find zero or one ResidentAllocation that matches the filter.
     * @param {ResidentAllocationFindUniqueArgs} args - Arguments to find a ResidentAllocation
     * @example
     * // Get one ResidentAllocation
     * const residentAllocation = await prisma.residentAllocation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResidentAllocationFindUniqueArgs>(args: SelectSubset<T, ResidentAllocationFindUniqueArgs<ExtArgs>>): Prisma__ResidentAllocationClient<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResidentAllocation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResidentAllocationFindUniqueOrThrowArgs} args - Arguments to find a ResidentAllocation
     * @example
     * // Get one ResidentAllocation
     * const residentAllocation = await prisma.residentAllocation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResidentAllocationFindUniqueOrThrowArgs>(args: SelectSubset<T, ResidentAllocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResidentAllocationClient<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResidentAllocation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentAllocationFindFirstArgs} args - Arguments to find a ResidentAllocation
     * @example
     * // Get one ResidentAllocation
     * const residentAllocation = await prisma.residentAllocation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResidentAllocationFindFirstArgs>(args?: SelectSubset<T, ResidentAllocationFindFirstArgs<ExtArgs>>): Prisma__ResidentAllocationClient<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResidentAllocation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentAllocationFindFirstOrThrowArgs} args - Arguments to find a ResidentAllocation
     * @example
     * // Get one ResidentAllocation
     * const residentAllocation = await prisma.residentAllocation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResidentAllocationFindFirstOrThrowArgs>(args?: SelectSubset<T, ResidentAllocationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResidentAllocationClient<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResidentAllocations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentAllocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResidentAllocations
     * const residentAllocations = await prisma.residentAllocation.findMany()
     * 
     * // Get first 10 ResidentAllocations
     * const residentAllocations = await prisma.residentAllocation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const residentAllocationWithIdOnly = await prisma.residentAllocation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResidentAllocationFindManyArgs>(args?: SelectSubset<T, ResidentAllocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResidentAllocation.
     * @param {ResidentAllocationCreateArgs} args - Arguments to create a ResidentAllocation.
     * @example
     * // Create one ResidentAllocation
     * const ResidentAllocation = await prisma.residentAllocation.create({
     *   data: {
     *     // ... data to create a ResidentAllocation
     *   }
     * })
     * 
     */
    create<T extends ResidentAllocationCreateArgs>(args: SelectSubset<T, ResidentAllocationCreateArgs<ExtArgs>>): Prisma__ResidentAllocationClient<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResidentAllocations.
     * @param {ResidentAllocationCreateManyArgs} args - Arguments to create many ResidentAllocations.
     * @example
     * // Create many ResidentAllocations
     * const residentAllocation = await prisma.residentAllocation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResidentAllocationCreateManyArgs>(args?: SelectSubset<T, ResidentAllocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResidentAllocations and returns the data saved in the database.
     * @param {ResidentAllocationCreateManyAndReturnArgs} args - Arguments to create many ResidentAllocations.
     * @example
     * // Create many ResidentAllocations
     * const residentAllocation = await prisma.residentAllocation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResidentAllocations and only return the `id`
     * const residentAllocationWithIdOnly = await prisma.residentAllocation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResidentAllocationCreateManyAndReturnArgs>(args?: SelectSubset<T, ResidentAllocationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResidentAllocation.
     * @param {ResidentAllocationDeleteArgs} args - Arguments to delete one ResidentAllocation.
     * @example
     * // Delete one ResidentAllocation
     * const ResidentAllocation = await prisma.residentAllocation.delete({
     *   where: {
     *     // ... filter to delete one ResidentAllocation
     *   }
     * })
     * 
     */
    delete<T extends ResidentAllocationDeleteArgs>(args: SelectSubset<T, ResidentAllocationDeleteArgs<ExtArgs>>): Prisma__ResidentAllocationClient<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResidentAllocation.
     * @param {ResidentAllocationUpdateArgs} args - Arguments to update one ResidentAllocation.
     * @example
     * // Update one ResidentAllocation
     * const residentAllocation = await prisma.residentAllocation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResidentAllocationUpdateArgs>(args: SelectSubset<T, ResidentAllocationUpdateArgs<ExtArgs>>): Prisma__ResidentAllocationClient<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResidentAllocations.
     * @param {ResidentAllocationDeleteManyArgs} args - Arguments to filter ResidentAllocations to delete.
     * @example
     * // Delete a few ResidentAllocations
     * const { count } = await prisma.residentAllocation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResidentAllocationDeleteManyArgs>(args?: SelectSubset<T, ResidentAllocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResidentAllocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentAllocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResidentAllocations
     * const residentAllocation = await prisma.residentAllocation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResidentAllocationUpdateManyArgs>(args: SelectSubset<T, ResidentAllocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResidentAllocations and returns the data updated in the database.
     * @param {ResidentAllocationUpdateManyAndReturnArgs} args - Arguments to update many ResidentAllocations.
     * @example
     * // Update many ResidentAllocations
     * const residentAllocation = await prisma.residentAllocation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResidentAllocations and only return the `id`
     * const residentAllocationWithIdOnly = await prisma.residentAllocation.updateManyAndReturn({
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
    updateManyAndReturn<T extends ResidentAllocationUpdateManyAndReturnArgs>(args: SelectSubset<T, ResidentAllocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResidentAllocation.
     * @param {ResidentAllocationUpsertArgs} args - Arguments to update or create a ResidentAllocation.
     * @example
     * // Update or create a ResidentAllocation
     * const residentAllocation = await prisma.residentAllocation.upsert({
     *   create: {
     *     // ... data to create a ResidentAllocation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResidentAllocation we want to update
     *   }
     * })
     */
    upsert<T extends ResidentAllocationUpsertArgs>(args: SelectSubset<T, ResidentAllocationUpsertArgs<ExtArgs>>): Prisma__ResidentAllocationClient<$Result.GetResult<Prisma.$ResidentAllocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResidentAllocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentAllocationCountArgs} args - Arguments to filter ResidentAllocations to count.
     * @example
     * // Count the number of ResidentAllocations
     * const count = await prisma.residentAllocation.count({
     *   where: {
     *     // ... the filter for the ResidentAllocations we want to count
     *   }
     * })
    **/
    count<T extends ResidentAllocationCountArgs>(
      args?: Subset<T, ResidentAllocationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResidentAllocationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResidentAllocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentAllocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ResidentAllocationAggregateArgs>(args: Subset<T, ResidentAllocationAggregateArgs>): Prisma.PrismaPromise<GetResidentAllocationAggregateType<T>>

    /**
     * Group by ResidentAllocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentAllocationGroupByArgs} args - Group by arguments.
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
      T extends ResidentAllocationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResidentAllocationGroupByArgs['orderBy'] }
        : { orderBy?: ResidentAllocationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ResidentAllocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResidentAllocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResidentAllocation model
   */
  readonly fields: ResidentAllocationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResidentAllocation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResidentAllocationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    resident<T extends ResidentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ResidentDefaultArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ResidentAllocation model
   */
  interface ResidentAllocationFieldRefs {
    readonly id: FieldRef<"ResidentAllocation", 'String'>
    readonly tenantId: FieldRef<"ResidentAllocation", 'String'>
    readonly residentId: FieldRef<"ResidentAllocation", 'String'>
    readonly propertyId: FieldRef<"ResidentAllocation", 'String'>
    readonly propertyName: FieldRef<"ResidentAllocation", 'String'>
    readonly roomId: FieldRef<"ResidentAllocation", 'String'>
    readonly roomNumber: FieldRef<"ResidentAllocation", 'String'>
    readonly bedId: FieldRef<"ResidentAllocation", 'String'>
    readonly bedNumber: FieldRef<"ResidentAllocation", 'String'>
    readonly monthlyRent: FieldRef<"ResidentAllocation", 'Decimal'>
    readonly securityDeposit: FieldRef<"ResidentAllocation", 'Decimal'>
    readonly startDate: FieldRef<"ResidentAllocation", 'DateTime'>
    readonly endDate: FieldRef<"ResidentAllocation", 'DateTime'>
    readonly isActive: FieldRef<"ResidentAllocation", 'Boolean'>
    readonly notes: FieldRef<"ResidentAllocation", 'String'>
    readonly createdAt: FieldRef<"ResidentAllocation", 'DateTime'>
    readonly createdBy: FieldRef<"ResidentAllocation", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ResidentAllocation findUnique
   */
  export type ResidentAllocationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which ResidentAllocation to fetch.
     */
    where: ResidentAllocationWhereUniqueInput
  }

  /**
   * ResidentAllocation findUniqueOrThrow
   */
  export type ResidentAllocationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which ResidentAllocation to fetch.
     */
    where: ResidentAllocationWhereUniqueInput
  }

  /**
   * ResidentAllocation findFirst
   */
  export type ResidentAllocationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which ResidentAllocation to fetch.
     */
    where?: ResidentAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentAllocations to fetch.
     */
    orderBy?: ResidentAllocationOrderByWithRelationInput | ResidentAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResidentAllocations.
     */
    cursor?: ResidentAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResidentAllocations.
     */
    distinct?: ResidentAllocationScalarFieldEnum | ResidentAllocationScalarFieldEnum[]
  }

  /**
   * ResidentAllocation findFirstOrThrow
   */
  export type ResidentAllocationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which ResidentAllocation to fetch.
     */
    where?: ResidentAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentAllocations to fetch.
     */
    orderBy?: ResidentAllocationOrderByWithRelationInput | ResidentAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResidentAllocations.
     */
    cursor?: ResidentAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResidentAllocations.
     */
    distinct?: ResidentAllocationScalarFieldEnum | ResidentAllocationScalarFieldEnum[]
  }

  /**
   * ResidentAllocation findMany
   */
  export type ResidentAllocationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    /**
     * Filter, which ResidentAllocations to fetch.
     */
    where?: ResidentAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentAllocations to fetch.
     */
    orderBy?: ResidentAllocationOrderByWithRelationInput | ResidentAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResidentAllocations.
     */
    cursor?: ResidentAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentAllocations.
     */
    skip?: number
    distinct?: ResidentAllocationScalarFieldEnum | ResidentAllocationScalarFieldEnum[]
  }

  /**
   * ResidentAllocation create
   */
  export type ResidentAllocationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    /**
     * The data needed to create a ResidentAllocation.
     */
    data: XOR<ResidentAllocationCreateInput, ResidentAllocationUncheckedCreateInput>
  }

  /**
   * ResidentAllocation createMany
   */
  export type ResidentAllocationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResidentAllocations.
     */
    data: ResidentAllocationCreateManyInput | ResidentAllocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResidentAllocation createManyAndReturn
   */
  export type ResidentAllocationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * The data used to create many ResidentAllocations.
     */
    data: ResidentAllocationCreateManyInput | ResidentAllocationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResidentAllocation update
   */
  export type ResidentAllocationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    /**
     * The data needed to update a ResidentAllocation.
     */
    data: XOR<ResidentAllocationUpdateInput, ResidentAllocationUncheckedUpdateInput>
    /**
     * Choose, which ResidentAllocation to update.
     */
    where: ResidentAllocationWhereUniqueInput
  }

  /**
   * ResidentAllocation updateMany
   */
  export type ResidentAllocationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResidentAllocations.
     */
    data: XOR<ResidentAllocationUpdateManyMutationInput, ResidentAllocationUncheckedUpdateManyInput>
    /**
     * Filter which ResidentAllocations to update
     */
    where?: ResidentAllocationWhereInput
    /**
     * Limit how many ResidentAllocations to update.
     */
    limit?: number
  }

  /**
   * ResidentAllocation updateManyAndReturn
   */
  export type ResidentAllocationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * The data used to update ResidentAllocations.
     */
    data: XOR<ResidentAllocationUpdateManyMutationInput, ResidentAllocationUncheckedUpdateManyInput>
    /**
     * Filter which ResidentAllocations to update
     */
    where?: ResidentAllocationWhereInput
    /**
     * Limit how many ResidentAllocations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResidentAllocation upsert
   */
  export type ResidentAllocationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    /**
     * The filter to search for the ResidentAllocation to update in case it exists.
     */
    where: ResidentAllocationWhereUniqueInput
    /**
     * In case the ResidentAllocation found by the `where` argument doesn't exist, create a new ResidentAllocation with this data.
     */
    create: XOR<ResidentAllocationCreateInput, ResidentAllocationUncheckedCreateInput>
    /**
     * In case the ResidentAllocation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResidentAllocationUpdateInput, ResidentAllocationUncheckedUpdateInput>
  }

  /**
   * ResidentAllocation delete
   */
  export type ResidentAllocationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
    /**
     * Filter which ResidentAllocation to delete.
     */
    where: ResidentAllocationWhereUniqueInput
  }

  /**
   * ResidentAllocation deleteMany
   */
  export type ResidentAllocationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResidentAllocations to delete
     */
    where?: ResidentAllocationWhereInput
    /**
     * Limit how many ResidentAllocations to delete.
     */
    limit?: number
  }

  /**
   * ResidentAllocation without action
   */
  export type ResidentAllocationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentAllocation
     */
    select?: ResidentAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentAllocation
     */
    omit?: ResidentAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentAllocationInclude<ExtArgs> | null
  }


  /**
   * Model ResidentCheckout
   */

  export type AggregateResidentCheckout = {
    _count: ResidentCheckoutCountAggregateOutputType | null
    _avg: ResidentCheckoutAvgAggregateOutputType | null
    _sum: ResidentCheckoutSumAggregateOutputType | null
    _min: ResidentCheckoutMinAggregateOutputType | null
    _max: ResidentCheckoutMaxAggregateOutputType | null
  }

  export type ResidentCheckoutAvgAggregateOutputType = {
    pendingRent: Decimal | null
    depositAmount: Decimal | null
    deductionAmount: Decimal | null
    refundAmount: Decimal | null
  }

  export type ResidentCheckoutSumAggregateOutputType = {
    pendingRent: Decimal | null
    depositAmount: Decimal | null
    deductionAmount: Decimal | null
    refundAmount: Decimal | null
  }

  export type ResidentCheckoutMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    allocationId: string | null
    checkoutDate: Date | null
    pendingRent: Decimal | null
    depositAmount: Decimal | null
    deductionAmount: Decimal | null
    refundAmount: Decimal | null
    remarks: string | null
    processedBy: string | null
    createdAt: Date | null
  }

  export type ResidentCheckoutMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    residentId: string | null
    allocationId: string | null
    checkoutDate: Date | null
    pendingRent: Decimal | null
    depositAmount: Decimal | null
    deductionAmount: Decimal | null
    refundAmount: Decimal | null
    remarks: string | null
    processedBy: string | null
    createdAt: Date | null
  }

  export type ResidentCheckoutCountAggregateOutputType = {
    id: number
    tenantId: number
    residentId: number
    allocationId: number
    checkoutDate: number
    pendingRent: number
    depositAmount: number
    deductionAmount: number
    refundAmount: number
    remarks: number
    processedBy: number
    createdAt: number
    _all: number
  }


  export type ResidentCheckoutAvgAggregateInputType = {
    pendingRent?: true
    depositAmount?: true
    deductionAmount?: true
    refundAmount?: true
  }

  export type ResidentCheckoutSumAggregateInputType = {
    pendingRent?: true
    depositAmount?: true
    deductionAmount?: true
    refundAmount?: true
  }

  export type ResidentCheckoutMinAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    allocationId?: true
    checkoutDate?: true
    pendingRent?: true
    depositAmount?: true
    deductionAmount?: true
    refundAmount?: true
    remarks?: true
    processedBy?: true
    createdAt?: true
  }

  export type ResidentCheckoutMaxAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    allocationId?: true
    checkoutDate?: true
    pendingRent?: true
    depositAmount?: true
    deductionAmount?: true
    refundAmount?: true
    remarks?: true
    processedBy?: true
    createdAt?: true
  }

  export type ResidentCheckoutCountAggregateInputType = {
    id?: true
    tenantId?: true
    residentId?: true
    allocationId?: true
    checkoutDate?: true
    pendingRent?: true
    depositAmount?: true
    deductionAmount?: true
    refundAmount?: true
    remarks?: true
    processedBy?: true
    createdAt?: true
    _all?: true
  }

  export type ResidentCheckoutAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResidentCheckout to aggregate.
     */
    where?: ResidentCheckoutWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentCheckouts to fetch.
     */
    orderBy?: ResidentCheckoutOrderByWithRelationInput | ResidentCheckoutOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResidentCheckoutWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentCheckouts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentCheckouts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResidentCheckouts
    **/
    _count?: true | ResidentCheckoutCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResidentCheckoutAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResidentCheckoutSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResidentCheckoutMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResidentCheckoutMaxAggregateInputType
  }

  export type GetResidentCheckoutAggregateType<T extends ResidentCheckoutAggregateArgs> = {
        [P in keyof T & keyof AggregateResidentCheckout]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResidentCheckout[P]>
      : GetScalarType<T[P], AggregateResidentCheckout[P]>
  }




  export type ResidentCheckoutGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResidentCheckoutWhereInput
    orderBy?: ResidentCheckoutOrderByWithAggregationInput | ResidentCheckoutOrderByWithAggregationInput[]
    by: ResidentCheckoutScalarFieldEnum[] | ResidentCheckoutScalarFieldEnum
    having?: ResidentCheckoutScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResidentCheckoutCountAggregateInputType | true
    _avg?: ResidentCheckoutAvgAggregateInputType
    _sum?: ResidentCheckoutSumAggregateInputType
    _min?: ResidentCheckoutMinAggregateInputType
    _max?: ResidentCheckoutMaxAggregateInputType
  }

  export type ResidentCheckoutGroupByOutputType = {
    id: string
    tenantId: string
    residentId: string
    allocationId: string | null
    checkoutDate: Date
    pendingRent: Decimal
    depositAmount: Decimal
    deductionAmount: Decimal
    refundAmount: Decimal
    remarks: string | null
    processedBy: string | null
    createdAt: Date
    _count: ResidentCheckoutCountAggregateOutputType | null
    _avg: ResidentCheckoutAvgAggregateOutputType | null
    _sum: ResidentCheckoutSumAggregateOutputType | null
    _min: ResidentCheckoutMinAggregateOutputType | null
    _max: ResidentCheckoutMaxAggregateOutputType | null
  }

  type GetResidentCheckoutGroupByPayload<T extends ResidentCheckoutGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResidentCheckoutGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResidentCheckoutGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResidentCheckoutGroupByOutputType[P]>
            : GetScalarType<T[P], ResidentCheckoutGroupByOutputType[P]>
        }
      >
    >


  export type ResidentCheckoutSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    allocationId?: boolean
    checkoutDate?: boolean
    pendingRent?: boolean
    depositAmount?: boolean
    deductionAmount?: boolean
    refundAmount?: boolean
    remarks?: boolean
    processedBy?: boolean
    createdAt?: boolean
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentCheckout"]>

  export type ResidentCheckoutSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    allocationId?: boolean
    checkoutDate?: boolean
    pendingRent?: boolean
    depositAmount?: boolean
    deductionAmount?: boolean
    refundAmount?: boolean
    remarks?: boolean
    processedBy?: boolean
    createdAt?: boolean
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentCheckout"]>

  export type ResidentCheckoutSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    allocationId?: boolean
    checkoutDate?: boolean
    pendingRent?: boolean
    depositAmount?: boolean
    deductionAmount?: boolean
    refundAmount?: boolean
    remarks?: boolean
    processedBy?: boolean
    createdAt?: boolean
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["residentCheckout"]>

  export type ResidentCheckoutSelectScalar = {
    id?: boolean
    tenantId?: boolean
    residentId?: boolean
    allocationId?: boolean
    checkoutDate?: boolean
    pendingRent?: boolean
    depositAmount?: boolean
    deductionAmount?: boolean
    refundAmount?: boolean
    remarks?: boolean
    processedBy?: boolean
    createdAt?: boolean
  }

  export type ResidentCheckoutOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tenantId" | "residentId" | "allocationId" | "checkoutDate" | "pendingRent" | "depositAmount" | "deductionAmount" | "refundAmount" | "remarks" | "processedBy" | "createdAt", ExtArgs["result"]["residentCheckout"]>
  export type ResidentCheckoutInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }
  export type ResidentCheckoutIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }
  export type ResidentCheckoutIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resident?: boolean | ResidentDefaultArgs<ExtArgs>
  }

  export type $ResidentCheckoutPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResidentCheckout"
    objects: {
      resident: Prisma.$ResidentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      residentId: string
      allocationId: string | null
      checkoutDate: Date
      pendingRent: Prisma.Decimal
      depositAmount: Prisma.Decimal
      deductionAmount: Prisma.Decimal
      refundAmount: Prisma.Decimal
      remarks: string | null
      processedBy: string | null
      createdAt: Date
    }, ExtArgs["result"]["residentCheckout"]>
    composites: {}
  }

  type ResidentCheckoutGetPayload<S extends boolean | null | undefined | ResidentCheckoutDefaultArgs> = $Result.GetResult<Prisma.$ResidentCheckoutPayload, S>

  type ResidentCheckoutCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResidentCheckoutFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResidentCheckoutCountAggregateInputType | true
    }

  export interface ResidentCheckoutDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResidentCheckout'], meta: { name: 'ResidentCheckout' } }
    /**
     * Find zero or one ResidentCheckout that matches the filter.
     * @param {ResidentCheckoutFindUniqueArgs} args - Arguments to find a ResidentCheckout
     * @example
     * // Get one ResidentCheckout
     * const residentCheckout = await prisma.residentCheckout.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResidentCheckoutFindUniqueArgs>(args: SelectSubset<T, ResidentCheckoutFindUniqueArgs<ExtArgs>>): Prisma__ResidentCheckoutClient<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResidentCheckout that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResidentCheckoutFindUniqueOrThrowArgs} args - Arguments to find a ResidentCheckout
     * @example
     * // Get one ResidentCheckout
     * const residentCheckout = await prisma.residentCheckout.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResidentCheckoutFindUniqueOrThrowArgs>(args: SelectSubset<T, ResidentCheckoutFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResidentCheckoutClient<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResidentCheckout that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentCheckoutFindFirstArgs} args - Arguments to find a ResidentCheckout
     * @example
     * // Get one ResidentCheckout
     * const residentCheckout = await prisma.residentCheckout.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResidentCheckoutFindFirstArgs>(args?: SelectSubset<T, ResidentCheckoutFindFirstArgs<ExtArgs>>): Prisma__ResidentCheckoutClient<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResidentCheckout that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentCheckoutFindFirstOrThrowArgs} args - Arguments to find a ResidentCheckout
     * @example
     * // Get one ResidentCheckout
     * const residentCheckout = await prisma.residentCheckout.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResidentCheckoutFindFirstOrThrowArgs>(args?: SelectSubset<T, ResidentCheckoutFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResidentCheckoutClient<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResidentCheckouts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentCheckoutFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResidentCheckouts
     * const residentCheckouts = await prisma.residentCheckout.findMany()
     * 
     * // Get first 10 ResidentCheckouts
     * const residentCheckouts = await prisma.residentCheckout.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const residentCheckoutWithIdOnly = await prisma.residentCheckout.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResidentCheckoutFindManyArgs>(args?: SelectSubset<T, ResidentCheckoutFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResidentCheckout.
     * @param {ResidentCheckoutCreateArgs} args - Arguments to create a ResidentCheckout.
     * @example
     * // Create one ResidentCheckout
     * const ResidentCheckout = await prisma.residentCheckout.create({
     *   data: {
     *     // ... data to create a ResidentCheckout
     *   }
     * })
     * 
     */
    create<T extends ResidentCheckoutCreateArgs>(args: SelectSubset<T, ResidentCheckoutCreateArgs<ExtArgs>>): Prisma__ResidentCheckoutClient<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResidentCheckouts.
     * @param {ResidentCheckoutCreateManyArgs} args - Arguments to create many ResidentCheckouts.
     * @example
     * // Create many ResidentCheckouts
     * const residentCheckout = await prisma.residentCheckout.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResidentCheckoutCreateManyArgs>(args?: SelectSubset<T, ResidentCheckoutCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResidentCheckouts and returns the data saved in the database.
     * @param {ResidentCheckoutCreateManyAndReturnArgs} args - Arguments to create many ResidentCheckouts.
     * @example
     * // Create many ResidentCheckouts
     * const residentCheckout = await prisma.residentCheckout.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResidentCheckouts and only return the `id`
     * const residentCheckoutWithIdOnly = await prisma.residentCheckout.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResidentCheckoutCreateManyAndReturnArgs>(args?: SelectSubset<T, ResidentCheckoutCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResidentCheckout.
     * @param {ResidentCheckoutDeleteArgs} args - Arguments to delete one ResidentCheckout.
     * @example
     * // Delete one ResidentCheckout
     * const ResidentCheckout = await prisma.residentCheckout.delete({
     *   where: {
     *     // ... filter to delete one ResidentCheckout
     *   }
     * })
     * 
     */
    delete<T extends ResidentCheckoutDeleteArgs>(args: SelectSubset<T, ResidentCheckoutDeleteArgs<ExtArgs>>): Prisma__ResidentCheckoutClient<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResidentCheckout.
     * @param {ResidentCheckoutUpdateArgs} args - Arguments to update one ResidentCheckout.
     * @example
     * // Update one ResidentCheckout
     * const residentCheckout = await prisma.residentCheckout.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResidentCheckoutUpdateArgs>(args: SelectSubset<T, ResidentCheckoutUpdateArgs<ExtArgs>>): Prisma__ResidentCheckoutClient<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResidentCheckouts.
     * @param {ResidentCheckoutDeleteManyArgs} args - Arguments to filter ResidentCheckouts to delete.
     * @example
     * // Delete a few ResidentCheckouts
     * const { count } = await prisma.residentCheckout.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResidentCheckoutDeleteManyArgs>(args?: SelectSubset<T, ResidentCheckoutDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResidentCheckouts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentCheckoutUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResidentCheckouts
     * const residentCheckout = await prisma.residentCheckout.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResidentCheckoutUpdateManyArgs>(args: SelectSubset<T, ResidentCheckoutUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResidentCheckouts and returns the data updated in the database.
     * @param {ResidentCheckoutUpdateManyAndReturnArgs} args - Arguments to update many ResidentCheckouts.
     * @example
     * // Update many ResidentCheckouts
     * const residentCheckout = await prisma.residentCheckout.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResidentCheckouts and only return the `id`
     * const residentCheckoutWithIdOnly = await prisma.residentCheckout.updateManyAndReturn({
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
    updateManyAndReturn<T extends ResidentCheckoutUpdateManyAndReturnArgs>(args: SelectSubset<T, ResidentCheckoutUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResidentCheckout.
     * @param {ResidentCheckoutUpsertArgs} args - Arguments to update or create a ResidentCheckout.
     * @example
     * // Update or create a ResidentCheckout
     * const residentCheckout = await prisma.residentCheckout.upsert({
     *   create: {
     *     // ... data to create a ResidentCheckout
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResidentCheckout we want to update
     *   }
     * })
     */
    upsert<T extends ResidentCheckoutUpsertArgs>(args: SelectSubset<T, ResidentCheckoutUpsertArgs<ExtArgs>>): Prisma__ResidentCheckoutClient<$Result.GetResult<Prisma.$ResidentCheckoutPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResidentCheckouts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentCheckoutCountArgs} args - Arguments to filter ResidentCheckouts to count.
     * @example
     * // Count the number of ResidentCheckouts
     * const count = await prisma.residentCheckout.count({
     *   where: {
     *     // ... the filter for the ResidentCheckouts we want to count
     *   }
     * })
    **/
    count<T extends ResidentCheckoutCountArgs>(
      args?: Subset<T, ResidentCheckoutCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResidentCheckoutCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResidentCheckout.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentCheckoutAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ResidentCheckoutAggregateArgs>(args: Subset<T, ResidentCheckoutAggregateArgs>): Prisma.PrismaPromise<GetResidentCheckoutAggregateType<T>>

    /**
     * Group by ResidentCheckout.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResidentCheckoutGroupByArgs} args - Group by arguments.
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
      T extends ResidentCheckoutGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResidentCheckoutGroupByArgs['orderBy'] }
        : { orderBy?: ResidentCheckoutGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ResidentCheckoutGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResidentCheckoutGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResidentCheckout model
   */
  readonly fields: ResidentCheckoutFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResidentCheckout.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResidentCheckoutClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    resident<T extends ResidentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ResidentDefaultArgs<ExtArgs>>): Prisma__ResidentClient<$Result.GetResult<Prisma.$ResidentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ResidentCheckout model
   */
  interface ResidentCheckoutFieldRefs {
    readonly id: FieldRef<"ResidentCheckout", 'String'>
    readonly tenantId: FieldRef<"ResidentCheckout", 'String'>
    readonly residentId: FieldRef<"ResidentCheckout", 'String'>
    readonly allocationId: FieldRef<"ResidentCheckout", 'String'>
    readonly checkoutDate: FieldRef<"ResidentCheckout", 'DateTime'>
    readonly pendingRent: FieldRef<"ResidentCheckout", 'Decimal'>
    readonly depositAmount: FieldRef<"ResidentCheckout", 'Decimal'>
    readonly deductionAmount: FieldRef<"ResidentCheckout", 'Decimal'>
    readonly refundAmount: FieldRef<"ResidentCheckout", 'Decimal'>
    readonly remarks: FieldRef<"ResidentCheckout", 'String'>
    readonly processedBy: FieldRef<"ResidentCheckout", 'String'>
    readonly createdAt: FieldRef<"ResidentCheckout", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResidentCheckout findUnique
   */
  export type ResidentCheckoutFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    /**
     * Filter, which ResidentCheckout to fetch.
     */
    where: ResidentCheckoutWhereUniqueInput
  }

  /**
   * ResidentCheckout findUniqueOrThrow
   */
  export type ResidentCheckoutFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    /**
     * Filter, which ResidentCheckout to fetch.
     */
    where: ResidentCheckoutWhereUniqueInput
  }

  /**
   * ResidentCheckout findFirst
   */
  export type ResidentCheckoutFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    /**
     * Filter, which ResidentCheckout to fetch.
     */
    where?: ResidentCheckoutWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentCheckouts to fetch.
     */
    orderBy?: ResidentCheckoutOrderByWithRelationInput | ResidentCheckoutOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResidentCheckouts.
     */
    cursor?: ResidentCheckoutWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentCheckouts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentCheckouts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResidentCheckouts.
     */
    distinct?: ResidentCheckoutScalarFieldEnum | ResidentCheckoutScalarFieldEnum[]
  }

  /**
   * ResidentCheckout findFirstOrThrow
   */
  export type ResidentCheckoutFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    /**
     * Filter, which ResidentCheckout to fetch.
     */
    where?: ResidentCheckoutWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentCheckouts to fetch.
     */
    orderBy?: ResidentCheckoutOrderByWithRelationInput | ResidentCheckoutOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResidentCheckouts.
     */
    cursor?: ResidentCheckoutWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentCheckouts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentCheckouts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResidentCheckouts.
     */
    distinct?: ResidentCheckoutScalarFieldEnum | ResidentCheckoutScalarFieldEnum[]
  }

  /**
   * ResidentCheckout findMany
   */
  export type ResidentCheckoutFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    /**
     * Filter, which ResidentCheckouts to fetch.
     */
    where?: ResidentCheckoutWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResidentCheckouts to fetch.
     */
    orderBy?: ResidentCheckoutOrderByWithRelationInput | ResidentCheckoutOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResidentCheckouts.
     */
    cursor?: ResidentCheckoutWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResidentCheckouts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResidentCheckouts.
     */
    skip?: number
    distinct?: ResidentCheckoutScalarFieldEnum | ResidentCheckoutScalarFieldEnum[]
  }

  /**
   * ResidentCheckout create
   */
  export type ResidentCheckoutCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    /**
     * The data needed to create a ResidentCheckout.
     */
    data: XOR<ResidentCheckoutCreateInput, ResidentCheckoutUncheckedCreateInput>
  }

  /**
   * ResidentCheckout createMany
   */
  export type ResidentCheckoutCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResidentCheckouts.
     */
    data: ResidentCheckoutCreateManyInput | ResidentCheckoutCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResidentCheckout createManyAndReturn
   */
  export type ResidentCheckoutCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * The data used to create many ResidentCheckouts.
     */
    data: ResidentCheckoutCreateManyInput | ResidentCheckoutCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResidentCheckout update
   */
  export type ResidentCheckoutUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    /**
     * The data needed to update a ResidentCheckout.
     */
    data: XOR<ResidentCheckoutUpdateInput, ResidentCheckoutUncheckedUpdateInput>
    /**
     * Choose, which ResidentCheckout to update.
     */
    where: ResidentCheckoutWhereUniqueInput
  }

  /**
   * ResidentCheckout updateMany
   */
  export type ResidentCheckoutUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResidentCheckouts.
     */
    data: XOR<ResidentCheckoutUpdateManyMutationInput, ResidentCheckoutUncheckedUpdateManyInput>
    /**
     * Filter which ResidentCheckouts to update
     */
    where?: ResidentCheckoutWhereInput
    /**
     * Limit how many ResidentCheckouts to update.
     */
    limit?: number
  }

  /**
   * ResidentCheckout updateManyAndReturn
   */
  export type ResidentCheckoutUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * The data used to update ResidentCheckouts.
     */
    data: XOR<ResidentCheckoutUpdateManyMutationInput, ResidentCheckoutUncheckedUpdateManyInput>
    /**
     * Filter which ResidentCheckouts to update
     */
    where?: ResidentCheckoutWhereInput
    /**
     * Limit how many ResidentCheckouts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResidentCheckout upsert
   */
  export type ResidentCheckoutUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    /**
     * The filter to search for the ResidentCheckout to update in case it exists.
     */
    where: ResidentCheckoutWhereUniqueInput
    /**
     * In case the ResidentCheckout found by the `where` argument doesn't exist, create a new ResidentCheckout with this data.
     */
    create: XOR<ResidentCheckoutCreateInput, ResidentCheckoutUncheckedCreateInput>
    /**
     * In case the ResidentCheckout was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResidentCheckoutUpdateInput, ResidentCheckoutUncheckedUpdateInput>
  }

  /**
   * ResidentCheckout delete
   */
  export type ResidentCheckoutDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
    /**
     * Filter which ResidentCheckout to delete.
     */
    where: ResidentCheckoutWhereUniqueInput
  }

  /**
   * ResidentCheckout deleteMany
   */
  export type ResidentCheckoutDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResidentCheckouts to delete
     */
    where?: ResidentCheckoutWhereInput
    /**
     * Limit how many ResidentCheckouts to delete.
     */
    limit?: number
  }

  /**
   * ResidentCheckout without action
   */
  export type ResidentCheckoutDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResidentCheckout
     */
    select?: ResidentCheckoutSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResidentCheckout
     */
    omit?: ResidentCheckoutOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResidentCheckoutInclude<ExtArgs> | null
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


  export const ResidentScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    userId: 'userId',
    residentCode: 'residentCode',
    fullName: 'fullName',
    profilePhotoUrl: 'profilePhotoUrl',
    dateOfBirth: 'dateOfBirth',
    gender: 'gender',
    mobileNumber: 'mobileNumber',
    email: 'email',
    emergencyContactName: 'emergencyContactName',
    emergencyContactNumber: 'emergencyContactNumber',
    permanentAddress: 'permanentAddress',
    occupation: 'occupation',
    companyOrCollege: 'companyOrCollege',
    aadharDocName: 'aadharDocName',
    aadharDocData: 'aadharDocData',
    licenceDocName: 'licenceDocName',
    licenceDocData: 'licenceDocData',
    panDocName: 'panDocName',
    panDocData: 'panDocData',
    joiningDate: 'joiningDate',
    expectedCheckoutDate: 'expectedCheckoutDate',
    propertyId: 'propertyId',
    propertyName: 'propertyName',
    floorId: 'floorId',
    roomId: 'roomId',
    roomNumber: 'roomNumber',
    bedId: 'bedId',
    bedNumber: 'bedNumber',
    monthlyRent: 'monthlyRent',
    securityDeposit: 'securityDeposit',
    status: 'status',
    notes: 'notes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy'
  };

  export type ResidentScalarFieldEnum = (typeof ResidentScalarFieldEnum)[keyof typeof ResidentScalarFieldEnum]


  export const ResidentAllocationScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    residentId: 'residentId',
    propertyId: 'propertyId',
    propertyName: 'propertyName',
    roomId: 'roomId',
    roomNumber: 'roomNumber',
    bedId: 'bedId',
    bedNumber: 'bedNumber',
    monthlyRent: 'monthlyRent',
    securityDeposit: 'securityDeposit',
    startDate: 'startDate',
    endDate: 'endDate',
    isActive: 'isActive',
    notes: 'notes',
    createdAt: 'createdAt',
    createdBy: 'createdBy'
  };

  export type ResidentAllocationScalarFieldEnum = (typeof ResidentAllocationScalarFieldEnum)[keyof typeof ResidentAllocationScalarFieldEnum]


  export const ResidentCheckoutScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    residentId: 'residentId',
    allocationId: 'allocationId',
    checkoutDate: 'checkoutDate',
    pendingRent: 'pendingRent',
    depositAmount: 'depositAmount',
    deductionAmount: 'deductionAmount',
    refundAmount: 'refundAmount',
    remarks: 'remarks',
    processedBy: 'processedBy',
    createdAt: 'createdAt'
  };

  export type ResidentCheckoutScalarFieldEnum = (typeof ResidentCheckoutScalarFieldEnum)[keyof typeof ResidentCheckoutScalarFieldEnum]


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
   * Reference to a field of type 'ResidentStatus'
   */
  export type EnumResidentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResidentStatus'>
    


  /**
   * Reference to a field of type 'ResidentStatus[]'
   */
  export type ListEnumResidentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResidentStatus[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    
  /**
   * Deep Input Types
   */


  export type ResidentWhereInput = {
    AND?: ResidentWhereInput | ResidentWhereInput[]
    OR?: ResidentWhereInput[]
    NOT?: ResidentWhereInput | ResidentWhereInput[]
    id?: StringFilter<"Resident"> | string
    tenantId?: StringFilter<"Resident"> | string
    userId?: StringNullableFilter<"Resident"> | string | null
    residentCode?: StringFilter<"Resident"> | string
    fullName?: StringFilter<"Resident"> | string
    profilePhotoUrl?: StringNullableFilter<"Resident"> | string | null
    dateOfBirth?: DateTimeNullableFilter<"Resident"> | Date | string | null
    gender?: StringNullableFilter<"Resident"> | string | null
    mobileNumber?: StringFilter<"Resident"> | string
    email?: StringNullableFilter<"Resident"> | string | null
    emergencyContactName?: StringNullableFilter<"Resident"> | string | null
    emergencyContactNumber?: StringNullableFilter<"Resident"> | string | null
    permanentAddress?: StringNullableFilter<"Resident"> | string | null
    occupation?: StringNullableFilter<"Resident"> | string | null
    companyOrCollege?: StringNullableFilter<"Resident"> | string | null
    aadharDocName?: StringNullableFilter<"Resident"> | string | null
    aadharDocData?: StringNullableFilter<"Resident"> | string | null
    licenceDocName?: StringNullableFilter<"Resident"> | string | null
    licenceDocData?: StringNullableFilter<"Resident"> | string | null
    panDocName?: StringNullableFilter<"Resident"> | string | null
    panDocData?: StringNullableFilter<"Resident"> | string | null
    joiningDate?: DateTimeFilter<"Resident"> | Date | string
    expectedCheckoutDate?: DateTimeNullableFilter<"Resident"> | Date | string | null
    propertyId?: StringNullableFilter<"Resident"> | string | null
    propertyName?: StringNullableFilter<"Resident"> | string | null
    floorId?: StringNullableFilter<"Resident"> | string | null
    roomId?: StringNullableFilter<"Resident"> | string | null
    roomNumber?: StringNullableFilter<"Resident"> | string | null
    bedId?: StringNullableFilter<"Resident"> | string | null
    bedNumber?: StringNullableFilter<"Resident"> | string | null
    monthlyRent?: DecimalFilter<"Resident"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFilter<"Resident"> | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFilter<"Resident"> | $Enums.ResidentStatus
    notes?: StringNullableFilter<"Resident"> | string | null
    createdAt?: DateTimeFilter<"Resident"> | Date | string
    updatedAt?: DateTimeFilter<"Resident"> | Date | string
    createdBy?: StringNullableFilter<"Resident"> | string | null
    updatedBy?: StringNullableFilter<"Resident"> | string | null
    allocations?: ResidentAllocationListRelationFilter
    checkouts?: ResidentCheckoutListRelationFilter
  }

  export type ResidentOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    userId?: SortOrderInput | SortOrder
    residentCode?: SortOrder
    fullName?: SortOrder
    profilePhotoUrl?: SortOrderInput | SortOrder
    dateOfBirth?: SortOrderInput | SortOrder
    gender?: SortOrderInput | SortOrder
    mobileNumber?: SortOrder
    email?: SortOrderInput | SortOrder
    emergencyContactName?: SortOrderInput | SortOrder
    emergencyContactNumber?: SortOrderInput | SortOrder
    permanentAddress?: SortOrderInput | SortOrder
    occupation?: SortOrderInput | SortOrder
    companyOrCollege?: SortOrderInput | SortOrder
    aadharDocName?: SortOrderInput | SortOrder
    aadharDocData?: SortOrderInput | SortOrder
    licenceDocName?: SortOrderInput | SortOrder
    licenceDocData?: SortOrderInput | SortOrder
    panDocName?: SortOrderInput | SortOrder
    panDocData?: SortOrderInput | SortOrder
    joiningDate?: SortOrder
    expectedCheckoutDate?: SortOrderInput | SortOrder
    propertyId?: SortOrderInput | SortOrder
    propertyName?: SortOrderInput | SortOrder
    floorId?: SortOrderInput | SortOrder
    roomId?: SortOrderInput | SortOrder
    roomNumber?: SortOrderInput | SortOrder
    bedId?: SortOrderInput | SortOrder
    bedNumber?: SortOrderInput | SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    status?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    allocations?: ResidentAllocationOrderByRelationAggregateInput
    checkouts?: ResidentCheckoutOrderByRelationAggregateInput
  }

  export type ResidentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tenantId_residentCode?: ResidentTenantIdResidentCodeCompoundUniqueInput
    AND?: ResidentWhereInput | ResidentWhereInput[]
    OR?: ResidentWhereInput[]
    NOT?: ResidentWhereInput | ResidentWhereInput[]
    tenantId?: StringFilter<"Resident"> | string
    userId?: StringNullableFilter<"Resident"> | string | null
    residentCode?: StringFilter<"Resident"> | string
    fullName?: StringFilter<"Resident"> | string
    profilePhotoUrl?: StringNullableFilter<"Resident"> | string | null
    dateOfBirth?: DateTimeNullableFilter<"Resident"> | Date | string | null
    gender?: StringNullableFilter<"Resident"> | string | null
    mobileNumber?: StringFilter<"Resident"> | string
    email?: StringNullableFilter<"Resident"> | string | null
    emergencyContactName?: StringNullableFilter<"Resident"> | string | null
    emergencyContactNumber?: StringNullableFilter<"Resident"> | string | null
    permanentAddress?: StringNullableFilter<"Resident"> | string | null
    occupation?: StringNullableFilter<"Resident"> | string | null
    companyOrCollege?: StringNullableFilter<"Resident"> | string | null
    aadharDocName?: StringNullableFilter<"Resident"> | string | null
    aadharDocData?: StringNullableFilter<"Resident"> | string | null
    licenceDocName?: StringNullableFilter<"Resident"> | string | null
    licenceDocData?: StringNullableFilter<"Resident"> | string | null
    panDocName?: StringNullableFilter<"Resident"> | string | null
    panDocData?: StringNullableFilter<"Resident"> | string | null
    joiningDate?: DateTimeFilter<"Resident"> | Date | string
    expectedCheckoutDate?: DateTimeNullableFilter<"Resident"> | Date | string | null
    propertyId?: StringNullableFilter<"Resident"> | string | null
    propertyName?: StringNullableFilter<"Resident"> | string | null
    floorId?: StringNullableFilter<"Resident"> | string | null
    roomId?: StringNullableFilter<"Resident"> | string | null
    roomNumber?: StringNullableFilter<"Resident"> | string | null
    bedId?: StringNullableFilter<"Resident"> | string | null
    bedNumber?: StringNullableFilter<"Resident"> | string | null
    monthlyRent?: DecimalFilter<"Resident"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFilter<"Resident"> | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFilter<"Resident"> | $Enums.ResidentStatus
    notes?: StringNullableFilter<"Resident"> | string | null
    createdAt?: DateTimeFilter<"Resident"> | Date | string
    updatedAt?: DateTimeFilter<"Resident"> | Date | string
    createdBy?: StringNullableFilter<"Resident"> | string | null
    updatedBy?: StringNullableFilter<"Resident"> | string | null
    allocations?: ResidentAllocationListRelationFilter
    checkouts?: ResidentCheckoutListRelationFilter
  }, "id" | "tenantId_residentCode">

  export type ResidentOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    userId?: SortOrderInput | SortOrder
    residentCode?: SortOrder
    fullName?: SortOrder
    profilePhotoUrl?: SortOrderInput | SortOrder
    dateOfBirth?: SortOrderInput | SortOrder
    gender?: SortOrderInput | SortOrder
    mobileNumber?: SortOrder
    email?: SortOrderInput | SortOrder
    emergencyContactName?: SortOrderInput | SortOrder
    emergencyContactNumber?: SortOrderInput | SortOrder
    permanentAddress?: SortOrderInput | SortOrder
    occupation?: SortOrderInput | SortOrder
    companyOrCollege?: SortOrderInput | SortOrder
    aadharDocName?: SortOrderInput | SortOrder
    aadharDocData?: SortOrderInput | SortOrder
    licenceDocName?: SortOrderInput | SortOrder
    licenceDocData?: SortOrderInput | SortOrder
    panDocName?: SortOrderInput | SortOrder
    panDocData?: SortOrderInput | SortOrder
    joiningDate?: SortOrder
    expectedCheckoutDate?: SortOrderInput | SortOrder
    propertyId?: SortOrderInput | SortOrder
    propertyName?: SortOrderInput | SortOrder
    floorId?: SortOrderInput | SortOrder
    roomId?: SortOrderInput | SortOrder
    roomNumber?: SortOrderInput | SortOrder
    bedId?: SortOrderInput | SortOrder
    bedNumber?: SortOrderInput | SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    status?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: ResidentCountOrderByAggregateInput
    _avg?: ResidentAvgOrderByAggregateInput
    _max?: ResidentMaxOrderByAggregateInput
    _min?: ResidentMinOrderByAggregateInput
    _sum?: ResidentSumOrderByAggregateInput
  }

  export type ResidentScalarWhereWithAggregatesInput = {
    AND?: ResidentScalarWhereWithAggregatesInput | ResidentScalarWhereWithAggregatesInput[]
    OR?: ResidentScalarWhereWithAggregatesInput[]
    NOT?: ResidentScalarWhereWithAggregatesInput | ResidentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Resident"> | string
    tenantId?: StringWithAggregatesFilter<"Resident"> | string
    userId?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    residentCode?: StringWithAggregatesFilter<"Resident"> | string
    fullName?: StringWithAggregatesFilter<"Resident"> | string
    profilePhotoUrl?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    dateOfBirth?: DateTimeNullableWithAggregatesFilter<"Resident"> | Date | string | null
    gender?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    mobileNumber?: StringWithAggregatesFilter<"Resident"> | string
    email?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    emergencyContactName?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    emergencyContactNumber?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    permanentAddress?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    occupation?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    companyOrCollege?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    aadharDocName?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    aadharDocData?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    licenceDocName?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    licenceDocData?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    panDocName?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    panDocData?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    joiningDate?: DateTimeWithAggregatesFilter<"Resident"> | Date | string
    expectedCheckoutDate?: DateTimeNullableWithAggregatesFilter<"Resident"> | Date | string | null
    propertyId?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    propertyName?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    floorId?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    roomId?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    roomNumber?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    bedId?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    bedNumber?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    monthlyRent?: DecimalWithAggregatesFilter<"Resident"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalWithAggregatesFilter<"Resident"> | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusWithAggregatesFilter<"Resident"> | $Enums.ResidentStatus
    notes?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Resident"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Resident"> | Date | string
    createdBy?: StringNullableWithAggregatesFilter<"Resident"> | string | null
    updatedBy?: StringNullableWithAggregatesFilter<"Resident"> | string | null
  }

  export type ResidentAllocationWhereInput = {
    AND?: ResidentAllocationWhereInput | ResidentAllocationWhereInput[]
    OR?: ResidentAllocationWhereInput[]
    NOT?: ResidentAllocationWhereInput | ResidentAllocationWhereInput[]
    id?: StringFilter<"ResidentAllocation"> | string
    tenantId?: StringFilter<"ResidentAllocation"> | string
    residentId?: StringFilter<"ResidentAllocation"> | string
    propertyId?: StringFilter<"ResidentAllocation"> | string
    propertyName?: StringNullableFilter<"ResidentAllocation"> | string | null
    roomId?: StringFilter<"ResidentAllocation"> | string
    roomNumber?: StringNullableFilter<"ResidentAllocation"> | string | null
    bedId?: StringFilter<"ResidentAllocation"> | string
    bedNumber?: StringNullableFilter<"ResidentAllocation"> | string | null
    monthlyRent?: DecimalFilter<"ResidentAllocation"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFilter<"ResidentAllocation"> | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFilter<"ResidentAllocation"> | Date | string
    endDate?: DateTimeNullableFilter<"ResidentAllocation"> | Date | string | null
    isActive?: BoolFilter<"ResidentAllocation"> | boolean
    notes?: StringNullableFilter<"ResidentAllocation"> | string | null
    createdAt?: DateTimeFilter<"ResidentAllocation"> | Date | string
    createdBy?: StringNullableFilter<"ResidentAllocation"> | string | null
    resident?: XOR<ResidentScalarRelationFilter, ResidentWhereInput>
  }

  export type ResidentAllocationOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrderInput | SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrderInput | SortOrder
    bedId?: SortOrder
    bedNumber?: SortOrderInput | SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrderInput | SortOrder
    isActive?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    resident?: ResidentOrderByWithRelationInput
  }

  export type ResidentAllocationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ResidentAllocationWhereInput | ResidentAllocationWhereInput[]
    OR?: ResidentAllocationWhereInput[]
    NOT?: ResidentAllocationWhereInput | ResidentAllocationWhereInput[]
    tenantId?: StringFilter<"ResidentAllocation"> | string
    residentId?: StringFilter<"ResidentAllocation"> | string
    propertyId?: StringFilter<"ResidentAllocation"> | string
    propertyName?: StringNullableFilter<"ResidentAllocation"> | string | null
    roomId?: StringFilter<"ResidentAllocation"> | string
    roomNumber?: StringNullableFilter<"ResidentAllocation"> | string | null
    bedId?: StringFilter<"ResidentAllocation"> | string
    bedNumber?: StringNullableFilter<"ResidentAllocation"> | string | null
    monthlyRent?: DecimalFilter<"ResidentAllocation"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFilter<"ResidentAllocation"> | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFilter<"ResidentAllocation"> | Date | string
    endDate?: DateTimeNullableFilter<"ResidentAllocation"> | Date | string | null
    isActive?: BoolFilter<"ResidentAllocation"> | boolean
    notes?: StringNullableFilter<"ResidentAllocation"> | string | null
    createdAt?: DateTimeFilter<"ResidentAllocation"> | Date | string
    createdBy?: StringNullableFilter<"ResidentAllocation"> | string | null
    resident?: XOR<ResidentScalarRelationFilter, ResidentWhereInput>
  }, "id">

  export type ResidentAllocationOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrderInput | SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrderInput | SortOrder
    bedId?: SortOrder
    bedNumber?: SortOrderInput | SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrderInput | SortOrder
    isActive?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    _count?: ResidentAllocationCountOrderByAggregateInput
    _avg?: ResidentAllocationAvgOrderByAggregateInput
    _max?: ResidentAllocationMaxOrderByAggregateInput
    _min?: ResidentAllocationMinOrderByAggregateInput
    _sum?: ResidentAllocationSumOrderByAggregateInput
  }

  export type ResidentAllocationScalarWhereWithAggregatesInput = {
    AND?: ResidentAllocationScalarWhereWithAggregatesInput | ResidentAllocationScalarWhereWithAggregatesInput[]
    OR?: ResidentAllocationScalarWhereWithAggregatesInput[]
    NOT?: ResidentAllocationScalarWhereWithAggregatesInput | ResidentAllocationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ResidentAllocation"> | string
    tenantId?: StringWithAggregatesFilter<"ResidentAllocation"> | string
    residentId?: StringWithAggregatesFilter<"ResidentAllocation"> | string
    propertyId?: StringWithAggregatesFilter<"ResidentAllocation"> | string
    propertyName?: StringNullableWithAggregatesFilter<"ResidentAllocation"> | string | null
    roomId?: StringWithAggregatesFilter<"ResidentAllocation"> | string
    roomNumber?: StringNullableWithAggregatesFilter<"ResidentAllocation"> | string | null
    bedId?: StringWithAggregatesFilter<"ResidentAllocation"> | string
    bedNumber?: StringNullableWithAggregatesFilter<"ResidentAllocation"> | string | null
    monthlyRent?: DecimalWithAggregatesFilter<"ResidentAllocation"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalWithAggregatesFilter<"ResidentAllocation"> | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeWithAggregatesFilter<"ResidentAllocation"> | Date | string
    endDate?: DateTimeNullableWithAggregatesFilter<"ResidentAllocation"> | Date | string | null
    isActive?: BoolWithAggregatesFilter<"ResidentAllocation"> | boolean
    notes?: StringNullableWithAggregatesFilter<"ResidentAllocation"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ResidentAllocation"> | Date | string
    createdBy?: StringNullableWithAggregatesFilter<"ResidentAllocation"> | string | null
  }

  export type ResidentCheckoutWhereInput = {
    AND?: ResidentCheckoutWhereInput | ResidentCheckoutWhereInput[]
    OR?: ResidentCheckoutWhereInput[]
    NOT?: ResidentCheckoutWhereInput | ResidentCheckoutWhereInput[]
    id?: StringFilter<"ResidentCheckout"> | string
    tenantId?: StringFilter<"ResidentCheckout"> | string
    residentId?: StringFilter<"ResidentCheckout"> | string
    allocationId?: StringNullableFilter<"ResidentCheckout"> | string | null
    checkoutDate?: DateTimeFilter<"ResidentCheckout"> | Date | string
    pendingRent?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableFilter<"ResidentCheckout"> | string | null
    processedBy?: StringNullableFilter<"ResidentCheckout"> | string | null
    createdAt?: DateTimeFilter<"ResidentCheckout"> | Date | string
    resident?: XOR<ResidentScalarRelationFilter, ResidentWhereInput>
  }

  export type ResidentCheckoutOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    allocationId?: SortOrderInput | SortOrder
    checkoutDate?: SortOrder
    pendingRent?: SortOrder
    depositAmount?: SortOrder
    deductionAmount?: SortOrder
    refundAmount?: SortOrder
    remarks?: SortOrderInput | SortOrder
    processedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    resident?: ResidentOrderByWithRelationInput
  }

  export type ResidentCheckoutWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ResidentCheckoutWhereInput | ResidentCheckoutWhereInput[]
    OR?: ResidentCheckoutWhereInput[]
    NOT?: ResidentCheckoutWhereInput | ResidentCheckoutWhereInput[]
    tenantId?: StringFilter<"ResidentCheckout"> | string
    residentId?: StringFilter<"ResidentCheckout"> | string
    allocationId?: StringNullableFilter<"ResidentCheckout"> | string | null
    checkoutDate?: DateTimeFilter<"ResidentCheckout"> | Date | string
    pendingRent?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableFilter<"ResidentCheckout"> | string | null
    processedBy?: StringNullableFilter<"ResidentCheckout"> | string | null
    createdAt?: DateTimeFilter<"ResidentCheckout"> | Date | string
    resident?: XOR<ResidentScalarRelationFilter, ResidentWhereInput>
  }, "id">

  export type ResidentCheckoutOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    allocationId?: SortOrderInput | SortOrder
    checkoutDate?: SortOrder
    pendingRent?: SortOrder
    depositAmount?: SortOrder
    deductionAmount?: SortOrder
    refundAmount?: SortOrder
    remarks?: SortOrderInput | SortOrder
    processedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ResidentCheckoutCountOrderByAggregateInput
    _avg?: ResidentCheckoutAvgOrderByAggregateInput
    _max?: ResidentCheckoutMaxOrderByAggregateInput
    _min?: ResidentCheckoutMinOrderByAggregateInput
    _sum?: ResidentCheckoutSumOrderByAggregateInput
  }

  export type ResidentCheckoutScalarWhereWithAggregatesInput = {
    AND?: ResidentCheckoutScalarWhereWithAggregatesInput | ResidentCheckoutScalarWhereWithAggregatesInput[]
    OR?: ResidentCheckoutScalarWhereWithAggregatesInput[]
    NOT?: ResidentCheckoutScalarWhereWithAggregatesInput | ResidentCheckoutScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ResidentCheckout"> | string
    tenantId?: StringWithAggregatesFilter<"ResidentCheckout"> | string
    residentId?: StringWithAggregatesFilter<"ResidentCheckout"> | string
    allocationId?: StringNullableWithAggregatesFilter<"ResidentCheckout"> | string | null
    checkoutDate?: DateTimeWithAggregatesFilter<"ResidentCheckout"> | Date | string
    pendingRent?: DecimalWithAggregatesFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalWithAggregatesFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalWithAggregatesFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalWithAggregatesFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableWithAggregatesFilter<"ResidentCheckout"> | string | null
    processedBy?: StringNullableWithAggregatesFilter<"ResidentCheckout"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ResidentCheckout"> | Date | string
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

  export type ResidentCreateInput = {
    id?: string
    tenantId: string
    userId?: string | null
    residentCode: string
    fullName: string
    profilePhotoUrl?: string | null
    dateOfBirth?: Date | string | null
    gender?: string | null
    mobileNumber: string
    email?: string | null
    emergencyContactName?: string | null
    emergencyContactNumber?: string | null
    permanentAddress?: string | null
    occupation?: string | null
    companyOrCollege?: string | null
    aadharDocName?: string | null
    aadharDocData?: string | null
    licenceDocName?: string | null
    licenceDocData?: string | null
    panDocName?: string | null
    panDocData?: string | null
    joiningDate?: Date | string
    expectedCheckoutDate?: Date | string | null
    propertyId?: string | null
    propertyName?: string | null
    floorId?: string | null
    roomId?: string | null
    roomNumber?: string | null
    bedId?: string | null
    bedNumber?: string | null
    monthlyRent?: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    status?: $Enums.ResidentStatus
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
    allocations?: ResidentAllocationCreateNestedManyWithoutResidentInput
    checkouts?: ResidentCheckoutCreateNestedManyWithoutResidentInput
  }

  export type ResidentUncheckedCreateInput = {
    id?: string
    tenantId: string
    userId?: string | null
    residentCode: string
    fullName: string
    profilePhotoUrl?: string | null
    dateOfBirth?: Date | string | null
    gender?: string | null
    mobileNumber: string
    email?: string | null
    emergencyContactName?: string | null
    emergencyContactNumber?: string | null
    permanentAddress?: string | null
    occupation?: string | null
    companyOrCollege?: string | null
    aadharDocName?: string | null
    aadharDocData?: string | null
    licenceDocName?: string | null
    licenceDocData?: string | null
    panDocName?: string | null
    panDocData?: string | null
    joiningDate?: Date | string
    expectedCheckoutDate?: Date | string | null
    propertyId?: string | null
    propertyName?: string | null
    floorId?: string | null
    roomId?: string | null
    roomNumber?: string | null
    bedId?: string | null
    bedNumber?: string | null
    monthlyRent?: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    status?: $Enums.ResidentStatus
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
    allocations?: ResidentAllocationUncheckedCreateNestedManyWithoutResidentInput
    checkouts?: ResidentCheckoutUncheckedCreateNestedManyWithoutResidentInput
  }

  export type ResidentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    residentCode?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    profilePhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    dateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    mobileNumber?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactName?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactNumber?: NullableStringFieldUpdateOperationsInput | string | null
    permanentAddress?: NullableStringFieldUpdateOperationsInput | string | null
    occupation?: NullableStringFieldUpdateOperationsInput | string | null
    companyOrCollege?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocName?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocData?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocName?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocData?: NullableStringFieldUpdateOperationsInput | string | null
    panDocName?: NullableStringFieldUpdateOperationsInput | string | null
    panDocData?: NullableStringFieldUpdateOperationsInput | string | null
    joiningDate?: DateTimeFieldUpdateOperationsInput | Date | string
    expectedCheckoutDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    floorId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: NullableStringFieldUpdateOperationsInput | string | null
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFieldUpdateOperationsInput | $Enums.ResidentStatus
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    allocations?: ResidentAllocationUpdateManyWithoutResidentNestedInput
    checkouts?: ResidentCheckoutUpdateManyWithoutResidentNestedInput
  }

  export type ResidentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    residentCode?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    profilePhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    dateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    mobileNumber?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactName?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactNumber?: NullableStringFieldUpdateOperationsInput | string | null
    permanentAddress?: NullableStringFieldUpdateOperationsInput | string | null
    occupation?: NullableStringFieldUpdateOperationsInput | string | null
    companyOrCollege?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocName?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocData?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocName?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocData?: NullableStringFieldUpdateOperationsInput | string | null
    panDocName?: NullableStringFieldUpdateOperationsInput | string | null
    panDocData?: NullableStringFieldUpdateOperationsInput | string | null
    joiningDate?: DateTimeFieldUpdateOperationsInput | Date | string
    expectedCheckoutDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    floorId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: NullableStringFieldUpdateOperationsInput | string | null
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFieldUpdateOperationsInput | $Enums.ResidentStatus
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    allocations?: ResidentAllocationUncheckedUpdateManyWithoutResidentNestedInput
    checkouts?: ResidentCheckoutUncheckedUpdateManyWithoutResidentNestedInput
  }

  export type ResidentCreateManyInput = {
    id?: string
    tenantId: string
    userId?: string | null
    residentCode: string
    fullName: string
    profilePhotoUrl?: string | null
    dateOfBirth?: Date | string | null
    gender?: string | null
    mobileNumber: string
    email?: string | null
    emergencyContactName?: string | null
    emergencyContactNumber?: string | null
    permanentAddress?: string | null
    occupation?: string | null
    companyOrCollege?: string | null
    aadharDocName?: string | null
    aadharDocData?: string | null
    licenceDocName?: string | null
    licenceDocData?: string | null
    panDocName?: string | null
    panDocData?: string | null
    joiningDate?: Date | string
    expectedCheckoutDate?: Date | string | null
    propertyId?: string | null
    propertyName?: string | null
    floorId?: string | null
    roomId?: string | null
    roomNumber?: string | null
    bedId?: string | null
    bedNumber?: string | null
    monthlyRent?: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    status?: $Enums.ResidentStatus
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type ResidentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    residentCode?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    profilePhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    dateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    mobileNumber?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactName?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactNumber?: NullableStringFieldUpdateOperationsInput | string | null
    permanentAddress?: NullableStringFieldUpdateOperationsInput | string | null
    occupation?: NullableStringFieldUpdateOperationsInput | string | null
    companyOrCollege?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocName?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocData?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocName?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocData?: NullableStringFieldUpdateOperationsInput | string | null
    panDocName?: NullableStringFieldUpdateOperationsInput | string | null
    panDocData?: NullableStringFieldUpdateOperationsInput | string | null
    joiningDate?: DateTimeFieldUpdateOperationsInput | Date | string
    expectedCheckoutDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    floorId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: NullableStringFieldUpdateOperationsInput | string | null
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFieldUpdateOperationsInput | $Enums.ResidentStatus
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResidentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    residentCode?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    profilePhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    dateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    mobileNumber?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactName?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactNumber?: NullableStringFieldUpdateOperationsInput | string | null
    permanentAddress?: NullableStringFieldUpdateOperationsInput | string | null
    occupation?: NullableStringFieldUpdateOperationsInput | string | null
    companyOrCollege?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocName?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocData?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocName?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocData?: NullableStringFieldUpdateOperationsInput | string | null
    panDocName?: NullableStringFieldUpdateOperationsInput | string | null
    panDocData?: NullableStringFieldUpdateOperationsInput | string | null
    joiningDate?: DateTimeFieldUpdateOperationsInput | Date | string
    expectedCheckoutDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    floorId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: NullableStringFieldUpdateOperationsInput | string | null
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFieldUpdateOperationsInput | $Enums.ResidentStatus
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResidentAllocationCreateInput = {
    id?: string
    tenantId: string
    propertyId: string
    propertyName?: string | null
    roomId: string
    roomNumber?: string | null
    bedId: string
    bedNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    startDate?: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    notes?: string | null
    createdAt?: Date | string
    createdBy?: string | null
    resident: ResidentCreateNestedOneWithoutAllocationsInput
  }

  export type ResidentAllocationUncheckedCreateInput = {
    id?: string
    tenantId: string
    residentId: string
    propertyId: string
    propertyName?: string | null
    roomId: string
    roomNumber?: string | null
    bedId: string
    bedNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    startDate?: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    notes?: string | null
    createdAt?: Date | string
    createdBy?: string | null
  }

  export type ResidentAllocationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: StringFieldUpdateOperationsInput | string
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    resident?: ResidentUpdateOneRequiredWithoutAllocationsNestedInput
  }

  export type ResidentAllocationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: StringFieldUpdateOperationsInput | string
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResidentAllocationCreateManyInput = {
    id?: string
    tenantId: string
    residentId: string
    propertyId: string
    propertyName?: string | null
    roomId: string
    roomNumber?: string | null
    bedId: string
    bedNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    startDate?: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    notes?: string | null
    createdAt?: Date | string
    createdBy?: string | null
  }

  export type ResidentAllocationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: StringFieldUpdateOperationsInput | string
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResidentAllocationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: StringFieldUpdateOperationsInput | string
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResidentCheckoutCreateInput = {
    id?: string
    tenantId: string
    allocationId?: string | null
    checkoutDate?: Date | string
    pendingRent?: Decimal | DecimalJsLike | number | string
    depositAmount?: Decimal | DecimalJsLike | number | string
    deductionAmount?: Decimal | DecimalJsLike | number | string
    refundAmount?: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
    resident: ResidentCreateNestedOneWithoutCheckoutsInput
  }

  export type ResidentCheckoutUncheckedCreateInput = {
    id?: string
    tenantId: string
    residentId: string
    allocationId?: string | null
    checkoutDate?: Date | string
    pendingRent?: Decimal | DecimalJsLike | number | string
    depositAmount?: Decimal | DecimalJsLike | number | string
    deductionAmount?: Decimal | DecimalJsLike | number | string
    refundAmount?: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentCheckoutUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    allocationId?: NullableStringFieldUpdateOperationsInput | string | null
    checkoutDate?: DateTimeFieldUpdateOperationsInput | Date | string
    pendingRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resident?: ResidentUpdateOneRequiredWithoutCheckoutsNestedInput
  }

  export type ResidentCheckoutUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    allocationId?: NullableStringFieldUpdateOperationsInput | string | null
    checkoutDate?: DateTimeFieldUpdateOperationsInput | Date | string
    pendingRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentCheckoutCreateManyInput = {
    id?: string
    tenantId: string
    residentId: string
    allocationId?: string | null
    checkoutDate?: Date | string
    pendingRent?: Decimal | DecimalJsLike | number | string
    depositAmount?: Decimal | DecimalJsLike | number | string
    deductionAmount?: Decimal | DecimalJsLike | number | string
    refundAmount?: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentCheckoutUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    allocationId?: NullableStringFieldUpdateOperationsInput | string | null
    checkoutDate?: DateTimeFieldUpdateOperationsInput | Date | string
    pendingRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentCheckoutUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    residentId?: StringFieldUpdateOperationsInput | string
    allocationId?: NullableStringFieldUpdateOperationsInput | string | null
    checkoutDate?: DateTimeFieldUpdateOperationsInput | Date | string
    pendingRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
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

  export type EnumResidentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ResidentStatus | EnumResidentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResidentStatus[] | ListEnumResidentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResidentStatus[] | ListEnumResidentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResidentStatusFilter<$PrismaModel> | $Enums.ResidentStatus
  }

  export type ResidentAllocationListRelationFilter = {
    every?: ResidentAllocationWhereInput
    some?: ResidentAllocationWhereInput
    none?: ResidentAllocationWhereInput
  }

  export type ResidentCheckoutListRelationFilter = {
    every?: ResidentCheckoutWhereInput
    some?: ResidentCheckoutWhereInput
    none?: ResidentCheckoutWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ResidentAllocationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ResidentCheckoutOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ResidentTenantIdResidentCodeCompoundUniqueInput = {
    tenantId: string
    residentCode: string
  }

  export type ResidentCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    userId?: SortOrder
    residentCode?: SortOrder
    fullName?: SortOrder
    profilePhotoUrl?: SortOrder
    dateOfBirth?: SortOrder
    gender?: SortOrder
    mobileNumber?: SortOrder
    email?: SortOrder
    emergencyContactName?: SortOrder
    emergencyContactNumber?: SortOrder
    permanentAddress?: SortOrder
    occupation?: SortOrder
    companyOrCollege?: SortOrder
    aadharDocName?: SortOrder
    aadharDocData?: SortOrder
    licenceDocName?: SortOrder
    licenceDocData?: SortOrder
    panDocName?: SortOrder
    panDocData?: SortOrder
    joiningDate?: SortOrder
    expectedCheckoutDate?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrder
    floorId?: SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrder
    bedId?: SortOrder
    bedNumber?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    status?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type ResidentAvgOrderByAggregateInput = {
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
  }

  export type ResidentMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    userId?: SortOrder
    residentCode?: SortOrder
    fullName?: SortOrder
    profilePhotoUrl?: SortOrder
    dateOfBirth?: SortOrder
    gender?: SortOrder
    mobileNumber?: SortOrder
    email?: SortOrder
    emergencyContactName?: SortOrder
    emergencyContactNumber?: SortOrder
    permanentAddress?: SortOrder
    occupation?: SortOrder
    companyOrCollege?: SortOrder
    aadharDocName?: SortOrder
    aadharDocData?: SortOrder
    licenceDocName?: SortOrder
    licenceDocData?: SortOrder
    panDocName?: SortOrder
    panDocData?: SortOrder
    joiningDate?: SortOrder
    expectedCheckoutDate?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrder
    floorId?: SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrder
    bedId?: SortOrder
    bedNumber?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    status?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type ResidentMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    userId?: SortOrder
    residentCode?: SortOrder
    fullName?: SortOrder
    profilePhotoUrl?: SortOrder
    dateOfBirth?: SortOrder
    gender?: SortOrder
    mobileNumber?: SortOrder
    email?: SortOrder
    emergencyContactName?: SortOrder
    emergencyContactNumber?: SortOrder
    permanentAddress?: SortOrder
    occupation?: SortOrder
    companyOrCollege?: SortOrder
    aadharDocName?: SortOrder
    aadharDocData?: SortOrder
    licenceDocName?: SortOrder
    licenceDocData?: SortOrder
    panDocName?: SortOrder
    panDocData?: SortOrder
    joiningDate?: SortOrder
    expectedCheckoutDate?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrder
    floorId?: SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrder
    bedId?: SortOrder
    bedNumber?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    status?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type ResidentSumOrderByAggregateInput = {
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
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

  export type EnumResidentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResidentStatus | EnumResidentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResidentStatus[] | ListEnumResidentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResidentStatus[] | ListEnumResidentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResidentStatusWithAggregatesFilter<$PrismaModel> | $Enums.ResidentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResidentStatusFilter<$PrismaModel>
    _max?: NestedEnumResidentStatusFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ResidentScalarRelationFilter = {
    is?: ResidentWhereInput
    isNot?: ResidentWhereInput
  }

  export type ResidentAllocationCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrder
    bedId?: SortOrder
    bedNumber?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
  }

  export type ResidentAllocationAvgOrderByAggregateInput = {
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
  }

  export type ResidentAllocationMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrder
    bedId?: SortOrder
    bedNumber?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
  }

  export type ResidentAllocationMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    propertyId?: SortOrder
    propertyName?: SortOrder
    roomId?: SortOrder
    roomNumber?: SortOrder
    bedId?: SortOrder
    bedNumber?: SortOrder
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
  }

  export type ResidentAllocationSumOrderByAggregateInput = {
    monthlyRent?: SortOrder
    securityDeposit?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ResidentCheckoutCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    allocationId?: SortOrder
    checkoutDate?: SortOrder
    pendingRent?: SortOrder
    depositAmount?: SortOrder
    deductionAmount?: SortOrder
    refundAmount?: SortOrder
    remarks?: SortOrder
    processedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ResidentCheckoutAvgOrderByAggregateInput = {
    pendingRent?: SortOrder
    depositAmount?: SortOrder
    deductionAmount?: SortOrder
    refundAmount?: SortOrder
  }

  export type ResidentCheckoutMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    allocationId?: SortOrder
    checkoutDate?: SortOrder
    pendingRent?: SortOrder
    depositAmount?: SortOrder
    deductionAmount?: SortOrder
    refundAmount?: SortOrder
    remarks?: SortOrder
    processedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ResidentCheckoutMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    residentId?: SortOrder
    allocationId?: SortOrder
    checkoutDate?: SortOrder
    pendingRent?: SortOrder
    depositAmount?: SortOrder
    deductionAmount?: SortOrder
    refundAmount?: SortOrder
    remarks?: SortOrder
    processedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ResidentCheckoutSumOrderByAggregateInput = {
    pendingRent?: SortOrder
    depositAmount?: SortOrder
    deductionAmount?: SortOrder
    refundAmount?: SortOrder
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

  export type ResidentAllocationCreateNestedManyWithoutResidentInput = {
    create?: XOR<ResidentAllocationCreateWithoutResidentInput, ResidentAllocationUncheckedCreateWithoutResidentInput> | ResidentAllocationCreateWithoutResidentInput[] | ResidentAllocationUncheckedCreateWithoutResidentInput[]
    connectOrCreate?: ResidentAllocationCreateOrConnectWithoutResidentInput | ResidentAllocationCreateOrConnectWithoutResidentInput[]
    createMany?: ResidentAllocationCreateManyResidentInputEnvelope
    connect?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
  }

  export type ResidentCheckoutCreateNestedManyWithoutResidentInput = {
    create?: XOR<ResidentCheckoutCreateWithoutResidentInput, ResidentCheckoutUncheckedCreateWithoutResidentInput> | ResidentCheckoutCreateWithoutResidentInput[] | ResidentCheckoutUncheckedCreateWithoutResidentInput[]
    connectOrCreate?: ResidentCheckoutCreateOrConnectWithoutResidentInput | ResidentCheckoutCreateOrConnectWithoutResidentInput[]
    createMany?: ResidentCheckoutCreateManyResidentInputEnvelope
    connect?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
  }

  export type ResidentAllocationUncheckedCreateNestedManyWithoutResidentInput = {
    create?: XOR<ResidentAllocationCreateWithoutResidentInput, ResidentAllocationUncheckedCreateWithoutResidentInput> | ResidentAllocationCreateWithoutResidentInput[] | ResidentAllocationUncheckedCreateWithoutResidentInput[]
    connectOrCreate?: ResidentAllocationCreateOrConnectWithoutResidentInput | ResidentAllocationCreateOrConnectWithoutResidentInput[]
    createMany?: ResidentAllocationCreateManyResidentInputEnvelope
    connect?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
  }

  export type ResidentCheckoutUncheckedCreateNestedManyWithoutResidentInput = {
    create?: XOR<ResidentCheckoutCreateWithoutResidentInput, ResidentCheckoutUncheckedCreateWithoutResidentInput> | ResidentCheckoutCreateWithoutResidentInput[] | ResidentCheckoutUncheckedCreateWithoutResidentInput[]
    connectOrCreate?: ResidentCheckoutCreateOrConnectWithoutResidentInput | ResidentCheckoutCreateOrConnectWithoutResidentInput[]
    createMany?: ResidentCheckoutCreateManyResidentInputEnvelope
    connect?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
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

  export type EnumResidentStatusFieldUpdateOperationsInput = {
    set?: $Enums.ResidentStatus
  }

  export type ResidentAllocationUpdateManyWithoutResidentNestedInput = {
    create?: XOR<ResidentAllocationCreateWithoutResidentInput, ResidentAllocationUncheckedCreateWithoutResidentInput> | ResidentAllocationCreateWithoutResidentInput[] | ResidentAllocationUncheckedCreateWithoutResidentInput[]
    connectOrCreate?: ResidentAllocationCreateOrConnectWithoutResidentInput | ResidentAllocationCreateOrConnectWithoutResidentInput[]
    upsert?: ResidentAllocationUpsertWithWhereUniqueWithoutResidentInput | ResidentAllocationUpsertWithWhereUniqueWithoutResidentInput[]
    createMany?: ResidentAllocationCreateManyResidentInputEnvelope
    set?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
    disconnect?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
    delete?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
    connect?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
    update?: ResidentAllocationUpdateWithWhereUniqueWithoutResidentInput | ResidentAllocationUpdateWithWhereUniqueWithoutResidentInput[]
    updateMany?: ResidentAllocationUpdateManyWithWhereWithoutResidentInput | ResidentAllocationUpdateManyWithWhereWithoutResidentInput[]
    deleteMany?: ResidentAllocationScalarWhereInput | ResidentAllocationScalarWhereInput[]
  }

  export type ResidentCheckoutUpdateManyWithoutResidentNestedInput = {
    create?: XOR<ResidentCheckoutCreateWithoutResidentInput, ResidentCheckoutUncheckedCreateWithoutResidentInput> | ResidentCheckoutCreateWithoutResidentInput[] | ResidentCheckoutUncheckedCreateWithoutResidentInput[]
    connectOrCreate?: ResidentCheckoutCreateOrConnectWithoutResidentInput | ResidentCheckoutCreateOrConnectWithoutResidentInput[]
    upsert?: ResidentCheckoutUpsertWithWhereUniqueWithoutResidentInput | ResidentCheckoutUpsertWithWhereUniqueWithoutResidentInput[]
    createMany?: ResidentCheckoutCreateManyResidentInputEnvelope
    set?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
    disconnect?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
    delete?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
    connect?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
    update?: ResidentCheckoutUpdateWithWhereUniqueWithoutResidentInput | ResidentCheckoutUpdateWithWhereUniqueWithoutResidentInput[]
    updateMany?: ResidentCheckoutUpdateManyWithWhereWithoutResidentInput | ResidentCheckoutUpdateManyWithWhereWithoutResidentInput[]
    deleteMany?: ResidentCheckoutScalarWhereInput | ResidentCheckoutScalarWhereInput[]
  }

  export type ResidentAllocationUncheckedUpdateManyWithoutResidentNestedInput = {
    create?: XOR<ResidentAllocationCreateWithoutResidentInput, ResidentAllocationUncheckedCreateWithoutResidentInput> | ResidentAllocationCreateWithoutResidentInput[] | ResidentAllocationUncheckedCreateWithoutResidentInput[]
    connectOrCreate?: ResidentAllocationCreateOrConnectWithoutResidentInput | ResidentAllocationCreateOrConnectWithoutResidentInput[]
    upsert?: ResidentAllocationUpsertWithWhereUniqueWithoutResidentInput | ResidentAllocationUpsertWithWhereUniqueWithoutResidentInput[]
    createMany?: ResidentAllocationCreateManyResidentInputEnvelope
    set?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
    disconnect?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
    delete?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
    connect?: ResidentAllocationWhereUniqueInput | ResidentAllocationWhereUniqueInput[]
    update?: ResidentAllocationUpdateWithWhereUniqueWithoutResidentInput | ResidentAllocationUpdateWithWhereUniqueWithoutResidentInput[]
    updateMany?: ResidentAllocationUpdateManyWithWhereWithoutResidentInput | ResidentAllocationUpdateManyWithWhereWithoutResidentInput[]
    deleteMany?: ResidentAllocationScalarWhereInput | ResidentAllocationScalarWhereInput[]
  }

  export type ResidentCheckoutUncheckedUpdateManyWithoutResidentNestedInput = {
    create?: XOR<ResidentCheckoutCreateWithoutResidentInput, ResidentCheckoutUncheckedCreateWithoutResidentInput> | ResidentCheckoutCreateWithoutResidentInput[] | ResidentCheckoutUncheckedCreateWithoutResidentInput[]
    connectOrCreate?: ResidentCheckoutCreateOrConnectWithoutResidentInput | ResidentCheckoutCreateOrConnectWithoutResidentInput[]
    upsert?: ResidentCheckoutUpsertWithWhereUniqueWithoutResidentInput | ResidentCheckoutUpsertWithWhereUniqueWithoutResidentInput[]
    createMany?: ResidentCheckoutCreateManyResidentInputEnvelope
    set?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
    disconnect?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
    delete?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
    connect?: ResidentCheckoutWhereUniqueInput | ResidentCheckoutWhereUniqueInput[]
    update?: ResidentCheckoutUpdateWithWhereUniqueWithoutResidentInput | ResidentCheckoutUpdateWithWhereUniqueWithoutResidentInput[]
    updateMany?: ResidentCheckoutUpdateManyWithWhereWithoutResidentInput | ResidentCheckoutUpdateManyWithWhereWithoutResidentInput[]
    deleteMany?: ResidentCheckoutScalarWhereInput | ResidentCheckoutScalarWhereInput[]
  }

  export type ResidentCreateNestedOneWithoutAllocationsInput = {
    create?: XOR<ResidentCreateWithoutAllocationsInput, ResidentUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: ResidentCreateOrConnectWithoutAllocationsInput
    connect?: ResidentWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type ResidentUpdateOneRequiredWithoutAllocationsNestedInput = {
    create?: XOR<ResidentCreateWithoutAllocationsInput, ResidentUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: ResidentCreateOrConnectWithoutAllocationsInput
    upsert?: ResidentUpsertWithoutAllocationsInput
    connect?: ResidentWhereUniqueInput
    update?: XOR<XOR<ResidentUpdateToOneWithWhereWithoutAllocationsInput, ResidentUpdateWithoutAllocationsInput>, ResidentUncheckedUpdateWithoutAllocationsInput>
  }

  export type ResidentCreateNestedOneWithoutCheckoutsInput = {
    create?: XOR<ResidentCreateWithoutCheckoutsInput, ResidentUncheckedCreateWithoutCheckoutsInput>
    connectOrCreate?: ResidentCreateOrConnectWithoutCheckoutsInput
    connect?: ResidentWhereUniqueInput
  }

  export type ResidentUpdateOneRequiredWithoutCheckoutsNestedInput = {
    create?: XOR<ResidentCreateWithoutCheckoutsInput, ResidentUncheckedCreateWithoutCheckoutsInput>
    connectOrCreate?: ResidentCreateOrConnectWithoutCheckoutsInput
    upsert?: ResidentUpsertWithoutCheckoutsInput
    connect?: ResidentWhereUniqueInput
    update?: XOR<XOR<ResidentUpdateToOneWithWhereWithoutCheckoutsInput, ResidentUpdateWithoutCheckoutsInput>, ResidentUncheckedUpdateWithoutCheckoutsInput>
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

  export type NestedEnumResidentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ResidentStatus | EnumResidentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResidentStatus[] | ListEnumResidentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResidentStatus[] | ListEnumResidentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResidentStatusFilter<$PrismaModel> | $Enums.ResidentStatus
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

  export type NestedEnumResidentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResidentStatus | EnumResidentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResidentStatus[] | ListEnumResidentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResidentStatus[] | ListEnumResidentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResidentStatusWithAggregatesFilter<$PrismaModel> | $Enums.ResidentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResidentStatusFilter<$PrismaModel>
    _max?: NestedEnumResidentStatusFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type ResidentAllocationCreateWithoutResidentInput = {
    id?: string
    tenantId: string
    propertyId: string
    propertyName?: string | null
    roomId: string
    roomNumber?: string | null
    bedId: string
    bedNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    startDate?: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    notes?: string | null
    createdAt?: Date | string
    createdBy?: string | null
  }

  export type ResidentAllocationUncheckedCreateWithoutResidentInput = {
    id?: string
    tenantId: string
    propertyId: string
    propertyName?: string | null
    roomId: string
    roomNumber?: string | null
    bedId: string
    bedNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    startDate?: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    notes?: string | null
    createdAt?: Date | string
    createdBy?: string | null
  }

  export type ResidentAllocationCreateOrConnectWithoutResidentInput = {
    where: ResidentAllocationWhereUniqueInput
    create: XOR<ResidentAllocationCreateWithoutResidentInput, ResidentAllocationUncheckedCreateWithoutResidentInput>
  }

  export type ResidentAllocationCreateManyResidentInputEnvelope = {
    data: ResidentAllocationCreateManyResidentInput | ResidentAllocationCreateManyResidentInput[]
    skipDuplicates?: boolean
  }

  export type ResidentCheckoutCreateWithoutResidentInput = {
    id?: string
    tenantId: string
    allocationId?: string | null
    checkoutDate?: Date | string
    pendingRent?: Decimal | DecimalJsLike | number | string
    depositAmount?: Decimal | DecimalJsLike | number | string
    deductionAmount?: Decimal | DecimalJsLike | number | string
    refundAmount?: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentCheckoutUncheckedCreateWithoutResidentInput = {
    id?: string
    tenantId: string
    allocationId?: string | null
    checkoutDate?: Date | string
    pendingRent?: Decimal | DecimalJsLike | number | string
    depositAmount?: Decimal | DecimalJsLike | number | string
    deductionAmount?: Decimal | DecimalJsLike | number | string
    refundAmount?: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentCheckoutCreateOrConnectWithoutResidentInput = {
    where: ResidentCheckoutWhereUniqueInput
    create: XOR<ResidentCheckoutCreateWithoutResidentInput, ResidentCheckoutUncheckedCreateWithoutResidentInput>
  }

  export type ResidentCheckoutCreateManyResidentInputEnvelope = {
    data: ResidentCheckoutCreateManyResidentInput | ResidentCheckoutCreateManyResidentInput[]
    skipDuplicates?: boolean
  }

  export type ResidentAllocationUpsertWithWhereUniqueWithoutResidentInput = {
    where: ResidentAllocationWhereUniqueInput
    update: XOR<ResidentAllocationUpdateWithoutResidentInput, ResidentAllocationUncheckedUpdateWithoutResidentInput>
    create: XOR<ResidentAllocationCreateWithoutResidentInput, ResidentAllocationUncheckedCreateWithoutResidentInput>
  }

  export type ResidentAllocationUpdateWithWhereUniqueWithoutResidentInput = {
    where: ResidentAllocationWhereUniqueInput
    data: XOR<ResidentAllocationUpdateWithoutResidentInput, ResidentAllocationUncheckedUpdateWithoutResidentInput>
  }

  export type ResidentAllocationUpdateManyWithWhereWithoutResidentInput = {
    where: ResidentAllocationScalarWhereInput
    data: XOR<ResidentAllocationUpdateManyMutationInput, ResidentAllocationUncheckedUpdateManyWithoutResidentInput>
  }

  export type ResidentAllocationScalarWhereInput = {
    AND?: ResidentAllocationScalarWhereInput | ResidentAllocationScalarWhereInput[]
    OR?: ResidentAllocationScalarWhereInput[]
    NOT?: ResidentAllocationScalarWhereInput | ResidentAllocationScalarWhereInput[]
    id?: StringFilter<"ResidentAllocation"> | string
    tenantId?: StringFilter<"ResidentAllocation"> | string
    residentId?: StringFilter<"ResidentAllocation"> | string
    propertyId?: StringFilter<"ResidentAllocation"> | string
    propertyName?: StringNullableFilter<"ResidentAllocation"> | string | null
    roomId?: StringFilter<"ResidentAllocation"> | string
    roomNumber?: StringNullableFilter<"ResidentAllocation"> | string | null
    bedId?: StringFilter<"ResidentAllocation"> | string
    bedNumber?: StringNullableFilter<"ResidentAllocation"> | string | null
    monthlyRent?: DecimalFilter<"ResidentAllocation"> | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFilter<"ResidentAllocation"> | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFilter<"ResidentAllocation"> | Date | string
    endDate?: DateTimeNullableFilter<"ResidentAllocation"> | Date | string | null
    isActive?: BoolFilter<"ResidentAllocation"> | boolean
    notes?: StringNullableFilter<"ResidentAllocation"> | string | null
    createdAt?: DateTimeFilter<"ResidentAllocation"> | Date | string
    createdBy?: StringNullableFilter<"ResidentAllocation"> | string | null
  }

  export type ResidentCheckoutUpsertWithWhereUniqueWithoutResidentInput = {
    where: ResidentCheckoutWhereUniqueInput
    update: XOR<ResidentCheckoutUpdateWithoutResidentInput, ResidentCheckoutUncheckedUpdateWithoutResidentInput>
    create: XOR<ResidentCheckoutCreateWithoutResidentInput, ResidentCheckoutUncheckedCreateWithoutResidentInput>
  }

  export type ResidentCheckoutUpdateWithWhereUniqueWithoutResidentInput = {
    where: ResidentCheckoutWhereUniqueInput
    data: XOR<ResidentCheckoutUpdateWithoutResidentInput, ResidentCheckoutUncheckedUpdateWithoutResidentInput>
  }

  export type ResidentCheckoutUpdateManyWithWhereWithoutResidentInput = {
    where: ResidentCheckoutScalarWhereInput
    data: XOR<ResidentCheckoutUpdateManyMutationInput, ResidentCheckoutUncheckedUpdateManyWithoutResidentInput>
  }

  export type ResidentCheckoutScalarWhereInput = {
    AND?: ResidentCheckoutScalarWhereInput | ResidentCheckoutScalarWhereInput[]
    OR?: ResidentCheckoutScalarWhereInput[]
    NOT?: ResidentCheckoutScalarWhereInput | ResidentCheckoutScalarWhereInput[]
    id?: StringFilter<"ResidentCheckout"> | string
    tenantId?: StringFilter<"ResidentCheckout"> | string
    residentId?: StringFilter<"ResidentCheckout"> | string
    allocationId?: StringNullableFilter<"ResidentCheckout"> | string | null
    checkoutDate?: DateTimeFilter<"ResidentCheckout"> | Date | string
    pendingRent?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFilter<"ResidentCheckout"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableFilter<"ResidentCheckout"> | string | null
    processedBy?: StringNullableFilter<"ResidentCheckout"> | string | null
    createdAt?: DateTimeFilter<"ResidentCheckout"> | Date | string
  }

  export type ResidentCreateWithoutAllocationsInput = {
    id?: string
    tenantId: string
    userId?: string | null
    residentCode: string
    fullName: string
    profilePhotoUrl?: string | null
    dateOfBirth?: Date | string | null
    gender?: string | null
    mobileNumber: string
    email?: string | null
    emergencyContactName?: string | null
    emergencyContactNumber?: string | null
    permanentAddress?: string | null
    occupation?: string | null
    companyOrCollege?: string | null
    aadharDocName?: string | null
    aadharDocData?: string | null
    licenceDocName?: string | null
    licenceDocData?: string | null
    panDocName?: string | null
    panDocData?: string | null
    joiningDate?: Date | string
    expectedCheckoutDate?: Date | string | null
    propertyId?: string | null
    propertyName?: string | null
    floorId?: string | null
    roomId?: string | null
    roomNumber?: string | null
    bedId?: string | null
    bedNumber?: string | null
    monthlyRent?: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    status?: $Enums.ResidentStatus
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
    checkouts?: ResidentCheckoutCreateNestedManyWithoutResidentInput
  }

  export type ResidentUncheckedCreateWithoutAllocationsInput = {
    id?: string
    tenantId: string
    userId?: string | null
    residentCode: string
    fullName: string
    profilePhotoUrl?: string | null
    dateOfBirth?: Date | string | null
    gender?: string | null
    mobileNumber: string
    email?: string | null
    emergencyContactName?: string | null
    emergencyContactNumber?: string | null
    permanentAddress?: string | null
    occupation?: string | null
    companyOrCollege?: string | null
    aadharDocName?: string | null
    aadharDocData?: string | null
    licenceDocName?: string | null
    licenceDocData?: string | null
    panDocName?: string | null
    panDocData?: string | null
    joiningDate?: Date | string
    expectedCheckoutDate?: Date | string | null
    propertyId?: string | null
    propertyName?: string | null
    floorId?: string | null
    roomId?: string | null
    roomNumber?: string | null
    bedId?: string | null
    bedNumber?: string | null
    monthlyRent?: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    status?: $Enums.ResidentStatus
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
    checkouts?: ResidentCheckoutUncheckedCreateNestedManyWithoutResidentInput
  }

  export type ResidentCreateOrConnectWithoutAllocationsInput = {
    where: ResidentWhereUniqueInput
    create: XOR<ResidentCreateWithoutAllocationsInput, ResidentUncheckedCreateWithoutAllocationsInput>
  }

  export type ResidentUpsertWithoutAllocationsInput = {
    update: XOR<ResidentUpdateWithoutAllocationsInput, ResidentUncheckedUpdateWithoutAllocationsInput>
    create: XOR<ResidentCreateWithoutAllocationsInput, ResidentUncheckedCreateWithoutAllocationsInput>
    where?: ResidentWhereInput
  }

  export type ResidentUpdateToOneWithWhereWithoutAllocationsInput = {
    where?: ResidentWhereInput
    data: XOR<ResidentUpdateWithoutAllocationsInput, ResidentUncheckedUpdateWithoutAllocationsInput>
  }

  export type ResidentUpdateWithoutAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    residentCode?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    profilePhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    dateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    mobileNumber?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactName?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactNumber?: NullableStringFieldUpdateOperationsInput | string | null
    permanentAddress?: NullableStringFieldUpdateOperationsInput | string | null
    occupation?: NullableStringFieldUpdateOperationsInput | string | null
    companyOrCollege?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocName?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocData?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocName?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocData?: NullableStringFieldUpdateOperationsInput | string | null
    panDocName?: NullableStringFieldUpdateOperationsInput | string | null
    panDocData?: NullableStringFieldUpdateOperationsInput | string | null
    joiningDate?: DateTimeFieldUpdateOperationsInput | Date | string
    expectedCheckoutDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    floorId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: NullableStringFieldUpdateOperationsInput | string | null
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFieldUpdateOperationsInput | $Enums.ResidentStatus
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    checkouts?: ResidentCheckoutUpdateManyWithoutResidentNestedInput
  }

  export type ResidentUncheckedUpdateWithoutAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    residentCode?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    profilePhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    dateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    mobileNumber?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactName?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactNumber?: NullableStringFieldUpdateOperationsInput | string | null
    permanentAddress?: NullableStringFieldUpdateOperationsInput | string | null
    occupation?: NullableStringFieldUpdateOperationsInput | string | null
    companyOrCollege?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocName?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocData?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocName?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocData?: NullableStringFieldUpdateOperationsInput | string | null
    panDocName?: NullableStringFieldUpdateOperationsInput | string | null
    panDocData?: NullableStringFieldUpdateOperationsInput | string | null
    joiningDate?: DateTimeFieldUpdateOperationsInput | Date | string
    expectedCheckoutDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    floorId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: NullableStringFieldUpdateOperationsInput | string | null
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFieldUpdateOperationsInput | $Enums.ResidentStatus
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    checkouts?: ResidentCheckoutUncheckedUpdateManyWithoutResidentNestedInput
  }

  export type ResidentCreateWithoutCheckoutsInput = {
    id?: string
    tenantId: string
    userId?: string | null
    residentCode: string
    fullName: string
    profilePhotoUrl?: string | null
    dateOfBirth?: Date | string | null
    gender?: string | null
    mobileNumber: string
    email?: string | null
    emergencyContactName?: string | null
    emergencyContactNumber?: string | null
    permanentAddress?: string | null
    occupation?: string | null
    companyOrCollege?: string | null
    aadharDocName?: string | null
    aadharDocData?: string | null
    licenceDocName?: string | null
    licenceDocData?: string | null
    panDocName?: string | null
    panDocData?: string | null
    joiningDate?: Date | string
    expectedCheckoutDate?: Date | string | null
    propertyId?: string | null
    propertyName?: string | null
    floorId?: string | null
    roomId?: string | null
    roomNumber?: string | null
    bedId?: string | null
    bedNumber?: string | null
    monthlyRent?: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    status?: $Enums.ResidentStatus
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
    allocations?: ResidentAllocationCreateNestedManyWithoutResidentInput
  }

  export type ResidentUncheckedCreateWithoutCheckoutsInput = {
    id?: string
    tenantId: string
    userId?: string | null
    residentCode: string
    fullName: string
    profilePhotoUrl?: string | null
    dateOfBirth?: Date | string | null
    gender?: string | null
    mobileNumber: string
    email?: string | null
    emergencyContactName?: string | null
    emergencyContactNumber?: string | null
    permanentAddress?: string | null
    occupation?: string | null
    companyOrCollege?: string | null
    aadharDocName?: string | null
    aadharDocData?: string | null
    licenceDocName?: string | null
    licenceDocData?: string | null
    panDocName?: string | null
    panDocData?: string | null
    joiningDate?: Date | string
    expectedCheckoutDate?: Date | string | null
    propertyId?: string | null
    propertyName?: string | null
    floorId?: string | null
    roomId?: string | null
    roomNumber?: string | null
    bedId?: string | null
    bedNumber?: string | null
    monthlyRent?: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    status?: $Enums.ResidentStatus
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
    allocations?: ResidentAllocationUncheckedCreateNestedManyWithoutResidentInput
  }

  export type ResidentCreateOrConnectWithoutCheckoutsInput = {
    where: ResidentWhereUniqueInput
    create: XOR<ResidentCreateWithoutCheckoutsInput, ResidentUncheckedCreateWithoutCheckoutsInput>
  }

  export type ResidentUpsertWithoutCheckoutsInput = {
    update: XOR<ResidentUpdateWithoutCheckoutsInput, ResidentUncheckedUpdateWithoutCheckoutsInput>
    create: XOR<ResidentCreateWithoutCheckoutsInput, ResidentUncheckedCreateWithoutCheckoutsInput>
    where?: ResidentWhereInput
  }

  export type ResidentUpdateToOneWithWhereWithoutCheckoutsInput = {
    where?: ResidentWhereInput
    data: XOR<ResidentUpdateWithoutCheckoutsInput, ResidentUncheckedUpdateWithoutCheckoutsInput>
  }

  export type ResidentUpdateWithoutCheckoutsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    residentCode?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    profilePhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    dateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    mobileNumber?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactName?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactNumber?: NullableStringFieldUpdateOperationsInput | string | null
    permanentAddress?: NullableStringFieldUpdateOperationsInput | string | null
    occupation?: NullableStringFieldUpdateOperationsInput | string | null
    companyOrCollege?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocName?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocData?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocName?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocData?: NullableStringFieldUpdateOperationsInput | string | null
    panDocName?: NullableStringFieldUpdateOperationsInput | string | null
    panDocData?: NullableStringFieldUpdateOperationsInput | string | null
    joiningDate?: DateTimeFieldUpdateOperationsInput | Date | string
    expectedCheckoutDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    floorId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: NullableStringFieldUpdateOperationsInput | string | null
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFieldUpdateOperationsInput | $Enums.ResidentStatus
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    allocations?: ResidentAllocationUpdateManyWithoutResidentNestedInput
  }

  export type ResidentUncheckedUpdateWithoutCheckoutsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    residentCode?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    profilePhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    dateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    mobileNumber?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactName?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyContactNumber?: NullableStringFieldUpdateOperationsInput | string | null
    permanentAddress?: NullableStringFieldUpdateOperationsInput | string | null
    occupation?: NullableStringFieldUpdateOperationsInput | string | null
    companyOrCollege?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocName?: NullableStringFieldUpdateOperationsInput | string | null
    aadharDocData?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocName?: NullableStringFieldUpdateOperationsInput | string | null
    licenceDocData?: NullableStringFieldUpdateOperationsInput | string | null
    panDocName?: NullableStringFieldUpdateOperationsInput | string | null
    panDocData?: NullableStringFieldUpdateOperationsInput | string | null
    joiningDate?: DateTimeFieldUpdateOperationsInput | Date | string
    expectedCheckoutDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    propertyId?: NullableStringFieldUpdateOperationsInput | string | null
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    floorId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: NullableStringFieldUpdateOperationsInput | string | null
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumResidentStatusFieldUpdateOperationsInput | $Enums.ResidentStatus
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    allocations?: ResidentAllocationUncheckedUpdateManyWithoutResidentNestedInput
  }

  export type ResidentAllocationCreateManyResidentInput = {
    id?: string
    tenantId: string
    propertyId: string
    propertyName?: string | null
    roomId: string
    roomNumber?: string | null
    bedId: string
    bedNumber?: string | null
    monthlyRent: Decimal | DecimalJsLike | number | string
    securityDeposit?: Decimal | DecimalJsLike | number | string
    startDate?: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    notes?: string | null
    createdAt?: Date | string
    createdBy?: string | null
  }

  export type ResidentCheckoutCreateManyResidentInput = {
    id?: string
    tenantId: string
    allocationId?: string | null
    checkoutDate?: Date | string
    pendingRent?: Decimal | DecimalJsLike | number | string
    depositAmount?: Decimal | DecimalJsLike | number | string
    deductionAmount?: Decimal | DecimalJsLike | number | string
    refundAmount?: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    processedBy?: string | null
    createdAt?: Date | string
  }

  export type ResidentAllocationUpdateWithoutResidentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: StringFieldUpdateOperationsInput | string
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResidentAllocationUncheckedUpdateWithoutResidentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: StringFieldUpdateOperationsInput | string
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResidentAllocationUncheckedUpdateManyWithoutResidentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    propertyId?: StringFieldUpdateOperationsInput | string
    propertyName?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    roomNumber?: NullableStringFieldUpdateOperationsInput | string | null
    bedId?: StringFieldUpdateOperationsInput | string
    bedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    monthlyRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    securityDeposit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResidentCheckoutUpdateWithoutResidentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    allocationId?: NullableStringFieldUpdateOperationsInput | string | null
    checkoutDate?: DateTimeFieldUpdateOperationsInput | Date | string
    pendingRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentCheckoutUncheckedUpdateWithoutResidentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    allocationId?: NullableStringFieldUpdateOperationsInput | string | null
    checkoutDate?: DateTimeFieldUpdateOperationsInput | Date | string
    pendingRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResidentCheckoutUncheckedUpdateManyWithoutResidentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    allocationId?: NullableStringFieldUpdateOperationsInput | string | null
    checkoutDate?: DateTimeFieldUpdateOperationsInput | Date | string
    pendingRent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    depositAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    deductionAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    refundAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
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