export const createMockResponse = <T>(
  data: T,
  ok = true,
  status = 200,
): Response =>
  ({
    ok,
    status,
    json: jest.fn().mockResolvedValue(data),
  }) as unknown as Response;
  
