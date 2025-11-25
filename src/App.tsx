import Navigation from '@navigation/Navigation'
import { persistor, store } from '@store/store'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'



const App = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <Navigation />
      </PersistGate>
    </Provider>
  )
}

export default App
