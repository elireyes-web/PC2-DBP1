interface Props{
    page:number; totalPages:number; disabled?:boolean; onPageChange:(page:number)=>void;}
export default function Pagination({page,totalPages,disabled=false,onPageChange}:Props){
    return (
        <div className="flex justify-center gap-4 mt-5">
            <button className="btn" disabled={disabled||page<=1||totalPages===0} onClick={() => onPageChange(page-1)}>
                Anterior
            </button>
            <span>
                Pagina{totalPages===0?0:page}
                {' '}de {totalPages}
            </span>
            <button className="btn" disabled={disabled||page>=totalPages} onClick={() => onPageChange(page+1)}>
                siguiente
            </button >
        </div>
    );
}