import React, {Component} from 'react';
import dateFormat from 'dateformat';

export default class StockTickerComponent extends Component {

    state = {
      stocks: []
    }
  
    componentDidUpdate(prevProps, prevState){
      if (this.props.dateValue && this.props.symbolValue) {
        if (this.props.dateValue !== prevProps.dateValue || this.props.symbolValue !== prevProps.symbolValue) {
        let newUrl = "https://api.tiingo.com/tiingo/daily/"+this.props.symbolValue+"/prices?startDate="+dateFormat(this.props.dateValue, "yyyy-mm-dd")+"&token=2352dd28567af627cdf843207df9be9f53ecd76d";
        fetch(newUrl,{cors: 'no-cors'})
        .then(res => res.json())
        .then((data) => {
            this.setState({stocks: data});
            this.handleStock = data;
        })
        .catch(console.log)
      }
    }
    if (prevProps.symbolValue !== this.props.symbolValue){
      this.setState({stocks: null});
    } 
    }

    render() {
        return(
            this.state.stocks && this.state.stocks.map((u) =>(
                <tr key={u.date}>
                            <td>{dateFormat(u.date, "dd.mm.yy")}</td>
                            <td>{numberFormat(u.low)}</td>
                            <td>{numberFormat(u.high)}</td>
                            <td>{numberFormat((u.high+u.low)/2)}</td>
                </tr>
                ))
        )
    }
  }

  export const numberFormat = (value) =>
  new Intl.NumberFormat('en-GB', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);