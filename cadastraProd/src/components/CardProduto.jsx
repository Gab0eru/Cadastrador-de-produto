/**REPRESENTAÇÃO VISUAL DO CARD**/
import {useEffect, useState} from 'react';
import '../App.css';
function ProdutoCard({produto}){
    const [imagemUrl, setImagemUrl] = useState(null);
    useEffect(() => {
        if(!produto.imagem){
            setImagemUrl(null);
            return;
        }
        const url = URL.createObjectURL(produto.imagem);
        setImagemUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [produto.imagem]);

    return(
        <li className="card">
            <div className="card__imagem">
                {imagemUrl && (<img src={imagemUrl} alt={produto.nome} />)}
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