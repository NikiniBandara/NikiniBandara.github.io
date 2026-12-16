// Replace demo entries with your own photos: /photography/your-file.jpg
// Add those files to public/photography/. Titles and captions are editable here.
const photo = (id, title, unsplashId) => ({ id, title, caption: '', src: unsplashId ? `https://images.unsplash.com/photo-${unsplashId}?auto=format&fit=max&w=1600&q=85` : '', demo: true });
export const collections = [
  { id: 'birds', name: 'Feathered', category: 'Birds', theme: 'sage', photos: [
    photo('b1','A little blue','1725614394943-e52587266c35'), photo('b2','Morning song','1444464666168-49d633b86797'), photo('b3','Wings of colour','1552728089-57bdde30beb3'), photo('b4','Stillness','1501706362039-c6e80948bb4a'), photo('b5','Skyward',), photo('b6','Little wanderer','1444464666168-49d633b86797') ] },
  { id: 'wildlife', name: 'Into the wild', category: 'Wildlife', theme: 'sand', photos: [
    photo('w1','Gentle giant','1564760055775-d63b17a55c44'),photo('w2','Forest wanderer','1484406566174-9da000fda645'),photo('w3','Wild gaze','1561731216-c3a4d99437d5'),photo('w4','Soft steps','1474511320723-9a56873867b5'),photo('w5','In the open','1546182990-dffeafbe841d'),photo('w6','Quiet company','1564760055775-d63b17a55c44') ] },
  { id: 'flora', name: 'In bloom', category: 'Botanicals', theme: 'rose', photos: [
    photo('f1','Petal poetry','1490750967868-88aa4486c946'),photo('f2','In full bloom','1462275646964-a0e3386b89fa'),photo('f3','Garden whispers','1457089328109-e5d9bd499191'),photo('f4','Soft beginnings','1455659817273-f96807779a8a'),photo('f5','After the rain','1501004318641-b39e6451bec6'),photo('f6','A little spring','1490750967868-88aa4486c946') ] },
  { id: 'landscapes', name: 'Horizons', category: 'Landscapes', theme: 'blue', photos: [
    photo('l1','Beyond the hills','1470770841072-f978cf4d019e'),photo('l2','The long way home','1500530855697-b586d89ba3ee'),photo('l3','Blue horizons','1464822759023-fed622ff2c3b'),photo('l4','A quieter world','1472214103451-9374bd1c798e'),photo('l5','Golden hour','1501785888041-af3ef285b470'),photo('l6','Far and away','1470770841072-f978cf4d019e') ] },
  { id: 'architecture', name: 'City lines', category: 'Architecture', theme: 'lilac', photos: [
    photo('a1','Looking up','1486406146926-c627a92ad1ab'),photo('a2','Between the lines','1486718448742-163732cd1544'),photo('a3','Around the corner','1519501025264-65ba15a82390'),photo('a4','Quiet geometry','1487958449943-2429e8be8625'),photo('a5','City stories','1449824913935-59a10b8d2000'),photo('a6','A different angle','1486406146926-c627a92ad1ab') ] }
];
