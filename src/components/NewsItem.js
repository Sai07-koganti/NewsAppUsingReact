import React, { Component } from 'react'

export default class NewsItem extends Component {

  render() {
    let {title, description,imageUrl,newsUrl} = this.props;
    return (
    <div className="container my-3"style={{borderRadius:"10px"}}>
    <div className="card" style={{width: '18rem'}}>
        <img src={imageUrl?imageUrl:'./Ntrimg1.jpeg'} style={{width: 285,height: 200, borderRadius: 8}}styclassName="card-img-top" alt="..."/>
    <div className="card-body">
        <h5 className="card-title">{title}...</h5>
        <p className="card-text">{description}...</p>
        <a href={newsUrl}   className="btn btn-sm btn-dark">Read More...</a>
    </div>
    </div>
    </div>
    )
  }
}
