const CardPizza = ({ name, price, ingredients, img }) => {
    return (
        <div className="card h-100">
            <img src={img} className="card-img-top" alt={name} style={{ height: '200px', objectFit: 'cover' }} />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">Pizza {name}</h5>
                <div className="mb-3">
                    <p className="text-muted mb-1">Ingredientes:</p>
                    <ul className="list-unstyled small">
                        {ingredients.map((ingredient, index) => (
                            <li key={index}>🍕 {ingredient}</li>
                        ))}
                    </ul>
                </div>
                <div className="mt-auto">
                    <h4 className="text-success mb-3">Precio: ${price.toLocaleString()}</h4>
                    
                    <div className="d-flex justify-content-between">
                        <button className="btn btn-outline-dark">👀 Ver Más</button>
                        <button className="btn btn-dark">🛒 Añadir</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardPizza;