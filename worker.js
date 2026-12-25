export default {
  async fetch(request, env, ctx) {
    
    let form = await request.formData();
    let text = form.get("text");
    let symbol = text.toUpperCase();
    let url = "https://finnhub.io/api/v1/quote?symbol=" + symbol + "&token=" + env.FINNHUB_KEY;
    let response = await fetch(url);
    let quote = await response.json();
    if(quote.c ==0){
      return new Response("Can't find the Stock");
    }
    //checks if the stock has gone up or down since yesterday
    let direction = "up";
    if(quote.dp < 0){
      direction = "down";
    }
    else if(quote.dp > 0){
      direction = "up";
    }
    else{
      direction = "unchanged";
    }
    //return the info about the stock
    return new Response(symbol + " is $" + quote.c.toFixed(2) + " (" + direction + " " + Math.abs(quote.dp).toFixed(2) + "% today)");

  }
};
