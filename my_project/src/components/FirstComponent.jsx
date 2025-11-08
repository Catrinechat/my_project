import logo from '../logo.svg';
import '../App.css';
import ChildrenComponent from './ChildrenComponent';
function FirstComponent() {
    return (
        <div>
            <h1>Магазин игрушек и детских товаров</h1>
            <p>
                
            <p>Всем привет! Это мой компонент!</p>
             <img src={logo} className="App-logo" alt="logo" />
             <ChildrenComponent name="Екатерина" text="Привет покупатели!">
             </ChildrenComponent>
             
            </p>
        </div>
    );
}

export default FirstComponent