/**SAIDA DE DADOS NA BIBILIOTECA**/
import ProdutoCard from "../components/CardProduto"
import Carregamento from '../components/carregamento'
import produtosIniciais from '../components/produtosIniciais'
import Produto from '../models/produtos';

import { Link } from 'react-router';
import '../biblioteca.css';
function BibliotecaProd({produtoCard}){
    const todosProdutos = [
        ...produtosIniciais,
        ...produtos,
    ]
    return(
        <>
        <Carregamento/>
            <section className='biblioteca'>
                <h1 className="biblioteca__titulo">Biblioteca de Produtos</h1>
                    <Link to="/" className='link'>
                        Cadastrar produtos
                    </Link>
                <p className='divisa'>Lista de produtos já cadastrados</p>                
                    <div className="biblioteca__produtos">
                        {todosProdutos.map((Produtos, index) => (<ProdutoCard key={index} Produtos={Produtos} />))};
                    </div>
            </section>    
        </>
    )
}
export default BibliotecaProd