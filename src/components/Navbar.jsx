const Navbar = () => {
    const total = 25000;
    const token = false;

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <span className="navbar-brand mb-0 h1">Pizzería Mamma Mía</span>
                <div className="d-flex">
                    <button className="btn btn-outline-success me-2">
                      🍕  Home
                    </button>

                    {token ? (
                        <>
                            <button className="btn btn-outline-light me-2">
                                🔓 Perfil
                            </button>
                            <button className="btn btn-outline-light me-2">
                                🔒 Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <button className="btn btn-outline-light me-2">
                                🔐 Iniciar sesión
                            </button>
                            <button className="btn btn-outline-light me-2">
                                🔐 Registrarse
                            </button>
                        </>
                    )}
                    <button className="btn btn-outline-danger">
                        🛒 Total: ${total.toLocaleString()}
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;

