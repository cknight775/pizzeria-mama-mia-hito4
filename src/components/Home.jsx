import Header from './Header'
import CardPizza from './CardPizza'

const Home = () => {
    return (
        <>
            <Header />

                <div className="container-fluid my-5">
                    <h2 className="text-center mb-4">Nuestras Pizzas</h2>
                    <div className='row'>
                        <div className='col-md-4 mb-4'>
                        <CardPizza
                            name="Napolitana"
                            price={15000}
                            ingredients={['Tomate', 'Mozzarella', 'Albahaca']}
                            img="https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1239077_640_cl.jpg?alt=media&token=6a9a33da-5c00-49d4-9080-784dcc87ec2c"
                        />
                        </div>
                        <div className='col-md-4 mb-4'>
                        <CardPizza
                            name="Española"
                            price={18000}
                            ingredients={['Tomate', 'Mozzarella', 'Jamón', 'Aceitunas']}
                            img="https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fcheese-164872_640_com.jpg?alt=media&token=18b2b821-4d0d-43f2-a1c6-8c57bc388fab"
                        />
                        </div>
                        <div className='col-md-4 mb-4'>
                        <CardPizza
                            name="Pepperoni"
                            price={17000}
                            ingredients={['Tomate', 'Mozzarella', 'Oregano']}
                            img="https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1239077_640_com.jpg?alt=media&token=e7cde87a-08d5-4040-ac54-90f6c31eb3e3"
                        />
                        </div>
                    </div>
                </div>
        </>
    );
}

export default Home;