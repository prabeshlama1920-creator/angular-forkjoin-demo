# Angular RxJS switchMap + forkJoin Dashboard

This project demonstrates a production-style Angular implementation using RxJS operators such as `switchMap`, `forkJoin`, `retry`, `catchError`, and `finalize`.

The application simulates a real-world dashboard flow where:

1. User details are fetched first
2. Using the returned `userId`
3. Orders and Cart APIs are executed in parallel

The project also includes:
- Angular Material loading spinner
- Error handling
- Retry mechanism
- Parallel API execution
- Reactive programming best practices

---

# Features

- Dependent API calls using `switchMap`
- Parallel API calls using `forkJoin`
- Retry failed requests using `retry`
- Graceful fallback handling using `catchError`
- Loading state management using `finalize`
- Angular Material Spinner integration
- Standalone Angular Components
- Spring Boot backend integration

---

# RxJS Flow

```text
GET /user
      ↓
switchMap(user)
      ↓
forkJoin(
   GET /orders/{userId},
   GET /cart/{userId}
)
      ↓
Combined Response
