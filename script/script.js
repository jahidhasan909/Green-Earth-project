

const loadCategories = async () => {
    const url = "https://openapi.programming-hero.com/api/categories";
    fetch(url).then(res => res.json())
        .then(allCategories => {
            categoriesDisplay(allCategories.categories);
        })
}


const categoriesDisplay = (allCate) => {

    allCate.forEach(allCates => {
        const container = document.getElementById('other-button-container');
        const containerFull = document.getElementById('all-trees-container');

        const button = document.createElement('button');
        button.className = "btn btn-outline btn-success w-full";
        button.innerText = `${allCates.category_name}`;
        container.appendChild(button);

        button.onclick = () => {
            const treesButton = document.getElementById('all-trees');
            treesButton.classList.remove('active');
            treesButton.classList.add('btn-outline');
            const allButton = container.querySelectorAll('button');
            allButton.forEach(btn => {
                btn.classList.remove('active');
                btn.classList.add('btn-outline');
            });


            treesLoad(allCates.id)
            containerFull.classList.add('hidden');

            button.classList.add('active');
            button.classList.remove('btn-outline');
        }

    })
}

const treesLoad = async (id) => {
    const url = `https://openapi.programming-hero.com/api/category/${id}`;
    const res = await fetch(url);
    const tree = await res.json();
    loadCategoriesTrees(tree.plants || []);
}

const loadCategoriesTrees = (cateTree) => {
    const container = document.getElementById('cateWays-container');
    container.innerHTML = "";

    cateTree.forEach(tress => {
        const div = document.createElement('div');
        div.innerHTML = `
        <div class="card bg-base-100 w-50 h-80 shadow-sm">
                        <figure>
                            <img class="hover:cursor-pointer h-32 object-cover w-full" src="${tress.image}" />
                        </figure>
                        <div class="px-2 space-y-3">
                            <h2 class=" font-bold mt-2">${tress.name}</h2>
                            <p onclick="detailsLoad('${tress.id}')" class="line-clamp-2 truncate hover:cursor-pointer hover:text-green-500">${tress.description}</p>
                            <div class="flex justify-between">
                                <div class="badge badge-outline badge-success p-1">${tress.category}</div>
                                <div class="font-semibold">৳${tress.price}</div>
                            </div>
                            <button onclick="addToCart('${tress.id}','${tress.name}',${tress.price})" class="btn btn-success w-full">Add To Cart</button>
                        </div>
                    </div>
        `;
        container.appendChild(div);

    })
}

const loadAllTrees = async () => {
    const url = "https://openapi.programming-hero.com/api/plants";
    const res = await fetch(url);
    const allTrees = await res.json();
    displayAllTrees(allTrees.plants);

}

const displayAllTrees = (tree) => {
    const container = document.getElementById('all-trees-container');
    tree.forEach(trees => {
        const div = document.createElement('div');
        div.innerHTML = `
        <div class="card bg-base-100 w-50 h-80 shadow-sm">
                        <figure>
                            <img class="hover:cursor-pointer h-32 object-cover w-full" src="${trees.image}" />
                        </figure>
                        <div class="px-2 space-y-3">
                            <h2 class=" font-bold mt-2">${trees.name}</h2>
                            <p onclick="detailsLoad('${trees.id}')" class="line-clamp-2 truncate hover:cursor-pointer hover:text-green-500">${trees.description}</p>
                            <div class="flex justify-between">
                                <div class="badge badge-outline badge-success p-1">${trees.category}</div>
                                <div class="font-semibold">৳${trees.price}</div>
                            </div>
                            <button onclick="addToCart('${trees.id}','${trees.name}',${trees.price})" class="btn btn-success w-full">Add To Cart</button>
                        </div>
                    </div>
        `;
        container.appendChild(div);
    })
}
document.getElementById("all-trees").addEventListener('click', () => {
    const container = document.getElementById('all-trees-container');
    container.classList.remove('hidden');

    const allTress = document.getElementById('all-trees');
    allTress.classList.add('active');

    const containerOtherBtn = document.getElementById('other-button-container');
    const allButton = containerOtherBtn.querySelectorAll('button');
    allButton.forEach(btn => {
        btn.classList.remove('active');
        btn.classList.add('btn-outline');
    });
    button.classList.add('active');
    button.classList.remove('btn-outline');


})

const detailsLoad = async (id) => {
    const url = `https://openapi.programming-hero.com/api/plant/${id}`;
    const res = await fetch(url);
    const detail = await res.json();
    displayDetails(detail.plants);

}

const displayDetails = (details) => {
    const container = document.getElementById('details-container');
    container.innerHTML = `
    <h3 class="text-lg font-bold">${details.name}</h3>
                <img class="w-full h-40 object-cover" src="${details.image}" alt="">
                <h6 class="font-bold">Categories:<div class="badge badge-dash badge-success">${details.category}</div>
                </h6>
                <p class="py-4 text-neutral/50">${details.description}</p>
                <h3 class="font-bold">৳${details.price}</h3>
  `;

    document.getElementById('trees_modal').showModal();
}



let cart = [];
let totalAmount = 0;

const addToCart = (id, name, price) => {
    const exiting = cart.find(item => item.id === id);

    if (exiting) {
        exiting.quantity += 1
    } else {
        cart.push(
            {
                id: id,
                name: name,
                price: price,
                quantity: 1
            }
        )
    }
    totalAmount += price;
    displayCart();
}

const displayCart = () => {
    const cartContainer = document.getElementById('sumOf-container');
    cartContainer.innerHTML = '';

    cart.forEach(item => {
        const div = document.createElement('div');

        div.innerHTML = `
         <div class="p-7 bg-base-200 rounded-md">
                            <div class="flex justify-between ">
                                <div>
                                    <h2 class="text-[1.10rem] font-bold">${item.name}</h2>
                                    <p class=""><span>৳${item.price}</span> x <span>${item.quantity}</span></p>
                                </div>
                                <button onclick="removeCart('${item.id}')" class="btn rounded-3xl bg-green-100">X</button>
                            </div>
                            <h2 class="text-right text-[1.10rem] font-bold">৳${item.price * item.quantity}</h2>
                        </div>
        `;
        cartContainer.appendChild(div);
    })
    document.getElementById('total').innerText = `৳${totalAmount}`;
}

const removeCart = (id) => {
    const item = cart.find(pro => pro.id === id);

    totalAmount -= item.price * item.quantity;

    cart = cart.filter(pro => pro.id !== id);

    displayCart();
}


loadAllTrees();

loadCategories();
