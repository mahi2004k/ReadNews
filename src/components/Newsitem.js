import React from 'react'


const Newsitem = (props)=> {

    let { title, description, imageUrl, newsUrl, author, date, source } = props;

    return (
      <div className={`card square-card shadow-sm ${props.mode === "dark" ? "bg-dark text-light" : "bg-light text-dark"}`}>

        <img
          src={!imageUrl?"https://assets.bwbx.io/images/users/iqjWHBFdfxIU/iI3pi_Us7BOg/v0/1200x796.jpg":imageUrl}
          className="card-img-top news-img"
          alt="news"
          onError={(e)=>{
          e.target.src="https://assets.bwbx.io/images/users/iqjWHBFdfxIU/iI3pi_Us7BOg/v0/1200x796.jpg"
          }}
        />

        <div className="card-body d-flex flex-column">

          <h5 className="card-title">{title} <span className='badge rounded-pill bg-success'>{source}</span></h5>

          <p className="card-text">{description}</p>

          <p className='card-text'><small style = {props.mode === "dark"? { color: "#adb5bd" }:{ color: "blue", opacity: 0.7 }}>By {!author ? "Unknown" : author} on {new Date(date).toGMTString()} </small></p>

          <a
            href={newsUrl}
            target="_blank"
            rel="noreferrer"
            className={`btn btn-dark btn-sm mt-auto align-self-start`}
            style = {{
              backgroundColor: props.mode === "dark"?"#174573":"black",
              color: "white"
            }}
          >
            Read more
          </a>

        </div>

      </div>
    )
  
}

export default Newsitem