let name =  document.getElementById('name')
let price = document.getElementById('price')
let cate = document.getElementById('cate')
let model = document.getElementById('model')

let listProduct = []

listProduct = JSON.parse(localStorage.getItem('product')) || listProduct

displyProduct()

function addProduct() { 
    let product = {
        name: name.value,
        price: price.value,
        cate: cate.value,
        model: model.value,
    }
    listProduct.push(product)
    localStorage.setItem('product', JSON.stringify(listProduct))
    console.clear()
    clearInput()
    displyProduct()
    
}
function clearInput() {
    name.value = ''
    price.value = ''
    cate.value = ''
    model.value = ''
}
function displyProduct() {
    let tablebody = ''
       for (let i = 0; i < listProduct.length; i++) {
        tablebody += `
        <tr>
        <td>${i + 1}</td>
        <td>${listProduct[i].name}</td>
        <td>${listProduct[i].price}</td>
        <td>${listProduct[i].cate}</td>
        <td>${listProduct[i].model}</td>
        <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button>
        <button onclick="updateProduct(${i})" class="btn btn-warning">Update</button>
        </td>
    </tr>
        `
    }
    document.getElementById('tableBody').innerHTML = tablebody
}

function deleteProduct(index) {
    listProduct.splice(index, 1);
    localStorage.setItem('product', JSON.stringify(listProduct));
    displyProduct();
}

function updateProduct(index) {
    name.value = listProduct[index].name;
    price.value = listProduct[index].price;
    cate.value = listProduct[index].cate;
    model.value = listProduct[index].model;
    deleteProduct(index);
}