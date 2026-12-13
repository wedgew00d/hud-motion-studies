async function loadStills(){
 return Promise.all(PLATES.map(async str=>{const im=new Image();im.src='data:image/jpeg;base64,'+str;await im.decode();return im}))
}
