const Header = () => {
    return (
        <div className="d-flex align-items-center justify-content-center text-white text-center"
            style={{
                backgroundImage: `url('/img/Header.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '400px',
                position: 'relative'
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.6)'
                }}  
            ></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
                <h1 className="display-4 fw-bold">¡Pizzería Mamma Mía!</h1>
                <p className="lead">¡Tenemos las mejores pizzas que podrás encontrar!</p>
            </div>
        </div>
    );
}

export default Header;