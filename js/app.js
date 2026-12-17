let data = [];
document.addEventListener('DOMContentLoaded', cargar);

function cargar() {
    $.ajax({
        url: 'js/data.json',
        success: function (dataBase) { // console.log(data)
            data = dataBase;
            crearCards(data);
            const category = data.find(item => item.categoria === "Cuaderno");
            if (category) document.getElementById(category.id).querySelector(".cards__fotoPpal").id = "cuaderno";
            document.getElementById(location.hash.slice(1))?.scrollIntoView();
            openModal();
            eventBotonAddToCart();
        },
        error: function (error) {
            console.log(error);
        }
    })
}
