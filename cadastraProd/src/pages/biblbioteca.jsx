/**SAIDA DE DADOS NA BIBILIOTECA**/
import ProdutoCard from "../components/CardProduto"
import Carregamento from '../components/carregamento'
import produtosIniciais from '../components/produtosIniciais'
import Produto from '../models/produtos';

import { Link } from 'react-router';
import '../biblioteca.css';
function BibliotecaProd({Produtos}){
    const todosProdutos = [
        ...produtosIniciais,
        ...Produtos
    ]
    return(
        <>
            <section className='biblioteca'>
                <h1 className="biblioteca__titulo">Biblioteca de Produtos</h1>
                    <Link to="/" className='link'>
                        Cadastrar produtos
                    </Link>
                <p className='divisa'>Lista de produtos já cadastrados</p>

                <Carregamento/>
                
                    <div className="biblioteca__produtos">   
                        {todosProdutos.map((produto, index) =>(<ProdutoCard key={index} Produto={produto} />))}
                    </div>
            </section>    
        </>
    )
}
export default BibliotecaProd