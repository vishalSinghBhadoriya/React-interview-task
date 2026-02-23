import { usePosts } from "../context/PostContext"


export const Pagination = () => {
    const{currentPage,totalPage,setCurrentPage}=usePosts();
     const pages=[
        currentPage-1,
        currentPage,
        currentPage+1
    ].filter((page)=>page>0 && page<=totalPage);
  return (
   
    <div className="pagination">
        {
            currentPage>1 &&(
        <button onClick={()=>setCurrentPage(p=>p-1)}>Prev</button>)
}
        {
            pages.map((c)=>(
                <button className="page-btn" onClick={()=>setCurrentPage(c)}>{c}</button>
            ))
        }
          {
            currentPage<totalPage &&(
        <button onClick={()=>setCurrentPage(p=>p+1)}>Next</button>
            )}
    </div>
  )
}
