export type AsyncRouteHandler<TReq = unknown, TRes = unknown, TNext = (err?: unknown) => void> = (
  req: TReq,
  res: TRes,
  next: TNext,
) => Promise<unknown>;

export function asyncHandler<TReq, TRes, TNext extends (err?: unknown) => void>(
  fn: AsyncRouteHandler<TReq, TRes, TNext>,
) {
  return (req: TReq, res: TRes, next: TNext): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
