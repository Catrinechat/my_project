import React from 'react';
import CardComponent from './components/CardComponent';

const CardsPage = () => {
  return (
    <div>
        <div className="row g-4">
        <div className="col-md-4">
           <CardComponent
            title="Грузовик"
            imageUrl="/images/грузовик.jpg"
            description="Это самая крутая лягушечка 1"
            imageAlt="Игрушка 1"/>
   </div>
    
    
      <div className="col-md-4">
             <CardComponent
            title="Юла"
            imageUrl="/images/юла.png"
            description="Это самая крутая лягушечка 2"
            imageAlt="Игрушка 2"/>
     </div>
     <div className="col-md-4">
            <CardComponent
            title="Мячик"
            imageUrl="/images/мячик.png"
            description="Это самая крутая лягушечка 3"
            imageAlt="игрушка 3"/>
      </div>
      <div className="col-md-4">
            <CardComponent
            title="Велосипед"
            imageUrl="/images/велосипед.png"
            description="Это самая крутая лягушечка 3"
            imageAlt="Игрушка 4"/>
      </div>
      <div className="col-md-4">
            <CardComponent
            title="Кукла"
            imageUrl="/images/кукла.jpg"
            description="Это самая крутая лягушечка 3"
            imageAlt="Игрушка 5"/>
      </div>
      <div className="col-md-4">
            <CardComponent
            title="Пластелин"
            imageUrl="/images/пластелин.jpg"
            description="Это самая крутая лягушечка 3"
            imageAlt="Игрушка 6"/>
      </div>
      </div>
    </div>
  );
};

export default CardsPage


 