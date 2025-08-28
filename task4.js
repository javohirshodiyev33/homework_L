function checkout(items) {
    let total = 0;

    for (let i = 0; i < items.length; i++) {
        let item = items[i];
        let subtotal = item.prc * item.qty;
        if (item.taxable) {
            subtotal += subtotal * 0.06;
        }

        total += subtotal;
    }
    return Math.round(total * 10) / 10;
}
let result = checkout([
    { desc: "kartoshka chiplari", prc: 2, qty: 2, taxable: false }, 
    { desc: "gazlangan suv", prc: 3, qty: 2, taxable: false },        
    { desc: "qog'oz idishlar", prc: 5, qty: 1, taxable: true }       
  ]);
  
  console.log(result);  
  