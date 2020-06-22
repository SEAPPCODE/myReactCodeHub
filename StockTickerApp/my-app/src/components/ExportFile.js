import React, { Component } from 'react';
import dateFormat from 'dateformat';
import FileSaver from 'file-saver';

export default class ExportFile extends Component {

/*
  constructor(props) {
    super(props);
    this.state = { apiResponse: "" };
  }
*/

  callAPI = () => {
    if (this.props.dateValue && this.props.symbolValue) {
      let newUrl = "https://api.tiingo.com/tiingo/daily/" + this.props.symbolValue + "/prices?startDate=" + dateFormat(this.props.dateValue, "yyyy-mm-dd") + "&token=2352dd28567af627cdf843207df9be9f53ecd76d";
      fetch(newUrl, { mode: 'no-cors' })
        .then(res => res.json())
        .then((data) => {
          let stockData = data.map(stocks => {
            return { "Date": stocks.date, "Stock Low": stocks.low, "Stock High": stocks.high, "Stock Average": (stocks.low + stocks.high)/2}
          });
          stockData = JSON.stringify(stockData);
          return new Blob([stockData],{type: 'application/json'});
        }).then(function (blob) {
          FileSaver.saveAs(blob, 'StockHistory.json')
        }).catch(error => {
          console.log("Error on Download as JSON file", error)
        })
    }
  }


  render() {
    return (
      <div>
        <button className="ml-3" type="submit" onClick={this.callAPI}>Download</button>
       {/* <p>{this.state.apiResponse}</p>*/}
      </div>
    )
  }

}
