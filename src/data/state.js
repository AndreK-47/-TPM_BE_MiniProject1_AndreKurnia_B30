
// Menyimpan seluruh data anime
export let animeList = [];

// Buat id
let nextId = 1;


// 1. FUNCTION UNTUK MENAMBAHKAN ANIME
export function addAnime(animeData) {

    const newAnime = {
        id: nextId++,
        ...animeData
    };

    animeList.push(newAnime);

    return newAnime;
}


// 2. FUNCTION UNTUK MENCARI ANIME
export function getAnime(id) {

    return animeList.find(
        (anime) => anime.id === id
    );

}


// 3. FUNCTION UNTUK MENGEDIT ANIME
export function updateAnime(id, updatedData) {

    const index = animeList.findIndex(
        (anime) => anime.id === id
    );

    if (index === -1) {
        return false;
    }

    animeList[index] = {
        ...animeList[index],
        ...updatedData
    };

    return true;
}


// 4. FUNCTION UNTUK MENGHAPUS ANIME
export function deleteAnime(id) {

    animeList = animeList.filter(
        (anime) => anime.id !== id
    );

}
