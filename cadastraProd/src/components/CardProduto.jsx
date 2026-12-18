/**REPRESENTAÇÃO VISUAL DO CARD**/
import {useEffect, useState} from 'react';
import Produto from '../models/produtos';
import '../App.css';
function ProdutoCard({produto}){
    const [imagem, setImagem] = useState(null);
    useEffect(() => {
        if(!produto.imagem){
            setImagem(null);
            return;
        }
            const imagem = URL.createObjectURL(produto.imagem);
            setImagem(imagem);
            return () => URL.revokeObjectURL(imagem);
    }, [Produto.imagem]);

    return(
        <li className="card">
            <div className="card__imagem">
                {imagem && (<img src={imagem} alt={produto.nome} />)}
            </div>
            <div className="elementos">
                <p className="card__nome">{produto.nome}</p>
                <p className="card__preco">R${produto.preco}</p>
                <p className="card__descricao">{produto.descricao}</p>
            </div>
        </li>
    )
}
export default ProdutoCard;