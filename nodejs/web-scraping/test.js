// test.js

async function fetchPrefectures() {
    const url = "https://geoapi.heartrails.com/api/json?method=getPrefectures";
    const res = await fetch(url);   // Node 18+ 自带 fetch
    const data = await res.json();
    return data.response.prefecture;
}

function extractPrefecture(address, prefectureList) {
    for (const pref of prefectureList) {
        if (address.includes(pref)) {
            return pref;
        }
    }
    return null;
}

async function main() {
    const address = "〒869-3601東京都上天草市大矢野町登立12028-69　ＭＡＲＵ";
    const prefectures = await fetchPrefectures();
    const prefecture = extractPrefecture(address, prefectures);
    console.log(prefecture);
}

main();
