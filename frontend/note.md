# New things

## Use context, createContext (shopcontext.jsx)
## Route (app.js)

## UseParams (product.jsx)

## window.scrollTo(X,Y): scroll the page on top automatically (item.jsx)

## Cart.index & cart[index] (shopcontext.jsx):

## Cart.index
The compiler will interpret this as accessing a property named "index" on the cart object.
This will not give you the value at the current index of the loop, but rather the value of the "index" property.

### When you use cart[index]:

The compiler will evaluate the expression inside the brackets [index] to get the value of the current loop index.
It will then use that value as the property name to access on the cart object.
This will give you the value stored at the property named with the current loop index.

### So, the key difference is:

cart.index looks for a property named "index" on the cart object.
cart[index] uses the current value of the index variable as the property name to access.