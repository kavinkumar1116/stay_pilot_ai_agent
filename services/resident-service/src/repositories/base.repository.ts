export abstract class BaseRepository<T> {
  abstract findById(id: string, tenantId: string): Promise<T | null>;
}
