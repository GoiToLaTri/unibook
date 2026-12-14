export class ApiResponse<T> {
  constructor(
    public readonly statusCode: number,
    public readonly message: string,
    public readonly timestamp: string,
    public readonly path: string,
    public readonly data?: T,
  ) {}
}
