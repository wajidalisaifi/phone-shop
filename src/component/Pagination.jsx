

const getPage = (current, total) => {

  const pages = []
  
  if(total <= 5){
    for(let i=1; i<=total; i++){
      pages.push(i)
    }
  }
  else{
    if(current <= 3){
      pages.push(1,2,3,'...',total)
    }
    else if(current >= total-2){
      pages.push(1,'...',total-2,total-1,total)
    }
    else
    {
      pages.push(1,'...',current-1, current,current+1,"...",total)
    }
  }
  return pages
}






function Pagination({pageHandler, page, dynamicPage }) {
  return (

    <div className="mt-10 space-x-4 ">
      <button disabled={page === 1} className={`${page === 1 ? "bg-red-400" : "bg-red-500"} text-white px-8 py-1 rounded-md cursor-pointer`} onClick={()=> pageHandler(page-1)}>prev</button>
      {
        getPage(page,dynamicPage).map((pag,index)=>{
          return (
            <span key={index} className={`cursor-pointer ${pag === page ? "text-red-600":"text-back-600"} `} onClick={()=> typeof pag === "number" && pageHandler(pag)} >
              {pag}
            </span>
          )
        })
      }
      <button disabled={page === dynamicPage} className={`${page === dynamicPage ? "bg-red-400" : "bg-red-500"} text-white px-8 py-1 rounded-md cursor-pointer`} onClick={()=> pageHandler(page+1) } >next</button>

    </div>
  )
}

export default Pagination