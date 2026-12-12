import { NextResponse } from "next/server";

export type ApiErrorResponse = {
  success: false;
  error: string;
  fieldErrors?: Record<string, string[]>;
};

export type ApiSuccessResponse<T> = {
  success: true;
  data: T;
};

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json<ApiSuccessResponse<T>>(
    { success: true, data },
    { status }
  );
}

export function apiError(
  error: string,
  status = 400,
  fieldErrors?: Record<string, string[]>
) {
  return NextResponse.json<ApiErrorResponse>(
    { success: false, error, ...(fieldErrors ? { fieldErrors } : {}) },
    { status }
  );
}
