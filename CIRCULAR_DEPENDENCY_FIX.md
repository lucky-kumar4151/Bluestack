# Circular Dependency Fix

## Problem
The error `Cannot access 'authReducer' before initialization` was caused by a circular dependency:

```
store.js → authSlice.js → authApi.js → axios.js → store.js (and authSlice.js)
```

When `axios.js` imported `store` and `authSlice`, it caused `store.js` to be evaluated before `authSlice.js` finished initializing, resulting in the error.

## Solution

### Changes Made:

1. **Removed direct imports from axios.js**
   - Removed `import store from '../store/store'`
   - Removed `import { logout } from '../store/authSlice'`

2. **Implemented lazy initialization pattern**
   - Created `setupInterceptors()` function that accepts store and logout action as parameters
   - Store and logout are passed after everything is initialized
   - Temporary interceptors use localStorage as fallback until store is ready

3. **Updated main.jsx**
   - Added call to `setupInterceptors(store, logout)` after store is created
   - This ensures interceptors are set up after all modules are initialized

### Files Modified:

- `frontend/src/api/axios.js` - Removed circular imports, added lazy initialization
- `frontend/src/main.jsx` - Added setupInterceptors call

## How It Works Now

1. `axios.js` is imported without accessing store
2. Temporary interceptors use localStorage for token
3. `main.jsx` creates the store
4. `main.jsx` calls `setupInterceptors()` with the initialized store
5. Temporary interceptors are replaced with store-aware interceptors

This breaks the circular dependency and ensures proper initialization order.

## Testing

The application should now start without the initialization error. The interceptors will:
- Use Redux store for token when available
- Fall back to localStorage if store is not ready
- Handle 401 errors by dispatching logout action

