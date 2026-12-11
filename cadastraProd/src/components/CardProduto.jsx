/**REPRESENTAÇÃO VISUAL DO CARD**/
import {useEffect, useState} from 'react';
import Produto from '../models/produtos';
import '../App.css';
function ProdutoCard({Produto}){
    const [url, setUrl] = useState(null);
    useEffect(() => {
        if(!Produto.url){
            setUrl(null);
            return;
        }
            const url = URL.createObjectURL(Produto.url);
            setImagem(url);
            return () => URL.revokeObjectURL(url);
    }, [Produto.url]);

    return(
        <li className="card">
            <div className="card__imagem">
                {url && (<img src={url} alt={Produto.nome} />)}
            </div>
            <div className="elementos">
                <p className="card__nome">{Produto.nome}</p>
                <p className="card__preco">R${Produto.preco}</p>
                <p className="card__descricao">{Produto.descricao}</p>
            </div>
        </li>
    )
}
export default ProdutoCard;