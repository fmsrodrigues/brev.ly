export type ApiResponse<T> = SuccessResponse<T> | FailResponse;

type SuccessResponse<T> = {
  data: T,
  error: null
}

type FailResponse = {
  data: null,
  error: { message: string }
}