import React, {useEffect, useState} from 'react'
import Newsitem from './Newsitem';
import Spinner from './Spinner';
import PropTypes from 'prop-types';


const News = (props)=> {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
// document.title =`${capitalizeFirstLetter(props.category)} - NewsMonkey`;

  
  const capitalizeFirstLetter = (string)=>{
    return string.charAt(0).toUpperCase() + string.slice(1);
  }


  const  updateNews = async ()=>{
    props.setProgress(10);
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
      setLoading(true);
      let data = await fetch(url);
      props.setProgress(30);
      let parseData = await data.json()
      props.setProgress(60);
      console.log(parseData)
      setArticles(parseData.articles)
      setTotalResults(parseData.totalResults)
      setLoading(false)

      props.setProgress(100);
  }

  useEffect(()=>{
    updateNews();
  }, [page])


 const handleNextClick = async ()=>{
    setPage(page + 1);
    updateNews();
  }
  const handlePreviousClick = async ()=>{
      setPage(page - 1);
      
  }

    console.log("render")
    return (
      <div className="container my-3">
      <h1 className={`text-center text-${props.mode === "dark" ? "white" : "dark"}`} style={{margin: '35px 0px', marginTop: '60px'}}>NewsMonkey - Top {capitalizeFirstLetter(props.category)} Headlines</h1>
        {loading && <Spinner/>}
        
        <div className="row">
          {!loading && articles.map((element)=>{
              return <div className="col-md-4 mb-4 d-flex" key={element.url}>
                      <Newsitem title={element.title.slice(0, 80)} description={element.description} imageUrl={element.urlToImage} newsUrl={element.url} mode={props.mode} author={element.author} date={element.publishedAt} source={element.source.name}/>
                      </div>
          })}
        </div>
        <div className="container d-flex justify-content-between">
        <button disabled={page<=1} type="button" className="btn btn-dark " onClick={handlePreviousClick}> &larr; Previous</button>
        <button disabled={page + 1 > Math.ceil(totalResults/props.pageSize)} type="button" className="btn btn-dark mx-9" onClick={handleNextClick}>Next &rarr;</button>
        </div>
         </div>
    )
  
}

News.defaultProps = {
      country: 'in',
      pageSize: 6,
      category: 'general'
  }

  News.propTypes = {
      country: PropTypes.string,
      pageSize: PropTypes.number,
      category: PropTypes.string
  }

export default News
