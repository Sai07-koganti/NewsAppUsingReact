import React, { Component } from 'react'
import NewsItem from './NewsItem'

export default class News extends Component {
   
        constructor(){
        super();
        console.log("Hello I am a constructor from news component");
        this.state = {
            articles: [],
            loading: false,
            page: 1
        }
    }
    async componentDidMount(){
        let url = "https://newsdata.io/api/1/latest?apikey=pub_22b8f68a6430476ebb70be9082c335c1&q=cricket";
        let data = await fetch(url);
        let parseData = await data.json();
        console.log(parseData);
        this.setState({articles: parseData.results})
    }
    handlePrevClick =  ()=>{

    }
  render() {
    return (
      <div className='container my-3'>
       <h1>NewsMonkey - Top Headlines</h1>
       
       <div className='row'>
        {this.state.articles.map((element)=> {
        return (
         <div className='col-md-4 my-3'key={element.link} >
            <NewsItem title={element.title?element.title.slice(0,65):""} description={element.description?element.description.slice(0,150):""} imageUrl={element.image_url} newsUrl={element.link} />
         </div>
        );
      })}
      </div>
      <div className='container d-flex justify-content-between'>
        <button type="button" className="btn btn-primary" onClick={this.handlePrevClick}>&larr; Previous</button>
        <button type="button" className="btn btn-primary" onClick={this.handleNextClick} >Next &rarr;</button>
      </div>
      </div>
    )
  }
}
