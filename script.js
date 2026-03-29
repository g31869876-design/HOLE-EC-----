const ORDER_LINK = "https://buy.stripe.com/REPLACE_ME";

document.querySelectorAll('a[href="https://buy.stripe.com/REPLACE_ME"]').forEach((el) => {
  el.setAttribute("href", ORDER_LINK);
});
