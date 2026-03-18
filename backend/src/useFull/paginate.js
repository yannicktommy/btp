const paginate = async ({model, page = 1, limit = 10, where = {}, include = [], order = [["createdAt", "DESC"]]}) => {
    // Assurer que les valeurs sont correctes
    const offset = (page - 1) * limit;

    // Exécuter la requête avec pagination
    const { count, rows } = await model.findAndCountAll({
        where, // Permet d'ajouter des filtres
        include, // Permet d'inclure d'autres modèles
        order, // Permet de trier les résultats
        limit,
        offset
    });
const additional = {}
if(page > 1) additional.previousPage = page - 1
if(Math.ceil(count /limit)>page) additional.nextPage = page + 1

 const response  =   {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        itemPerPage: limit,
        items: rows
    };
    return {...additional,  ...response}
};

export default paginate;