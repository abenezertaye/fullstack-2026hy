# States I am using
-I will be using a "data" state that will store the country data fetched from the server.
-I will be using  a "query" state that will be used to handle the country query for the input element.
-**I will be using a "countries" state that will be used to handle which countries are going to be rendered on the page.**

# startegies for rendering results to the UI

I will render "too many countries..." if:
  1. the input box contains letters in it
  2. the number of countries in the "countries" state is greater than 10

following this rule the renderall component can check if the query state contains any data in it, if it does then it checks if the countries state contains more than 10 countries, if true it renders the warning message, if not then it sends the number of 