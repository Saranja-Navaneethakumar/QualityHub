import {
  HttpErrorResponse
} from '@angular/common/http';

export function getHttpErrorMessage(
  error: unknown
): string {

  if (!(error instanceof HttpErrorResponse)) {
    return 'An unexpected error occurred.';
  }

  switch (error.status) {

    case 0:
      return 'Cannot connect to the server.';

    case 400:
      return 'Invalid data. Please check your input.';

    case 401:
      return 'Please sign in to continue.';

    case 403:
      return 'You do not have permission.';

    case 404:
      return 'The requested record was not found.';

    case 409:
      return 'A conflicting record already exists.';

    case 429:
      return 'Too many requests. Please try again later.';

    case 500:
      return 'Server error. Please try again later.';

    case 503:
      return 'The service is temporarily unavailable.';

    default:
      return 'Something went wrong. Please try again.';

  }

}