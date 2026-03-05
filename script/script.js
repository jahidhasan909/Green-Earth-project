

const loadCategories = async () => {
    const url = "https://openapi.programming-hero.com/api/categories";
    const res = await fetch(url);
    const allCategories = await res.json();
    categoriesDisplay(allCategories.categories);
}

const categoriesDisplay = (allCate) => {
    const container = document.getElementById('other-button-container');
    const containerFull = document.getElementById('all-trees-container');



    allCate.forEach(allCates => {
        const button = document.createElement('button');
        button.className = "btn btn-outline btn-success w-full";
        button.innerText = `${allCates.category_name}`;
        container.appendChild(button);
        button.onclick = () => {
            treesLoad(allCates.id)
            containerFull.classList.add('hidden');
        };


    });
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
                            <p class="line-clamp-2 truncate hover:cursor-pointer hover:text-green-500">${tress.description}</p>
                            <div class="flex justify-between">
                                <div class="badge badge-outline badge-success p-1">${tress.category}</div>
                                <div class="font-semibold">$${tress.price}</div>
                            </div>
                            <button class="btn btn-success w-full">Add To Cart</button>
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
                            <p class="line-clamp-2 truncate hover:cursor-pointer hover:text-green-500">${trees.description}</p>
                            <div class="flex justify-between">
                                <div class="badge badge-outline badge-success p-1">${trees.category}</div>
                                <div class="font-semibold">$${trees.price}</div>
                            </div>
                            <button class="btn btn-success w-full">Add To Cart</button>
                        </div>
                    </div>
        `;
        container.appendChild(div);
    })
}
document.getElementById("all-trees").addEventListener('click', () => {
    const container = document.getElementById('all-trees-container');
    container.classList.remove('hidden');
})
loadAllTrees();

loadCategories();
