import React, {Component} from 'react';
//import dateFormat from 'dateformat';
import DatePicker from 'react-datepicker';
import StockTickerComponent from './StockTickerComponent';
import "react-datepicker/dist/react-datepicker.css";
import Select from 'react-select';
import ExportFile from './ExportFile';

/*const somedata = [
  {value: "1", label: "A", key: "AA"},
  {value: "2", label: "B", key: "BB"},
  {value: "3", label: "C", key: "CC"},
  {value: "4", label: "D", key: "DD"},
  {value: "5", label: "E", key: "EE"},
  {value: "6", label: "F", key: "FF"}
];*/

class Parent extends Component {

  state = {
    startDate: null,
    stockSymbol: [],
    selectedStock: null
  }

  handleChange = date => {
    this.setState({startDate: date});
    this.handleUrl = date;
  };

  handleOptionChange(options){
    console.log('Option :',options);
    this.handleText = options.value;
    this.setState({selectedStock: options});
  }

  resetOption(){
    this.setState({startDate: null});
    this.setState({selectedStock: null});
    this.handleUrl = '';
    this.handleText = '';
  }

  componentDidMount(){
    fetch('https://finnhub.io/api/v1/stock/symbol?exchange=US&token=brj4db7rh5rclp674vag')
        .then(res => res.json())
        .then((data) => {
          let dataFromApi = data.map(stockSymbol =>{
            return {key: stockSymbol.displaySymbol, value: stockSymbol.symbol, label:stockSymbol.description}
          });
            this.setState({stockSymbol: [{key: '', value: 'Select a Stock symbol'}].concat(dataFromApi)});
          
         this.setState({stockSymbol: dataFromApi});
        })
        .catch(error => {
          console.log("Error getting data for companies from API:", error);});
  }

  parentCallback = (stockDetails) => {
    this.handleStock = stockDetails;
  }
  
    render(){
    return (
      <div>
      <div style={{height: "10px"}}></div>
      <label className="ml-3"><strong>My Stock Ticker</strong></label>
      <div className="col-md-12 bs-linebreak"></div>
      <div className="row col-md-12 ">
      <div className="col-sm-4">
      <label className="col-sm-3 col-form-label">Date </label>
      <DatePicker selected={this.state.startDate} 
      onChange={this.handleChange}
      dateFormat="dd-MM-yyyy"  
      />
      </div>
      <label className="col-md-1 col-form-label">Stocks</label>
      <Select className="col-md-4" placeholder="Please select a Stock"  options={this.state.stockSymbol} value={this.state.selectedStock} onChange={this.handleOptionChange.bind(this)} />
      <button className="btn btn-info" onClick={this.resetOption.bind(this)}>Clear</button>
      </div>
      <div style={{height: "20px"}}></div>
      <div className="table-responsive-md col-md-10">
      <table className="table table-bordered table-striped">
      <thead className="thead-dark">
        <tr>
            <th>Date</th>
            <th>Stock Low</th>
            <th>Stock High</th>
            <th>Stock Average  </th>
        </tr>
      </thead>
      <tbody>
        <StockTickerComponent dateValue= {this.handleUrl} symbolValue={this.handleText}/>
      </tbody>
    </table> 
    </div>
   <ExportFile dateValue= {this.handleUrl} symbolValue={this.handleText} />
    </div>     
    );
  }
}

export default Parent;
