/**
 * Common types used across the application
 */

export type Nullable<T> = T | null

export type Optional<T> = T | undefined

export type ID = string | number

export interface PaginationParams {
  page: number
  pageSize: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ApiError {
  message: string
  code?: string
  status?: number
  errors?: Record<string, string[]>
}

export interface SelectOption<T = string> {
  label: string
  value: T
}

export type Status = 'idle' | 'loading' | 'success' | 'error'

export interface AsyncState<T> {
  data: Nullable<T>
  status: Status
  error: Nullable<string>
}
