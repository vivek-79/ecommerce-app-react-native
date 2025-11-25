
import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga'
import { rootReducer } from './rootReducer';
import { reduxStorage } from './storage';
import { persistStore, persistReducer } from 'redux-persist'
import rootSaga from './rootSaga';




// Create the saga middleware
const sagaMiddleware = createSagaMiddleware();
const middleware = [sagaMiddleware];

const persistConfig = {
    key: 'root',
    storage:reduxStorage,
    whitelist:['cart','account'],
    blacklist:[]
}

const persistedReducer = persistReducer(persistConfig, rootReducer)


// Mount it on the Store
export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({serializableCheck:false}).concat(middleware),
})

// Then run the saga
sagaMiddleware.run(rootSaga)

export const  persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;