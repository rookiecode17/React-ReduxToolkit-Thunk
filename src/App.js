import logo from './logo.svg';
import './App.css';
import { Provider } from 'react-redux';
import Counter from './components/Counter';
import store from './components/Store';

function App() {
  return (
   <>
    <Provider store={store}>  
      <Counter />
    </Provider>
   </>
  );
}

export default App;
