import { IBaseService } from '../interfaces/base.interface.js';

export class BaseService implements IBaseService {
  constructor(public readonly serviceName: string) {}
}
